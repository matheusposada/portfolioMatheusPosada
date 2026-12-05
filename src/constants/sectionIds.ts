export const SECTION_IDS = {
  home: 'home',
  about: 'about',
  projects: 'projects',
  contact: 'contact',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]
