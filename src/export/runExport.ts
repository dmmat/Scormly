import { create } from 'zustand'
import { downloadProjectZip } from '../lib/exportProjectZip'
import { toast } from '../store/toastStore'
import { translate } from '../i18n/I18nProvider'
import { useCourseStore } from '../store/courseStore'
import { checkCourse, hasBlockingIssues, type CourseIssue } from './courseCheck'
import { ExportCancelledError, onZipProgress, PlayerFilesError } from './packageCommon'
import { ZipTooLargeError } from '../lib/zipStream'
import { AppChunkError, loadChunk, loadJSZip } from '../lib/zip'

export type ExportTarget = 'scorm2004' | 'scorm12' | 'cmi5' | 'project'

// One export at a time, shared by the desktop menu, the mobile menu and the
// project menu, so repeated clicks can't start parallel packaging runs.
// `pending` holds a package export waiting on the pre-export check dialog.
// `progress`: how far the .zip being built is (0–100; null before the first
// figure), shown by ExportProgressDialog.
export const useExportStore = create<{
  exporting: boolean
  progress: number | null
  pending: { target: ExportTarget; issues: CourseIssue[] } | null
}>()(() => ({ exporting: false, progress: null, pending: null }))

const RUN: Record<ExportTarget, () => Promise<string>> = {
  // The packagers load on the first export, not with the editor.
  scorm2004: async () => (await loadChunk(() => import('./exportScorm'))).exportScorm('2004'),
  scorm12: async () => (await loadChunk(() => import('./exportScorm'))).exportScorm('1.2'),
  cmi5: async () => (await loadChunk(() => import('./exportCmi5'))).exportCmi5(),
  project: downloadProjectZip,
}

/**
 * Fetch the packagers and JSZip ahead of the first export, once the editor is
 * idle. A tab left open across a site update can then still export and save
 * its .zip: the old files it would ask for are no longer on the server.
 */
export function warmExportChunks(): void {
  for (const load of [() => import('./exportScorm'), () => import('./exportCmi5'), loadJSZip]) {
    void load().catch(() => {})
  }
}

/**
 * Export a course package, first listing content problems (empty lessons,
 * missing media, unanswerable questions, accessibility gaps, …) in a dialog
 * if there are any.
 */
export function requestExport(target: ExportTarget): void {
  const issues = checkCourse(useCourseStore.getState().course)
  // Info-level hints alone don't interrupt the export; they're listed only when
  // the dialog opens for a real warning.
  if (hasBlockingIssues(issues)) useExportStore.setState({ pending: { target, issues } })
  else void runExport(target)
}

/** Build + download a package, reporting the outcome as a toast. */
export async function runExport(target: ExportTarget): Promise<void> {
  if (useExportStore.getState().exporting) return
  // The editor is covered by ExportProgressDialog until this ends.
  useExportStore.setState({ exporting: true, progress: null })
  onZipProgress((progress) => useExportStore.setState({ progress }))
  try {
    const filename = await RUN[target]()
    toast({ id: 'export', tone: 'success', message: translate('common', 'exportDone', { file: filename }) })
  } catch (err) {
    if (err instanceof ExportCancelledError) return
    console.error('[export]', err)
    const key =
      err instanceof AppChunkError ? 'exportFailedApp'
      : err instanceof PlayerFilesError ? 'exportFailedPlayer'
      : err instanceof ZipTooLargeError ? 'exportTooLarge'
      : 'exportFailed'
    toast({ id: 'export', tone: 'error', message: translate('common', key) })
  } finally {
    onZipProgress(null)
    useExportStore.setState({ exporting: false, progress: null })
  }
}
