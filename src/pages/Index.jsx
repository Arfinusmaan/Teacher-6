import { useEffect } from "react";
import Navigation from "../components/Navigation";
import Hero from "../components/Hero";
import About from "../components/About";
import Philosophy from "../components/Philosophy";
import Expertise from "../components/Expertise";
import Experience from "../components/Experience";
import Testimonials from "../components/Testimonials";
import Achievements from "../components/Achievements";
import Methods from "../components/Methods";
import Resources from "../components/Resources";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

const Index = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Add custom scrollbar to body
    document.body.classList.add('custom-scrollbar');
    
    return () => {
      document.body.classList.remove('custom-scrollbar');
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      <main className="scroll-snap-y scroll-snap-mandatory">
        <Hero />
        <About />
        <Philosophy />
        <Expertise />
        <Experience />
        <Testimonials />
        <Achievements />
        <Methods />
        <Resources />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;