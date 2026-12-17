import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import {
  blockSpacingOf,
  blockWrapperProps,
  courseTextSpacingClass,
  GAP_MAX,
  gapPx,
} from '../src/blocks/styleClasses'

const player = readFileSync('public/scorm-player/player.js', 'utf8')
const css = readFileSync('src/styles/blocks.css', 'utf8')

// The player's own gapPx (player.js), evaluated on its own.
function playerGapPx(): { max: number; gapPx: (v: unknown) => number } {
  const max = player.match(/var GAP_MAX = (\d+);/)
  const fn = player.match(/function gapPx\(v\) \{[\s\S]*?\n {2}\}/)
  if (!max || !fn) throw new Error('gapPx not found in player.js')
  return { max: Number(max[1]), gapPx: new Function(`var GAP_MAX = ${max[1]}; ${fn[0]}; return gapPx`)() }
}

describe('text spacing', () => {
  test('the course adds classes for tight / relaxed, nothing for normal or unknown values', () => {
    expect(courseTextSpacingClass(undefined)).toBe('')
    expect(courseTextSpacingClass({ lineSpacing: 'normal', paragraphSpacing: 'normal' })).toBe('')
    expect(courseTextSpacingClass({ lineSpacing: 'tight' })).toBe('sc-lh-tight')
    expect(courseTextSpacingClass({ lineSpacing: 'relaxed', paragraphSpacing: 'tight' })).toBe('sc-lh-relaxed sc-ps-tight')
    expect(courseTextSpacingClass({ lineSpacing: 'huge' as never, paragraphSpacing: 'custom' as never })).toBe('')
  })

  test("a block's own spacing is a class, normal included (it undoes the course's)", () => {
    expect(blockWrapperProps({ lineSpacing: 'tight', paragraphSpacing: 'relaxed' }).className).toContain('sc-lh-tight sc-ps-relaxed')
    expect(blockWrapperProps({ lineSpacing: 'normal', paragraphSpacing: 'normal' }).className).toContain('sc-lh-normal sc-ps-normal')
    const none = blockWrapperProps({}).className
    expect(none).not.toContain('sc-lh-')
    expect(none).not.toContain('sc-ps-')
    expect(blockWrapperProps({ lineSpacing: 'wide' as never }).className).not.toContain('sc-lh-')
  })

  test('a custom paragraph gap is whole px within 0..GAP_MAX', () => {
    expect(blockWrapperProps({ paragraphSpacing: 'custom', paragraphGap: 6 }).style).toEqual({ '--sc-gap': '6px' })
    expect(blockWrapperProps({ paragraphSpacing: 'custom', paragraphGap: 999 }).style).toEqual({ '--sc-gap': `${GAP_MAX}px` })
    expect(blockWrapperProps({ paragraphSpacing: 'custom' }).style).toEqual({ '--sc-gap': '0px' })
    expect(blockWrapperProps({ paragraphSpacing: 'tight', paragraphGap: 6 }).style).toBeUndefined()
    expect(gapPx(3.6)).toBe(4)
    expect(gapPx(-1)).toBe(0)
    expect(gapPx('8')).toBe(0)
  })

  test('the player clamps the gap the same way and sets the same classes', () => {
    const p = playerGapPx()
    expect(p.max).toBe(GAP_MAX)
    for (const v of [0, 1, 3.4, 3.6, 40, GAP_MAX, GAP_MAX + 1, -3, NaN, Infinity, '8', null, undefined]) {
      expect(p.gapPx(v)).toBe(gapPx(v))
    }
    expect(player).toContain("cls += ' sc-lh-' + s.lineSpacing")
    expect(player).toContain("cls += ' sc-ps-' + s.paragraphSpacing")
    expect(player).toContain("w.style.setProperty('--sc-gap', gapPx(s.paragraphGap) + 'px')")
    expect(player).toContain("root.classList.add('sc-lh-' + cfg.lineSpacing)")
    expect(player).toContain("root.classList.add('sc-ps-' + cfg.paragraphSpacing)")
  })

  test('every class the helpers emit has a rule in blocks.css', () => {
    for (const v of ['tight', 'normal', 'relaxed']) {
      expect(css).toContain(`.sc-lh-${v} { --sc-lh:`)
      expect(css).toContain(`.sc-ps-${v} { --sc-ps:`)
    }
  })
})

describe('standard block padding (course.settings.blockSpacing)', () => {
  test("a block's normal (or none) follows the course; its own compact / spacious / custom stay", () => {
    expect(blockSpacingOf({ spacing: 'normal' }, 'compact')).toBe('compact')
    expect(blockSpacingOf({}, 'spacious')).toBe('spacious')
    expect(blockSpacingOf(undefined, 'compact')).toBe('compact')
    expect(blockSpacingOf({ spacing: 'spacious' }, 'compact')).toBe('spacious')
    expect(blockSpacingOf({ spacing: 'compact' }, 'spacious')).toBe('compact')
    expect(blockSpacingOf({ spacing: 'custom' }, 'compact')).toBe('custom')
    expect(blockSpacingOf({ spacing: 'normal' }, undefined)).toBe('normal')
    expect(blockSpacingOf({ spacing: 'normal' }, 'huge')).toBe('normal')
  })

  test('the wrapper uses it', () => {
    expect(blockWrapperProps({ spacing: 'normal' }, undefined, 'compact').className).toContain('blk-pad-compact')
    expect(blockWrapperProps({ spacing: 'spacious' }, undefined, 'compact').className).toContain('blk-pad-spacious')
    expect(blockWrapperProps({ spacing: 'normal' }).className).toContain('blk-pad-normal')
  })

  test('the player resolves it the same way', () => {
    expect(player).toContain("var pad = PADDINGS[s.spacing] && s.spacing !== 'normal' ? s.spacing : settings().blockSpacing;")
    expect(player).toContain("blockSpacing: s.blockSpacing === 'compact' || s.blockSpacing === 'spacious' ? s.blockSpacing : 'normal',")
  })
})

describe('one look in the editor, the preview and the player', () => {
  test('heading sizes and the flashcard grid come from blocks.css', () => {
    for (const level of [1, 2, 3]) expect(css).toContain(`.sc-h${level} { font-size:`)
    expect(player).toContain("class: 'sc-h' + b.data.level")
    expect(readFileSync('src/blocks/components/HeadingBlock.tsx', 'utf8')).toContain('sc-h${level}')
    expect(readFileSync('src/preview/BlockPreview.tsx', 'utf8')).toContain('sc-h${level}')
    expect(css).toContain('.sc-flashcards {')
    expect(player).toContain("class: 'flashcards sc-flashcards'")
  })
})
