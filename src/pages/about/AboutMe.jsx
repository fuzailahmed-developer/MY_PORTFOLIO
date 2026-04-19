import React from "react";
import { Typography } from "@material-tailwind/react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

function AboutMe() {
  return (
    <div id="about-me" className="py-32 relative z-10 w-full min-h-[80vh] flex flex-col justify-center border-t border-white/10">
      <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 w-full">
        
        {/* Massive header column */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          viewport={{ once: true }}
          className="lg:w-1/2 flex flex-col justify-between"
        >
          <Typography
            variant="h2"
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold font-poppins text-foreground leading-none tracking-tighter"
          >
            THE<br />
            <span className="text-second">CODER.</span>
          </Typography>
          
          <div className="hidden lg:block mt-32">
            <Typography className="text-xs font-mono uppercase tracking-[0.3em] text-muted mb-4">
              Currently
            </Typography>
            <div className="lux-card  p-6 border border-white/10 inline-block">
              <Typography className="text-foreground font-mono font-bold flex items-center gap-3">
                <span className="w-2 h-2 bg-second rounded-full animate-pulse"></span>
                Student @ SMIT
              </Typography>
            </div>
          </div>
        </motion.div>

        {/* Content column */}
        <div className="lg:w-1/2 flex flex-col gap-16 pt-4 lg:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
            viewport={{ once: true }}
          >
            <Icon icon="mdi:format-quote-open" className="text-6xl text-second/20 mb-6" />
            <Typography className="text-xl md:text-3xl font-poppins text-foreground leading-snug font-medium">
              I build immersive digital experiences. Aspiring Frontend and MERN Stack Developer, focused on crafting state-of-the-art web solutions. Eager to turn challenging concepts into robust, pixel-perfect realities.
            </Typography>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.77, 0, 0.175, 1] }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-white/10"
          >
            <div>
              <Typography className="text-xs font-mono uppercase tracking-[0.3em] text-muted mb-6">
                Education
              </Typography>
              <div className="flex flex-col gap-2">
                <Typography className="text-foreground font-poppins font-bold text-xl">
                  Web & App Dev
                </Typography>
                <Typography className="text-muted font-poppins">
                  SMIT Training
                </Typography>
                <Typography className="text-second font-mono text-sm mt-2">
                  Feb 2025 - Present
                </Typography>
              </div>
            </div>

            <div>
              <Typography className="text-xs font-mono uppercase tracking-[0.3em] text-muted mb-6">
                Focus Areas
              </Typography>
              <ul className="flex flex-col gap-3">
                {['React.js Architecture', 'Interactive Animations', 'MERN Stack', 'UI / UX Implementation'].map((item, i) => (
                  <li key={i} className="text-foreground font-poppins flex items-center gap-3">
                    <Icon icon="mdi:arrow-right" className="text-second" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
          
          <div className="lg:hidden mt-8">
            <div className="lux-card p-6 border border-white/10 w-full flex items-center justify-between">
              <Typography className="text-foreground font-mono font-bold flex items-center gap-3">
                <span className="w-2 h-2 bg-second rounded-full animate-pulse"></span>
                Student @ SMIT
              </Typography>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AboutMe;
