import React, { useState } from 'react';
import { useTheme } from '../ThemeContext/ThemeContext';
import './Navbar.css';

const Navbar = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { isDarkMode, toggleTheme } = useTheme();

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="logo">MY PORTFOLIO</div>
        
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
          
          {/* Theme Toggle Button */}
          <li>
            <button className="theme-toggle" onClick={toggleTheme} style={{
              background: 'var(--button-bg)',
              color: 'var(--button-text)',
              border: 'none',
              borderRadius: '50%',
              width: '25px',
              height: '25px',
              cursor: 'pointer',
              marginLeft: '15px'
            }}>
              {isDarkMode ? '☀️' : '🌙'}
            </button>
          </li>
        </ul>
        
        
        
        <div className="hamburger" onClick={toggleSidebar}>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      </nav>

      {/* Sidebar */}
      <div className={`sidebar ${isSidebarOpen ? 'active' : ''}`}>
        <div className="sidebar-content">
          <div className="sidebar-header">
            <div className="sidebar-logo">YourName</div>
            <div className="sidebar-close" onClick={closeSidebar}>×</div>
          </div>
          
          <ul className="sidebar-menu">
            <li onClick={closeSidebar}><a href="#home">Home</a></li>
            <li onClick={closeSidebar}><a href="#about">About</a></li>
            <li onClick={closeSidebar}><a href="#skills">Skills</a></li>
            <li onClick={closeSidebar}><a href="#projects">Projects</a></li>
            <li onClick={closeSidebar}><a href="#contact">Contact</a></li>
            
            {/* Theme Toggle in Sidebar */}
            <li onClick={toggleTheme}>
              {isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            </li>
          </ul>
          
          
        </div>
      </div>
      
      {/* Overlay */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'active' : ''}`} 
        onClick={closeSidebar}
      ></div>
    </>
  );
};

export default Navbar;