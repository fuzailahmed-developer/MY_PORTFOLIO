import React, { useState, useEffect } from "react";
import { Navbar, Typography, Collapse } from "@material-tailwind/react";
import { Icon } from "@iconify/react";
import { motion, AnimatePresence } from "framer-motion";

export function NavBar() {
  const [openNav, setOpenNav] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pages = ["About Me", "Skills", "Projects", "Contact Me"];

  const [darkMode, setDarkMode] = useState(true);

  // Keep dark mode toggle logic just in case, but theme is forced dark
  const handleToggle = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark", !darkMode);
  };

  useEffect(() => {
    document.documentElement.classList.add("dark");

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    const handleResize = () => {
      if (window.innerWidth >= 960) {
        setOpenNav(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    }
  }, []);

  return (
    <>
      {/* Desktop & Mobile Header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'lux-nav py-4' : 'bg-transparent py-8 pointer-events-none'}`}>
        <div className="w-full flex items-center justify-between px-6 lg:px-12 pointer-events-auto">
          {/* Logo */}
          <a href="#" className="font-poppins font-bold text-2xl tracking-tighter text-foreground z-50">
            F. <span className="text-second">A.</span>
          </a>

          {/* Desktop Links (Hidden on small) */}
          <div className="hidden lg:flex items-center gap-12">
            {pages.map((page) => (
              <a
                key={page}
                href={`#${page.toLowerCase().replace(/\s+/g, "-")}`}
                className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground hover:text-second transition-colors relative group"
              >
                {page}
                <span className="absolute -bottom-2 left-0 w-full h-[2px] bg-second scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
              </a>
            ))}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-8 z-50">
             <div className="hidden lg:flex items-center gap-4">
               <a href="https://github.com/fuzailahmed-developer" target="_blank" rel="noreferrer" className="text-foreground hover:text-second transition-colors">
                 <Icon icon="mdi:github" width={24} height={24} />
               </a>
               <a href="https://www.linkedin.com/in/fuzail-ahmed-5bb991355/" target="_blank" rel="noreferrer" className="text-foreground hover:text-second transition-colors">
                 <Icon icon="mdi:linkedin" width={24} height={24} />
               </a>
             </div>
             
             {/* Menu Toggle button */}
             <button
               onClick={() => setOpenNav(!openNav)}
               className="lg:hidden text-foreground hover:text-second transition-colors"
             >
                <Icon icon={openNav ? "mdi:close" : "mdi:menu"} width={32} height={32} />
             </button>
          </div>
        </div>
      </nav>

      {/* Full Screen Mobile Menu Overlay */}
      <AnimatePresence>
        {openNav && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: [0.77, 0, 0.175, 1] }}
            className="fixed inset-0 z-40 bg-background flex flex-col justify-center items-center lg:hidden"
          >
            <div className="flex flex-col gap-10 items-center">
              {pages.map((page, i) => (
                <motion.a
                  key={page}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + (i * 0.1), duration: 0.5 }}
                  href={`#${page.toLowerCase().replace(/\s+/g, "-")}`}
                  onClick={() => setOpenNav(false)}
                  className="font-poppins text-4xl font-bold uppercase tracking-widest text-foreground hover:text-second transition-colors"
                >
                  {page}
                </motion.a>
              ))}
            </div>
            
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ delay: 0.8 }}
               className="absolute bottom-12 flex gap-8"
            >
               <a href="https://github.com/fuzailahmed-developer" target="_blank" rel="noreferrer" className="text-muted hover:text-second transition-colors">
                 <Icon icon="mdi:github" width={32} height={32} />
               </a>
               <a href="https://www.linkedin.com/in/fuzail-ahmed-5bb991355/" target="_blank" rel="noreferrer" className="text-muted hover:text-second transition-colors">
                 <Icon icon="mdi:linkedin" width={32} height={32} />
               </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default NavBar;
