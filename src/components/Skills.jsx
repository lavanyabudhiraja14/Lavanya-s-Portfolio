import "./Skills.css";

import {
  FaReact,
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaNodeJs,
  
  FaGitAlt,
  FaFigma,
  FaGithub,
  FaJava,
} from "react-icons/fa";

import {
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiGooglecloud,
  SiCplusplus,
} from "react-icons/si";

const skillCategories = [
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <FaReact color="#61DAFB" /> },
        { name: "HTML5", icon: <FaHtml5 color="#E34F26" /> },
        { name: "CSS3", icon: <FaCss3Alt color="#1572B6" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss color="#38BDF8" /> },
      ],
    },
  
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <FaNodeJs color="#3C873A" /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb color="#47A248" /> },
        { name: "REST APIs", icon: "🔗" },
        { name: "JWT Authentication", icon: "🔐" },
      ],
    },
  
    {
      title: "Languages",
      skills: [
        { name: "C++", icon: <SiCplusplus color="#00599C" /> },
        { name: "JavaScript", icon: <FaJs color="#F7DF1E" /> },
        {name: "Java", icon: <FaJava color="#F7DF1E"/>},
      ],
    },

    {
      title: "UI / UX",
      skills: [
        { name: "Figma", icon: <FaFigma color="#F24E1E" /> },
        { name: "Canva", icon: "🎨" },
        { name: "Wireframing", icon: "✏️" },
        { name: "Prototyping", icon: "📱" },
      ],
    },
  
    {
      title: "Tools & APIs",
      skills: [
        { name: "Git", icon: <FaGitAlt color="#F1502F" /> },
        { name: "GitHub", icon: <FaGithub /> },
        { name: "VS Code", icon: "💻" },
        { name: "Postman", icon: "📮" },
        { name: "Vercel", icon: "▲" },
        { name: "Jupyter Notebook", icon: "📓" },
        { name: "Groq API", icon: "⚡" },
      ],
    },
  ];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">

      <h2 className="section-title">
        Tech Stack
      </h2>

      <p className="section-subtitle">
        Technologies and tools I enjoy building with.
      </p>

      <div className="skills-grid">

        {skillCategories.map((category) => (

          <div className="skill-card" key={category.title}>

            <h3>{category.title}</h3>

            <div className="skill-list">

              {category.skills.map((skill) => (

                <div className="skill-pill" key={skill.name}>

                  <span className="icon">
                    {skill.icon}
                  </span>

                  <span>{skill.name}</span>

                </div>

              ))}

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}