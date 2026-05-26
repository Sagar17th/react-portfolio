import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <h2>Sagar Verma</h2>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <p className="tagline">Full Stack AI Engineer Aspirant</p>
        <h1>
          Hi, I am <span>Sagar Verma</span>
        </h1>
        <p className="hero-text">
          B.Tech Information Technology student at NIT Srinagar, passionate
          about React, AI, software engineering, and modern web development.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-btn">View Projects</a>
          <a href="#contact" className="hero-btn secondary">Contact Me</a>
        </div>
      </section>

      <section className="section" id="about">
        <h2>About Me</h2>
        <p>
          Final-year Information Technology student at NIT Srinagar with strong
          foundations in Data Structures & Algorithms, Object-Oriented
          Programming, DBMS, Operating Systems, and Computer Networks.
          Experienced in developing AI-driven forecasting systems, network
          simulators, and blockchain-based applications using Python and modern
          software engineering practices.
        </p>
      </section>

      <section className="section" id="skills">
        <h2>Technical Skills</h2>

        <div className="grid">
          <div className="card">C++</div>
          <div className="card">Python</div>
          <div className="card">JavaScript</div>
          <div className="card">Java</div>
          <div className="card">React.js</div>
          <div className="card">DBMS</div>
          <div className="card">Operating Systems</div>
          <div className="card">Computer Networks</div>
          <div className="card">Git & GitHub</div>
          <div className="card">XGBoost</div>
          <div className="card">Scikit-learn</div>
          <div className="card">Pandas</div>
        </div>
      </section>

      <section className="section" id="education">
        <h2>Education</h2>

        <div className="project-card">
          <h3>B.Tech in Information Technology</h3>
          <p>NIT Srinagar | 2022 - 2026</p>
          <p>CGPA: 7.16 / 10</p>
        </div>

        <div className="project-card">
          <h3>Class XII</h3>
          <p>Barwala Public Sr. Sec. School, Hisar | 2021</p>
          <p>Percentage: 95.8%</p>
        </div>

        <div className="project-card">
          <h3>Class X</h3>
          <p>Sant And Hari High School, Hisar | 2019</p>
          <p>Percentage: 91%</p>
        </div>
      </section>

      <section className="section" id="projects">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Hybrid AI-Based Natural Gas Demand Forecasting</h3>
          <p>Python, TimesFM, XGBoost, Scikit-learn</p>
          <p>
            Developed a hybrid AI-based forecasting framework using TimesFM and
            XGBoost for monthly natural gas demand prediction with feature
            engineering and model evaluation.
          </p>
          <a
            href="https://github.com/Sagar17th/Hybrid-AI-Based-Natural-Gas-Demand-Forecasting-Using-TimesFM-and-XGBoost"
            target="_blank"
          >
            GitHub
          </a>
        </div>

        <div className="project-card">
          <h3>Network Simulator for OSI Layers</h3>
          <p>Python, Computer Networks</p>
          <p>
            Designed a multi-layer network simulator covering Physical, Data
            Link, Network, and Transport layers with packet transmission,
            routing, switching, and flow control.
          </p>
          <a
            href="https://github.com/Sagar17th/Network-Simulator-for-OSI-Layers"
            target="_blank"
          >
            GitHub
          </a>
        </div>

        <div className="project-card">
          <h3>MedLedger: Blockchain-Based Drug Verification System</h3>
          <p>Python, Cryptography</p>
          <p>
            Built a blockchain-inspired drug verification system using SHA-256
            hashing and RSA encryption for authentication and transaction
            integrity.
          </p>
          <a
            href="https://github.com/Sagar17th/medledger-drug-verification-blockchain"
            target="_blank"
          >
            GitHub
          </a>
        </div>
      </section>

      <section className="section" id="experience">
        <h2>Experience</h2>

        <div className="project-card">
          <h3>Front End Developer Intern</h3>
          <p>Advertus Marketing, Noida | Dec 2024 - Feb 2025</p>
          <p>
            Developed responsive web interfaces using HTML, CSS, and JavaScript
            for an event management platform. Built reusable UI components to
            improve maintainability and frontend user experience.
          </p>
        </div>
      </section>

      <footer id="contact">
  <h2>Contact</h2>

  <div className="contact-links">
    <a href="mailto:sgrhr745@gmail.com">Email Me</a>
    <a href="tel:+919785488675">Call Me</a>
    <a
      href="https://github.com/Sagar17th"
      target="_blank"
      rel="noreferrer"
    >
      GitHub
    </a>
    <a
      href="https://linkedin.com/in/sagar-verma-61a084322"
      target="_blank"
      rel="noreferrer"
    >
      LinkedIn
    </a>
  </div>
</footer>
    </div>
  );
}

export default App;