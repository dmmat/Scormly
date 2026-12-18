import { useEffect, useState } from 'react'
import type { BlockComponentProps } from '../types'
import type { BlockOfType, NoteData, NoteVariant } from '../../types/course'
import { useCourseStore } from '../../store/courseStore'
import { useT } from '../../i18n/I18nProvider'
import NoteView, { noteTitleClass } from '../../preview/components/NoteView'
import RichTextEditor from '../../components/editor/RichTextEditor'
import { AddFieldButton, Segmented, SettingsBar, SwatchPicker, useStaysWhileSelected } from '../../components/editor/controls'
import { normalizeHex } from '../../theme/customTheme'
import { stepHtml } from '../process'

const VARIANTS: NoteVariant[] = ['note', 'tip', 'success', 'warning']
const VARIANT_COLOR: Record<NoteVariant, string> = { note: '#2563eb', tip: 'var(--color-brand)', success: '#16a34a', warning: '#d97706' }

// The plain version of the text, kept in `text` for search and agents.
function plainText(html: string): string {
  const el = document.createElement('div')
  el.innerHTML = html.replace(/<br\s*\/?>/gi, '\n')
  return el.textContent ?? ''
}

export default function NoteBlock({
  block,
  lessonId,
  selected,
}: BlockComponentProps<BlockOfType<'note'>>) {
  const update = useCourseStore((s) => s.updateBlockData)
  const { t } = useT('text')
  const { variant, title = '', titleStyle, icon, color } = block.data
  // The label is optional: its field shows once it has text, or after
  // "+ Label" (not just because the block is selected: the text would move).
  const [addTitle, setAddTitle] = useState(false)
  useEffect(() => {
    if (!selected) setAddTitle(false)
  }, [selected])
  const keepTitle = useStaysWhileSelected(selected, !!title)
  const showTitle = !!title || addTitle || keepTitle

  return (
    <div className="space-y-3">
      {selected && (
        <SettingsBar>
          <Segmented<NoteVariant>
            label={t('noteKind')}
            value={variant}
            onChange={(v) => update(lessonId, block.id, { variant: v })}
            options={VARIANTS.map((v) => [v, t(v)] as const)}
          />
          <span className="flex items-center gap-1 text-xs font-medium text-gray-500">
            {t('noteColor')}
            <SwatchPicker<'type'>
              label={t('noteColor')}
              value={normalizeHex(color ?? '') ? 'custom' : 'type'}
              options={[{ key: 'type', label: t('noteColor_type'), color: VARIANT_COLOR[variant] ?? VARIANT_COLOR.note }]}
              onSelect={() => update(lessonId, block.id, { color: undefined })}
              custom={{
                label: t('noteColor_custom'),
                color: normalizeHex(color ?? '') ?? '#004685',
                onPick: (hex) => update(lessonId, block.id, { color: hex }, `note-color-${block.id}`),
              }}
            />
          </span>
          <label className="flex cursor-pointer items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={icon !== false}
              onChange={(e) => update(lessonId, block.id, { icon: e.target.checked })}
              className="h-4 w-4 accent-brand"
            />
            {t('noteIcon')}
          </label>
          {showTitle && (
            <Segmented<NonNullable<NoteData['titleStyle']>>
              label={t('noteTitleStyle')}
              value={titleStyle === 'heading' ? 'heading' : 'label'}
              onChange={(v) => update(lessonId, block.id, { titleStyle: v })}
              options={[
                ['label', t('noteTitle_label')],
                ['heading', t('noteTitle_heading')],
              ]}
            />
          )}
          {!showTitle && <AddFieldButton label={t('addNoteTitle')} onClick={() => setAddTitle(true)} />}
        </SettingsBar>
      )}
      <NoteView variant={variant} icon={icon} color={color}>
        {showTitle && (
          <input
            type="text"
            value={title}
            placeholder={t('noteTitlePlaceholder')}
            aria-label={t('noteTitlePlaceholder')}
            autoFocus={addTitle && !title}
            onChange={(e) => update(lessonId, block.id, { title: e.target.value }, `note-title-${block.id}`)}
            className={`${noteTitleClass(titleStyle)} block w-full bg-transparent outline-none placeholder:text-current placeholder:opacity-40`}
          />
        )}
        <RichTextEditor
          inline
          html={stepHtml(block.data)}
          placeholder={variant === 'warning' ? t('warningPlaceholder') : t('notePlaceholder')}
          className="sc-note-text"
          onChange={(html) => update(lessonId, block.id, { html, text: plainText(html) }, `note-text-${block.id}`)}
        />
      </NoteView>
    </div>
  )
}
