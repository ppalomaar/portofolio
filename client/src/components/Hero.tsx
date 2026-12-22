"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { useState, useEffect, useMemo } from "react";

export function Hero() {
  const [currentText, setCurrentText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const texts = useMemo(
    () => [
      "Information Systems Graduate (GPA 3.87)", //[cite: 2]
      "Data Analytics & Visualization Enthusiast", //[cite: 1, 2]
      "Logistics & ATM Data Intern at BRI", //[cite: 1]
    ],
    []
  );

  useEffect(() => {
    const current = texts[currentIndex];

    if (!isDeleting && currentText === current) {
      const holdTimeout = setTimeout(() => {
        setIsDeleting(true);
      }, 1500);
      return () => clearTimeout(holdTimeout);
    }

    if (isDeleting && currentText === "") {
      const switchTimeout = setTimeout(() => {
        setIsDeleting(false);
        setCurrentIndex((prev) => (prev + 1) % texts.length);
      }, 100);
      return () => clearTimeout(switchTimeout);
    }

    const typingTimeout = setTimeout(() => {
      if (isDeleting) {
        setCurrentText((prev) => prev.slice(0, -1));
      } else {
        setCurrentText((prev) => current.slice(0, prev.length + 1));
      }
    }, isDeleting ? 100 : 150);

    return () => clearTimeout(typingTimeout);
  }, [currentText, isDeleting, currentIndex, texts]);

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-6 lg:px-12">
      <div className="w-full max-w-[65ch] mx-auto flex flex-col items-center text-center">
        {/* Profile Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="mb-8 flex justify-center"
        >
          <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-neutral-200 dark:border-neutral-700 shadow-lg shrink-0">
            <img
              src="/profile.jpeg"
              alt="Paloma Ransi Profile Photo" //[cite: 1]
              className="w-full h-full object-cover object-[50%_20%]"
              loading="eager"
            />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-4xl lg:text-6xl font-bold text-neutral-900 dark:text-neutral-100 mb-4"
        >
          Paloma Ransi
        </motion.h1>

        {/* Location & University */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-lg text-neutral-600 dark:text-neutral-400 mb-2"
        >
          Surabaya, East Java • UPN &ldquo;Veteran&rdquo; Jawa Timur
        </motion.p>

        {/* Typing Effect Subtitle */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
          className="text-xl lg:text-2xl text-neutral-600 dark:text-neutral-400 mb-6 min-h-[2rem] flex items-center justify-center"
        >
          <span>{currentText}</span>
          <span className="animate-pulse ml-0.5">|</span>
        </motion.div>

        {/* Quote */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="text-lg italic text-neutral-500 dark:text-neutral-400 mb-8"
        >
          &ldquo;Turning raw data and operational workflows into clear insights.&rdquo;
        </motion.p>

        {/* WhatsApp Contact Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="flex justify-center"
        >
          <a
            href="https://wa.me/6289528108486" //[cite: 1]
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-full font-medium transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
          >
            <MessageCircle className="w-5 h-5 mr-2" />
            Hubungi via WhatsApp
          </a>
        </motion.div>
      </div>
    </section>
  );
}