import type { ReactElement } from 'react'

export default function Footer(): ReactElement {
  const currentYear: number = new Date().getFullYear()

  return (
    <footer className="border-t border-white/10 bg-night px-5 py-8 text-center text-xs tracking-wide text-white/50 transition-colors duration-1000 motion-reduce:transition-none day:bg-forest-near-day day:text-white/70">
      <p>© {currentYear} Matheus Posada. Obrigado pela visita!</p>
    </footer>
  )
}
