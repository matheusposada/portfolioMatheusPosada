import type { ReactElement, ReactNode } from 'react'
import { BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES, type ButtonVariant } from '../constants/buttonStyles'

interface ButtonLinkProps {
  href: string
  variant: ButtonVariant
  isDownload?: boolean
  isExternal?: boolean
  children: ReactNode
}

export default function ButtonLink({
  href,
  variant,
  isDownload = false,
  isExternal = false,
  children,
}: ButtonLinkProps): ReactElement {
  return (
    <a
      href={href}
      download={isDownload || undefined}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      className={`${BUTTON_BASE_CLASSES} ${BUTTON_VARIANT_CLASSES[variant]}`}
    >
      {children}
    </a>
  )
}
