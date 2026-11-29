import { useEffect } from "react";
import Footer from "./components/Footer";
import Contact from "./sections/Contact";
import Home from "./sections/Home";
import Projects from "./sections/Projects";
import Skills from "./sections/Skills";

export default function App() {
  useEffect(() => {
    // Deep links such as /#projects need to wait until React has rendered the sections.
    const rawId = window.location.hash.slice(1);
    if (!rawId) return;

    let id = rawId;
    try {
      id = decodeURIComponent(rawId);
    } catch {
      // Ignore malformed hashes instead of crashing the whole app.
    }

    document.getElementById(id)?.scrollIntoView();
  }, []);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded focus:bg-green-400 focus:px-4 focus:py-2 focus:text-zinc-900"
      >
        Skip to content
      </a>
      <main id="main" tabIndex={-1} className="text-zinc-100 outline-none">
        <Home />
        <section
          id="skills"
          aria-labelledby="skills-heading"
          className="flex border-b border-zinc-700 bg-gradient-to-br from-zinc-900 to-zinc-800 section-full-height section-full-height-centered"
        >
          <div className="max-w-screen-md w-full m-auto px-4 py-20 sm:px-0 sm:py-24">
            <h2 id="skills-heading" className="sr-only">Skills and contact</h2>
            <div className="flex flex-col sm:flex-row gap-3">
              <Skills />
              <Contact />
            </div>
          </div>
        </section>
        <Projects />
      </main>
      <Footer />
    </>
  )
}
