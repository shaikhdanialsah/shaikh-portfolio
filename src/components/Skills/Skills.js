import { skills } from '../../portfolio'
import RevealSection from '../RevealSection'
import '../Experience/Experience.css'
import './Skills.css'

const Skills = () => {
  if (!skills.length) return null

  return (
    <RevealSection className='section skills' id='skills'>
      <h2 className='section__title'>Skills</h2>
      <ul className='experience__list'>
        {skills.map(({ skill, icon }) => (
          <li key={skill} className='experience__item'>
            <div className='experience__logo' aria-hidden='true'><span>{icon}</span></div>
            <h3 className='experience__role'>{skill}</h3>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}

export default Skills
