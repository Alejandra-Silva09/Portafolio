'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const Navbar = () => {
  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center p-6"
    >
      <div className="glass px-8 py-3 rounded-full flex gap-8 items-center">
        <Link href="#home" className="text-sm font-medium hover:text-rosegold transition-colors">Inicio</Link>
        <Link href="#about" className="text-sm font-medium hover:text-rosegold transition-colors">Sobre Mí</Link>
        <Link href="#skills" className="text-sm font-medium hover:text-rosegold transition-colors">Habilidades</Link>
        <Link href="#projects" className="text-sm font-medium hover:text-rosegold transition-colors">Proyectos</Link>
        <Link href="#contact" className="text-sm font-medium hover:text-rosegold transition-colors">Contacto</Link>
      </div>
    </motion.nav>
  );
};

export default Navbar;
