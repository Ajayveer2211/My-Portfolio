import React from 'react';
import './Hero.css';
import Ajay from '../../assets/Ajay.jpeg';
import Ajayveer_resume from '../../assets/Ajayveer_resume.pdf';

const Hero = () => {
  const handleConnect = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResume = () => {
    window.open(Ajayveer_resume, '_blank');
  };

  return (
    <section id='home'>
    <div className='hero'>
      <img src={Ajay} alt="Ajayveer Singh" className="hero-image" />
      <h1>Hi, I’m Ajayveer Singh 👋</h1>
      <p>
        I’m a Web Developer passionate about building modern, responsive, and user-friendly websites. 
        I turn ideas into seamless digital experiences using clean code, creative design, and the latest web technologies.
      </p>
      <div className="hero-action">
        <button className="hero-connect" onClick={handleConnect}>
          Connect with me
        </button>
        <button className="hero-resume" onClick={handleResume}>
          My Resume
        </button>
      </div>
    </div>
    </section>
  );
};

export default Hero;