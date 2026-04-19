import React, { useState, useEffect } from "react";
import { ThemeProvider } from "@material-tailwind/react";
import { motion, AnimatePresence } from "framer-motion";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import NavBar from "./components/Navbar";
import Hero from "./pages/hero/Hero";
import AboutMe from "./pages/about/AboutMe";
import Footer from "./components/Footer";
import Skills from "./pages/skills/Skills";
import Projects from "./pages/projects/Projects";
import AllProjects from "./pages/projects/AllProjects";
import ContactMe from "./pages/contact/ContactMe";
import ScrollUpButton from "./components/ScrollUpButton";
import "./App.css";
import { Typography } from "@material-tailwind/react";

const Loader = ({ onLoadingComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(onLoadingComplete, 800);
          return 100;
        }
        return prev + Math.floor(Math.random() * 10) + 1;
      });
    }, 150);
    return () => clearInterval(timer);
  }, [onLoadingComplete]);

  return (
    <motion.div
      initial={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
      className="fixed inset-0 z-[100] bg-background flex flex-col items-center justify-center pointer-events-none"
    >
      <div className="absolute inset-0 flex items-center justify-center opacity-5">
         <h1 className="text-[20vw] font-bold tracking-tighter whitespace-nowrap text-white">FA.</h1>
      </div>
      <div className="z-10 flex flex-col items-center">
        <Typography variant="h2" className="text-second font-mono text-5xl md:text-7xl mb-4 font-bold tracking-tighter">
          {progress}%
        </Typography>
        <div className="w-64 h-1 bg-white/10 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-second"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
          />
        </div>
        <Typography className="text-muted mt-6 font-mono text-xs uppercase tracking-[0.3em]">
          Initializing Experience
        </Typography>
      </div>
    </motion.div>
  );
};

const MainPortfolio = () => {
  return (
    <div className="m-0 sm:px-10 px-5 lg:px-16 xl:px-20 2xl:px-24">
      <NavBar />
      <Hero />
      <AboutMe />
      <Skills />
      <Projects />
      <ContactMe />
      <Footer />
      <ScrollUpButton />
    </div>
  );
}

const AppContent = () => {
  const [isLoading, setIsLoading] = useState(true);
  const location = useLocation();

  useEffect(() => {
    // Only show loader on initial root load
    if (location.pathname !== '/') {
      setIsLoading(false);
    }
  }, [location.pathname]);

  return (
    <div className="bg-background text-foreground min-h-screen relative selection:bg-second selection:text-black">
      <div className="noise-overlay"></div>
      
      <AnimatePresence>
        {isLoading && <Loader onLoadingComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <div className={`transition-opacity duration-1000 ${isLoading ? "opacity-0 h-screen overflow-hidden" : "opacity-100"}`}>
        <Routes>
          <Route path="/" element={<MainPortfolio />} />
          <Route path="/projects" element={<AllProjects />} />
        </Routes>
      </div>
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
