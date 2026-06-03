'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Medal } from 'lucide-react';

export default function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const achievements = [
    {
      icon: Trophy,
      title: 'Second Place - Freshathon 2025',
      description: 'Secured 2nd position in college-level hackathon competing with 50+ teams',
      year: '2025',
      color: 'text-yellow-400',
      gradient: 'from-yellow-400 to-orange-500',
    },
    {
      icon: Medal,
      title: 'First Place - Paper Presentation',
      description: 'Won 1st prize in intercollege technical paper presentation at CIT',
      year: '2024',
      color: 'text-blue-400',
      gradient: 'from-blue-400 to-cyan-500',
    },
  ];

  return (
    <section id="achievements" className="section-padding bg-dark-card/30" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                className="glass p-6 rounded-xl card-hover relative overflow-hidden"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${achievement.gradient} opacity-10 rounded-full -mr-16 -mt-16`}></div>
                
                <div className="relative">
                  <achievement.icon className={`${achievement.color} mb-4`} size={40} />
                  
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="text-xl font-bold pr-4">{achievement.title}</h3>
                    <span className="text-sm font-semibold bg-primary/20 px-3 py-1 rounded-full whitespace-nowrap">
                      {achievement.year}
                    </span>
                  </div>
                  
                  <p className="text-gray-400">{achievement.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
