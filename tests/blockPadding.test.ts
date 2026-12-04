import { readFileSync } from 'node:fs'
import { describe, expect, test } from 'vitest'
import { blockWrapperProps, PAD_MAX, padPx } from '../src/blocks/styleClasses'

// The player's own padPx (player.js), evaluated on its own.
function playerPadPx(): { max: number; padPx: (v: unknown) => number } {
  const src = readFileSync('public/scorm-player/player.js', 'utf8')
  const max = src.match(/var PAD_MAX = (\d+);/)
  const fn = src.match(/function padPx\(v\) \{[\s\S]*?\n {2}\}/)
  if (!max || !fn) throw new Error('padPx not found in player.js')
  return { max: Number(max[1]), padPx: new Function(`var PAD_MAX = ${max[1]}; ${fn[0]}; return padPx`)() }
}

describe('custom block padding', () => {
  test('presets set no padding variables', () => {
    for (const spacing of ['compact', 'normal', 'spacious'] as const) {
      const props = blockWrapperProps({ spacing, paddingTop: 40, paddingBottom: 8 })
      expect(props.className).toContain(`blk-pad-${spacing}`)
      expect(props.style).toBeUndefined()
    }
  })

  test('custom sets the top and bottom in px', () => {
    const props = blockWrapperProps({ spacing: 'custom', paddingTop: 40, paddingBottom: 8 })
    expect(props.className).toContain('blk-pad-custom')
    expect(props.style).toEqual({ '--blk-pt': '40px', '--blk-pb': '8px' })
  })

  test('values are whole px within 0..PAD_MAX; missing or invalid is 0', () => {
    const props = blockWrapperProps({ spacing: 'custom', paddingTop: 999, paddingBottom: -5 })
    expect(props.style).toEqual({ '--blk-pt': `${PAD_MAX}px`, '--blk-pb': '0px' })
    expect(blockWrapperProps({ spacing: 'custom' }).style).toEqual({ '--blk-pt': '0px', '--blk-pb': '0px' })
    expect(padPx(12.6)).toBe(13)
    expect(padPx('20')).toBe(0)
    expect(padPx(NaN)).toBe(0)
  })

  test('custom padding keeps a photo background', () => {
    const props = blockWrapperProps({ spacing: 'custom', paddingTop: 24, background: 'image' }, 'assets/images/a.jpg')
    expect(props['data-bg']).toBe('image')
    expect(props.style?.backgroundImage).toContain('assets/images/a.jpg')
    expect(props.style).toMatchObject({ '--blk-pt': '24px', '--blk-pb': '0px' })
  })

  test('the player clamps the same way', () => {
    const player = playerPadPx()
    expect(player.max).toBe(PAD_MAX)
    for (const v of [0, 1, 12.4, 12.6, 80, PAD_MAX, PAD_MAX + 1, -3, NaN, Infinity, '20', null, undefined]) {
      expect(player.padPx(v)).toBe(padPx(v))
    }
  })
})
