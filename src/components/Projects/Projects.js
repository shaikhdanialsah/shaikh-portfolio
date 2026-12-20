import uniqid from 'uniqid'
import { projects } from '../../portfolio'
import ProjectContainer from '../ProjectContainer/ProjectContainer'
import RevealSection from '../RevealSection'
import './Projects.css'

const Projects = () => {
  if (!projects.length) return null

  return (
    <RevealSection id='projects' className='section projects'>
      <h2 className='section__title'>Personal Projects</h2>

      <div className='projects__grid'>
        {projects.map((project) => (
          <ProjectContainer key={uniqid()} project={project} />
        ))}
      </div>
    </RevealSection>
  )
}

export default Projects
