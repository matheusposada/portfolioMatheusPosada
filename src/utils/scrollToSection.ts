import { REDUCED_MOTION_QUERY } from '../constants/mediaQueries'
import type { SectionId } from '../constants/sectionIds'

function getPreferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia(REDUCED_MOTION_QUERY).matches ? 'auto' : 'smooth'
}

export function scrollToSection(sectionId: SectionId): void {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: getPreferredScrollBehavior() })
}
