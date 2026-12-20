import { useContext, useRef, useState } from 'react'
import { MdBrightness2, MdClose, MdMenu, MdWbSunny } from 'react-icons/md'
import { ThemeContext } from '../../contexts/theme'
import { education, experience, projects, skills } from '../../portfolio'
import './Navbar.css'

const Navbar = () => {
  const [{ themeName, toggleTheme }] = useContext(ThemeContext)
  const [showNavList, setShowNavList] = useState(false)
  const menuButton = useRef(null)
  const sections = [
    experience.length > 0 && 'Experience',
    education.length > 0 && 'Education',
    skills.length > 0 && 'Skills',
    projects.length > 0 && 'Projects',
    'Connect',
  ].filter(Boolean)

  return (
    <nav className='center nav' aria-label='Portfolio sections'
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setShowNavList(false)
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && showNavList) {
          setShowNavList(false)
          menuButton.current.focus()
        }
      }}
    >
      
      <ul id='section-links' className={`nav__list${showNavList ? ' nav__list--open' : ''}`}>
        {sections.map(label => (
          <li className='nav__list-item' key={label}>
            <a href={`#${label.toLowerCase()}`} className='link link--nav'
              onClick={() => setShowNavList(false)}>
              {label}
            </a>
          </li>
        ))}
      </ul>

      <div className='theme-switch'>
        <input 
          type='checkbox' 
          id='theme-toggle' 
          className='theme-switch-input' 
          onChange={toggleTheme}
          checked={themeName === 'dark'} 
          aria-label='toggle theme'
        />
        <label 
          htmlFor='theme-toggle' 
          className='theme-switch-label'>
          <span className='theme-slider'></span>
        </label>
        {" "}
        {themeName === 'dark' ? <MdBrightness2 size={24} aria-hidden='true' /> : <MdWbSunny size={24} color='#ac292e' aria-hidden='true' />}
      </div>

      <button
        ref={menuButton}
        type='button'
        className='btn btn--icon nav__hamburger'
        aria-label='Section menu'
        aria-controls='section-links'
        aria-expanded={showNavList}
        onClick={() => setShowNavList(open => !open)}
      >
        {showNavList ? <MdClose size={24} aria-hidden='true' /> : <MdMenu size={24} aria-hidden='true' />}
      </button>

    </nav>
  )
}

export default Navbar
