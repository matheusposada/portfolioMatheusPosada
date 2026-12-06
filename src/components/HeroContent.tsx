import type { ReactElement } from 'react'
import { BsDownload } from 'react-icons/bs'
import { contactInfo } from '../data/portfolio'
import ButtonLink from './ButtonLink'
import { SECTION_IDS } from '../constants/sectionIds'

const PROFILE_PHOTO_SRC = '/imagens/matheus.webp'
const PROFILE_PHOTO_SIZE_PX = 120

export default function HeroContent(): ReactElement {
  return (
    <div className="relative z-10 animate-rise px-6 pt-24 pb-[20vh] text-white transition-colors duration-1000 motion-reduce:animate-none motion-reduce:transition-none day:text-ink">
      <img
        src={PROFILE_PHOTO_SRC}
        alt="Foto de Matheus Posada"
        width={PROFILE_PHOTO_SIZE_PX}
        height={PROFILE_PHOTO_SIZE_PX}
        className="mx-auto mb-5 h-30 w-30 rounded-full border-2 border-gold object-cover shadow-[0_0_40px_rgba(240,192,96,.3)]"
      />
      <h1 className="font-display text-[clamp(40px,7vw,76px)] leading-[1.1] font-medium italic">
        <span className="block">Eu construo</span>
        <span className="block md:ml-[.6em]">sistemas com</span>
        <span className="block">
          Java <span className="text-gold day:text-gold-day">&amp;</span> React.
        </span>
      </h1>
      <p className="mt-4 mb-6 text-[13px] tracking-[.14em] text-white/70 uppercase day:text-ink/70">
        Desenvolvimento Full Stack · <span className="whitespace-nowrap">Java &amp; React</span>
      </p>
      <div className="flex flex-wrap justify-center gap-3.5">
        <ButtonLink href={`#${SECTION_IDS.projects}`} variant="sky">
          meus projetos
        </ButtonLink>
        <ButtonLink href={contactInfo.resumePath} variant="skySolid" isDownload>
          <BsDownload /> currículo
        </ButtonLink>
      </div>
    </div>
  )
}
