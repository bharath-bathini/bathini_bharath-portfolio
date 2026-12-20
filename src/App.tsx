import { useEffect, useState } from 'react'
import './App.css'


type ProjectDetails = {
  id: string
  title: string
  category: string
  overview: string
  problem: string
  highlights: string[]
  technologies: string[]
  github?: string
}

const projectInformation: ProjectDetails[] = [
  {
    id: 'novacart',
    title: 'NovaCart — E-Commerce Analytics',
    category: 'End-to-End Data Analytics',
    overview: 'An end-to-end e-commerce analytics project covering data generation, data cleaning, feature engineering, exploratory analysis, SQL analysis and Power BI reporting.',
    problem: 'Transforming raw e-commerce transaction data into reliable financial metrics and actionable business insights.',
    highlights: [
      'Analyzed 50,000 orders, 5,000 customers and 200 products.',
      'Performed data cleaning and feature engineering.',
      'Conducted exploratory and business analysis.',
      'Validated financial KPIs between Python and MySQL.',
      'Created 32 data visualizations.',
      'Developed Power BI reporting and business insights.'
    ],
    technologies: ['Python', 'Pandas', 'NumPy', 'MySQL', 'Power BI', 'Matplotlib', 'Seaborn'],

    github: 'https://github.com/bharath-bathini/NovaCart-Ecommerce-Analytics'
  },
  {
    id: 'convosense',
    title: 'ConvoSense — Conversational AI',
    category: 'Final-Year Project',
    overview: 'A final-year project focused on customer-support data and multi-intent conversational AI.',
    problem: 'Understanding customer-support queries that may express multiple intents and developing an approach to classify them.',
    highlights: [
      'Stage 1: Problem definition and project objectives.',
      'Stage 1: Literature review and system architecture.',
      'Stage 2: NLP workflow and data processing.',
      'Stage 2: Multi-intent classification experiments.',
      'Application development and project evaluation.'
    ],
    technologies: ['Python', 'NLP', 'MiniLM', 'DNN', 'KNN', 'Flask'],

    github:'https://github.com/bharath-bathini/CUSTOMER-SUPPORT-DATASET-WITH-MULTIINTENT-ANNOTATIONS-FOR-CONVERSATIONAL-AI-'
  },
  {
    id: 'airline',
    title: 'Airline Passenger Satisfaction',
    category: 'Data Analysis and EDA',
    overview: 'A data analysis project exploring factors and patterns associated with airline passenger satisfaction.',
    problem: 'Understanding passenger data and identifying patterns that may influence customer satisfaction.',
    highlights: [
      'Data cleaning and preprocessing.',
      'Missing-value handling.',
      'Feature engineering.',
      'Exploratory data analysis.',
      'Data visualization and insights.'
    ],
    technologies: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
    
    github:'https://github.com/bharath-bathini/Airline-Passenger-Satisfaction-Data-EDA'
  },
  {
    id: 'bikeease',
    title: 'Bike Ease — Bike Rental Management',
    category: 'Web Application Development',
    overview: 'A web-based bike rental management system designed to organize bike rentals and management activities.',
    problem: 'Managing rental bookings, bike availability and customer records efficiently.',
    highlights: [
      'Bike rental management workflow.',
      'User registration and booking.',
      'Bike availability tracking.',
      'Database integration.',
      'Rental record management.'
    ],
    technologies: ['Flask', 'MySQL', 'HTML', 'CSS'],

    github: 'https://github.com/bharath-bathini/Bike_Ease_Rentals'
  }
]

