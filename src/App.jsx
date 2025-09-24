import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import About from './Components/About/About'
import Myskills from './Components/MySkills/Myskills'
import Projects from './Components/Myprojects/Projects'
import Contact from './Components/Contactme/Contact'
import ContactForm from './Components/Contactme/ContactForm'
import Footer from './Components/Footer/Footer'
import ThemeToggle from './Components/ThemeToggle/ThemeToggle'
import { ThemeProvider } from './Components/ThemeContext/ThemeContext'

const App = () => {
  return (
    <ThemeProvider>
    <div>
      <Navbar />
      <Hero/>
      <About/>
      <Myskills/>
      <Projects/>
      
      <ContactForm/>
      <Contact/>
      
      

    </div>
    </ThemeProvider>
  )
}

export default App