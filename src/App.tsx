import { useState, useEffect } from "react";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import OtherSections from "./components/OtherSections";
import Footer from "./components/Footer";
import { INTRODUCE_DATA } from "./data";

export default function App() {
  const [activeSection, setActiveSection] = useState("introduce");

  // Smooth scroll handler
  const handleNavClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // height of sticky header
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
      setActiveSection(sectionId);
    }
  };

  // Intersection Observer to highlight active navigation link on scroll
  useEffect(() => {
    const sectionIds = ["introduce", "skills", "career", "projects", "awards", "education", "certificates", "languages"];
    const observers = sectionIds.map((id) => {
      const element = document.getElementById(id);
      if (!element) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-20% 0px -60% 0px" // triggers when section occupies the sweet middle area
        }
      );
      observer.observe(element);
      return { observer, element };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) {
          obs.observer.unobserve(obs.element);
        }
      });
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-orange-500 selection:text-white font-sans antialiased overflow-x-hidden">
      {/* Navigation Header */}
      <Header onNavClick={handleNavClick} activeSection={activeSection} />

      {/* Top Professional Header Section */}
      <section className="pt-24 sm:pt-32 pb-8 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6">
            
            {/* Title / Name */}
            <div>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight">
                {INTRODUCE_DATA.name}
              </h1>
              <p className="text-base sm:text-lg text-gray-500 font-semibold mt-1.5">
                {INTRODUCE_DATA.title}
              </p>
            </div>

            {/* Contacts Table Panel (Only Email and Blog) */}
            <div className="flex flex-col text-xs text-gray-600 space-y-1.5 font-sans md:items-end">
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-400">Email.</span>
                <a href={`mailto:${INTRODUCE_DATA.email}`} className="hover:text-orange-500 hover:underline">
                  {INTRODUCE_DATA.email}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-semibold text-gray-400">Blog.</span>
                <a href={INTRODUCE_DATA.blog} target="_blank" rel="noopener noreferrer" className="hover:text-orange-500 hover:underline">
                  zxcvbnmin.tistory.com
                </a>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Main Content Modules */}
      <main className="relative">
        <About />
        <Skills />
        <Experience />
        <Projects />
        <OtherSections />
      </main>

      {/* Footer Meta */}
      <Footer />
    </div>
  );
}
