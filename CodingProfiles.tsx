'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Star, TrendingUp } from 'lucide-react';

export default function CodingProfiles() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const profiles = [
    {
      platform: 'LeetCode',
      stats: '300+ Problems Solved',
      description: 'Consistent problem-solving across Easy, Medium, and Hard difficulties',
      color: 'from-orange-500 to-yellow-500',
      icon: Code,
    },
    {
      platform: 'SkillRack',
      stats: '1000+ Problems Solved',
      description: 'Extensive practice in data structures, algorithms, and competitive programming',
      color: 'from-green-500 to-emerald-500',
      icon: TrendingUp,
    },
    {
      platform: 'HackerRank',
      stats: '2★ Java | 1★ Python | 1★ SQL',
      description: 'Multi-language proficiency with star ratings across different domains',
      color: 'from-blue-500 to-cyan-500',
      icon: Star,
    },
  ];

  return (
    <section id="coding-profiles" className="section-padding bg-dark-card/30" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Coding <span className="gradient-text">Profiles</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {profiles.map((profile, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="glass rounded-xl overflow-hidden card-hover group"
              >
                <div className={`h-2 bg-gradient-to-r ${profile.color}`}></div>
                
                <div className="p-6">
                  <profile.icon className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={36} />
                  
                  <h3 className="text-2xl font-bold mb-2">{profile.platform}</h3>
                  
                  <div className={`text-lg font-bold bg-gradient-to-r ${profile.color} bg-clip-text text-transparent mb-3`}>
                    {profile.stats}
                  </div>
                  
                  <p className="text-gray-400 text-sm">{profile.description}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="mt-12 text-center"
          >
            <div className="glass p-8 rounded-xl inline-block">
              <h3 className="text-3xl font-bold mb-2">
                <span className="gradient-text">1300+</span>
              </h3>
              <p className="text-gray-400">Total Problems Solved Across All Platforms</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
