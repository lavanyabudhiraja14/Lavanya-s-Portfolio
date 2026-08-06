import "./ResumeModal.css";

export default function ResumeModal({ closeModal }) {
  return (
    <div className="modal-overlay">

      <div className="resume-modal">

        <h2>Resume Unavailable</h2>

        <p>
          I've removed my resume from my portfolio
          due to privacy concerns.
        </p>

        <p>
          Feel free to connect with me on LinkedIn
          or email me if you'd like to know more.
        </p>

        <button onClick={closeModal}>
          Close
        </button>

      </div>

    </div>
  );
}