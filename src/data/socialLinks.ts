import { BsGithub, BsLinkedin, BsWhatsapp } from 'react-icons/bs'
import { contactInfo, type SocialLink } from './portfolio'

export const socialLinks: SocialLink[] = [
  { label: 'WhatsApp', href: contactInfo.whatsappUrl, Icon: BsWhatsapp },
  { label: 'LinkedIn', href: contactInfo.linkedinUrl, Icon: BsLinkedin },
  { label: 'GitHub', href: contactInfo.githubUrl, Icon: BsGithub },
]
