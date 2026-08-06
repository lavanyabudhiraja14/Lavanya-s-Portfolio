import "./ProfileCard.css";
import profile from "../assets/profile1.png";

import { useState } from "react";

import ResumeModal from "./ResumeModal";

import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

export default function ProfileCard() {

  const [showModal,setShowModal]=useState(false);

  const scrollProjects=()=>{

    document
    .getElementById("projects")
    ?.scrollIntoView({
      behavior:"smooth"
    });

  }

  return(

<div className="profile-wrapper">

<div className="tape"></div>

<img
src={profile}
alt="Lavanya"
className="profile-image"
/>

<div className="profile-card">

<h2>Lavanya Budhiraja</h2>

<p className="role">

Full Stack Developer

</p>

<p className="role2">

UI/UX Designer

</p>

<div className="social-icons">

<a
href="https://github.com/lavanyabudhiraja14"
target="_blank"
>

<FaGithub/>

</a>

<a
href="https://www.linkedin.com/in/lavanya-budhiraja-84994431a/"
target="_blank"
>

<FaLinkedin/>

</a>

<a
href="lavanyabudhiraja14@gmail.com"
>

<FaEnvelope/>

</a>

</div>

<button
className="project-btn-card"
onClick={scrollProjects}
>

View Projects

</button>

<button
className="resume-btn"
onClick={()=>setShowModal(true)}
>

Download Resume

</button>

</div>

{
showModal &&

<ResumeModal
closeModal={()=>setShowModal(false)}
/>

}

</div>

)

}