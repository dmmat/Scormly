import type JSZip from 'jszip'

/**
 * A part of the app that loads on demand could not be fetched: the site was
 * updated while this tab stayed open (its old files are gone), or the
 * connection dropped. Nothing is wrong with the project.
 */
export class AppChunkError extends Error {}

/** Run a dynamic import, reporting a failed download as AppChunkError. */
export async function loadChunk<T>(load: () => Promise<T>): Promise<T> {
  try {
    return await load()
  } catch (err) {
    throw new AppChunkError(`Could not load a part of the app: ${String(err)}`)
  }
}

// JSZip is ~100 kB, so it loads only when a package or a project .zip is
// actually built or opened, not with the landing page or the editor shell.
export async function loadJSZip(): Promise<typeof JSZip> {
  return (await loadChunk(() => import('jszip'))).default
}
