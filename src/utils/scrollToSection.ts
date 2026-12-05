import type { SectionId } from '../constants/sectionIds'

export function scrollToSection(sectionId: SectionId): void {
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' })
}
