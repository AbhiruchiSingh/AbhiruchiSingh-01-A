
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="portfolio">

      <header>
        <h1>My Portfolio</h1>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="home" className="hero">
        <h2>Hello, I'm Abhiruchi</h2>
        <h3>MCA Student</h3>

        <p>
          Welcome to my personal portfolio website.
          I am interested in web development and programming.
        </p>
      </section>

      <section id="about">
        <h2>About Me</h2>

        <p>
          I am a Computer Applications student interested
          in learning new technologies and developing
          useful applications.
        </p>
      </section>

      <section id="skills">
        <h2>My Skills</h2>

        <div className="skills">
          <div>HTML</div>
          <div>CSS</div>
          <div>JavaScript</div>
          <div>React</div>
          <div>Python</div>
          <div>MySQL</div>
        </div>
      </section>

      <section id="projects">
        <h2>My Projects</h2>

        <div className="project">
          <h3>To-Do List</h3>
          <p>Task management using HTML, CSS and JavaScript.</p>
        </div>

        <div className="project">
          <h3>Product Management System</h3>
          <p>Product management using Express and MongoDB.</p>
        </div>
      </section>

      <section id="contact">
        <h2>Contact Me</h2>
        <p>Email: abhiruchi.singh.rkt@gmail.com</p>
        <a href="https://github.com/">GitHub</a>
      </section>

      <footer>
        <p>© 2026 My Portfolio. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;
