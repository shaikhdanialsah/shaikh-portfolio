import { about } from '../../portfolio'
import Type from './Type'
import RevealSection from '../RevealSection'
import './About.css'

const About = () => {
  const { name, highlights } = about

  return (
    <RevealSection as='header' className='about center'>
      {name && (
        <h1 style={{textAlign:'center'}}>
          Hi, I am <span className='about__name'>{name}.</span>
        </h1>
      )}

      <div className='about__role'><Type /></div>
      {highlights?.length > 0 && (
        <ul className='about__highlights' aria-label='Profile highlights'>
          {highlights.map(point => <li key={point}>{point}</li>)}
        </ul>
      )}
    </RevealSection>
  )
}

export default About
