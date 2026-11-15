
import "./Projects.css";

import striveHome from "../assets/projects/strive-home.png";
import strive1 from "../assets/projects/strive1.png";
import strive2 from "../assets/projects/strive2.png";

import tailorHome from "../assets/projects/tailor-home.png";
import tailor1 from "../assets/projects/tailor1.png";
import tailor2 from "../assets/projects/tailor2.png";

import resumefithome from "../assets/projects/resumefithome.png";
import resumefit1 from "../assets/projects/resumefit1.png";
import resumefit2 from "../assets/projects/resumefit2.png";

import nihongo1 from "../assets/projects/nihongo1.png";
import nihongo2 from "../assets/projects/nihongo2.png";
import nihongo3 from "../assets/projects/nihongo3.png";

import { FaGithub } from "react-icons/fa";
import { FiExternalLink } from "react-icons/fi";

const projects = [
  {
    title: "STRIVE",
    browser: "strive-liard.vercel.app",
    images: [striveHome, strive1, strive2],
    description:
      "STRIVE is a gamified productivity tracker where completing daily tasks helps grow a personalized island. Alongside task management, it tracks coding progress, LeetCode statistics, streaks and personal goals to make productivity more engaging and rewarding.",
    features: [
      "🌴 Island Growth",
      "✅ Daily Tasks",
      "📊 Coding Progress",
      "🔥 Streak Tracking",
      "💻 LeetCode Stats",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT", "Groq AI"],
    github: "https://github.com/lavanyabudhiraja14/Strive",
    demo: "https://strive-liard.vercel.app/",
  },
  {
    title: "TailorBuddy",
    browser: "tailor-buddy-olive.vercel.app",
    images: [tailorHome, tailor1, tailor2],
    description:
      "TailorBuddy is a full-stack tailoring platform that enables users to discover tailors, explore outfit styles, save body measurements and place tailoring orders through a seamless online experience.",
    features: [
      "📏 Measurements",
      "👗 Outfit Styles",
      "📅 Appointment Booking",
      "🧵 Tailor Profiles",
      "🛍️ Order Management",
    ],
    tech: ["React", "Node.js", "Express", "MongoDB", "REST API"],
    github: "https://github.com/lavanyabudhiraja14/tailor-buddy",
    demo: "https://tailor-buddy-olive.vercel.app/",
  },
  {
    title: "ResumeFit AI",
    browser: "resume-fit-ai.vercel.app",
    images: [resumefithome, resumefit1, resumefit2],
    description:
      "ResumeFit AI is an explainable resume-job matching platform that analyzes a resume against a job description. It identifies matching skills, highlights missing requirements, provides matching insights and recommends learning resources.",
    features: [
      "📄 Resume Analysis",
      "🎯 Match Percentage",
      "🔍 Skill Gap Detection",
      "📚 Learning Recommendations",
      "🧠 Explainable Matching",
    ],
    tech: [
      "Python",
      "FastAPI",
      "NLP",
      "Sentence Transformers",
      "React",
    ],
    github: "https://github.com/lavanyabudhiraja14/ResumeFit-AI",
    demo: "https://resume-fit-ai.vercel.app/",
  },
  {
    title: "Nihongo Seekho",
    browser: "Japanese learning · Hindi interface",
    images: [nihongo1, nihongo2, nihongo3],
    description:
      "Nihongo Seekho is a mobile-first Japanese learning platform designed for Hindi speakers. It makes Japanese easier to learn through Hindi explanations, structured lessons and a focused JLPT N5 learning journey.",
    features: [
      "🇯🇵 Japanese Learning",
      "🇮🇳 Hindi Explanations",
      "あ Hiragana & Katakana",
      "📖 JLPT N5 Lessons",
      "📈 Learning Progress",
    ],
    tech: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Python",
      "FastAPI",
    ],
    github: "https://github.com/lavanyabudhiraja14/nihongoinhindi",
    demo: "https://nihongoinhindi.vercel.app/",
  },
];

function ProjectPreview({ project }) {
  return (
    <div className="project-gallery">
      <img
        src={project.images[0]}
        alt={`${project.title} homepage`}
        className="main-image"
      />

      <img
        src={project.images[1]}
        alt={`${project.title} second screenshot`}
        className="small-image left"
      />

      <img
        src={project.images[2]}
        alt={`${project.title} third screenshot`}
        className="small-image right"
      />
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <h2 className="projects-title">Featured Projects</h2>

      <p className="projects-subtitle">
        A collection of applications built with a focus on
        design, functionality and real-world problem solving.
      </p>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="browser">
              <div className="browser-top">
                <div className="browser-dots">
                  <span className="red" />
                  <span className="yellow" />
                  <span className="green" />
                </div>

                <div className="browser-url">
                  {project.browser}
                </div>
              </div>

              <ProjectPreview project={project} />
            </div>

            <div className="project-content">
              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="feature-tags">
                {project.features.map((feature) => (
                  <span key={feature}>{feature}</span>
                ))}
              </div>

              <div className="tech-tags">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-links">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  <FaGithub /> View Code
                </a>

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <FiExternalLink /> Live Demo
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
