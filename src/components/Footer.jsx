import React from "react";
import { Typography } from "@material-tailwind/react";

function Footer() {
  return (
    <footer className="w-full relative mt-16 lg:mt-24 border-t border-white/10 bg-background pt-24 pb-12 overflow-hidden">
      <div className="w-full text-center relative z-10 px-4 md:px-8 py-8">
        <Typography
          variant="h1"
          className="text-[12vw] sm:text-[14vw] font-bold font-poppins text-white/20 leading-none tracking-tighter absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none w-full"
        >
          FUZAIL
        </Typography>

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mt-12 md:px-12">
          <Typography className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
            © {new Date().getFullYear()} Fuzail Ahmed.
          </Typography>

          <div className="flex gap-8">
            <a href="https://github.com/fuzailahmed-developer" target="_blank" rel="noreferrer" className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground hover:text-second transition-colors">GITHUB</a>
            <a href="https://www.linkedin.com/in/fuzail-ahmed-5bb991355/" target="_blank" rel="noreferrer" className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground hover:text-second transition-colors">LINKEDIN</a>
            <a href="https://wa.me/923162552534" target="_blank" rel="noreferrer" className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-foreground hover:text-second transition-colors">WHATSAPP</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
