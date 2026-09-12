import "./App.css";

function App() {
  return (
    <div className="app">
      {/* ================= NAVBAR ================= */}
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

      {/* ================= HERO ================= */}
      <section className="hero">
        <p className="tagline">
          Software Engineer | Backend & Full-Stack Developer
        </p>

        <h1>
          Hi, I am <span>Sagar Verma</span>
        </h1>

        <p className="hero-text">
          B.Tech Information Technology graduate from NIT Srinagar with strong
          foundations in Data Structures & Algorithms, Object-Oriented
          Programming, DBMS, Operating Systems, and Computer Networks.
          Experienced in building backend services, REST APIs, full-stack
          applications, networking systems, and AI/ML solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="hero-btn">
            View Projects
          </a>

          <a href="#contact" className="hero-btn secondary">
            Contact Me
          </a>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section className="section" id="about">
        <h2>About Me</h2>

        <p>
          B.Tech graduate in Information Technology from NIT Srinagar with
          hands-on experience building software applications, REST APIs, and
          backend services. I have a strong foundation in Data Structures &
          Algorithms, Object-Oriented Programming, DBMS, Operating Systems,
          and Computer Networks.
        </p>

        <p>
          My projects cover backend development, networking, cryptography,
          blockchain-based systems, full-stack development, and machine
          learning. I enjoy solving software engineering problems and building
          reliable and maintainable applications using modern technologies.
        </p>
      </section>

      {/* ================= SKILLS ================= */}
      <section className="section" id="skills">
        <h2>Technical Skills</h2>

        <h3>Programming Languages</h3>

        <div className="grid">
          <div className="card">C++</div>
          <div className="card">Python</div>
          <div className="card">Java</div>
          <div className="card">JavaScript</div>
          <div className="card">TypeScript</div>
          <div className="card">SQL</div>
        </div>

        <h3>Core Computer Science</h3>

        <div className="grid">
          <div className="card">Data Structures & Algorithms</div>
          <div className="card">Object-Oriented Design</div>
          <div className="card">Operating Systems</div>
          <div className="card">DBMS</div>
          <div className="card">Computer Networks</div>
        </div>

        <h3>Web & Backend</h3>

        <div className="grid">
          <div className="card">React.js</div>
          <div className="card">Node.js</div>
          <div className="card">Express.js</div>
          <div className="card">REST APIs</div>
          <div className="card">JWT Authentication</div>
        </div>

        <h3>AI / ML</h3>

        <div className="grid">
          <div className="card">Scikit-learn</div>
          <div className="card">XGBoost</div>
          <div className="card">TimesFM</div>
          <div className="card">Feature Engineering</div>
          <div className="card">Model Evaluation</div>
        </div>

        <h3>Cloud & Tools</h3>

        <div className="grid">
          <div className="card">AWS EC2</div>
          <div className="card">AWS S3</div>
          <div className="card">Git</div>
          <div className="card">GitHub</div>
          <div className="card">Linux</div>
          <div className="card">Postman</div>
          <div className="card">Supabase</div>
        </div>
      </section>

      {/* ================= EDUCATION ================= */}
      <section className="section" id="education">
        <h2>Education</h2>

        <div className="project-card">
          <h3>B.Tech in Information Technology</h3>
          <p>National Institute of Technology Srinagar | 2022 - 2026</p>
          <p>CGPA: 7.33 / 10</p>
        </div>

        <div className="project-card">
          <h3>Class XII</h3>
          <p>Barwala Public Sr. Sec. School | 2021</p>
          <p>HBSE | Percentage: 95.8%</p>
        </div>

        <div className="project-card">
          <h3>Class X</h3>
          <p>Sant And Hari High School | 2019</p>
          <p>HBSE | Percentage: 91%</p>
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section className="section" id="projects">
        <h2>Projects</h2>

        {/* PROJECT 1 */}
        <div className="project-card">
          <h3>
            MedLedger – Blockchain-Based Drug Supply Chain Verification System
          </h3>

          <p>
            Python, Flask, SQLite, RSA Cryptography
          </p>

          <p>
            Built a Flask REST API modeling a pharma-to-distributor-to-retailer
            supply chain, with endpoints for batch creation, ownership
            transfer, status updates, and public verification of medicine
            authenticity.
          </p>

          <p>
            Implemented RSA public/private key signing using PSS padding and
            SHA-256 per stakeholder, verifying digital signatures and ownership
            on every transfer before committing state changes to a
            SQLite-backed blockchain ledger.
          </p>

          <a
            href="https://github.com/Sagar17th/medledger-drug-verification-blockchain"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        {/* PROJECT 2 */}
        <div className="project-card">
          <h3>Network Protocol Stack Simulator</h3>

          <p>
            Python, Object-Oriented Programming, Computer Networks
          </p>

          <p>
            Implemented all seven OSI layers in Python using object-oriented
            programming, simulating the full data path from message encoding
            through session management, transport-layer segmentation and
            reassembly, and network-layer routing with source and destination
            IP addressing.
          </p>

          <p>
            Built checksum-based error detection and frame verification at the
            Data Link layer and modeled binary bit transfer at the Physical
            layer to complete end-to-end packet simulation.
          </p>

          <a
            href="https://github.com/Sagar17th/Network-Simulator-for-OSI-Layers"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>

        {/* PROJECT 3 */}
        <div className="project-card">
          <h3>
            Hybrid AI-Based Natural Gas Demand Forecasting
          </h3>

          <p>
            Python, TimesFM, XGBoost, Scikit-learn
          </p>

          <p>
            Built a hybrid forecasting pipeline combining Google's TimesFM
            foundation model with XGBoost regression in an ensemble
            architecture for monthly natural gas consumption forecasting.
          </p>

          <p>
            Engineered temporal, lag, and rolling statistical features to
            capture seasonality and trends. Evaluated performance using MAE,
            RMSE, MAPE, and R².
          </p>

          <a
            href="https://github.com/Sagar17th/Hybrid-AI-Based-Natural-Gas-Demand-Forecasting-Using-TimesFM-and-XGBoost"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="section" id="experience">
        <h2>Experience</h2>

        <div className="project-card">
          <h3>Frontend Developer Intern</h3>

          <p>
            CODTECH IT SOLUTIONS | Dec 2024 - Feb 2025
          </p>

          <p>
            Developed responsive web interfaces using HTML, CSS, and
            JavaScript for an event management platform, translating
            functional requirements into maintainable software components.
          </p>

          <p>
            Built reusable UI components and integrated frontend functionality
            with application services, improving code reusability and
            maintainability.
          </p>

          <p>
            Performed testing, debugging, and issue resolution across
            application features, identifying root causes of UI and functional
            issues and improving application reliability.
          </p>
        </div>
      </section>

      {/* ================= ENGINEERING ================= */}
      <section className="section" id="engineering">
        <h2>Software Engineering</h2>

        <div className="grid">
          <div className="project-card">
            <h3>Problem Solving</h3>
            <p>
              Strong foundation in Data Structures, Algorithms,
              Object-Oriented Programming, and efficient problem solving.
            </p>
          </div>

          <div className="project-card">
            <h3>Backend Development</h3>
            <p>
              Experience building REST APIs, backend services, application
              logic, authentication, and database-backed systems.
            </p>
          </div>

          <div className="project-card">
            <h3>Computer Networks</h3>
            <p>
              Hands-on understanding of networking concepts through a complete
              seven-layer OSI protocol stack simulator.
            </p>
          </div>

          <div className="project-card">
            <h3>Cloud & Development</h3>
            <p>
              Familiar with AWS EC2, AWS S3, Linux, Git, GitHub, Postman, and
              modern software development workflows.
            </p>
          </div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <footer id="contact">
        <h2>Let's Connect</h2>

        <p>
          Open to Software Engineering, Backend Development, and Full-Stack
          opportunities.
        </p>

        <div className="contact-links">
          <a href="mailto:sgrhr745@gmail.com">
            Email
          </a>

          <a href="tel:+919785488675">
            Call
          </a>

          <a
            href="https://github.com/Sagar17th"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://linkedin.com/in/sagar-verma-61a084322"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://leetcode.com/u/Sagar17th/"
            target="_blank"
            rel="noreferrer"
          >
            LeetCode ↗
          </a>
        </div>

        <p className="footer-note">
          © 2026 Sagar Verma. Built with React.
        </p>
      </footer>
    </div>
  );
}

export default App;
```
