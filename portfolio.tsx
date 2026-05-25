import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  ArrowUpRight, Mail, Instagram, Linkedin, X, ChevronRight, 
  Briefcase, GraduationCap, Award, Users, FolderKanban, 
  MonitorSmartphone, PenTool, BarChart3, Lightbulb, Workflow
} from 'lucide-react';

// --- DATA EXTRACTION ---
const PORTFOLIO_DATA = {
  about: {
    title: "Portfolio Dewi PS",
    subtitle: "About Me",
    description: "Third-year Information Systems student with a concentration in Digital Business, interested in digital marketing, product strategy, UI/UX design, business analysis, product and project management. Certified in Digital Marketing and ICT Project Management by BNSP and currently participating in the MSIB program at Vinix7 in the Digital Business division. Experienced in developing digital product concepts, conducting market research, and creating user-centered solutions. Possess strong analytical thinking, communication, leadership, and adaptability skills through academic and organizational experiences."
  },
  skills: {
    hard: [
      { name: "Product Strategy", icon: Lightbulb },
      { name: "Business Analysis", icon: BarChart3 },
      { name: "Design Thinking", icon: Workflow },
      { name: "UML Architecture", icon: FolderKanban },
      { name: "BPMN Modeling", icon: Workflow },
      { name: "Digital Marketing", icon: MonitorSmartphone },
      { name: "UI/UX Design", icon: PenTool },
      { name: "Market Research", icon: BarChart3 },
      { name: "Project Management", icon: Briefcase },
    ],
    soft: ["Leadership", "Public Speaking", "Adaptability", "Communication", "Critical Thinking", "Team Collaboration"]
  },
  education: [
    {
      institution: "Siliwangi University - Tasikmalaya, Indonesia",
      degree: "Bachelor of Information Systems | Digital Business Concentration",
      gpa: "GPA 3.83/4.00",
      period: "Aug 2023 - Present",
      details: "Focus on Market Research & Business Analysis, UI/UX Design & Prototyping, Project Management."
    },
    {
      institution: "SMKN 1 Garut - Garut, Indonesia",
      degree: "Multimedia",
      period: "Aug 2020 - Aug 2023",
      details: "Awarded Best Multimedia Student 2023."
    }
  ],
  experience: [
    {
      role: "Digital Business Intern",
      company: "Vinix7 (MSIB Program)",
      period: "Feb 2026 - Present",
      description: [
        "Conducted business analysis and evaluated digital business opportunities for external companies.",
        "Developed a digital startup product concept, including business model canvas, business plan, and pitch deck.",
        "Designed product prototypes, pricing strategies, and operational business plans.",
        "Created social media marketing content and copywriting to support product branding and promotion. Collaborated with teams in digital business development and product strategy initiatives."
      ]
    },
    {
      role: "Freelancer Graphic Design",
      company: "Self Employed",
      period: "Jan 2023 - Present",
      description: [
        "Create a company's branding design starting from logos, posters, packaging, and promotion. Create 2d and 3d object assets."
      ]
    },
    {
      role: "Various Media Roles",
      company: "CV WartaMuda",
      period: "Aug 2022 - Dec 2022",
      description: [
        "Field reporters who are skilled in interviewing, gathering data, and compiling news reports.",
        "Write an interesting blog about tourism and copywrites content.",
        "Content creator who focuses on creative video production. Able to write scripts, operate cameras, edit videos, and conceptualize interesting stories.",
        "Event organizer with experience planning and executing various types of events, from workshops, seminars, to product exhibitions."
      ]
    }
  ],
  projects: [
    {
      title: "Digital Marketing Strategy - Boxlyy",
      period: "March 2026 - May",
      description: "Developed business and digital marketing strategy for Boxlyy, a personalized gift packaging brand.",
      details: [
        "Planned brand identity, product concepts, market positioning, target audience segmentation, and emotional branding strategies focused on Gen Z and Millennials.",
        "Designed integrated digital marketing campaigns across Instagram and TikTok, including marketing funnel strategy, content planning, and customer conversion flows.",
        "Implemented content marketing, campaign strategies, and performance evaluations using insights, social media analytics, and consumer behavior analysis."
      ],
      tags: ["Digital Marketing", "Strategy", "Branding"],
      color: "from-pink-100 to-rose-200"
    },
    {
      title: "Digital Business Development - GreenStock",
      period: "Feb 2026 - May",
      description: "Plan and develop the GreenStock application, a B2B waste marketplace platform focused on sustainable industrial waste management.",
      details: [
        "Conduct market research, competitor analysis, business feasibility studies, and developed product positioning, monetization strategies, and financial planning to support the development of a scalable digital business ecosystem.",
        "Design business strategies and platform features."
      ],
      tags: ["Business Dev", "Market Research", "B2B"],
      color: "from-green-100 to-emerald-200"
    },
    {
      title: "Product Strategy & UI/UX Design - Famly Pay",
      period: "Jan 2026 - May",
      description: "Led the end-to-end product planning process for Famly Pay, a family financial management platform designed to support Indonesia's sandwich generation.",
      details: [
        "Conducted market research, competitor analysis, business feasibility studies, and developed product positioning, monetization strategies, and financial planning.",
        "Designed strategic product features including shared budgeting, collaborative investment, AI financial assistant, and automated bill payment systems aligned with OJK fintech regulations.",
        "Created user flows, task flows, and high-fidelity UI/UX mockups using a user-centered approach to deliver an intuitive and transparent financial management experience."
      ],
      tags: ["UI/UX", "Product Strategy", "Fintech"],
      color: "from-blue-100 to-cyan-200"
    },
    {
      title: "Product Discovery & Prototyping - WedMuse",
      period: "Sep 2025 - Dec 2025",
      description: "Developed the overall concept of WedMuse, a digital wedding planning platform designed to simplify event and vendor management processes.",
      details: [
        "Conducted user research and applied the complete Design Thinking process, including empathize, define, ideate, prototype, and testing stages to identify user needs and pain points.",
        "Planned product features, user journeys, and solution flows to improve user experience and event planning efficiency.",
        "Designed mockup and interactive prototypes using Figma with a user-centered design approach."
      ],
      tags: ["Prototyping", "Design Thinking", "Figma"],
      color: "from-purple-100 to-fuchsia-200"
    },
    {
      title: "Academic System Development - TK IT Ibaddurrohman",
      period: "Sep 2025 - Dec 2025",
      description: "Developed system concepts and feature planning for an academic information system to support digital school administration processes.",
      details: [
        "Analyzed user requirements, designed system workflows based on operational and stakeholder needs.",
        "Created system documentation including UML diagrams and BPMN to model business processes and system architecture effectively.",
        "Collaborated in designing user-friendly interfaces and digital solutions to improve administrative efficiency and accessibility."
      ],
      tags: ["System Analysis", "UML", "BPMN"],
      color: "from-amber-100 to-orange-200"
    }
  ],
  achievements: [
    { title: "Certified Digital Marketing by BNSP", details: "Through the Dispora Certification Program." },
    { title: "Certified ICT Project Manager by BNSP", details: "Professional certification for project management in IT." },
    { title: "Published SINTA 4 Journal Article", details: "IT Service Management evaluation using the ITIL V4 framework for the BKPSDM Ciamis E-Presence System." },
    { title: "Accepted SINTA 5 Journal", details: "Research on fintech platform development to address Sandwich Generation challenges in Indonesia." }
  ],
  organizations: [
    { role: "Member of R&D Division", name: "Himpunan Mahasiswa Sistem Informasi (HMSI)", period: "Jan 2025 - Dec 2025", desc: "Playing a role in planning, idea, research, and development of innovative programs." },
    { role: "Chief Executive", name: "EBCD Training Program", period: "Sep 2025", desc: "Led 25 members, managed 70+ participants, achieving 92% satisfaction rate." },
    { role: "Secretary", name: "REBIZ Training Program", period: "Oct 2025", desc: "Managed administrative workflows and participant databases." },
    { role: "Event Division", name: "Sivolution 3.0", period: "Nov 2025", desc: "Designing event schedules and coordinating smooth implementation." },
    { role: "Master of Ceremonies (MC)", name: "Sivolution National Seminar", period: "Nov 2025", desc: "Hosted audience of 150+ participants, introduced keynote speakers." },
    { role: "Event Div & MC", name: "Penyematan Jaket Himpunan SI 2023", period: "Aug 2024", desc: "Designed rundown and hosted the official inauguration ceremony." },
    { role: "Publication, Doc & Design", name: "Musyawarah Mahasiswa Sistem Informasi", period: "Dec 2024", desc: "Created visual assets and managed digital publications." },
    { role: "Secretary", name: "Theater 'Munggaran' (SMKN 1 Garut)", period: "Aug 2021 - Aug 2022", desc: "Managed administrative workflows and activity records." }
  ]
};

