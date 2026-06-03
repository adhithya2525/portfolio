'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Calendar, ExternalLink } from 'lucide-react';

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const certifications = [
    {
      title: 'Data Science Foundation',
      issuer: 'Professional Certification',
      year: '2024',
      description: 'Comprehensive foundation in data science principles, statistical analysis, and machine learning fundamentals',
    },
    {
      title: 'Beginner in C Programming',
      issuer: 'Programming Certification',
      year: '2023',
      description: 'Mastery of C programming fundamentals, syntax, and problem-solving techniques',
    },
    {
      title: 'Mastering Data Structures in C and C++',
      issuer: 'Advanced Programming Course',
      year: '2024',
      description: 'In-depth understanding of data structures, algorithms, and their implementation in C/C++',
    },
  ];

  return (
    <section id="certifications" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            <span className="gradient-text">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-6 rounded-xl card-hover"
              >
                <Award className="text-primary mb-4" size={32} />
                
                <h3 className="text-xl font-bold mb-2">{cert.title}</h3>
                
                <p className="text-accent text-sm font-semibold mb-3">{cert.issuer}</p>
                
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-4">
                  <Calendar size={16} />
                  <span>{cert.year}</span>
                </div>
                
                <p className="text-gray-400 text-sm">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
