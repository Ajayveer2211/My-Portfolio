import React from 'react'
import './About.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import Ajay from '../../assets/Ajay.jpeg'

const About = () => {
  return (
    <section id='about'>
    <div className='about'>
        <div className="about-title">
            <h1>About me</h1>
            <img src={theme_pattern} alt=""/>
        </div>
        <div className="about-section">
            <div className="about-left">
                <img src={Ajay} alt='Ajayveer Singh'/>
            </div>
            <div className="about-right">
                <div className="about-para">
                    <p>I’m Ajayveer Singh, a dedicated Web Developer with a strong passion for crafting interactive and visually appealing digital experiences. My focus is on creating responsive, high-performing websites that combine creativity and functionality.</p>
                    <p>I specialize in frontend development with tools like React, JavaScript, HTML, and CSS, and I’m always eager to explore new technologies to stay ahead in the fast-paced tech world.</p>
                    <p>For me, web development is more than just coding — it’s about solving problems, designing smooth user experiences, and bringing ideas to life on the internet.</p>
                </div>
               
            </div>
        </div>
        <div className="about-achievements">
            <div className="about-achievement">
                <h1>10+</h1>
                <p>Projects Completed</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>2+</h1>
                <p>Internship Completed</p>
            </div>
            <hr/>
            <div className="about-achievement">
                <h1>10+</h1>
                <p>Workshops Attended</p>
            </div>
        </div>
    </div>
    </section>
  )
}

export default About