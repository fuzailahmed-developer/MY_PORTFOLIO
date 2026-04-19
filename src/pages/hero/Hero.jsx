import React, { useState, useEffect } from "react";
import { Typography } from "@material-tailwind/react";
import Typewriter from "typewriter-effect";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  const handleButtonClick = (link) => {
    if (link.startsWith("#")) {
      const targetElement = document.querySelector(link);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    } else {
      window.open(link, "_blank");
    }
  };

  return (
    <div className="relative min-h-[100vh] flex flex-col justify-center items-start pt-20 z-10 w-full overflow-hidden">
      
      {/* Dynamic Cursor Follower Spot (very subtle) */}
      <motion.div
        className="fixed top-0 left-0 w-[500px] h-[500px] rounded-full bg-second/5 blur-[120px] pointer-events-none z-[-1]"
        animate={{
          x: mousePosition.x - 250,
          y: mousePosition.y - 250,
        }}
        transition={{ type: "tween", ease: "backOut", duration: 1.5 }}
      />

      <div className="w-full flex flex-col md:flex-row items-center justify-between gap-12 mt-8 md:mt-0">
        
        <div className="w-full md:w-3/5 flex flex-col items-start justify-center z-10 mt-8 md:mt-0">
          <motion.div
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.77, 0, 0.175, 1], delay: 0.2 }}
          >
            <Typography
              variant="h1"
              className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold text-foreground font-poppins leading-[0.9] tracking-tighter"
            >
              FUZAIL<br />
              <span className="text-outline">AHMED.</span>
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            className="mt-6 mb-8 md:mb-12 flex items-center gap-4"
          >
            <div className="h-[2px] w-8 md:w-12 bg-second"></div>
            <Typography className="text-sm md:text-xl font-mono text-second uppercase tracking-[0.2em] h-[30px] md:h-auto">
               <Typewriter
                options={{
                  strings: [
                    "Frontend Developer",
                    "MERN Specialist",
                    "UI/UX Enthusiast",
                  ],
                  autoStart: true,
                  delay: 50,
                  loop: true,
                  cursor: "_",
                }}
              />
            </Typography>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-start gap-6 w-full"
          >
            <button
              onClick={() => handleButtonClick("#projects")}
              className="group relative px-8 py-4 bg-foreground text-background font-bold tracking-widest uppercase overflow-hidden w-full sm:w-auto text-sm flex items-center justify-center gap-3"
            >
              <div className="absolute inset-0 w-full h-full bg-second -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.77,0,0.175,1]"></div>
              <span className="relative z-10 flex items-center gap-2 group-hover:text-black transition-colors duration-500">
                View Work <Icon icon="mdi:arrow-right" className="group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </button>

            <button
              onClick={() =>
                handleButtonClick(
                  "https://drive.google.com/file/d/19QfyYT60jpet8Mh0JuUKt4AFauOFHzFp/view?usp=drive_link"
                )
              }
              className="group px-8 py-4 border border-white/20 text-foreground font-bold tracking-widest uppercase hover:border-second hover:text-second transition-all duration-300 w-full sm:w-auto text-sm text-center"
            >
              Resume
            </button>
          </motion.div>
        </div>

        {/* Minimalist Image Layout */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.77, 0, 0.175, 1], delay: 0.4 }}
          className="w-full md:w-2/5 flex justify-end items-center relative"
        >
          <div className="relative w-64 h-64 md:w-80 md:h-80 lg:w-[400px] lg:h-[500px]">
            {/* Abstract geometric frame */}
            <div className="absolute top-8 -left-8 w-full h-full border border-second/50 z-0 hidden lg:block"></div>
            
            <div className="w-full h-full overflow-hidden bg-card z-10 relative lux-card filter grayscale hover:grayscale-0 transition-all duration-1000">
              <img
                src="/images/profile-photo.jpg"
                alt="FA"
                className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-1000"
              />
            </div>
            
            {/* Floating label */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -bottom-6 right-0 md:-right-6 bg-second text-black font-mono text-xs font-bold px-4 py-2 z-20 flex gap-2 items-center shadow-xl whitespace-nowrap"
            >
              <span className="w-2 h-2 rounded-full bg-black animate-pulse"></span>
              AVAILABLE FOR HIRE
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-0 flex items-center gap-4 hidden md:flex"
      >
        <Typography className="text-xs font-mono text-muted uppercase tracking-[0.2em] transform -rotate-90 origin-left ml-2">
          Scroll Down
        </Typography>
        <div className="w-[1px] h-24 bg-white/20 overflow-hidden ml-6">
          <motion.div 
            className="w-full h-1/2 bg-second"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
      </motion.div>
    </div>
  );
}

export default Hero;
