import { useEffect, useState } from 'react'
import Header from './layout/Header'
import { warmExportChunks } from '../export/runExport'
import Sidebar from './layout/Sidebar'
import Workspace from './layout/Workspace'
import WelcomeScreen from './welcome/WelcomeScreen'
import ZipUpdateDialog from './editor/ZipUpdateDialog'
import PreviewOverlay from './preview/PreviewOverlay'
import ProjectSettings from './editor/ProjectSettings'
import Toaster from './editor/Toaster'
import ShortcutsHelp from './editor/ShortcutsHelp'
import ExportCheckDialog from './editor/ExportCheckDialog'
import ExportProgressDialog from './editor/ExportProgressDialog'
import HelpLayer from './help/HelpLayer'
import ReviewPanel from './review/ReviewPanel'
import { useExportStore } from '../export/runExport'
import ThemeProvider from '../theme/ThemeProvider'
import { useUndoRedoShortcuts } from '../hooks/useUndoRedoShortcuts'
import { useEditorShortcuts } from '../hooks/useEditorShortcuts'
import { useAutosave } from '../hooks/useAutosave'
import { useCourseStore } from '../store/courseStore'
import { flushSave, hasPendingSave, restoreOpenProject } from '../lib/projectService'
import { useRoute, navigate } from '../hooks/useRoute'
import { useT, useLang } from '../i18n/I18nProvider'
import { hasUnsavedZipChanges } from '../lib/exportProjectZip'
import { setMemoryUserInstructions } from '../lib/userInstructions'

// Course builder (editor). Rendered on the /app route. Shows the welcome screen
// until a project folder is opened (or the user opts to continue without saving).
export default function Builder() {
  useUndoRedoShortcuts()
  useEditorShortcuts()
  useAutosave()
  const directoryHandle = useCourseStore((s) => s.directoryHandle)
  // Set for a project opened from a .zip too (no folder, see openProjectZip).
  const projectName = useCourseStore((s) => s.projectName)
  const previewOpen = useCourseStore((s) => s.previewOpen)
  const settingsOpen = useCourseStore((s) => s.settingsOpen)
  const setSettingsOpen = useCourseStore((s) => s.setSettingsOpen)
  const shortcutsOpen = useCourseStore((s) => s.shortcutsOpen)
  const exportPending = useExportStore((s) => s.pending !== null)
  const exporting = useExportStore((s) => s.exporting)
  const { projectKey, demo } = useRoute()
  const { lang } = useLang()
  const { t } = useT('common')
  const skipped = useCourseStore((s) => s.tabOnly)
  const openSample = () => {
    void useCourseStore.getState().loadSampleCourse(lang).then(() => useCourseStore.getState().setTabOnly(true))
  }

  // /demo (from the landing page) opens the sample course directly, unless a
  // project folder is already open in this tab.
  useEffect(() => {
    if (demo && !useCourseStore.getState().directoryHandle) openSample()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [demo])
  // Once the editor has settled, fetch what an export needs (see warmExportChunks).
  useEffect(() => {
    // Safari has no requestIdleCallback.
    if (!('requestIdleCallback' in window)) {
      const timer = setTimeout(warmExportChunks, 3000)
      return () => clearTimeout(timer)
    }
    const id = requestIdleCallback(warmExportChunks, { timeout: 10000 })
    return () => cancelIdleCallback(id)
  }, [])
  // Try to restore the project named in the URL (after a page refresh / shared link).
  const [restoring, setRestoring] = useState(true)

  useEffect(() => {
    let active = true
    void restoreOpenProject(projectKey).then((ok) => {
      // No project could be restored: fall back to a clean /app URL.
      if (!ok && projectKey) navigate('app')
      if (active) setRestoring(false)
    })
    return () => {
      active = false
    }
    // Run once on mount; projectKey is read from the initial URL.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Warn before closing the tab while edits would be lost: unsaved or failed
  // writes to the project folder, or any edits in no-folder ("try anyway") mode.
  useEffect(() => {
    function onBeforeUnload(e: BeforeUnloadEvent) {
      const s = useCourseStore.getState()
      const atRisk = s.directoryHandle
        ? hasPendingSave() || s.saveState === 'error'
        : (skipped || s.projectName !== null) && hasUnsavedZipChanges()
      if (!atRisk) return
      if (s.directoryHandle) void flushSave()
      e.preventDefault()
      e.returnValue = ''
    }
    window.addEventListener('beforeunload', onBeforeUnload)
    return () => window.removeEventListener('beforeunload', onBeforeUnload)
  }, [skipped])

  if (restoring && !directoryHandle) {
    return (
      <div className="flex h-full items-center justify-center bg-gray-50" role="status">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-gray-300 border-t-brand" />
        <span className="sr-only">{t('opening')}</span>
      </div>
    )
  }

  if (!directoryHandle && !skipped && !projectName) {
    return (
      <>
        <ZipUpdateDialog />
        <WelcomeScreen
          onSample={() => {
            navigate('demo')
            openSample()
          }}
          onSkip={() => {
            // Regenerate the demo course in the current UI language (the module-load
            // default may not match the user's selected language).
            useCourseStore.getState().newDemoCourse()
            setMemoryUserInstructions(null)
            useCourseStore.getState().setTabOnly(true)
          }}
        />
      </>
    )
  }

  return (
    <ThemeProvider>
      <ZipUpdateDialog />
      <Header />
      <div className="flex min-h-0 flex-1">
        <Sidebar />
        <Workspace />
        {/* The preview shows its own panel (one at a time: they share element ids). */}
        {!previewOpen && <ReviewPanel />}
      </div>
      {previewOpen && <PreviewOverlay />}
      {settingsOpen && <ProjectSettings onClose={() => setSettingsOpen(false)} />}
      {shortcutsOpen && <ShortcutsHelp />}
      {exportPending && <ExportCheckDialog />}
      {exporting && <ExportProgressDialog />}
      <HelpLayer />
      <Toaster />
    </ThemeProvider>
  )
}
