import "./IntroCard.css";

export default function IntroCard() {
  const scrollToProjects = () => {
    const section = document.getElementById("projects");

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="intro-card">

      <p className="intro-small">
        HELLO THERE ✿
      </p>

      <h1>
         I am
        <br />
        Lavanya Budhiraja.
      </h1>

      <p className="intro-text">
      
  I'm a <strong>third-year Computer Science student</strong> at{" "}
  <strong>Bennett University</strong> passionate about
  <strong> Full Stack Development</strong>,
  <strong> UI/UX Design</strong>,
  <strong> Data Structures & Algorithms</strong>, and
  <strong> Competitive Programming</strong>. I enjoy building clean,
  user-focused digital experiences while strengthening my problem-solving
  skills through DSA and competitive programming.
</p>

      <p className="intro-text second">
  I'm currently expanding my knowledge in{" "}
  <strong>Artificial Intelligence</strong> and{" "}
  <strong>Cloud Computing</strong>, with a strong focus on learning through
  hands-on projects. Beyond academics, I'm learning{" "}
  <strong>Japanese</strong> and hoping to watch anime and J-dramas without
  needing subtitles one day. I also enjoy chess and taekwondo, both of which
  keep challenging me in different ways.
</p>



    

      </div>

   
  );
}