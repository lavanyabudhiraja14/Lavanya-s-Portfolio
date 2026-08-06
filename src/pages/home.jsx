import "./Home.css";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Skills from "../components/Skills";
import Projects from "../components/Projects";
import CatchStar from "../components/game/CatchStar";
import Contact from "../components/Contact";
export default function Home() {
  return (
    <div className="home">

      <section id="about">
        <Navbar />
        <Hero />
      </section>

      <Skills />

      <Projects/>

      <CatchStar/>

      <Contact/>



    </div>
  );
}