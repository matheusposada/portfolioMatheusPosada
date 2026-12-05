import type { SectionId } from '../constants/sectionIds'

function getPreferredScrollBehavior(): ScrollBehavior {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'
}

export function scrollToSection(sectionId: SectionId): void {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: getPreferredScrollBehavior() })
}
