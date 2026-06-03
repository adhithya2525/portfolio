'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Brain, Code, Trophy, Target } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const highlights = [
    { icon: Brain, title: 'AI & ML', desc: 'Deep learning models for healthcare applications' },
    { icon: Code, title: 'Full Stack', desc: 'End-to-end web application development' },
    { icon: Trophy, title: '1300+ Problems', desc: 'Across competitive programming platforms' },
    { icon: Target, title: 'Problem Solver', desc: 'Analytical mindset with practical solutions' },
  ];

  return (
    <section id="about" className="section-padding bg-dark-card/30" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-12"></div>

          <div className="max-w-4xl mx-auto mb-16">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              I'm a B.Tech student specializing in <span className="text-primary font-semibold">Artificial Intelligence and Data Science</span> at Sri Eswar College of Engineering with a CGPA of 7.8. My passion lies at the intersection of AI, machine learning, and software engineering.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              With expertise in developing <span className="text-secondary font-semibold">intelligent systems</span> like diabetic retinopathy detection using deep learning, I combine theoretical knowledge with practical implementation. My experience spans from building <span className="text-accent font-semibold">full-stack applications</span> with Spring Boot and Flask to solving complex algorithmic challenges.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              I've proven my problem-solving abilities by solving <span className="text-primary font-semibold">1300+ coding problems</span> across multiple platforms and winning competitive programming competitions. I'm actively seeking internship opportunities where I can contribute to innovative AI/ML projects and continue growing as a software engineer.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="glass p-6 rounded-xl card-hover text-center"
              >
                <item.icon className="w-12 h-12 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
