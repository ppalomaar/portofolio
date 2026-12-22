import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-20 px-4 md:px-6 lg:px-12" ref={ref}>
      <div className="max-w-[65ch] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl lg:text-4xl font-bold text-neutral-900 dark:text-neutral-100 mb-12 text-center"
        >
          Tentang Saya
        </motion.h2>

        <div className="prose prose-neutral dark:prose-invert max-w-none">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            className="text-lg leading-relaxed mb-6 text-neutral-600 dark:text-neutral-300"
          >
            Hello! Im Paloma Ransi, an Information Systems fresh graduate from UPN Veteran Jawa Timur
            (GPA 3.87). My journey started with turning messy data into clear stories. 
          </motion.p>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            className="text-lg leading-relaxed text-neutral-600 dark:text-neutral-300"
          >
            Right now, Im focused on data and business analytics using Excel, SQL, Python, Tableau, and Looker Studio
            to uncover coverage gaps, automate reporting, and support practical decisions. I believe good data
            makes everyday choices sharper, and I keep building to turn complex numbers into insights people can actually use.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
