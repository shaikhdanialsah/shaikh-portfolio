import { projects } from '../../portfolio'
import ProjectContainer from '../ProjectContainer/ProjectContainer'
import RevealSection from '../RevealSection'
import '../Experience/Experience.css'
import './Projects.css'

const Projects = () => {
  if (!projects.length) return null

  return (
    <RevealSection id='projects' className='section projects'>
      <h2 className='section__title'>Projects</h2>
      <ul className='experience__list'>
        {projects.map((project) => (
          <ProjectContainer key={project.name} project={project} />
        ))}
      </ul>
    </RevealSection>
  )
}

export default Projects
