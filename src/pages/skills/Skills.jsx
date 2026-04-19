import React from "react";
import { Typography } from "@material-tailwind/react";
import { Icon } from "@iconify/react";
import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

const Skills = () => {
  const skillsRow1 = [
    { name: "React", icon: "devicon:react" },
    { name: "Next.js", icon: "devicon:nextjs" },
    { name: "TypeScript", icon: "devicon:typescript" },
    { name: "Node.js", icon: "devicon:nodejs" },
    { name: "Git", icon: "devicon:git" },
    { name: "GitHub", icon: "devicon:github" },
  ];
  
  const skillsRow2 = [
    { name: "HTML", icon: "devicon:html5" },
    { name: "CSS", icon: "devicon:css3" },
    { name: "JavaScript", icon: "devicon:javascript" },
    { name: "Tailwind", icon: "devicon:tailwindcss" },
    { name: "Bootstrap", icon: "devicon:bootstrap" },
    { name: "Figma", icon: "devicon:figma" },
  ];

  return (
    <div id="skills" className="py-32 relative z-10 w-full overflow-hidden border-t border-white/10">
      <div className="flex flex-col mb-16 px-4">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
           viewport={{ once: true }}
        >
          <Typography
            variant="h2"
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold font-poppins text-foreground leading-none tracking-tighter"
          >
            TECH<br />
            <span className="text-outline">STACK.</span>
          </Typography>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.2 }}
        viewport={{ once: true }}
        className="w-full relative py-12 flex flex-col gap-8"
      >
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none"></div>

        <Marquee pauseOnHover speed={50} gradient={false} direction="left">
          <div className="flex flex-nowrap items-center px-4">
            {skillsRow1.map((skill, index) => (
              <div key={index} className="flex items-center mx-12 md:mx-20 group cursor-default">
                <div className="text-6xl md:text-8xl text-muted group-hover:text-foreground transition-colors duration-500 mr-6">
                  <Icon icon={skill.icon} />
                </div>
                <Typography className="text-2xl md:text-4xl font-poppins font-bold text-transparent text-outline group-hover:-webkit-text-stroke-second group-hover:text-second transition-all duration-500 uppercase">
                  {skill.name}
                </Typography>
              </div>
            ))}
          </div>
        </Marquee>

        <Marquee pauseOnHover speed={40} gradient={false} direction="right">
          <div className="flex flex-nowrap items-center px-4">
            {skillsRow2.map((skill, index) => (
               <div key={index} className="flex items-center mx-12 md:mx-20 group cursor-default">
                <div className="text-6xl md:text-8xl text-muted group-hover:text-foreground transition-colors duration-500 mr-6">
                  <Icon icon={skill.icon} />
                </div>
                <Typography className="text-2xl md:text-4xl font-poppins font-bold text-transparent text-outline group-hover:-webkit-text-stroke-second group-hover:text-second transition-all duration-500 uppercase">
                  {skill.name}
                </Typography>
              </div>
            ))}
          </div>
        </Marquee>
      </motion.div>
    </div>
  );
};

export default Skills;
