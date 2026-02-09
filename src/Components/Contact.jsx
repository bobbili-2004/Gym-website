import React from 'react'
import "./styles/Contact.css"

const Contact = () => {
  return (
    <section className='contact'>
      <div className='contact-overlay' id='contact'>
        <h2>Contact <span>MR Builder !</span></h2>
        <p>Have Questions or Want to Join? let's get in Touch</p>
        <form className='Contact-form'>
          <div className='input-group'>
            <input type="text" placeholder='Enter you name' required />
            <input type="email" placeholder='Enter you Email' required />
          </div>
          <textarea required placeholder='Your Message'></textarea>
          <button type='submit' className='contact-btn'>Send Message</button>
        </form>  
      </div>
    </section>
  )
}

export default Contact
