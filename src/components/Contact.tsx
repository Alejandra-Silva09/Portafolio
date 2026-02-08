'use client';

import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-rosegold-50/50">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-serif text-gray-800 mb-8">¡Hablemos!</h2>
        <p className="text-lg text-gray-600 mb-12">
          ¿Tienes un proyecto interesante o simplemente quieres saludar?
          Me encantaría conectar contigo.
        </p>

        <div className="flex justify-center gap-8">
          <motion.a
            whileHover={{ scale: 1.1, y: -5 }}
            href="https://github.com/rosnelissilva"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white rounded-full text-gray-800 shadow-md hover:text-rosegold transition-colors"
          >
            <Github className="w-8 h-8" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, y: -5 }}
            href="https://linkedin.com/in/rosnelis-silva"
            target="_blank"
            rel="noopener noreferrer"
            className="p-4 bg-white rounded-full text-gray-800 shadow-md hover:text-rosegold transition-colors"
          >
            <Linkedin className="w-8 h-8" />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.1, y: -5 }}
            href="mailto:tuemail@ejemplo.com"
            className="p-4 bg-white rounded-full text-gray-800 shadow-md hover:text-rosegold transition-colors"
          >
            <Mail className="w-8 h-8" />
          </motion.a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
