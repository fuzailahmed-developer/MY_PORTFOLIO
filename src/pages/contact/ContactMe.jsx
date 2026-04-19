import React, { useState, useEffect } from "react";
import { Typography, Alert } from "@material-tailwind/react";
import { motion } from "framer-motion";

const URL = import.meta.env.VITE_URL;

const ContactMe = () => {
  const [loading, setLoading] = useState(false);
  const [alert, setAlert] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);
    const formData = {
      firstName: data.get("firstName"),
      lastName: data.get("lastName"),
      email: data.get("email"),
      message: data.get("message"),
    };

    if (!formData.firstName || !formData.email || !formData.message) {
      setAlert({ severity: "error", message: "Please fill in all required fields." });
      return;
    }

    setLoading(true);
    try {
      const response = await fetch(URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        event.target.reset();
        setAlert({ severity: "success", message: "Message sent entirely." });
      } else {
        setAlert({ severity: "error", message: "Transmission failed." });
      }
    } catch (error) {
      setAlert({ severity: "error", message: "Network error occurred." });
    } finally {
      setLoading(false);
      setTimeout(() => setAlert(null), 5000);
    }
  };

  const InputField = ({ id, name, type, placeholder, required }) => (
    <div className="w-full border-b border-white/20 relative group">
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        className="w-full bg-transparent text-foreground py-4 text-xl md:text-3xl font-poppins outline-none placeholder-muted focus:placeholder-transparent peer"
        placeholder={placeholder}
      />
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-second transition-all duration-500 ease-[0.77,0,0.175,1] peer-focus:w-full"></div>
    </div>
  );

  return (
    <div id="contact-me" className="py-16 lg:py-32 relative z-10 w-full border-t border-white/10">
      <div className="flex flex-col lg:flex-row gap-16 justify-between items-start">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: [0.77, 0, 0.175, 1] }}
          viewport={{ once: true }}
          className="lg:w-1/2"
        >
          <Typography
            variant="h2"
            className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold font-poppins text-foreground leading-none tracking-tighter mb-8"
          >
            LET'S<br />
            <span className="text-second">TALK.</span>
          </Typography>

          <Typography className="text-muted font-mono uppercase tracking-[0.2em] text-sm md:w-2/3">
            Available for freelance opportunities and full-time positions. Reach out and let's build something remarkable.
          </Typography>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.77, 0, 0.175, 1] }}
          viewport={{ once: true }}
          className="lg:w-1/2 w-full"
        >
          <form onSubmit={handleSubmit} className="flex flex-col gap-12">
            <div className="flex flex-col md:flex-row gap-10">
              <InputField id="firstName" name="firstName" type="text" placeholder="First Name *" required />
              <InputField id="lastName" name="lastName" type="text" placeholder="Last Name" />
            </div>

            <InputField id="email" name="email" type="email" placeholder="Email Address *" required />

            <div className="w-full border-b border-white/20 relative group">
              <textarea
                id="message"
                name="message"
                rows="3"
                required
                className="w-full bg-transparent text-foreground py-4 text-xl md:text-3xl font-poppins outline-none placeholder-muted focus:placeholder-transparent peer resize-none"
                placeholder="Message *"
              ></textarea>
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-second transition-all duration-500 ease-[0.77,0,0.175,1] peer-focus:w-full"></div>
            </div>

            <div className="flex justify-start mt-4">
              <button
                type="submit"
                disabled={loading}
                className="group relative px-12 py-5 bg-foreground text-background font-bold tracking-widest uppercase overflow-hidden text-sm flex items-center justify-center disabled:opacity-50"
              >
                <div className="absolute inset-0 w-full h-full bg-second -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[0.77,0,0.175,1]"></div>
                <span className="relative z-10 group-hover:text-black transition-colors duration-500">
                  {loading ? "Transmitting..." : "Send Request"}
                </span>
              </button>
            </div>
          </form>
        </motion.div>
      </div>

      {alert && (
        <div className="fixed bottom-10 right-10 z-50">
          <motion.div initial={{ x: 100, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 100, opacity: 0 }}>
            <div className={`px-6 py-4 font-mono font-bold text-sm uppercase tracking-widest border ${alert.severity === 'success' ? 'bg-second text-black border-second' : 'bg-accent text-white border-accent'}`}>
              {alert.message}
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default ContactMe;
