import type { MouseEvent, ReactElement } from 'react'
import { MENU_ELEMENT_ID } from '../constants/elementIds'
import type { SectionId } from '../constants/sectionIds'
import { navItems } from '../data/portfolio'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'
import { useEscapeKey } from '../hooks/useEscapeKey'
import { scrollToSection } from '../utils/scrollToSection'
import SocialLinks from './SocialLinks'

interface MenuProps {
  isOpen: boolean
  onClose: () => void
}

const OPEN_CLIP_PATH = '[clip-path:circle(150%_at_calc(100%_-_40px)_30px)]'
const CLOSED_CLIP_PATH = '[clip-path:circle(0_at_calc(100%_-_40px)_30px)]'
const NIGHT_BACKGROUND = 'bg-[radial-gradient(circle_at_80%_10%,#2d2160,#0b0f1f_70%)]'
const DAY_BACKGROUND =
  'day:bg-[radial-gradient(circle_at_80%_10%,#fff4cf,var(--color-horizon-day)_35%,var(--color-sky-low-day)_75%)]'

export default function Menu({ isOpen, onClose }: MenuProps): ReactElement {
  useBodyScrollLock(isOpen)
  useEscapeKey(onClose, isOpen)

  const handleNavigate = (event: MouseEvent<HTMLAnchorElement>, sectionId: SectionId): void => {
    event.preventDefault()
    onClose()
    // Espera o menu soltar o travamento do scroll antes de rolar até a seção
    requestAnimationFrame(() => scrollToSection(sectionId))
  }

  return (
    <nav
      id={MENU_ELEMENT_ID}
      aria-label="Seções do site"
      inert={!isOpen}
      className={`fixed inset-0 z-[1000] flex flex-col justify-center ${NIGHT_BACKGROUND} ${DAY_BACKGROUND} px-[12vw] transition-[clip-path] duration-700 ease-[cubic-bezier(.77,0,.18,1)] ${isOpen ? OPEN_CLIP_PATH : CLOSED_CLIP_PATH}`}
    >
      <ul>
        {navItems.map(({ id, label }) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(event) => handleNavigate(event, id)}
              className="font-display text-[clamp(38px,8vw,72px)] leading-tight text-white italic hover:text-gold day:text-ink day:hover:text-gold-day"
            >
              {label}
            </a>
          </li>
        ))}
      </ul>
      <SocialLinks className="mt-7 text-2xl text-white day:text-ink" />
    </nav>
  )
}
