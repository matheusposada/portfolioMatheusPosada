import type { IconType } from 'react-icons'
import { BsBoxArrowUpRight, BsGithub, BsPlayCircle } from 'react-icons/bs'
import type { LinkKind } from '../data/portfolio'

export interface LinkKindIcon {
  Icon: IconType
  label: string
}

export const LINK_KIND_ICONS: Record<LinkKind, LinkKindIcon> = {
  github: { Icon: BsGithub, label: 'Ver código no GitHub' },
  site: { Icon: BsBoxArrowUpRight, label: 'Visitar site' },
  play: { Icon: BsPlayCircle, label: 'Jogar' },
}
