import React, { useEffect } from "react";
import { Typography } from "@material-tailwind/react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";


// Importing all project images
import toolsWebImg from "../../assets/Tools-Website.png";
import pizzaImg from "../../assets/pizza-img.png";
import businessWeb from "../../assets/p1.png";
import nexcent from "../../assets/p2.png";
import restaurant from "../../assets/restaurant.png";
import chatbot from "../../assets/chatbot.png";
import assistant from "../../assets/assistant.png";
import skill from "../../assets/skill.png";
import quiz from "../../assets/quizapp.png";
import gpt3 from "../../assets/gpt3.png";
import passwordImg from "../../assets/images/password.png";
import advanceTodoImg from "../../assets/images/advance-todo.png";
import gameImg from "../../assets/images/game-img.png";
import maintainiq from '../../assets/maintain-iq.png'


const allProjectsData = [
  {
    id: 1,
    image: maintainiq,
    title: "Maintain IQ",
    category: "React / State",
    liveDemoLink: "https://hackathon-project-five-delta.vercel.app/",
    sourceCodeLink: "https://github.com/fuzailahmed-developer/HACKATHON_PROJECT",
  },
  { id: 2, image: toolsWebImg, title: "Tailwind UI", category: "React / Design", liveDemoLink: "https://react-tailwind-ui-project-one.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/React-Tailwind-UI-Project" },
  { id: 3, image: skill, title: "Education Platform", category: "React / Tailwind", liveDemoLink: "https://education-website-project-eta.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/Education-Website-Project" },
  { id: 4, image: "https://github.com/fuzailahmed-developer/CSS-Projects/blob/main/NexaAi/nexa.png?raw=true", title: "Nexa AI Clone", category: "HTML / CSS / JS", liveDemoLink: "https://nexa-ai-clone-by-fuzail.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/CSS-Projects/tree/main/NexaAi" },
  { id: 5, image: pizzaImg, title: "Pizza Delivery App", category: "Next.js / App", liveDemoLink: "https://first-nextjs-project-kappa-topaz.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/first-next_js-project" },
  { id: 6, image: restaurant, title: "Restaurant OS", category: "React / State", liveDemoLink: "https://react-restaurant-project-lovat.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/react-restaurant-project" },
  { id: 7, image: chatbot, title: "AI Chatbot", category: "React / Gemini API", liveDemoLink: "https://chatbot-react-gemini-roan.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/chatbot-react-gemini" },
  { id: 8, image: assistant, title: "Virtual Assistant", category: "React / API", liveDemoLink: "https://virtual-assistant-six-nu.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/virtual-assistant" },
  { id: 9, image: quiz, title: "React Quiz System", category: "React Application", liveDemoLink: "https://react-quiz-app-three-flame.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/react-quiz-app" },
  { id: 10, image: gpt3, title: "GPT-3 Landing", category: "React UI Clone", liveDemoLink: "https://gpt-3-clone-mu.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/GPT-3_CLONE" },
  { id: 11, image: passwordImg, title: "PassGen Tool", category: "React Utility", liveDemoLink: "https://password-generator-with-react-gamma.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/Password_Generator_With_React" },
  { id: 12, image: nexcent, title: "Nexcent Landing", category: "CSS Hackathon", liveDemoLink: "https://fuzailahmed-developer.github.io/CSS-Hackathon/", sourceCodeLink: "https://github.com/fuzailahmed-developer/CSS-Hackathon" },
  { id: 13, image: businessWeb, title: "Startup Web", category: "Bootstrap / HTML", liveDemoLink: "https://fuzailahmed-developer.github.io/business-website-bootstrap/", sourceCodeLink: "https://github.com/fuzailahmed-developer/business-website-bootstrap" },
  { id: 14, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/10.weather-app.png?raw=true", title: "Weather Forecast", category: "JS / API", liveDemoLink: "https://fuzail-weather-app.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/SMIT-Project-List/10_Weather-App" },
  { id: 15, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/16.country-project.png?raw=true", title: "Global Dashboard", category: "JS / REST APIs", liveDemoLink: "http://all-countries.details-api-project.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/Countries-Api-Project" },
  { id: 16, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/9.landing-page.png?raw=true", title: "Dynamic Launch", category: "Vanilla JS", liveDemoLink: "https://dynamic-landing-page.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/SMIT-Project-List/09_Dynamic-Landing-Page" },
  { id: 17, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/11.stop-watch.png?raw=true", title: "Timer App", category: "Vanilla JS", liveDemoLink: "https://my-stop-watch-project.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/16.StopWatch" },
  { id: 18, image: advanceTodoImg, title: "Advanced Todo", category: "JS / LocalStorage", liveDemoLink: "http://fuzail_advance_todo_app.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/20_Advance_Todo_App" },
  { id: 19, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/1.counter-app.png?raw=true", title: "Counter Engine", category: "JS App", liveDemoLink: "https://fuzail-counter-app.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/SMIT-Project-List/01_Counter-APP" },
  { id: 20, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/12.gradient-generator.png?raw=true", title: "Gradient Tool", category: "Web Utility", liveDemoLink: "https://gradient-generator-program.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/13.Gradient%20Genetor" },
  { id: 21, image: "https://github.com/fuzailahmed-developer/JS-Projects/blob/main/JS-Portfolio/5.calculator.png?raw=true", title: "Calc App", category: "Vanilla JS", liveDemoLink: "http://fuzail-calculator.surge.sh/", sourceCodeLink: "https://github.com/fuzailahmed-developer/JS-Projects/tree/main/09_Calculator" },
  { id: 22, image: gameImg, title: "Retro Snake", category: "HTML5 / Canvas", liveDemoLink: "https://snake-game-delta-hazel.vercel.app/", sourceCodeLink: "https://github.com/fuzailahmed-developer/snake-game" }
];

function ArchiveCard({ project, index }) {
  const handleButtonClick = (link) => {
    window.open(link, "_blank");
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group flex flex-col gap-4 border border-white/10 p-4 lux-card hover:border-second transition-colors duration-300"
    >
      <div className="w-full relative overflow-hidden aspect-video cursor-pointer bg-black/40" onClick={() => handleButtonClick(project.liveDemoLink)}>
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
          onError={(e) => e.target.src = '/images/profile-photo.jpg'}
        />
        <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors duration-500"></div>
      </div>

      <div className="flex flex-col flex-1 h-full">
        <Typography className="text-xl font-bold font-poppins text-foreground tracking-tight group-hover:text-second transition-colors duration-300 line-clamp-1">
          {project.title}
        </Typography>
        <Typography className="text-xs font-mono text-muted uppercase tracking-wider mt-1 mb-4">
          {project.category}
        </Typography>

        <div className="flex gap-4 mt-auto border-t border-white/5 pt-4">
          <button
            onClick={(e) => { e.stopPropagation(); handleButtonClick(project.liveDemoLink); }}
            className="flex-1 text-center font-mono text-xs uppercase tracking-widest text-background bg-foreground hover:bg-second px-4 py-2 font-bold transition-colors"
          >
            Live App
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); handleButtonClick(project.sourceCodeLink); }}
            className="flex-1 text-center font-mono text-xs uppercase tracking-widest border border-white/20 text-foreground hover:border-second hover:text-second px-4 py-2 transition-colors"
          >
            Code
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function AllProjects() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="bg-background text-foreground min-h-screen relative pt-32 pb-24 px-6 md:px-16 overflow-x-hidden">
      <div className="noise-overlay"></div>

      <div className="flex justify-between items-center mb-16 max-w-7xl mx-auto">
        <Link to="/" className="flex items-center gap-2 hover:text-second transition-colors text-muted hover:-translate-x-2 transform duration-300">
          <Icon icon="mdi:arrow-left" width={24} />
          <span className="font-mono text-xs uppercase tracking-widest font-bold">Back to Home</span>
        </Link>
        <Typography className="font-poppins font-bold text-2xl tracking-tighter text-foreground">
          F. <span className="text-second">A.</span>
        </Typography>
      </div>

      <div className="max-w-7xl mx-auto mb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
        >
          <Typography
            variant="h1"
            className="text-5xl md:text-8xl lg:text-[100px] font-bold font-poppins text-foreground leading-none tracking-tighter"
          >
            THE<br />
            <span className="text-outline text-second">ARCHIVE.</span>
          </Typography>
          <Typography className="text-muted font-mono uppercase tracking-[0.2em] text-sm mt-6">
            A comprehensive collection of 20+ projects spanning React, Next.js, and Vanilla JS.
          </Typography>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
        {allProjectsData.map((project, index) => (
          <ArchiveCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}

export default AllProjects;
