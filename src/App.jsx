import { useEffect, useState } from "react";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Myself from "./pages/Myself";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import Achievements from "./pages/Achievements";
import Activities from "./pages/Activities";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/AdminLogin";
import AdminMessages from "./pages/AdminMessages";

import ProtectedRoute from "./components/ProtectedRoute";


const navigation = [
  {
    id: "myself",
    number: "01",
    title: "Myself",
  },
  {
    id: "skills",
    number: "02",
    title: "Skills",
  },
  {
    id: "projects",
    number: "03",
    title: "Projects",
  },
  {
    id: "experience",
    number: "04",
    title: "Experience",
  },
  {
    id: "achievements",
    number: "05",
    title: "Achievements",
  },
  {
    id: "activities",
    number: "06",
    title: "Activities",
  },
  {
    id: "contact",
    number: "07",
    title: "Contact",
  },
];


function Portfolio() {

  const [activeSection, setActiveSection] =
    useState("myself");


  useEffect(() => {

    const sections =
      document.querySelectorAll(
        ".portfolio-section"
      );


    const observer =
      new IntersectionObserver(
        (entries) => {

          const visibleSection =
            entries
              .filter(
                (entry) =>
                  entry.isIntersecting
              )
              .sort(
                (a, b) =>
                  b.intersectionRatio -
                  a.intersectionRatio
              )[0];


          if (visibleSection) {

            setActiveSection(
              visibleSection.target.id
            );

          }

        },
        {
          threshold: [
            0.25,
            0.5,
            0.75,
          ],

          rootMargin:
            "-100px 0px -30% 0px",
        }
      );


    sections.forEach((section) => {

      observer.observe(section);

    });


    return () =>
      observer.disconnect();

  }, []);


  const scrollToSection = (id) => {

    const section =
      document.getElementById(id);


    if (section) {

      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });

    }

  };


  return (

    <div className="portfolio-app">

      {/* BACKGROUND */}

      <div className="animated-background">

        <div className="glow glow-one"></div>

        <div className="glow glow-two"></div>

        <div className="glow glow-three"></div>

        <div className="background-grid"></div>

      </div>


      {/* NAVIGATION */}

      <header className="top-navbar">

        <div
          className="navbar-logo"
          onClick={() =>
            scrollToSection("myself")
          }
        >
          SC
        </div>


        <nav className="top-navigation">

          {navigation.map((item) => (

            <button
              key={item.id}

              onClick={() =>
                scrollToSection(item.id)
              }

              className={
                `top-nav-item ${
                  activeSection === item.id
                    ? "active"
                    : ""
                }`
              }
            >

              <span className="nav-number">
                {item.number}
              </span>

              <span className="nav-title">
                {item.title}
              </span>

            </button>

          ))}

        </nav>

      </header>


      {/* PORTFOLIO */}

      <main className="portfolio-content">

        <section
          id="myself"
          className="portfolio-section"
        >
          <Myself />
        </section>


        <section
          id="skills"
          className="portfolio-section"
        >
          <Skills />
        </section>


        <section
          id="projects"
          className="portfolio-section"
        >
          <Projects />
        </section>


        <section
          id="experience"
          className="portfolio-section"
        >
          <Experience />
        </section>


        <section
          id="achievements"
          className="portfolio-section"
        >
          <Achievements />
        </section>


        <section
          id="activities"
          className="portfolio-section"
        >
          <Activities />
        </section>


        <section
          id="contact"
          className="portfolio-section"
        >
          <Contact />
        </section>

      </main>

    </div>

  );
}


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* MAIN PORTFOLIO */}

        <Route
          path="/"
          element={<Portfolio />}
        />


        {/* ADMIN LOGIN */}

        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />


        {/* PROTECTED ADMIN MESSAGES */}

        <Route
          path="/admin/messages"
          element={
            <ProtectedRoute>
              <AdminMessages />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>

  );
}


export default App;