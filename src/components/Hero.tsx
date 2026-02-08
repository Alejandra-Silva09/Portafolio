'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative px-6 pt-20">
      {/* Background Decorative Elements */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 90, 0],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 -left-20 w-64 h-64 bg-rosegold-100 rounded-full blur-3xl opacity-50 -z-10"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          rotate: [0, -90, 0],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-1/4 -right-20 w-80 h-80 bg-soft-blush rounded-full blur-3xl opacity-50 -z-10"
      />

      <div className="flex flex-col items-center text-center space-y-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-white shadow-xl"
        >
          <Image
            src="/profile.png"
            alt="Rosnelis Silva"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-serif text-gray-800"
          >
            Rosnelis Silva
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl md:text-2xl text-rosegold-600 font-light tracking-widest uppercase"
          >
            Full Stack Developer
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex gap-4"
        >
          <a href="#projects" className="bg-rosegold text-white px-8 py-3 rounded-full hover:bg-rosegold-600 transition-all shadow-lg hover:shadow-rosegold-200">
            Ver Proyectos
          </a>
          <a href="#contact" className="border border-rosegold text-rosegold px-8 py-3 rounded-full hover:bg-rosegold-50 transition-all">
            Contactar
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
