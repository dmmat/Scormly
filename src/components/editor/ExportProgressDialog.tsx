import { useRef } from 'react'
import { useExportStore } from '../../export/runExport'
import { useDialog } from '../../hooks/useDialog'
import { useT } from '../../i18n/I18nProvider'

// Covers the editor while a package or the project .zip is being built: the
// course must not change under the export, and a large one takes a while.
// It cannot be closed; it goes away when the export ends (see Builder).
export default function ExportProgressDialog() {
  const progress = useExportStore((s) => s.progress)
  const { t } = useT('common')
  const dialogRef = useRef<HTMLDivElement>(null)
  useDialog(dialogRef, () => {}, { focusContainer: true })

  return (
    // Blocks the editor at once, but shows only after a moment (export-wait,
    // index.css): a small course is done before it would flash.
    <div className="export-wait fixed inset-0 z-[55] flex items-center justify-center bg-black/40 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="export-progress-title"
        aria-describedby="export-progress-hint"
        tabIndex={-1}
        className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl outline-none"
      >
        <div className="flex items-baseline justify-between gap-3">
          <h2 id="export-progress-title" className="text-lg font-semibold text-gray-900">
            {t('exporting')}
          </h2>
          {progress !== null && (
            <span aria-hidden className="text-sm font-medium tabular-nums text-gray-500">{progress}%</span>
          )}
        </div>
        <div
          role="progressbar"
          aria-labelledby="export-progress-title"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={progress ?? undefined}
          className="mt-4 h-2 overflow-hidden rounded-full bg-gray-100"
        >
          <div
            // No number yet (files are still being collected): a moving stripe.
            className={`h-full rounded-full bg-brand ${progress === null ? 'w-1/3 animate-pulse' : 'transition-[width] duration-200'}`}
            style={progress === null ? undefined : { width: `${progress}%` }}
          />
        </div>
        <p id="export-progress-hint" className="mt-4 text-sm text-gray-500">
          {t('exportingHint')}
        </p>
      </div>
    </div>
  )
}
