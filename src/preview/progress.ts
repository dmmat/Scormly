import { createContext, useContext } from 'react'

// Learner progress in the in-app preview: blocks report a finished task
// (answered quiz or exercise, submitted reflection, watched required video),
// so restricted Continue buttons below them unlock like in the SCORM player.
// Outside the preview (editor canvas) it is a no-op.
export const PreviewProgress = createContext<(blockId: string) => void>(() => {})

export function useMarkDone(): (blockId: string) => void {
  return useContext(PreviewProgress)
}

// The preview window's finished tasks (blockId → true) while it shows a
// lesson; null elsewhere (cover page, editor, landing demos): nothing gated.
export const PreviewDone = createContext<Record<string, boolean> | null>(null)

// The author's preview window (not the landing demos or the editor's hover
// preview): shows authoring shortcuts such as "Complete the test".
export const PreviewAuthorTools = createContext(false)
