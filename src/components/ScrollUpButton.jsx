import React, { useState, useEffect } from "react";
import { Icon } from "@iconify/react";

const ScrollUpButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 500;
      setVisible(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div
      className={`fixed bottom-10 right-6 md:right-10 z-50 transition-all duration-700 transform ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20 pointer-events-none"
      }`}
    >
      <button
        onClick={handleClick}
        className="group relative w-14 h-14 bg-card border border-white/20 flex flex-col items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-second -translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[0.77,0,0.175,1]"></div>
        <Icon icon="mdi:arrow-up" height={24} width={24} className="text-foreground group-hover:text-black z-10 transition-colors duration-500 relative" />
      </button>
    </div>
  );
};

export default ScrollUpButton;
