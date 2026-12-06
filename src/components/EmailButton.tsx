import { useId, useState, type ReactElement } from 'react'
import { BsEnvelope } from 'react-icons/bs'
import { BUTTON_BASE_CLASSES, BUTTON_VARIANT_CLASSES } from '../constants/buttonStyles'
import { useTimedFlag } from '../hooks/useTimedFlag'
import { copyTextToClipboard } from '../utils/copyTextToClipboard'

interface EmailButtonProps {
  email: string
}

const COPIED_NOTICE_DURATION_MS = 2500

export default function EmailButton({ email }: EmailButtonProps): ReactElement {
  const [isEmailVisible, setIsEmailVisible] = useState<boolean>(false)
  const { isActive: isCopiedNoticeVisible, activate: showCopiedNotice } = useTimedFlag(COPIED_NOTICE_DURATION_MS)
  const emailElementId = useId()

  const handleClick = async (): Promise<void> => {
    const willShowEmail = !isEmailVisible
    setIsEmailVisible(willShowEmail)
    if (!willShowEmail) return

    const isCopied = await copyTextToClipboard(email)
    if (isCopied) showCopiedNotice()
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        aria-expanded={isEmailVisible}
        aria-controls={emailElementId}
        onClick={handleClick}
        className={`${BUTTON_BASE_CLASSES} ${BUTTON_VARIANT_CLASSES.skySolid} cursor-pointer`}
      >
        <BsEnvelope /> {isEmailVisible ? 'ocultar e-mail' : 'mostrar e-mail'}
      </button>
      <p id={emailElementId} hidden={!isEmailVisible} className="text-lg">
        <a
          href={`mailto:${email}`}
          className="border-b border-gold/50 transition hover:text-gold day:border-gold-day/50 day:hover:text-gold-day"
        >
          {email}
        </a>
      </p>
      <p aria-live="polite" className="h-5 text-sm text-gold day:text-gold-day">
        {isCopiedNoticeVisible ? 'E-mail copiado para a área de transferência!' : ''}
      </p>
    </div>
  )
}
