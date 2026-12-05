import type { ReactElement } from 'react'
import { SECTION_IDS } from '../constants/sectionIds'
import { featuredProject, projects } from '../data/portfolio'
import FeaturedProjectCard from './FeaturedProjectCard'
import ProjectCard from './ProjectCard'
import Reveal from './Reveal'
import SectionContainer from './SectionContainer'
import SectionTitle from './SectionTitle'

export default function Projects(): ReactElement {
  return (
    <section id={SECTION_IDS.projects} className="relative z-20 -mt-[8vw] bg-linear-to-bl from-[#efeee8] to-paper pt-[4vw]">
      <SectionContainer className="pt-32 pb-36 md:pt-36">
        <SectionTitle label="O que construí" title="Projetos" />

        <Reveal className="mb-10">
          <FeaturedProjectCard project={featuredProject} />
        </Reveal>

        <Reveal>
          <ul className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-5">
            {projects.map((project) => (
              <li key={project.title}>
                <ProjectCard project={project} />
              </li>
            ))}
          </ul>
        </Reveal>
      </SectionContainer>
    </section>
  )
}
