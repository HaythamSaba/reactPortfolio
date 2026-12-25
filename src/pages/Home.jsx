import StarsBackground from "../components/layout/StarsBackground";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Certificates from "../components/sections/Certificates";
import Projects from "../components/sections/Projects";
import Interlude from "../components/sections/Interlude";
import Skills from "../components/sections/Skills";
import Contact from "../components/sections/Contact/Contact";
import Footer from "../components/sections/Footer";
import ScrollUpButton from "../components/layout/ScrollUpButton";

function Home() {
  return (
    <div className="min-h-screen bg-darkBackground text-background pb-12">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:bg-primary-400 focus:text-darkBackground focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold focus-ring"
      >
        Skip to main content
      </a>
      <StarsBackground />
      <ScrollUpButton />
      <main id="main-content">
        {/* Hero Section */}
        <section id="home">
          <Hero />
        </section>

        {/* About Section */}
        <section id="about">
          <About />
        </section>

        {/* Projects Section */}
        <section id="projects">
          <Projects />
        </section>

        {/* Interlude Section */}
        <Interlude />

        {/* Skills / Tech Section */}
        <section id="tech">
          <Skills />
        </section>

        {/* Certificates Section */}
        <section id="certificates">
          <Certificates />
        </section>

        {/* Contact Section */}
        <section id="contact">
          <Contact />
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default Home;
