import React from 'react'
import "../style/Footer.css"
import { BiRightArrowAlt } from 'react-icons/bi'
import { FaFacebookSquare, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { BsTwitterX } from 'react-icons/bs'

const Footer = () => {
  return (
    <div className='mainFooter'>
       <div className='firtFooter'>
        <h1>Contact Us</h1>
        <div className='arrowIcon'><BiRightArrowAlt /></div>
       </div>
       <div className='secondFooter'>
        <div className="secondFooterFirst">
          <img src="https://res.cloudinary.com/dhd5do52g/image/upload/v1743596947/image_jcricc.png" alt="footerProfile" />
        </div>
        <div className="secondFooterSecond">
          <p>Home</p>
          <p>Services</p>
          <p>Why Company</p>
          <p>Blog</p>
        </div>
        <div className="secondFooterThird">
          <p>Company</p>
          <p>Stats</p>
          <p>Contact Us</p>
          <p>Our App</p>
        </div>
        <div className="secondFooterFour">
          <p>Our Services</p>
          <p>General Services</p>
          <p>Technical Services</p>
          <p>Soft Services</p>
        </div>
        <div className="secondFooterFive">
          <p>Business Empowerment</p>
          <p>Banks</p>
          <p>Manufacturers</p>
          <p>Hospitals</p>
        </div>
        <div className="secondFooterSix">
        <h4>Follow Us</h4>
          <div className="Fsocial-links">
            <a href="#"><div className='icon'><FaLinkedin /></div></a>
            <a href="#"><div className='icon'><FaFacebookSquare /></div></a>
            <a href="#"><div className='icon'><FaInstagram /></div></a>
            <a href="#"><div className='icon'><BsTwitterX /></div></a>
          </div>
        </div>
       </div>
       <div className='footer-bottom'>
       <p>&copy; {new Date().getFullYear()} F Standard. All rights reserved.</p>
       </div>
    </div>
  )
}

export default Footer