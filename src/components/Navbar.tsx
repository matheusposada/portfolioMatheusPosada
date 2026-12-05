import type { ReactElement } from 'react'
import { MENU_ELEMENT_ID } from '../constants/elementIds'
import HamburgerButton from './HamburgerButton'
import ThemeToggle from './ThemeToggle'

interface NavbarProps {
  isMenuOpen: boolean
  isSolid: boolean
  onMenuToggle: () => void
}

const SOLID_BACKGROUND_CLASSES = 'bg-night/90 backdrop-blur day:bg-paper/90'
const ACCENT_CLASSES = 'text-gold day:text-gold-day'
// De dia, o dourado sobre o topo do céu fica com 2,8:1; ali o destaque vira ink
const OVER_SKY_ACCENT_CLASSES = 'text-gold day:text-ink'

export default function Navbar({ isMenuOpen, isSolid, onMenuToggle }: NavbarProps): ReactElement {
  const isOverSky = !isSolid && !isMenuOpen
  const backgroundClasses = isSolid && !isMenuOpen ? SOLID_BACKGROUND_CLASSES : ''
  const accentClasses = isOverSky ? OVER_SKY_ACCENT_CLASSES : ACCENT_CLASSES

  return (
    <div
      className={`fixed inset-x-0 top-0 z-[1100] flex items-center justify-between px-7 py-3.5 transition-colors ${backgroundClasses}`}
    >
      <span className="text-[17px] text-white day:text-ink">
        matheus<strong className={`transition-colors ${accentClasses}`}>posada</strong>
      </span>
      <div className="flex items-center gap-6">
        <ThemeToggle />
        <HamburgerButton isOpen={isMenuOpen} controlsId={MENU_ELEMENT_ID} onClick={onMenuToggle} />
      </div>
    </div>
  )
}