// --- GLOBAL STYLES ---
const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Clash+Display:wght@400;500;600;700&family=Satoshi:wght@300;400;500;700&display=swap');
    
    :root {
      --bg-color: #FAFAFA;
      --text-color: #111111;
    }
    
    body {
      background-color: var(--bg-color);
      color: var(--text-color);
      font-family: 'Satoshi', sans-serif;
      overflow-x: hidden;
      scroll-behavior: smooth;
    }
    
    h1, h2, h3, h4, h5, h6, .font-heading {
      font-family: 'Clash Display', sans-serif;
    }

    /* Grain Texture Overlay */
    .grain-overlay {
      position: fixed;
      top: 0; left: 0; width: 100%; height: 100%;
      pointer-events: none;
      z-index: 50;
      opacity: 0.04;
      background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E");
    }

    /* Custom Scrollbar */
    ::-webkit-scrollbar { width: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: #d1d5db; border-radius: 10px; }
    ::-webkit-scrollbar-thumb:hover { background: #9ca3af; }

    /* Hide scrollbar for clean modals */
    .no-scrollbar::-webkit-scrollbar { display: none; }
    .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

    .text-outline {
      color: transparent;
      -webkit-text-stroke: 1px rgba(0,0,0,0.2);
    }
    
    .glass-panel {
      background: rgba(255, 255, 255, 0.7);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(255, 255, 255, 0.5);
    }
  `}} />
);

// --- COMPONENTS ---

const SectionHeading = ({ children, subtitle }) => (
  <div className="mb-12 md:mb-20">
    {subtitle && (
      <motion.span 
        initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="text-sm font-bold uppercase tracking-widest text-indigo-500 mb-2 block"
      >
        {subtitle}
      </motion.span>
    )}
    <motion.h2 
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="text-4xl md:text-6xl font-heading font-semibold tracking-tight"
    >
      {children}
    </motion.h2>
  </div>
);

const FullscreenModal = ({ isOpen, onClose, children }) => {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
    return () => { document.body.style.overflow = 'unset'; }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 md:p-12 bg-black/20 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: 50, scale: 0.95, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 20, scale: 0.95, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-5xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-y-auto no-scrollbar"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 md:top-6 md:right-6 p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors z-10"
            >
              <X size={20} />
            </button>
            <div className="p-6 md:p-12">
              {children}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

// --- SECTIONS ---

const HeroSection = () => {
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
            {/* Abstract aesthetic image representation since we can't use real photos */}
            <div className="relative w-full max-w-md aspect-[4/5] rounded-[2.5rem] overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 shadow-2xl">
               <img src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop" alt="Abstract gradient aesthetic" className="w-full h-full object-cover mix-blend-overlay opacity-80" />
               <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
            </div>

            {/* Floating Tags */}
            <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }} className="absolute top-20 right-10 md:-right-4 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600"><PenTool size={18}/></div>
              <span className="font-medium text-sm">UI/UX Design</span>
            </motion.div>
            
            <motion.div animate={{ y: [0, 15, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 1 }} className="absolute bottom-40 left-0 md:-left-12 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600"><Lightbulb size={18}/></div>
              <span className="font-medium text-sm">Product Strategy</span>
            </motion.div>

            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }} className="absolute -bottom-6 right-20 glass-panel px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-pink-600"><MonitorSmartphone size={18}/></div>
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

const AboutSection = () => {
  return (
    <section id="about" className="py-32 relative bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle={PORTFOLIO_DATA.about.title}>{PORTFOLIO_DATA.about.subtitle}</SectionHeading>
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mt-12">
          
          {/* Left Column: Photo & Links */}
          <div className="lg:col-span-4 flex flex-col gap-6 sticky top-32">
            <div className="w-full aspect-[4/5] rounded-[2rem] overflow-hidden shadow-xl bg-gray-100 relative group">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600" alt="Dewi Puspita Sari" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none"></div>
            </div>

            <div className="flex gap-4">
              <a href="https://linkedin.com/in/dewi-ps" target="_blank" rel="noreferrer" className="flex-1 py-4 rounded-2xl border border-gray-200 flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all font-medium shadow-sm">
                <Linkedin size={20} /> LinkedIn
              </a>
              <a href="mailto:dewipspitasarii@gmail.com" className="flex-1 py-4 rounded-2xl border border-gray-200 flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all font-medium shadow-sm">
                <Mail size={20} /> Email
              </a>
            </div>
          </div>

          {/* Right Column: Text & Education */}
          <div className="lg:col-span-8 space-y-12">
            <motion.div 
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              className="bg-gray-50 p-8 md:p-12 rounded-[2rem] border border-gray-100"
            >
              <p className="text-xl md:text-2xl text-gray-800 font-light leading-relaxed mb-6">
                <span className="font-semibold text-black">Third-year Information Systems student</span> with a concentration in Digital Business, interested in digital marketing, product strategy, UI/UX design, business analysis, product and project management.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Certified in Digital Marketing and ICT Project Management by BNSP and currently participating in the MSIB program at Vinix7 in the Digital Business division. Experienced in developing digital product concepts, conducting market research, and creating user-centered solutions. Possess strong analytical thinking, communication, leadership, and adaptability skills through academic and organizational experiences.
              </p>
            </motion.div>

            <div>
              <h3 className="text-3xl font-heading font-bold mb-8 flex items-center gap-3">
                <GraduationCap className="text-indigo-500" size={32} />
                Education
              </h3>
              <div className="space-y-4">
                {PORTFOLIO_DATA.education.map((edu, idx) => (
                  <div key={idx} className="p-6 md:p-8 rounded-[2rem] bg-white border border-gray-200 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:shadow-lg transition-all group">
                    <div>
                      <p className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors">{edu.institution}</p>
                      <p className="text-indigo-600 font-medium mt-1">{edu.degree}</p>
                      {edu.details && <p className="text-sm text-gray-500 mt-2">{edu.details}</p>}
                    </div>
                    <div className="shrink-0 text-left md:text-right">
                      <span className="inline-block px-4 py-2 bg-gray-50 rounded-full text-sm font-bold border border-gray-200">{edu.period}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SkillsSection = () => {
  return (
    <section id="skills" className="py-32 bg-gray-50 rounded-t-[3rem]">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Expertise">Hard & Soft Skills</SectionHeading>
        
        <div className="mb-16">
          <h3 className="text-2xl font-heading font-semibold mb-8">Hard Skills</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {PORTFOLIO_DATA.skills.hard.map((skill, idx) => {
              const Icon = skill.icon;
              return (
                <motion.div 
                  key={idx}
                  whileHover={{ y: -5, scale: 1.02 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center gap-3 hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-indigo-50 group-hover:text-indigo-600 transition-colors">
                    <Icon size={24} />
                  </div>
                  <span className="font-medium text-sm text-gray-700">{skill.name}</span>
                </motion.div>
              )
            })}
          </div>
        </div>

        <div>
          <h3 className="text-2xl font-heading font-semibold mb-8">Soft Skills</h3>
          <div className="flex flex-wrap gap-3">
            {PORTFOLIO_DATA.skills.soft.map((skill, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05 }}
                className="px-6 py-3 rounded-full bg-black text-white text-sm font-medium hover:bg-gray-800 transition-colors cursor-default"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ExperienceSection = () => {
  const [selectedExp, setSelectedExp] = useState(null);

  return (
    <section id="experience" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12 max-w-5xl">
        <SectionHeading subtitle="Career Path">Professional Experience</SectionHeading>
        
        <div className="relative border-l-2 border-gray-100 pl-8 ml-4 md:ml-0 md:pl-0 md:border-l-0 space-y-12">
          {PORTFOLIO_DATA.experience.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className="relative md:grid md:grid-cols-5 md:gap-8 group cursor-pointer"
              onClick={() => setSelectedExp(exp)}
            >
              {/* Timeline Dot (Desktop) */}
              <div className="hidden md:block absolute left-[20%] -translate-x-1/2 w-4 h-4 rounded-full bg-gray-200 group-hover:bg-indigo-500 group-hover:scale-150 transition-all z-10 border-4 border-white top-1"></div>
              {/* Timeline Dot (Mobile) */}
              <div className="md:hidden absolute -left-[37px] w-4 h-4 rounded-full bg-gray-200 group-hover:bg-indigo-500 transition-all top-2 border-2 border-white"></div>

              <div className="md:col-span-1 md:text-right md:pr-12 pt-1">
                <span className="text-sm font-bold text-indigo-500 uppercase tracking-wider">{exp.period}</span>
              </div>
              
              <div className="md:col-span-4 bg-gray-50 rounded-3xl p-8 group-hover:bg-white group-hover:shadow-xl transition-all border border-transparent group-hover:border-gray-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-bl-full -mr-16 -mt-16 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <h3 className="text-2xl font-heading font-bold mb-1">{exp.role}</h3>
                <p className="text-lg text-gray-500 mb-4">{exp.company}</p>
                <p className="text-gray-600 line-clamp-2">{exp.description[0]}</p>
                
                <div className="mt-6 flex items-center text-sm font-semibold text-indigo-600">
                  Read more details <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
          {/* Desktop Timeline Line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-[20%] w-0.5 bg-gray-100"></div>
        </div>
      </div>

      <FullscreenModal isOpen={!!selectedExp} onClose={() => setSelectedExp(null)}>
        {selectedExp && (
          <div className="space-y-8">
            <div>
              <span className="inline-block px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-bold mb-4">{selectedExp.period}</span>
              <h2 className="text-3xl md:text-5xl font-heading font-bold">{selectedExp.role}</h2>
              <p className="text-xl text-gray-500 mt-2">{selectedExp.company}</p>
            </div>
            
            <div className="w-full h-px bg-gray-100"></div>
            
            <div className="space-y-4">
              <h4 className="text-lg font-semibold font-heading">Key Responsibilities & Contributions:</h4>
              <ul className="space-y-3">
                {selectedExp.description.map((desc, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-700 leading-relaxed">
                    <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-indigo-400 shrink-0"></div>
                    <p>{desc}</p>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="mt-8 p-6 bg-gray-50 rounded-2xl flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
                <Briefcase className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-500 italic">This experience significantly contributed to my skills in digital business development and operational execution.</p>
            </div>
          </div>
        )}
      </FullscreenModal>
    </section>
  );
};

const ProjectsSection = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-32 bg-gray-50 text-black">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Showcase">My Projects</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
          {PORTFOLIO_DATA.projects.map((project, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group cursor-pointer rounded-[2rem] overflow-hidden bg-white border border-gray-200 shadow-sm hover:shadow-xl transition-all flex flex-col h-full"
              onClick={() => setSelectedProject(project)}
            >
              <div className={`h-64 w-full bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center p-8`}>
                 <h3 className="text-4xl font-heading font-bold text-black/80 text-center relative z-10 mix-blend-color-burn">{project.title.split(' - ')[1] || project.title}</h3>
                 {/* Abstract visual element */}
                 <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay"></div>
                 <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors z-20"></div>
              </div>
              
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-xs font-medium px-3 py-1 rounded-full bg-gray-100 text-gray-700">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">{project.title}</h3>
                <p className="text-gray-600 line-clamp-2 text-sm flex-grow">{project.description}</p>
                
                <div className="mt-6 pt-4 border-t border-gray-100 flex justify-between items-center text-sm font-medium text-gray-900 group-hover:text-indigo-600 transition-colors">
                  <span>View Case Study</span>
                  <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <FullscreenModal isOpen={!!selectedProject} onClose={() => setSelectedProject(null)}>
        {selectedProject && (
          <div className="space-y-8 text-black">
            <div className={`w-full h-64 md:h-96 rounded-3xl bg-gradient-to-br ${selectedProject.color} flex items-center justify-center mb-8 relative overflow-hidden`}>
              <h2 className="text-5xl md:text-7xl font-heading font-bold text-black/70 mix-blend-color-burn text-center px-4">
                {selectedProject.title.split(' - ')[1] || selectedProject.title}
              </h2>
            </div>
            
            <div className="flex flex-col md:flex-row gap-8 md:gap-16">
              <div className="md:w-1/3">
                <div className="sticky top-8 space-y-6">
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Timeline</h4>
                    <p className="font-medium">{selectedProject.period}</p>
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">Tags</h4>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedProject.tags.map(tag => (
                        <span key={tag} className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="md:w-2/3 space-y-8">
                <div>
                  <h3 className="text-3xl font-heading font-bold mb-4">{selectedProject.title}</h3>
                  <p className="text-xl text-gray-600 leading-relaxed">{selectedProject.description}</p>
                </div>
                
                <div className="space-y-6 pt-6 border-t border-gray-100">
                  <h4 className="text-2xl font-heading font-semibold">Process & Details</h4>
                  <ul className="space-y-4">
                    {selectedProject.details.map((detail, idx) => (
                      <li key={idx} className="flex gap-4 p-6 bg-gray-50 rounded-2xl">
                        <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center shrink-0 font-bold text-gray-400 shadow-sm">{idx + 1}</div>
                        <p className="text-gray-700 leading-relaxed">{detail}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </FullscreenModal>
    </section>
  );
};

const AchievementsSection = () => {
  const [selectedAch, setSelectedAch] = useState(null);

  return (
    <section id="achievements" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <SectionHeading subtitle="Milestones">Achievements</SectionHeading>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-12">
          {PORTFOLIO_DATA.achievements.map((ach, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              onClick={() => setSelectedAch(ach)}
              className="cursor-pointer bg-gray-50 p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl transition-all group flex flex-col items-start"
            >
              <div className="w-14 h-14 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-6">
                <Award size={28} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-indigo-600 transition-colors">{ach.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">{ach.details}</p>
              <div className="mt-auto pt-4 border-t border-gray-200 w-full text-sm font-medium text-indigo-600 flex items-center">
                Preview Certificate <ChevronRight size={16} className="ml-1 group-hover:translate-x-1 transition-transform" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <FullscreenModal isOpen={!!selectedAch} onClose={() => setSelectedAch(null)}>
        {selectedAch && (
          <div className="flex flex-col items-center text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center mb-2">
              <Award size={32} />
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">{selectedAch.title}</h2>
            <p className="text-xl text-gray-600 max-w-2xl">{selectedAch.details}</p>
            
            <div className="w-full max-w-4xl aspect-[1.4] bg-gray-100 mt-8 rounded-2xl overflow-hidden border-4 border-gray-200 shadow-xl relative">
                <img src="https://images.unsplash.com/photo-1589330694653-efa6475f80b2?auto=format&fit=crop&q=80&w=1200" alt="Certificate Preview" className="w-full h-full object-cover mix-blend-multiply opacity-90" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-8">
                   <p className="text-white font-medium text-lg text-left">Official Document Preview for {selectedAch.title}</p>
                </div>
            </div>
          </div>
        )}
      </FullscreenModal>
    </section>
  );
};

const OrganizationsSection = () => {
  const [selectedOrg, setSelectedOrg] = useState(null);

  return (
    <section id="organization" className="py-32 bg-[#F5F2EB] relative overflow-hidden">
      {/* Decorative elements for scrapbook feel */}
      <div className="absolute top-10 left-10 w-32 h-8 bg-pink-200/50 -rotate-12 blur-sm"></div>
      <div className="absolute bottom-20 right-20 w-40 h-10 bg-blue-200/50 rotate-6 blur-sm"></div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <SectionHeading subtitle="Extracurricular">Recap Organization</SectionHeading>
        
        <div className="flex flex-wrap justify-center gap-6 md:gap-10 mt-16 perspective-1000">
          {PORTFOLIO_DATA.organizations.map((org, idx) => {
            // Generate some random rotations for scrapbook effect
            const rotation = idx % 2 === 0 ? `rotate-${Math.floor(Math.random() * 3) + 1}` : `-rotate-${Math.floor(Math.random() * 3) + 1}`;
            
            return (
              <motion.div 
                key={idx}
                whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
                className={`w-full sm:w-[calc(50%-20px)] lg:w-[calc(33%-27px)] bg-white p-4 pb-12 shadow-xl border border-gray-200 cursor-pointer relative ${rotation} transition-transform duration-300`}
                style={{ 
                  boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
                }}
                onClick={() => setSelectedOrg(org)}
              >
                {/* Tape decoration */}
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-white/40 backdrop-blur-md rotate-3 z-10 border border-white/20 shadow-sm" style={{ clipPath: 'polygon(0 10%, 100% 0, 95% 90%, 5% 100%)'}}></div>
                
                <div className="aspect-video bg-gray-100 mb-4 flex items-center justify-center overflow-hidden border border-gray-200">
                   <Users className="text-gray-300" size={40} />
                </div>
                
                <div className="font-handwriting text-center">
                  <h3 className="font-bold text-lg leading-tight mb-1">{org.name}</h3>
                  <p className="text-sm font-medium text-indigo-600">{org.role}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>

      <FullscreenModal isOpen={!!selectedOrg} onClose={() => setSelectedOrg(null)}>
        {selectedOrg && (
          <div className="text-center max-w-2xl mx-auto space-y-6 py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-6 shadow-inner">
               <Users className="text-gray-400" size={40} />
            </div>
            <span className="inline-block px-4 py-1.5 bg-gray-100 rounded-full text-sm font-bold text-gray-600 tracking-wider uppercase">
              {selectedOrg.period}
            </span>
            <h2 className="text-3xl md:text-5xl font-heading font-bold">{selectedOrg.name}</h2>
            <h3 className="text-xl md:text-2xl text-indigo-600 font-medium">{selectedOrg.role}</h3>
            
            <div className="w-16 h-1 bg-gray-200 mx-auto my-8"></div>
            
            <p className="text-lg text-gray-600 leading-relaxed">
              {selectedOrg.desc}
            </p>
          </div>
        )}
      </FullscreenModal>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-[#F8F9FA] text-black pt-32 pb-12 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-64 bg-indigo-200 rounded-full filter blur-[100px] opacity-40 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-full max-w-lg h-64 bg-pink-200 rounded-full filter blur-[100px] opacity-30 pointer-events-none"></div>
      
      <div className="container mx-auto px-6 lg:px-12 relative z-10 flex flex-col items-center text-center">
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold max-w-4xl leading-tight mb-12 text-gray-900">
          Let's collaborate and create <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-pink-500 italic font-medium">meaningful</span> digital experiences together!
        </h2>
        
        <div className="flex flex-col items-center gap-6 w-full max-w-md mt-4">
          <a href="mailto:dewipspitasarii@gmail.com" className="w-full group relative flex items-center justify-between px-8 py-5 text-lg font-bold text-black bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl shadow-sm border border-gray-200">
            <span className="relative z-10 flex items-center gap-3">
              <Mail size={24} className="text-indigo-500" />
              dewipspitasarii@gmail.com
            </span>
            <ArrowUpRight size={20} className="relative z-10 group-hover:rotate-45 transition-transform text-gray-400" />
          </a>

          <a href="https://instagram.com/dewi.ps_" target="_blank" rel="noreferrer" className="w-full group relative flex items-center justify-between px-8 py-5 text-lg font-bold text-black bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl shadow-sm border border-gray-200">
            <span className="relative z-10 flex items-center gap-3">
              <Instagram size={24} className="text-pink-500" />
              Instagram
            </span>
            <ArrowUpRight size={20} className="relative z-10 group-hover:rotate-45 transition-transform text-gray-400" />
          </a>

          <a href="https://linkedin.com/in/dewi-ps" target="_blank" rel="noreferrer" className="w-full group relative flex items-center justify-between px-8 py-5 text-lg font-bold text-black bg-white rounded-2xl overflow-hidden transition-all hover:-translate-y-1 hover:shadow-xl shadow-sm border border-gray-200">
            <span className="relative z-10 flex items-center gap-3">
              <Linkedin size={24} className="text-blue-500" />
              LinkedIn
            </span>
            <ArrowUpRight size={20} className="relative z-10 group-hover:rotate-45 transition-transform text-gray-400" />
          </a>
        </div>

        <div className="w-full h-px bg-gray-200 my-16"></div>

        <div className="w-full flex justify-center items-center">
          <p className="text-gray-500 text-sm font-medium">© 2026 Dewi Puspita Sari. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="fixed top-1/2 right-4 md:right-8 -translate-y-1/2 z-50 h-32 w-1 bg-gray-200/50 rounded-full hidden sm:block backdrop-blur-sm">
      <motion.div 
        className="w-full bg-indigo-500 rounded-full origin-top shadow-[0_0_10px_rgba(99,102,241,0.8)]"
        style={{ scaleY, height: '100%' }}
      />
    </div>
  );
};

// --- MAIN APP ---
export default function App() {
  return (
    <div className="antialiased selection:bg-indigo-200 selection:text-indigo-900">
      <GlobalStyles />
      <div className="grain-overlay"></div>
      <ScrollProgress />
      
      {/* Simple Nav */}
      <nav className="fixed top-0 left-0 w-full p-6 z-50 pointer-events-none">
        <div className="container mx-auto flex justify-between items-center">
          <div className="font-heading font-bold text-xl tracking-tighter bg-white/50 backdrop-blur-md px-4 py-2 rounded-full border border-white/20 shadow-sm pointer-events-auto">
            Dewi's Portfolio
          </div>
          <div className="hidden md:flex gap-2 pointer-events-auto bg-white/50 backdrop-blur-md p-1.5 rounded-full border border-white/20 shadow-sm">
            {['Home', 'About', 'Achievements', 'Projects'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="px-4 py-2 rounded-full text-sm font-medium hover:bg-white/80 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </nav>

      <main>
        <HeroSection />
        <AboutSection />
        <AchievementsSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <OrganizationsSection />
      </main>
      
      <Footer />
    </div>
  );
}