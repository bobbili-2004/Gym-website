import React from 'react'
import "./styles/Hero.css"
const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-overlay'>
        <div className='hero-content'>
          <h1 className='hero-title' id='hero'>TRANSFORM YOUR <span>BODY</span> & MIND</h1>
          <p className='hero-subtitle'>Unleash you inner Strength with  - Where Passion Meets Power</p>
          <div className='hero-buttons'>
            <button  className='btn-primary'>Join Now</button>
            <button className='btn-secondary'>Explore Programs</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
