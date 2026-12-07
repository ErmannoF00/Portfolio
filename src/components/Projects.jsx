import React from "react";
import { AiOutlineFolderOpen } from "react-icons/ai"; 
import "../styles/Projects.css";
import Transition from "./Transition";

const Projects = () => {
  const projects = {
    "NeuroEdge": {
      desc: "Causal INT8 neural speech decoder with synchronous parameter memories and transactional calibration; bit-exact RTL verification using recorded neural features.",
      techStack: "SystemVerilog, Python",
      link: "https://github.com/ErmannoF00/NeuroEdge"
    },
    "FPGA_Mamba": {
      desc: "Quantised Mamba selective-scan accelerator with shared arithmetic and mixed-precision computation.",
      techStack: "SystemVerilog, Python",
      link: "https://github.com/ErmannoF00/FPGA_Mamba"
    },
    "SV_MemXBar": {
      desc: "Memristive crossbar and adaptive spiking-neuron modelling in SystemVerilog.",
      techStack: "SystemVerilog",
      link: "https://github.com/ErmannoF00/SV_MemXbar"
    },
    "Embedded_SNN": {
      desc: "EEG classification with adaptive spiking neurons, early-exit inference and a portable C++ runtime.",
      techStack: "Python, C++",
      link: "https://github.com/ErmannoF00/Embedded_SNN"
    },
    "cKAN": {
      desc: "C++ inference engine for Kolmogorov–Arnold Networks with memory-aware spline evaluation and Python/C++ numerical verification.",
      techStack: "C++, Python",
      link: "https://github.com/ErmannoF00/cKAN"
    },
    "MNN": {
      desc: "Simulation of an 'in-situ' training approach for memristive neural network.",
      techStack: "Python, LTSpice",
      link: "https://github.com/ErmannoF00/MNN"
    },
    "Pathologies_Classification": {
      desc: "Machine learning project based on the classification of brain pathologies from real patients dataset.",
      techStack: "MATLAB",
      link: "https://github.com/ErmannoF00/Pathologies_Classification"
    }
  };

  return (
    <section id="projects">
      <div className="section-header">
        <span className="section-title">Projects</span>
      </div>
      <div className="project-container">
        <ul className="projects-grid">
          {Object.entries(projects).map(([key, project], i) => (
            <Transition key={i} delay={`${i + 1}00ms`}>
              <li className="projects-card">
                <div className="card-header">
                  <div className="folder-icon">
                    <AiOutlineFolderOpen size={26} style={{ color: "#64d3ff" }} />
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="external-link"
                    title="View on GitHub"
                  >
                    🔗
                  </a>
                </div>
                <div className="card-title">{key}</div>
                <div className="card-desc">{project.desc}</div>
                <div className="card-tech">{project.techStack}</div>
              </li>
            </Transition>
          ))}
        </ul>

        {/* Add transition to GitHub link */}
        <Transition delay={`${Object.keys(projects).length + 1}00ms`}>
          <div className="more-projects">
            <p>
              Discover more on my{" "}
              <a
                href="https://github.com/ErmannoF00"
                target="_blank"
                rel="noopener noreferrer"
                className="github-link"
              >
                GitHub
              </a>
              !
            </p>
          </div>
        </Transition>
      </div>
    </section>
  );
};

export default Projects;
