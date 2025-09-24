import React from "react";
import "./Projects.css";
import portfolio from "../../assets/portfolio.png";
import Project2 from "../../assets/project2.png";
import Project3 from "../../assets/Project3.png";
const projects = [
  {
    title: "Portfolio Website",
    description:
      "A personal portfolio website to showcase my skills, projects, and experience. Fully responsive with smooth animations.",
    image: portfolio,// replace with your image path
    technologies: ["React", "CSS", "Framer Motion"],
  },
  {
    title: "Online Based Test Application",
    description:
      "An Online-Based Test Application built with the MERN stack (MongoDB, Express, React, Node.js) that allows users to take, create, and manage tests seamlessly. It features real-time results, secure authentication, and a responsive interface for both students and administrators.",
    image: Project2,
    technologies: ["React", "Node.js", "Express", "MongoDB","Axios","JWT","Nodemon"],
  },
  {
    title: "Task Msanager",
    description:
      "A Task Manager application built with the MERN stack (MongoDB, Express, React, Node.js) that allows users to create, update, delete, and track tasks efficiently. It features user authentication, real-time task management, and a responsive interface for both desktop and mobile.",
    image: Project3,
    technologies: ["React", "Firebase", "Node.js","Tailwind CSS","Express.js","JWT","AI Chatbot"],
  },
];

const Projects = () => {
  return (
    <section id="projects">
    <section className="projects-section">
      <h2 className="projects-title">
        Featured <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image">
              <img src={project.image} alt={project.title} />
            </div>
            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-stack">
                {project.technologies.map((tech, i) => (
                  <span key={i} className="tech-tag">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
    </section>
  );
};

export default Projects;
