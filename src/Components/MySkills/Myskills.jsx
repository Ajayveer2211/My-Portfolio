import React, { useState } from "react";
import { motion } from "framer-motion";
import "./Myskills.css";
import { section } from "framer-motion/client";

const skillsData = [
  { name: "HTML/CSS", level: 90, category: "Frontend" },
  { name: "JavaScript", level: 80, category: "Frontend" },
  { name: "React", level: 50, category: "Frontend" },
  { name: "TypeScript", level: 55, category: "Frontend" },
  { name: "Tailwind CSS", level: 50, category: "Frontend" },
  { name: "Node.js", level: 80, category: "Backend" },
  { name: "Express", level: 75, category: "Backend" },
  { name: "MongoDB", level: 70, category: "Backend" },
  { name: "My SQL", level: 70, category: "Backend" },
  { name: "Git/GitHub", level: 70, category: "Tools" },
  { name: "Vs Code", level: 80, category: "Tools" },
  { name: "Figma", level: 50, category: "Tools" },
];

const categories = ["All", "Frontend", "Backend", "Tools"];

const Myskills = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredSkills =
    selectedCategory === "All"
      ? skillsData
      : skillsData.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills">
    <section className="skills-section">
      <h2 className="skills-title">
        My <span>Skills</span>
      </h2>

      {/* Category Filters */}
      <div className="skills-filters">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Skills Grid */}
      <div className="skills-grid">
        {filteredSkills.map((skill, index) => (
          <motion.div
            className="skill-card"
            key={skill.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.02, duration: 0.5 }}
            whileHover={{
              scale: 1.05,
              y: -8,
              boxShadow: "0px 12px 30px rgba(255, 105, 180, 0.4)",
            }}
          >
            <h3>{skill.name}</h3>
            <div className="progress-bar">
              <motion.div
                className="progress-fill"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 1 }}
              ></motion.div>
            </div>
            <span className="skill-level">{skill.level}%</span>
          </motion.div>
        ))}
      </div>
    </section>
    </section>
  );
};

export default Myskills;
