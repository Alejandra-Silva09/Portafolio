'use client';

import { motion } from 'framer-motion';

const projects = [
  { title: 'Próximamente', description: 'Proyecto en desarrollo con tecnologías modernas.', tags: ['React', 'Node'] },
  { title: 'Próximamente', description: 'Explorando nuevas fronteras en el desarrollo móvil.', tags: ['React Native'] },
  { title: 'Próximamente', description: 'Soluciones eficientes de backend y bases de datos.', tags: ['PostgreSQL', 'Java'] },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 max-w-6xl mx-auto">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl font-serif text-gray-800">Proyectos Destacados</h2>
        <div className="h-1 w-20 bg-rosegold mx-auto rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="group relative overflow-hidden rounded-3xl aspect-[4/5] bg-rosegold-50 flex items-center justify-center p-8 border border-rosegold-100"
          >
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-serif text-gray-800">{project.title}</h3>
              <p className="text-gray-600">{project.description}</p>
              <div className="flex flex-wrap justify-center gap-2">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-white text-rosegold border border-rosegold-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="absolute inset-0 bg-rosegold/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
