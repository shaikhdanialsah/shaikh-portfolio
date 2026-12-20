import { experience } from '../../portfolio'
import RevealSection from '../RevealSection'
import './Experience.css'

const Experience = () => {
  if (!experience.length) return null

  return (
    <RevealSection id='experience' className='section experience'>
      <h2 className='section__title'>Experience</h2>

      <ul className='experience__list'>
        {experience.map(({ role, company, start, end, logo }) => (
          <li key={`${company}-${role}`} className='experience__item'>
            <div className='experience__logo'>
              {logo ? (
                <img src={logo} alt={`${company} logo`} />
              ) : (
                <span aria-hidden='true'>{company.charAt(0)}</span>
              )}
            </div>

            <div className='experience__info'>
              <h3 className='experience__role'>{role}</h3>
              <p className='experience__company'>{company}</p>
            </div>

            <p className='experience__period'>
              {start} &ndash; {end}
            </p>
          </li>
        ))}
      </ul>
    </RevealSection>
  )
}

export default Experience
