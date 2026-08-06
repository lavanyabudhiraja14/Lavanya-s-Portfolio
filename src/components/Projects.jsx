import "./Projects.css";

import striveHome from "../assets/projects/strive-home.png";
import strive1 from "../assets/projects/strive1.png";
import strive2 from "../assets/projects/strive2.png";

import tailorHome from "../assets/projects/tailor-home.png";
import tailor1 from "../assets/projects/tailor1.png";
import tailor2 from "../assets/projects/tailor2.png";

import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "STRIVE",

    browser: "https://strive.app",

    images: [
      striveHome,
      strive1,
      strive2,
    ],

    description:
      "STRIVE is a gamified productivity tracker where completing daily tasks helps grow a personalized island. Alongside task management, it tracks coding progress, LeetCode statistics, streaks and personal goals to make productivity more engaging and rewarding.",

    features: [
      "🌴 Island Growth",
      "✅ Daily Tasks",
      "📊 Coding Progress",
      "🔥 Streak Tracking",
      "💻 LeetCode Stats",
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Groq AI",
    ],

    github: "https://github.com/lavanyabudhiraja14/Strive",
    demo: "https://strive-liard.vercel.app/",
  },

  {
    title: "TailorBuddy",

    browser: "https://tailorbuddy.app",

    images: [
      tailorHome,
      tailor1,
      tailor2,
    ],

    description:
      "TailorBuddy is a full-stack tailoring platform that enables users to discover tailors, explore outfit styles, save body measurements and place tailoring orders through a seamless online experience.",

    features: [
      "📏 Measurements",
      "👗 Outfit Styles",
      "📅 Appointment Booking",
      "🧵 Tailor Profiles",
      "🛍️ Order Management",
    ],

    tech: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "REST API",
    ],

    github: "https://github.com/lavanyabudhiraja14/tailor-buddy",
    demo: "https://tailor-buddy-olive.vercel.app/",

    
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="projects-section"
    >
      <h2 className="projects-title">
        Featured Projects
      </h2>

      <p className="projects-subtitle">
        A collection of applications built with a focus on
        design, functionality and real-world problem solving.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div
            className="project-card"
            key={project.title}
          >
            {/* Browser */}

            <div className="browser">
              <div className="browser-top">
                <div className="browser-dots">
                  <span className="red"></span>
                  <span className="yellow"></span>
                  <span className="green"></span>
                </div>

                <div className="browser-url">
                  {project.browser}
                </div>
              </div>

              {/* Images */}

              <div className="project-gallery">
                <img
                  src={project.images[0]}
                  alt=""
                  className="main-image"
                />

                <img
                  src={project.images[1]}
                  alt=""
                  className="small-image left"
                />

                <img
                  src={project.images[2]}
                  alt=""
                  className="small-image right"
                />
              </div>
            </div>

            {/* Content */}

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="feature-tags">
                {project.features.map((feature) => (
                  <span key={feature}>
                    {feature}
                  </span>
                ))}
              </div>

              <div className="tech-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>
                    {tech}
                  </span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub />
                  View Code
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FiExternalLink />
                  Live Demo
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}