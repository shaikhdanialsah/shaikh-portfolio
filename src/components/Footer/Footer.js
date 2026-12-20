import { about } from '../../portfolio'
import './Footer.css'

const Footer = () => (
  <footer className='footer'>
    <p className='footer__credit'>
      &copy; {new Date().getFullYear()} &middot; Created by {about.name}
    </p>
  </footer>
)

export default Footer