function App() {
  const [activeProject, setActiveProject] =
    useState<ProjectDetails | null>(null)

    useEffect(() => {
  const handleEscape = (event: KeyboardEvent) => {
    if (event.key === 'Escape') {
      setActiveProject(null)
    }
  }

  window.addEventListener('keydown', handleEscape)

  return () => {
    window.removeEventListener('keydown', handleEscape)
  }
}, [])
  return (
    <>
      <main className="portfolio">
      <nav className="navbar">
        <a href="#home" className="logo">BB<span>.</span></a>

        <div className="nav-links">
          <a href="#home" className="active">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Let's Talk ↗</a>
      </nav>

      <section className="hero" id="home">
        <div className="glow glow-one" />
        <div className="glow glow-two" />

        <div className="hero-content">
          <div className="availability">
            <span className="status-dot" />
            DATA ANALYST • OPEN TO OPPORTUNITIES
          </div>

          <p className="intro">Hello, I'm</p>

          <h1>Bathini <span>Bharath.</span></h1>

          <h2>Data Analyst <span>|</span> Data Science Enthusiast</h2>

          <p className="hero-description">
            Transforming raw data into meaningful insights and
            building intelligent solutions that help businesses
            make smarter decisions.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Work <span>↗</span>
            </a>
            <a href="#about" className="secondary-button">
              More About Me
            </a>
          </div>

          <div className="hero-footer">
            <span>PYTHON</span>
            <span>SQL</span>
            <span>POWER BI</span>
            <span>MACHINE LEARNING</span>
          </div>
        </div>

        <div className="hero-side-text">PORTFOLIO — 2026</div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="section-label">GET TO KNOW ME</span>
          <h2>About <span>Me.</span></h2>
          <p>A little about my journey, interests and ambitions.</p>
        </div>

        <div className="about-grid">
          <div className="about-main glass-card">
            <span className="card-number">01 / INTRODUCTION</span>

            <h3>Turning curiosity into meaningful insights.</h3>

            <p>
              I'm Bathini Bharath, a B.Tech Computer Science and
              Engineering student specializing in Data Science.
              I'm passionate about exploring data, discovering
              patterns and translating complex information into
              meaningful business insights.
            </p>

            <p>
              My interests include data analytics, business
              intelligence, machine learning and building
              practical technology solutions. I enjoy learning
              new tools and applying them to real-world problems.
            </p>

            <p>
              My goal is to grow as a data professional and
              contribute to projects where data helps drive
              smarter decisions.
            </p>
          </div>

          <div className="about-side">
            <div className="glass-card education-card">
              <span className="card-number">02 / EDUCATION</span>
              <div className="card-icon">🎓</div>
              <h3>B.Tech</h3>
              <p>Computer Science and Engineering</p>
              <span className="card-highlight">Specialization in Data Science</span>
            </div>

            <div className="glass-card interest-card">
              <span className="card-number">03 / WHAT I LOVE</span>
              <h3>Exploring possibilities with data.</h3>
              <div className="interest-tags">
                <span>Data Analytics</span>
                <span>Business Intelligence</span>
                <span>Machine Learning</span>
                <span>Problem Solving</span>
                <span>Data Visualization</span>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats">
          <div>
            <h3>50K<span>+</span></h3>
            <p>Orders Analyzed</p>
          </div>
          <div>
            <h3>5K<span>+</span></h3>
            <p>Customer Records</p>
          </div>
          <div>
            <h3>32</h3>
            <p>Data Visualizations</p>
          </div>
          <div>
            <h3>3</h3>
            <p>Core Project Technologies</p>
          </div>
        </div>
      </section>


{/* SKILLS SECTION */}
<section className="skills-section" id="skills">
  <div className="section-heading">
    <span className="section-label">MY TECHNICAL EXPERTISE</span>
    <h2>Skills & <span>Technologies.</span></h2>
    <p>A toolkit built through academic learning, internships and projects.</p>
  </div>

  <div className="skills-grid">

    <div className="skill-card glass-card">
      <span className="card-number">01 / PROGRAMMING</span>
      <div className="skill-icon">⌘</div>
      <h3>Programming Languages</h3>
      <p>Programming fundamentals and problem-solving.</p>
      <div className="skill-tags">
        <span>Python</span>
        <span>Java</span>
        <span>C</span>
        <span>SQL</span>
      </div>
    </div>

    <div className="skill-card glass-card">
      <span className="card-number">02 / DATA ANALYTICS</span>
      <div className="skill-icon">⌁</div>
      <h3>Data Analysis & ML</h3>
      <p>Data preparation, statistical analysis and predictive modelling.</p>
      <div className="skill-tags">
        <span>Pandas</span>
        <span>NumPy</span>
        <span>Scikit-learn</span>
        <span>EDA</span>
        <span>Feature Engineering</span>
        <span>Hypothesis Testing</span>
        <span>Statistical Analysis</span>
      </div>
    </div>

    <div className="skill-card glass-card">
      <span className="card-number">03 / VISUALIZATION</span>
      <div className="skill-icon">◫</div>
      <h3>Data Visualization & BI</h3>
      <p>Presenting data through dashboards and visual storytelling.</p>
      <div className="skill-tags">
        <span>Power BI</span>
        <span>Tableau</span>
        <span>Matplotlib</span>
        <span>Seaborn</span>
        <span>Excel</span>
      </div>
    </div>

    <div className="skill-card glass-card">
      <span className="card-number">04 / DATABASES</span>
      <div className="skill-icon">▤</div>
      <h3>Database Management</h3>
      <p>Working with relational and NoSQL database systems.</p>
      <div className="skill-tags">
        <span>MySQL</span>
        <span>MongoDB</span>
        <span>Relational Databases</span>
        <span>SQL Queries</span>
      </div>
    </div>

    <div className="skill-card glass-card">
      <span className="card-number">05 / DEVELOPMENT</span>
      <div className="skill-icon">⌘</div>
      <h3>Web Technologies</h3>
      <p>Building web applications and backend functionality.</p>
      <div className="skill-tags">
        <span>React.js</span>
        <span>Flask</span>
        <span>HTML</span>
        <span>CSS</span>
      </div>
    </div>

    <div className="skill-card glass-card">
      <span className="card-number">06 / DEVELOPER TOOLS</span>
      <div className="skill-icon">⚙</div>
      <h3>Tools & Environment</h3>
      <p>Development environments and version control workflows.</p>
      <div className="skill-tags">
        <span>Git</span>
        <span>GitHub</span>
        <span>VS Code</span>
        <span>Jupyter Notebook</span>
        <span>Anaconda</span>
        <span>IntelliJ</span>
      </div>
    </div>

  </div>
</section>


{/* EXPERIENCE SECTION */}
<section className="experience-section" id="experience">
  <div className="section-heading">
    <span className="section-label">MY PROFESSIONAL JOURNEY</span>
    <h2>Experience & <span>Growth.</span></h2>
    <p>Practical experience, professional learning and real-world challenges.</p>
  </div>

  <div className="experience-container">

    <div className="experience-card glass-card">
      <div className="experience-top">
        <div>
          <span className="card-number">01 / PROFESSIONAL EXPERIENCE</span>
          <h3>Data Analyst Intern</h3>
          <h4>Bold Analytics</h4>
        </div>
        <span className="experience-date">APR 2026 — MAY 2026</span>
      </div>

      <p className="experience-description">
        Worked on data analytics tasks involving data extraction,
        preprocessing, SQL development and statistical analysis.
      </p>

      <ul className="experience-points">
        <li>Developed and optimized complex SQL queries for efficient data retrieval and analysis.</li>
        <li>Built Python pipelines to automate data extraction, cleaning and preprocessing.</li>
        <li>Applied hypothesis testing, p-values and variance analysis to identify trends.</li>
        <li>Conducted exploratory data analysis to deliver actionable insights.</li>
      </ul>

      <div className="experience-tags">
        <span>Python</span>
        <span>SQL</span>
        <span>ETL</span>
        <span>Statistical Analysis</span>
        <span>EDA</span>
      </div>
    </div>

    <div className="virtual-heading">
      <span className="section-label">VIRTUAL PROFESSIONAL EXPERIENCES</span>
      <h3>Industry Simulations.</h3>
    </div>

    <div className="simulation-grid">

      <div className="simulation-card glass-card">
        <span className="card-number">02 / FORAGE</span>
        <h3>Tata iQ</h3>
        <p className="simulation-subtitle">
          Data Visualisation: Empowering Business with Effective Insights
        </p>
        <span className="experience-date">SEP 2024 — OCT 2024</span>

        <ul className="experience-points">
          <li>Analyzed a 540,000+ row retail transactions dataset using Power BI.</li>
          <li>Developed business questions from CEO and CMO perspectives.</li>
          <li>Identified revenue trends and demographic patterns to support business expansion strategy.</li>
        </ul>

        <div className="experience-tags">
          <span>Power BI</span>
          <span>Data Analysis</span>
          <span>Business Insights</span>
        </div>
      </div>

      <div className="simulation-card glass-card">
        <span className="card-number">03 / FORAGE</span>
        <h3>Accenture</h3>
        <p className="simulation-subtitle">
          Data Analytics and Visualization Job Simulation
        </p>
        <span className="experience-date">OCT 2024 — DEC 2024</span>

        <ul className="experience-points">
          <li>Analyzed multiple datasets using Power BI and Excel.</li>
          <li>Identified top-performing social media content categories by engagement.</li>
          <li>Prepared a client-ready presentation with findings and recommendations.</li>
        </ul>

        <div className="experience-tags">
          <span>Power BI</span>
          <span>Excel</span>
          <span>Data Visualization</span>
          <span>Presentation</span>
        </div>
      </div>

    </div>
  </div>
</section>


{/* PROJECTS SECTION */}
<section className="projects-section" id="projects">

  <div className="section-heading">
    <span className="section-label">SELECTED WORK</span>
    <h2>Projects & <span>Creations.</span></h2>
    <p>A collection of projects built through exploration, experimentation and practical problem-solving.</p>
  </div>

  <div className="projects-grid">

    {/* PROJECT 1 */}
    <article className="project-card featured-project">

      <div className="project-visual novacart-visual">
        <span className="project-type">FEATURED PROJECT</span>
        <div className="visual-content">
          <span className="visual-label">E-COMMERCE ANALYTICS</span>
          <h3>NovaCart<span>.</span></h3>
          <div className="visual-metrics">
            <div>
              <strong>50K</strong>
              <small>Orders</small>
            </div>
            <div>
              <strong>5K</strong>
              <small>Customers</small>
            </div>
            <div>
              <strong>32</strong>
              <small>Visualizations</small>
            </div>
          </div>
        </div>
      </div>

      <div className="project-details">
        <span className="card-number">01 / DATA ANALYTICS</span>
        <h3>NovaCart — E-Commerce Analytics</h3>

        <p>
          An end-to-end e-commerce analytics project involving
          data generation, quality assessment, cleaning,
          feature engineering, exploratory analysis and
          business intelligence reporting.
        </p>

        <div className="project-tags">
          <span>Python</span>
          <span>SQL</span>
          <span>Power BI</span>
          <span>Pandas</span>
          <span>Data Analysis</span>
        </div>


<a
  href="https://github.com/bharath-bathini/NovaCart-Ecommerce-Analytics"
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View GitHub Repository ↗
</a>

<button
  className="project-link project-note"
  onClick={() => setActiveProject(projectInformation[0])}
>
  View Project Details ↗
</button>

</div>
</article>

    {/* PROJECT 2 */}
    <article className="project-card">

      <div className="project-visual convosense-visual">
        <span className="project-type">FINAL YEAR PROJECT</span>
        <div className="visual-content">
          <span className="visual-label">CONVERSATIONAL AI</span>
          <h3>ConvoSense<span>.</span></h3>
          <p>Intelligent Customer Support</p>
          <div className="ai-decoration">AI</div>
        </div>
      </div>

      <div className="project-details">
        <span className="card-number">02 / ARTIFICIAL INTELLIGENCE</span>
        <h3>ConvoSense — Conversational AI</h3>

        <p>
          A final-year project focused on multi-intent customer
          support classification, combining NLP techniques and
          machine-learning approaches with a Flask-based
          application and chatbot functionality.
        </p>

        <div className="project-tags">
          <span>Python</span>
          <span>NLP</span>
          <span>MiniLM</span>
          <span>Scikit-learn</span>
          <span>TensorFlow</span>
          <span>Flask</span>
        </div>

<a
  href='https://github.com/bharath-bathini/CUSTOMER-SUPPORT-DATASET-WITH-MULTIINTENT-ANNOTATIONS-FOR-CONVERSATIONAL-AI-'
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View GitHub Repository ↗
</a>
        <button
  className="project-link project-note"
  onClick={() => setActiveProject(projectInformation[1])}
>
  View Project Details ↗
</button>
      </div>
    </article>

    {/* PROJECT 3 */}
    <article className="project-card">

      <div className="project-visual airline-visual">
        <span className="project-type">DATA ANALYSIS</span>
        <div className="visual-content">
          <span className="visual-label">PASSENGER EXPERIENCE</span>
          <h3>Airline<span>.</span></h3>
          <p>Passenger Satisfaction Analysis</p>
          <div className="airline-symbol">✈</div>
        </div>
      </div>

      <div className="project-details">
        <span className="card-number">03 / EXPLORATORY DATA ANALYSIS</span>
        <h3>Airline Passenger Satisfaction</h3>

        <p>
          Analyzed passenger data through preprocessing,
          missing-value handling, feature engineering and
          exploratory data analysis to understand factors
          associated with passenger satisfaction.
        </p>

        <div className="project-tags">
          <span>Python</span>
          <span>Pandas</span>
          <span>Matplotlib</span>
          <span>Seaborn</span>
        </div>
<a
  href='https://github.com/bharath-bathini/Airline-Passenger-Satisfaction-Data-EDA'
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View GitHub Repository ↗
</a>
       <button
  className="project-link project-note"
  onClick={() => setActiveProject(projectInformation[2])}
>
  View Project Details ↗
</button>
      </div>
    </article>

    {/* PROJECT 4 */}
    <article className="project-card">

      <div className="project-visual bike-visual">
        <span className="project-type">WEB DEVELOPMENT</span>
        <div className="visual-content">
          <span className="visual-label">RENTAL MANAGEMENT</span>
          <h3>Bike Ease<span>.</span></h3>
          <p>Bike Rental Management System</p>
          <div className="bike-symbol">↗</div>
        </div>
      </div>

      <div className="project-details">
        <span className="card-number">04 / FULL-STACK DEVELOPMENT</span>
        <h3>Bike Ease — Rental Management</h3>

        <p>
          Developed a full-stack bike rental management
          application featuring user registration, rental
          bookings, availability tracking and a relational
          database for booking and maintenance records.
        </p>

        <div className="project-tags">
          <span>Flask</span>
          <span>MySQL</span>
          <span>HTML</span>
          <span>CSS</span>
        </div>

<a
  href='https://github.com/bharath-bathini/Bike_Ease_Rentals'
  target="_blank"
  rel="noreferrer"
  className="project-link"
>
  View GitHub Repository ↗
</a>
        <button
  className="project-link project-note"
  onClick={() => setActiveProject(projectInformation[3])}
>
  View Project Details ↗
</button>

      </div>
    </article>

  </div>
</section>


{/* EDUCATION & CERTIFICATIONS SECTION */}
<section className="education-section" id="education">

  <div className="section-heading">
    <span className="section-label">ACADEMIC BACKGROUND</span>
    <h2>Education & <span>Achievements.</span></h2>
    <p>My academic journey, professional learning and continuous growth.</p>
  </div>

  <div className="education-layout">

    {/* EDUCATION */}
    <div className="education-column">
      <span className="card-number">01 / EDUCATION</span>
      <h3 className="education-heading">Academic Journey</h3>

      <div className="education-timeline">

        <div className="education-card glass-card">
          <span className="education-dot"></span>
          <span className="education-date">DEC 2022 — MAY 2026</span>
          <h3>Bachelor of Technology</h3>
          <h4>Computer Science Engineering</h4>
          <p className="education-specialization">
            Specialization in Data Science
          </p>
          <p>Malla Reddy Engineering College and Management Sciences</p>
          <p>Hyderabad, Telangana</p>
          <div className="education-score">
            <span>CGPA</span>
            <strong>6.92</strong>
          </div>
        </div>

        <div className="education-card glass-card">
          <span className="education-dot"></span>
          <span className="education-date">MAY 2020 — SEP 2022</span>
          <h3>Intermediate Education</h3>
          <h4>Nalanda Junior College</h4>
          <p>Suryapet, Telangana</p>
          <div className="education-score">
            <span>Percentage</span>
            <strong>71%</strong>
          </div>
        </div>

      </div>
    </div>

    {/* CERTIFICATIONS */}
    <div className="certifications-column">
      <span className="card-number">02 / CERTIFICATIONS</span>
      <h3 className="education-heading">Learning & Recognition</h3>

      <div className="certification-list">

        <div className="certification-card glass-card">
          <div className="certification-icon">DB</div>
          <div>
            <h3>Database Management System</h3>
            <p>NPTEL Certification</p>
            <span>Database Management</span>
          </div>
        </div>

        <div className="certification-card glass-card">
          <div className="certification-icon">T</div>
          <div>
            <h3>Data Visualisation: Empowering Business with Effective Insights</h3>
            <p>Tata iQ · Forage</p>
            <span>2024</span>
          </div>
        </div>

        <div className="certification-card glass-card">
          <div className="certification-icon">A</div>
          <div>
            <h3>Data Analytics and Visualization Job Simulation</h3>
            <p>Accenture · Forage</p>
            <span>2024</span>
          </div>
        </div>

        <div className="certification-card glass-card">
          <div className="certification-icon">★</div>
          <div>
            <h3>College-Level Hackathons</h3>
            <p>Participation & Collaborative Problem Solving</p>
            <span>Academic Activities</span>
          </div>
        </div>

      </div>
    </div>

  </div>
</section>


{/* CONTACT SECTION */}
<section className="contact-section" id="contact">

  <div className="contact-wrapper">

    <span className="section-label">04 / GET IN TOUCH</span>

    <h2>
      Let's build something
      <span> meaningful.</span>
    </h2>

    <p className="contact-description">
      I'm always interested in exploring opportunities,
      collaborating on innovative ideas and solving
      real-world problems through data and technology.
      If you have an opportunity or simply want to connect,
      feel free to reach out.
    </p>

    <a
      href="mailto:bharathbathini9@gmail.com"
      className="contact-main-button"
    >
      Get In Touch ↗
    </a>

    <div className="contact-links">

      <a
        href="mailto:bharathbathini9@gmail.com"
        className="contact-link-card"
      >
        <span className="contact-link-icon">✉</span>
        <div>
          <small>EMAIL</small>
          <strong>Let's talk</strong>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        href="https://www.linkedin.com/in/bharath-bathini-9a84a325a/"
        target="_blank"
        rel="noreferrer"
        className="contact-link-card"
      >
        <span className="contact-link-icon">in</span>
        <div>
          <small>LINKEDIN</small>
          <strong>Connect professionally</strong>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

      <a
        href="https://github.com/bharath-bathini"
        target="_blank"
        rel="noreferrer"
        className="contact-link-card"
      >
        <span className="contact-link-icon">⌘</span>
        <div>
          <small>GITHUB</small>
          <strong>Explore my repositories</strong>
        </div>
        <span className="contact-arrow">↗</span>
      </a>

    </div>

  </div>
</section>

    </main>

  
      {/* PROJECT DETAILS MODAL */}
      {activeProject && (
        <div
          className="project-modal-overlay"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="project-modal"
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <button
              className="project-modal-close"
              onClick={() => setActiveProject(null)}
              aria-label="Close project details"
            >
              ×
            </button>

            <span className="section-label">
              {activeProject.category}
            </span>

            <h2 id="project-modal-title">
              {activeProject.title}
            </h2>

            <div className="project-modal-content">
              <h3>Project Overview</h3>
              <p>{activeProject.overview}</p>

{activeProject.id === 'novacart' && (
  <div className="project-preview">
    <h3>Dashboard Preview</h3>

    <img
      src="/projects/NovaCart_Executive_Dashboard.png"
      alt="NovaCart Power BI Executive Dashboard"
    />
  </div>
)}
{activeProject.id === 'convosense' && (
  <div className="project-preview">
    <h3>Project Preview</h3>
    <img
      src="/projects/conversational%20ai.png"
      alt="ConvoSense Conversational AI Project"
    />
  </div>
)}
{activeProject.id === 'bikeease' && (
  <div className="project-preview">
    <h3>Project Preview</h3>
    <img
     src="/projects/bike%20ease.png" 
      alt="Bike Ease Rental Management Application"
    />
  </div>
)}
{activeProject.id === 'airline' && (
  <div className="project-preview">
    <h3>Passenger Satisfaction Analysis</h3>
    <img
      src="/projects/Airline_Passenger_Satisfaction_Preview.png"
      alt="Airline Passenger Satisfaction Analysis"
    />
  </div>
)}
              <h3>Problem Statement</h3>
              <p>{activeProject.problem}</p>

              <h3>Key Highlights</h3>
              <ul>
                {activeProject.highlights.map((highlight, index) => (
                  <li key={index}>{highlight}</li>
                ))}
              </ul>

              <h3>Technologies Used</h3>
              <div className="project-modal-tags">
                {activeProject.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {activeProject.github && (
                <a
                  href={activeProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-modal-github"
                >
                  View GitHub Repository ↗
                </a>
              )}
            </div>
          </div>
        </div>
      )}



    {/* FOOTER */}
    <footer className="site-footer">

      <a href="#home" className="footer-logo">
        BB<span>.</span>
      </a>

      <p>Designed & Built by Bharath Bathini.</p>

      <div className="footer-socials">
        <a
          href="https://github.com/bharath-bathini"
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/bharath-bathini-9a84a325a/"
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>

        <a href="mailto:bharathbathini9@gmail.com">
          Email
        </a>
      </div>

      <span className="footer-copyright">
        © {new Date().getFullYear()} Bharath Bathini. All rights reserved.
      </span>

    </footer>
  </>
  )
}

export default App
