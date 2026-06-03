'use client';

import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Eye, Brain, FileText, ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const projects = [
    {
      title: 'AI Vision Scan',
      icon: Eye,
      problem: 'Early detection of diabetic retinopathy is critical for preventing vision loss, but manual diagnosis is time-consuming and requires expert ophthalmologists.',
      tech: ['Python', 'TensorFlow', 'MobileNetV2', 'Flask', 'OpenCV'],
      features: [
        'Deep learning model for automated retinal image analysis',
        'MobileNetV2 architecture for efficient inference',
        'Real-time diagnosis with 90%+ accuracy',
        'Image preprocessing pipeline for enhanced detection',
        'Flask-based REST API for seamless integration',
      ],
      impact: 'Enables rapid screening of diabetic patients, potentially preventing blindness through early intervention',
      gradient: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'Project Idea Board',
      icon: FileText,
      problem: 'Organizations struggle to efficiently collect, evaluate, and manage innovative project ideas from team members, leading to lost opportunities.',
      tech: ['Java', 'Spring Boot', 'MySQL', 'Thymeleaf', 'REST API'],
      features: [
        'Full-stack web application with Spring Boot backend',
        'MySQL database for persistent data storage',
        'Admin approval workflow for idea validation',
        'Community voting system for democratic selection',
        'RESTful API architecture for scalability',
      ],
      impact: 'Streamlines innovation management, fostering collaborative ideation and transparent project selection',
      gradient: 'from-purple-500 to-pink-500',
    },
  ];

  return (
    <section id="projects" className="section-padding" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mb-16"></div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                className="glass rounded-xl overflow-hidden card-hover group"
              >
                <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
                
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-3 rounded-lg bg-gradient-to-r ${project.gradient}`}>
                      <project.icon size={24} className="text-white" />
                    </div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-accent mb-2">PROBLEM STATEMENT</h4>
                      <p className="text-gray-400 text-sm">{project.problem}</p>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-primary mb-2">TECHNOLOGIES</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech, i) => (
                          <span key={i} className="bg-primary/10 border border-primary/30 px-3 py-1 rounded-full text-xs font-semibold">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-secondary mb-2">KEY FEATURES</h4>
                      <ul className="space-y-1">
                        {project.features.map((feature, i) => (
                          <li key={i} className="text-gray-400 text-sm flex items-start">
                            <span className="text-secondary mr-2">▹</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-accent mb-2">IMPACT</h4>
                      <p className="text-gray-400 text-sm">{project.impact}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
