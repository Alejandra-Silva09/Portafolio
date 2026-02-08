'use client';

import { motion } from 'framer-motion';
import { Server, Database, Smartphone, Coffee, Code2, Globe } from 'lucide-react';

const skills = [
  { name: 'Node.js', icon: <Server className="w-8 h-8" />, category: 'Backend' },
  { name: 'PostgreSQL', icon: <Database className="w-8 h-8" />, category: 'Database' },
  { name: 'React Native', icon: <Smartphone className="w-8 h-8" />, category: 'Mobile' },
  { name: 'MySQL', icon: <Database className="w-8 h-8" />, category: 'Database' },
  { name: 'Java', icon: <Coffee className="w-8 h-8" />, category: 'Backend' },
  { name: 'Laravel', icon: <Code2 className="w-8 h-8" />, category: 'Backend' },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-white/30">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl font-serif text-gray-800">Mis Habilidades</h2>
          <div className="h-1 w-20 bg-rosegold mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass p-8 rounded-2xl flex flex-col items-center gap-4 text-center group"
            >
              <div className="text-rosegold group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <div>
                <h3 className="font-medium text-gray-800">{skill.name}</h3>
                <p className="text-xs text-rosegold-400 uppercase tracking-tighter">{skill.category}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
