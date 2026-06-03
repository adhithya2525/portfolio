'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <section id="education" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Education</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-16"></div>

          <div className="max-w-3xl mx-auto">
            <div className="relative border-l-2 border-primary/30 pl-8 ml-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="mb-10 relative"
              >
                <div className="absolute -left-[42px] top-0 w-8 h-8 rounded-full bg-primary flex items-center justify-center">
                  <GraduationCap size={18} />
                </div>
                
                <div className="glass p-6 rounded-xl">
                  <div className="flex items-center gap-2 text-primary mb-2">
                    <Calendar size={18} />
                    <span className="text-sm font-semibold">2022 - 2026</span>
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2">
                    B.Tech in Artificial Intelligence and Data Science
                  </h3>
                  
                  <p className="text-lg text-gray-400 mb-4">
                    Sri Eswar College of Engineering
                  </p>
                  
                  <div className="flex items-center gap-2 bg-primary/10 border border-primary/30 rounded-lg px-4 py-2 w-fit">
                    <Award className="text-primary" size={20} />
                    <span className="font-semibold">CGPA: <span className="text-primary">7.8</span></span>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <p className="text-gray-300">
                      <span className="text-accent font-semibold">Relevant Coursework:</span> Machine Learning, Deep Learning, Data Structures & Algorithms, Database Management, Software Engineering
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
