import { FaGithub } from 'react-icons/fa'
import { MdLaunch } from 'react-icons/md'
import './ProjectContainer.css'

const ProjectContainer = ({ project }) => (
  <li className='experience__item project'>
    <h3 className='experience__role'>{project.name}</h3>
    <p className='experience__company'>Category: {project.category}</p>

    <p className='project__description'>{project.description}</p>
    {project.stack && (
      <ul className='project__stack'>
        {project.stack.map((item) => (
          <li key={item} className='project__stack-item'>
            {item}
          </li>
        ))}
      </ul>
    )}

    {project.sourceCode && (
      <a
        href={project.sourceCode}
        aria-label='source code'
        className='link link--icon'
      >
        <FaGithub size={24} aria-hidden='true' />
      </a>
    )}

    {project.livePreview && (
      <a
        href={project.livePreview}
        aria-label='live preview'
        className='link link--icon'
      >
        <MdLaunch size={24} aria-hidden='true' />
      </a>
    )}
  </li>
)

export default ProjectContainer
