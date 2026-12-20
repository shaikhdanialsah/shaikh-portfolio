import React, { useEffect, useState } from 'react'
import { MdArrowUpward } from 'react-icons/md'
import './ScrollToTop.css'

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const toggleVisibility = () =>
      window.pageYOffset > 500 ? setIsVisible(true) : setIsVisible(false)

    window.addEventListener('scroll', toggleVisibility)
    return () => window.removeEventListener('scroll', toggleVisibility)
  }, [])

  return isVisible ? (
    <div className='scroll-top'>
      <a href='#about' aria-label='top'>
        <MdArrowUpward size={35} aria-hidden='true' />
      </a>
    </div>
  ) : null
}

export default ScrollToTop
