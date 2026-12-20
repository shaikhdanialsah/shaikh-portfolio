import GitHubIcon from '@mui/icons-material/GitHub';
import  LinkedInIcon from '@mui/icons-material/LinkedIn';
import { about } from '../../portfolio'
import './Contact.css'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import RevealSection from '../RevealSection'

const Contact = () => {
  const { name, role, resume, social, contact } = about;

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
                >
                  <GitHubIcon style={{fontSize:'40px'}}/>
                </a>
              )}

              {social.linkedin && (
                <a
                  href={social.linkedin}
                  aria-label='linkedin'
                  className='link--icon'
                  target='_blank'
                >
                  <LinkedInIcon style={{fontSize:'40px'}}/>
                </a>
              )}
            </>
          )}
      </div>

     
    </RevealSection>
  )
}

export default Contact
