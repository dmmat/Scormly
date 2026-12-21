import type { BlockSettings } from '../types/course'
import { useAssetUrl } from '../hooks/useAssetUrl'
import { useCourseStore } from '../store/courseStore'
import { blockWrapperProps } from './styleClasses'

/** blockWrapperProps with the background photo resolved to a displayable URL
 *  and the course's standard padding. */
export function useBlockWrapper(settings: BlockSettings | undefined) {
  const url = useAssetUrl(settings?.background === 'image' ? settings.backgroundImage ?? '' : '')
  const courseSpacing = useCourseStore((s) => s.course.settings?.blockSpacing)
  return blockWrapperProps(settings, url || undefined, courseSpacing)
}
