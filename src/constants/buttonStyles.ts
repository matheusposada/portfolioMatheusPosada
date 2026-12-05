export type ButtonVariant = 'outline' | 'solid' | 'ink' | 'sky' | 'skySolid'

export const BUTTON_BASE_CLASSES =
  'inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[.12em] uppercase transition'

export const BUTTON_VARIANT_CLASSES: Record<ButtonVariant, string> = {
  outline: 'border border-white hover:-translate-y-0.5 hover:border-gold hover:text-gold',
  solid: 'border border-gold bg-gold font-bold text-night hover:bg-transparent hover:text-gold',
  ink: 'border border-ink text-ink hover:-translate-y-0.5 hover:border-gold-ink hover:text-gold-ink',
  sky: 'border border-white hover:-translate-y-0.5 hover:border-gold hover:text-gold day:border-ink day:hover:border-gold-day day:hover:text-gold-day',
  skySolid:
    'border border-gold bg-gold font-bold text-night hover:bg-transparent hover:text-gold day:hover:border-gold-day day:hover:text-gold-day',
}
