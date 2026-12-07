import React from "react";
import { motion } from "framer-motion";
import Transition from "./Transition";
import "../styles/About.css";

import aboutPic from "../assets/images/Picture.jpg"; 
const About = () => (
  <section id="about" aria-labelledby="about-heading">
    <Transition>
      {/* === IMAGE right before the About header === */}
      <div className="about-picture">
        <motion.img
          src={aboutPic}                 
          alt="Profile"
          className="about-picture-img"
          loading="eager"
          decoding="async"
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          whileHover={{ scale: 1.03 }}
          transition={{ duration: 0.5, ease: [0.22, 0.61, 0.36, 1] }}
        />
      </div>

      <div className="section-header">
        <span id="about-heading" className="section-title">About</span>
      </div>

      <p className="about-lead">
        My interest in the brain started back in high school, when I became curious
        about how biological processes and chemical reactions can create such complex mechanisms.
        During my studies in <strong>Biomedical Engineering</strong>, I realised that what fascinated me most
        was the possibility of reproducing some of these processes outside the human body,
        designing circuits and algorithms that turn biology into technology.<br />
        This curiosity naturally led me towards <span className="role-emph">neuromorphic computing</span>
        {" "}and motivated my transition to electronics. I wanted to understand how to build the systems
        behind neural interfaces, rather than only analyse their outputs. Since then, my studies and research
        have brought me to the intersection of machine learning, analogue and digital electronics.<br />
        What fascinates me about neuromorphic computing is that the relationship works both ways:
        the brain can inspire the way we design hardware and that same hardware can help us develop
        better interfaces with the brain. My long-term research goal is to contribute to the next generation
        of <span className="role-emph">low-power, closed-loop brain–computer interfaces (BCIs)</span>
        {" "}capable of acquiring biological signals, interpreting them close to the source and responding in real time.<br />
        Today, I am pursuing my Master's degree in <strong>Electrical Engineering</strong> at{" "}
        <a className="inline-link" href="https://www.rwth-aachen.de/" target="_blank" rel="noopener noreferrer">
          RWTH Aachen University
        </a>{" "}and conducting research at{" "}
        <a className="inline-link" href="https://www.imec-int.com/en" target="_blank" rel="noopener noreferrer">
          imec
        </a>, focusing on the optimisation of large language model inference on neural processing units (NPUs).
      </p>
    </Transition>
  </section>
);

export default About;
