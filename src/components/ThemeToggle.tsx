import type { ReactElement } from 'react'
import { BsMoonStarsFill, BsSunFill } from 'react-icons/bs'
import { useTheme } from '../hooks/useTheme'

export default function ThemeToggle(): ReactElement {
  const { theme, toggleTheme } = useTheme()
  const isDay = theme === 'day'
  const label = isDay ? 'Mudar para o tema noturno' : 'Mudar para o tema diurno'

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      className="cursor-pointer text-xl text-white transition hover:rotate-12 hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold motion-reduce:hover:rotate-0 day:text-ink day:hover:text-gold-day"
    >
      {isDay ? <BsMoonStarsFill /> : <BsSunFill />}
    </button>
  )
}
