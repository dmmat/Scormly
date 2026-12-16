import { describe, expect, it } from 'vitest'
import JSZip from 'jszip'
import { writeZip, ZipTooLargeError, type ZipEntry, type ZipSink } from '../src/lib/zipStream'

// A sink that keeps the archive in memory, honouring write positions.
function memorySink() {
  let bytes = new Uint8Array(0)
  const sink: ZipSink = {
    async write(data, position) {
      if (position + data.length > bytes.length) {
        const grown = new Uint8Array(position + data.length)
        grown.set(bytes)
        bytes = grown
      }
      bytes.set(data, position)
    },
  }
  return { sink, bytes: () => bytes }
}

function noise(n: number): Uint8Array<ArrayBuffer> {
  const out = new Uint8Array(n)
  let x = 12345
  for (let i = 0; i < n; i++) { x = (x * 1103515245 + 12345) & 0x7fffffff; out[i] = x >>> 16 }
  return out
}

describe('writeZip', () => {
  it('writes an archive JSZip reads back, checksums included', async () => {
    const video = noise(3_000_000)
    const text = 'Привіт, світе! '.repeat(5000)
    const entries: ZipEntry[] = [
      { name: 'assets/', data: new Blob([]), store: true },
      { name: 'assets/videos/v.mp4', data: new Blob([video]), store: true },
      { name: 'index.html', data: new Blob([text]), store: false },
      { name: 'assets/зображення é.svg', data: new Blob(['<svg/>']), store: false },
      { name: 'empty.txt', data: new Blob([]), store: false },
    ]
    const { sink, bytes } = memorySink()
    const seen: number[] = []
    await writeZip(entries, sink, (n) => seen.push(n))

    const zip = await JSZip.loadAsync(bytes(), { checkCRC32: true })
    expect(Object.keys(zip.files)).toEqual(entries.map((e) => e.name))
    expect(zip.files['assets/'].dir).toBe(true)
    expect(await zip.file('assets/videos/v.mp4')!.async('uint8array')).toEqual(video)
    expect(await zip.file('index.html')!.async('string')).toBe(text)
    expect(await zip.file('assets/зображення é.svg')!.async('string')).toBe('<svg/>')
    expect(await zip.file('empty.txt')!.async('string')).toBe('')
    // The video is stored, the text deflated.
    expect(bytes().length).toBeGreaterThan(video.length)
    expect(bytes().length).toBeLessThan(video.length + 20_000)
    // Progress counts source bytes and only grows.
    expect(seen[seen.length - 1]).toBe(entries.reduce((n, e) => n + e.data.size, 0))
    expect(seen.every((n, i) => i === 0 || n >= seen[i - 1])).toBe(true)
  })

  it('refuses more entries than a plain zip holds', async () => {
    const entries = Array.from({ length: 65536 }, (_, i) => ({ name: `f${i}`, data: new Blob([]), store: true }))
    await expect(writeZip(entries, memorySink().sink)).rejects.toBeInstanceOf(ZipTooLargeError)
  })
})
