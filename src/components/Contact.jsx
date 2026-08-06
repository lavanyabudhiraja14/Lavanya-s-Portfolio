import "./Contact.css";
import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="contact-section">

      <h2>Let's Connect</h2>

      <p>
        Whether it's a project, research collaboration,
        internship opportunity, or simply a conversation
        about technology, I'd love to hear from you.
      </p>

      <a
        href="mailto:lavanyabudhiraja14@gmail.com"
        className="email-btn"
      >
        <FaEnvelope />
        Email Me
      </a>

      <div className="social-links">

        <a
          href="https://github.com/lavanyabudhiraja14"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
          <span>GitHub</span>
        </a>

        <a
          href="https://www.linkedin.com/in/lavanya-budhiraja-84994431a/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
          <span>LinkedIn</span>
        </a>

        

      </div>

      <div className="footer">

<div className="footer-divider"></div>



<h3 className="footer-love">
  Built with React and ❤️ by Lavanya Budhiraja
</h3>

<p className="copyright">
  © All Rights Reserved.
</p>

</div>

    </section>
  );
}