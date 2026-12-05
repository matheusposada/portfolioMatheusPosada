import type { ReactElement } from 'react'
import { SECTION_IDS } from '../constants/sectionIds'
import { contactInfo, contactMessage } from '../data/portfolio'
import EmailButton from './EmailButton'
import Reveal from './Reveal'
import SectionContainer from './SectionContainer'
import SectionTitle from './SectionTitle'
import SkyLayers from './SkyLayers'
import SocialLinks from './SocialLinks'

const SLANTED_TOP_CLIP_PATH = '[clip-path:polygon(0_0,22%_5vw,100%_0,100%_100%,0_100%)]'
const CLOUD_SEED = 77

const NIGHT_SKY_CLASSES = 'bg-night'
const DAY_SKY_CLASSES = 'bg-linear-to-b from-sky-low-day to-horizon-day'

export default function Contact(): ReactElement {
  return (
    <section
      id={SECTION_IDS.contact}
      className={`relative z-40 -mt-[6vw] overflow-hidden text-white transition-colors duration-1000 motion-reduce:transition-none day:text-ink ${SLANTED_TOP_CLIP_PATH}`}
    >
      <SkyLayers nightClassName={NIGHT_SKY_CLASSES} dayClassName={DAY_SKY_CLASSES} cloudSeed={CLOUD_SEED} />

      <SectionContainer className="relative pt-36 pb-20 text-center">
        <SectionTitle label="Vamos conversar" title="Contato" isOnDark />

        <Reveal>
          <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-white/75 day:text-ink/80">{contactMessage}</p>
          <SocialLinks className="mt-9 mb-10 justify-center text-3xl" />
          <EmailButton email={contactInfo.email} />
        </Reveal>
      </SectionContainer>
    </section>
  )
}
