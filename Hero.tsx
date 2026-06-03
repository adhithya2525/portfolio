'use client';

import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { Github, Linkedin, Mail, Download, ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center section-padding relative">
      <div className="container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            Hi, I'm <span className="gradient-text">Jai Adhithya K</span>
          </h1>
          
          <div className="text-2xl md:text-4xl font-semibold mb-8 h-20">
            <TypeAnimation
              sequence={[
                'AI & Data Science Engineer',
                2000,
                'Machine Learning Enthusiast',
                2000,
                'Full Stack Developer',
                2000,
                'Problem Solver',
                2000,
              ]}
              wrapper="span"
              speed={50}
              className="gradient-text"
              repeat={Infinity}
            />
          </div>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12">
            Passionate about building intelligent systems and solving complex problems through AI, data science, and software engineering. 300+ LeetCode problems solved.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <a
              href="#contact"
              className="glass px-8 py-4 rounded-lg font-semibold hover:bg-primary/20 transition-all duration-300"
            >
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              download
              className="bg-primary px-8 py-4 rounded-lg font-semibold hover:bg-primary/80 transition-all duration-300 flex items-center gap-2"
            >
              <Download size={20} />
              Download Resume
            </a>
          </div>

          <div className="flex justify-center gap-6">
            <a
              href="https://github.com/adhithya2525"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-4 rounded-full hover:bg-primary/20 transition-all duration-300 card-hover"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/jai-adhithya-65b983328/"
              target="_blank"
              rel="noopener noreferrer"
              className="glass p-4 rounded-full hover:bg-primary/20 transition-all duration-300 card-hover"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:jaiadhithya.k2024aids@sece.ac.in"
              className="glass p-4 rounded-full hover:bg-primary/20 transition-all duration-300 card-hover"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        >
          <ArrowDown className="animate-bounce text-primary" size={32} />
        </motion.div>
      </div>
    </section>
  );
}
