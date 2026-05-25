import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Instagram, Linkedin, X, ChevronRight } from 'lucide-react';

export const Navigation: React.FC = () => {
  return (
    <nav className="fixed top-0 left-0 w-full p-6 z-50 pointer-events-none">
      <div className="container mx-auto flex justify-between items-center">
        <div className="font-heading font-bold text-xl tracking-tighter bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm pointer-events-auto">
          Dewi's Portfolio
        </div>
        <div className="hidden md:flex gap-2 pointer-events-auto bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-sm">
          {['Home', 'About', 'Achievements', 'Projects'].map(item => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className="px-4 py-2 rounded-full text-sm font-medium hover:bg-white/80 transition-colors"
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export const HeroSection: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-20 -left-20 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-40 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.1] mb-6">
              Hello! I'm <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                Dewi.
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-lg font-light leading-relaxed">
              Digital Business & Product Strategy. Passionate about digital marketing, product strategy, UI/UX, and business development.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a href="#projects" className="group relative px-8 py-4 bg-black text-white rounded-full overflow-hidden font-medium text-lg flex items-center gap-2">
                <span className="relative z-10">Explore</span>
                <ArrowUpRight className="relative z-10 group-hover:rotate-45 transition-transform" size={20} />
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-in-out"></div>
              </a>
              <a href="#" className="px-8 py-4 rounded-full border border-gray-300 hover:border-black transition-colors font-medium text-lg flex items-center">
                CV
              </a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[600px] w-full flex items-center justify-center"
          >
            {/* Abstract aesthetic image representation */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-2xl">
               <img 
                 src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" 
                 alt="Abstract gradient aesthetic" 
                 className="w-full h-full object-cover mix-blend-overlay opacity-80" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Floating Tags */}
            <motion.div 
              animate={{ y: [0, -10, 0] }} 
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} 
              className="absolute top-20 right-10 md:-right-4 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                📐
              </div>
              <span className="font-medium text-sm">UI/UX Design</span>
            </motion.div>
            
            <motion.div 
              animate={{ y: [0, 15, 0] }} 
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} 
              className="absolute bottom-40 left-0 md:-left-12 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600">
                💡
              </div>
              <span className="font-medium text-sm">Product Strategy</span>
            </motion.div>

            <motion.div 
              animate={{ y: [0, -8, 0] }} 
              transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }} 
              className="absolute -bottom-6 right-20 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600">
                📱
              </div>
              <span className="font-medium text-sm">Digital Marketing</span>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      {/* Marquee */}
      <div className="absolute bottom-0 w-full overflow-hidden bg-black text-white py-3 md:py-4 flex whitespace-nowrap -rotate-2 scale-105 origin-left">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 text-lg md:text-xl font-heading font-medium tracking-wide items-center"
        >
          <span>DIGITAL BUSINESS</span> <span>✦</span> <span>PRODUCT MANAGEMENT</span> <span>✦</span> <span>UI/UX DESIGN</span> <span>✦</span> <span>MARKET RESEARCH</span> <span>✦</span>
          <span>DIGITAL BUSINESS</span> <span>✦</span> <span>PRODUCT MANAGEMENT</span> <span>✦</span> <span>UI/UX DESIGN</span> <span>✦</span> <span>MARKET RESEARCH</span> <span>✦</span>
        </motion.div>
      </div>
    </section>
  );
};
