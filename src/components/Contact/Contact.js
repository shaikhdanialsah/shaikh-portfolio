import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { about } from '../../portfolio'
import './Contact.css'
import RevealSection from '../RevealSection'

const Contact = () => {
  const { social } = about;

  return (
    <RevealSection id='connect' className='about center'>
        <h2 className='section__title'>Connect</h2>

        <div className='about__contact center'style={{fontWeight:'600'}}>
        Feel free to connect me at these platforms
      </div>

     <div className='about__contact center'>
        {social && (
            <>
              {social.github && (
                <a
                  href={social.github}
                  aria-label='github'
                  className='link--icon'
                  target='_blank'
                  rel='noreferrer'
                >
                  <FaGithub size={40} aria-hidden='true' />
                </a>
              )}

              {social.linkedin && (
                <a
                  href={social.linkedin}
                  aria-label='linkedin'
                  className='link--icon'
                  target='_blank'
                  rel='noreferrer'
                >
                  <FaLinkedin size={40} aria-hidden='true' />
                </a>
              )}
            </>
          )}
      </div>

     
    </RevealSection>
  )
}

export default Contact
