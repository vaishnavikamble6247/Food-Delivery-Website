import React from 'react'
import './Footer.css'
import { assets } from '../../assets/assets'

const Footer = () => {
  return (
    <div className='footer' id='footer'>
      <div className="footer-content">
        <div className="footer-content-left">
            <img src={assets.logo} alt="" />
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. At neque eum suscipit placeat, odit maiores ullam unde doloribus provident enim, libero iure voluptatum reiciendis, velit illum iusto accusamus itaque? Aspernatur!
            Consectetur, consequatur animi doloribus, quo harum suscipit fuga odit, voluptates voluptatum accusamus modi error id? Dolorum ab laudantium voluptate sapiente rerum iste architecto consectetur dolorem unde vitae itaque, saepe cum?</p>
            <div className="footer-social-icons">
                <img src={assets.facebook_icon} alt="" />
                <img src={assets.twitter_icon} alt="" />
                <img src={assets.linkedin_icon} alt="" />
            </div>
        </div>
        <div className="footer-content-center">
            <h2>COMPANY</h2>
            <ul>
                <li>Home</li>
                <li>About Us</li>
                <li>Delivery</li>
                <li>Privacy policy</li>
            </ul>
        </div>
        <div className="footer-content-right">
            <h2>GET IN TOUCH</h2>
            <ul>
                <li>+1-212-456-7890</li>
                <li>contact@fooddel.com</li>
            </ul>
        </div>
        
      </div>
      <hr />
          <p className="footer-copyright">Copyright 2026 © Tomato.com -  All Rights Reserved.</p>

    </div>
  )
}

export default Footer
