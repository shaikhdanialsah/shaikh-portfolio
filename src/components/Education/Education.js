import { MdOutlineSchool } from 'react-icons/md'
import { education } from '../../portfolio'
import RevealSection from '../RevealSection'
import '../Experience/Experience.css'

const Education = () => {
  if (!education.length) return null

  return (
    <RevealSection id='education' className='section'>
      <h2 className='section__title'>Education</h2>
      <ul className='experience__list'>
        {education.map(({ program, institution, period, cgpa }) => (
          <li key={`${institution}-${program}`} className='experience__item'>
            <div className='experience__logo'><span><MdOutlineSchool size={24} aria-hidden='true' /></span></div>
            <div>
              <h3 className='experience__role'>{program}</h3>
              {institution && <p className='experience__company'>{institution}</p>}
              <p>CGPA: {cgpa}</p>
            </div>
            {period && <p className='experience__period'>{period}</p>}
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}

export default Education
