'use client';

import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 px-6 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="space-y-8 text-center"
      >
        <h2 className="text-4xl font-serif text-gray-800">Sobre Mí</h2>
        <div className="h-1 w-20 bg-rosegold mx-auto rounded-full" />
        <p className="text-lg text-gray-600 leading-relaxed text-balance">
          Soy una desarrolladora Full Stack junior apasionada por crear experiencias digitales que combinen
          funcionalidad y estética. Mi enfoque se centra en construir soluciones web y móviles modernas,
          limpias y eficientes. Me encanta aprender nuevas tecnologías y enfrentar retos que me permitan
          crecer profesionalmente.
        </p>
        <p className="text-lg text-gray-600 leading-relaxed text-balance">
          Con una base sólida en tecnologías tanto de frontend como de backend, busco transformar ideas
          en realidades interactivas que aporten valor al usuario final.
        </p>
      </motion.div>
    </section>
  );
};

export default About;
