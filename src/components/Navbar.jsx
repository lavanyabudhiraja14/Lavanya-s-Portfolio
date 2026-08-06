import "./Navbar.css";

export default function Navbar() {
  const date = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const scrollTo = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="navbar">
      <nav>

        <button onClick={() => scrollTo("about")}>
          About
        </button>

        <button onClick={() => scrollTo("projects")}>
          Projects
        </button>

        <button onClick={() => scrollTo("skills")}>
          Skills
        </button>


        <button onClick={() => scrollTo("contact")}>
          Contact
        </button>

        <span className="date">{date}</span>

      </nav>
    </header>
  );
}