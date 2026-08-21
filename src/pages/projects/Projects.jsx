import React from "react";
import { Typography } from "@material-tailwind/react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";
import toolsWebImg from "../../assets/Tools-Website.png"
import pizzaImg from "../../assets/pizza-img.png"
import businessWeb from "../../assets/p1.png"
import nexcent from "../../assets/p2.png"
import restaurant from "../../assets/restaurant.png"
import chatbot from "../../assets/chatbot.png"
import maintainiq from '../../assets/maintain-iq.png'

// Using a subset of projects for a more curated high-end feel
const projectsData = [
  {
    id: 1,
    image: maintainiq,
    title: "Maintain IQ",
    category: "React / State",
    liveDemoLink: "https://hackathon-project-five-delta.vercel.app/",
    sourceCodeLink: "https://github.com/fuzailahmed-developer/HACKATHON_PROJECT",
  },
  {
    id: 2,
    image: pizzaImg,
    title: "Pizza Delivery",
    category: "Next.js / App",
    liveDemoLink: "https://first-nextjs-project-kappa-topaz.vercel.app/",
    sourceCodeLink: "https://github.com/fuzailahmed-developer/first-next_js-project",
  },
  {
    id: 3,
    image: restaurant,
    title: "Restaurant App",
    category: "React / State",
    liveDemoLink: "https://react-restaurant-project-lovat.vercel.app/",
    sourceCodeLink: "https://github.com/fuzailahmed-developer/react-restaurant-project",
  },
  {
    id: 4,
    image: toolsWebImg,
    title: "Tailwind UI",
    category: "React / Design",
    liveDemoLink: "https://react-tailwind-ui-project-one.vercel.app/",
    sourceCodeLink: "https://github.com/fuzailahmed-developer/React-Tailwind-UI-Project",
  }
];

function ProjectCard({ project, index }) {
  const handleButtonClick = (link) => {
    window.open(link, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.77, 0, 0.175, 1], delay: index * 0.1 }}
      viewport={{ once: true, margin: "-100px" }}
      className="group flex flex-col gap-6"
    >
      <div className="w-full relative overflow-hidden aspect-[4/3] lux-card group-hover:border-second transition-colors duration-500 cursor-pointer" onClick={() => handleButtonClick(project.liveDemoLink)}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-black/50 group-hover:bg-transparent transition-colors duration-500"></div>

        {/* Hover View Project Badge */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="w-24 h-24 rounded-full bg-second flex items-center justify-center text-black font-bold uppercase tracking-widest text-xs scale-50 group-hover:scale-100 transition-transform duration-500 ease-[0.77,0,0.175,1]">
            View
          </div>
        </div>
      </div>

      <div className="flex justify-between items-start border-b border-white/10 pb-6">
        <div>
          <Typography className="text-xl md:text-3xl font-bold font-poppins text-foreground tracking-tight group-hover:text-second transition-colors duration-300">
            {project.title}
          </Typography>
          <Typography className="text-sm font-mono text-muted uppercase tracking-widest mt-2">
            {project.category}
          </Typography>
        </div>

        <button
          onClick={(e) => { e.stopPropagation(); handleButtonClick(project.sourceCodeLink); }}
          className="text-muted hover:text-white transition-colors p-2"
          aria-label="Code"
        >
          <Icon icon="lucide:github" width={28} height={28} />
        </button>
      </div>
    </motion.div>
  );
}

function Projects() {
  return (
    <div id="projects" className="py-32 min-h-screen relative z-10 border-t border-white/10">
      <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          viewport={{ once: true }}
        >
          <Typography
            variant="h1"
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[120px] font-bold font-poppins text-foreground leading-none tracking-tighter"
          >
            SELECTED<br />
            <span className="text-outline">WORKS.</span>
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          viewport={{ once: true }}
          className="hidden md:block w-1/3"
        >
          <Typography className="text-muted font-mono uppercase tracking-[0.2em] text-sm">
            Showcasing a curated selection of development projects. Focused on performance, architecture, and bold design.
          </Typography>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 w-full">
        {projectsData.map((project, index) => (
          <div key={project.id} className={index % 2 !== 0 ? "md:mt-32" : ""}>
            <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      <div className="w-full flex justify-center mt-32">
        <Link
          to="/projects"
          className="group flex flex-col items-center justify-center gap-4"
        >
          <div className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-foreground group-hover:border-foreground transition-colors duration-500">
            <Typography className="text-xs font-bold font-mono uppercase tracking-widest text-foreground group-hover:text-background flex items-center gap-2">
              View All <Icon icon="mdi:arrow-right" width={20} />
            </Typography>
          </div>
        </Link>
      </div>
    </div>
  );
}

export default Projects;



