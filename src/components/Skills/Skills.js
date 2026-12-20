import uniqid from 'uniqid'
import { skills } from '../../portfolio'
import RevealSection from '../RevealSection'
import './Skills.css'

const Skills = () => {
  if (!skills.length) return null

  return (
    <RevealSection className='section skills' id='skills'>
      <div className='skilss_header'>
        <h2 className='section__title'>Skills</h2>
      </div>
      <ul className='skills__list'>
        {skills.map((skill) => (
          <li key={uniqid()} className='skills__list-item'>
            {skill}
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}

export default Skills
