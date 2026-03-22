/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, createContext, useContext } from 'react';
import { Routes, Route, Link, useNavigate, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Star, 
  Sparkles, 
  ArrowRight, 
  Github, 
  Twitter, 
  Mail, 
  ExternalLink, 
  Code, 
  Palette, 
  Camera,
  Send,
  User,
  Briefcase,
  Layers,
  Plus,
  Trash2,
  Edit,
  LogOut,
  LogIn,
  Save,
  X,
  Upload
} from 'lucide-react';
import { Project } from './types';
import { supabase, isSupabaseConfigured } from './supabase';

// --- Context & State ---

const ProjectContext = createContext<{
  projects: Project[];
  loading: boolean;
  isConfigured: boolean;
  addProject: (p: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (p: Project) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
}>({
  projects: [],
  loading: true,
  isConfigured: isSupabaseConfigured,
  addProject: async () => {},
  updateProject: async () => {},
  deleteProject: async () => {},
});

const useProjects = () => useContext(ProjectContext);

// --- Components ---

const WashiTape = ({ color = 'var(--color-tape-pink)', rotation = '-2deg', className = '' }: { color?: string, rotation?: string, className?: string }) => (
  <div 
    className={`absolute h-8 w-24 z-10 opacity-80 mix-blend-multiply ${className}`}
    style={{ 
      backgroundColor: color, 
      transform: `rotate(${rotation})`,
      maskImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 100 20\'%3E%3Cpath d=\'M0 0 L100 0 L100 20 L0 20 Z\'/%3E%3C/svg%3E")',
      borderLeft: '2px dashed rgba(0,0,0,0.1)',
      borderRight: '2px dashed rgba(0,0,0,0.1)',
    }}
  />
);

const Polaroid = ({ src, caption, rotation = '0deg', className = '' }: { src: string, caption: string, rotation?: string, className?: string }) => (
  <motion.div 
    whileHover={{ scale: 1.02, rotate: parseFloat(rotation) + 1 + 'deg' }}
    className={`bg-white p-4 pb-10 scrapbook-shadow inline-block relative ${className}`}
    style={{ transform: `rotate(${rotation})` }}
  >
    <div className="bg-slate-200 overflow-hidden aspect-square mb-4">
      <img src={src} alt={caption} className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-500" referrerPolicy="no-referrer" />
    </div>
    <p className="font-hand text-xl text-center text-slate-600">{caption}</p>
  </motion.div>
);

const NotebookCard = ({ children, color = 'bg-white', className = '' }: { children: React.ReactNode, color?: string, className?: string }) => (
  <div className={`${color} p-8 scrapbook-shadow relative ${className}`}>
    <div className="absolute left-6 top-0 bottom-0 w-[1px] bg-red-200" />
    <div className="pl-8 notebook-lines min-h-[100px]">
      {children}
    </div>
  </div>
);

const Doodle = ({ children, className = '', style = {} }: { children: React.ReactNode, className?: string, style?: React.CSSProperties }) => (
  <div className={`text-pink-400 opacity-40 pointer-events-none select-none ${className}`} style={style}>
    {children}
  </div>
);

const MovingStars = () => {
  const [stars, setStars] = useState<{ id: number; x: number; y: number; size: number; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const newStars = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 15 + 10,
      duration: Math.random() * 10 + 10,
      delay: Math.random() * 5,
    }));
    setStars(newStars);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute text-yellow-400"
          initial={{ 
            x: `${star.x}vw`, 
            y: `${star.y}vh`, 
            opacity: 0,
            scale: 0 
          }}
          animate={{
            y: [`${star.y}vh`, `${star.y - 10}vh`, `${star.y}vh`],
            x: [`${star.x}vw`, `${star.x + 5}vw`, `${star.x}vw`],
            opacity: [0.2, 0.8, 0.2],
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "linear",
          }}
        >
          <Star size={star.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

// --- Sections ---

const Hero = () => (
  <section className="min-h-screen flex flex-col items-center justify-center relative px-4 py-20 overflow-hidden">
    <Doodle className="absolute top-20 left-10 animate-float">
      <Star size={48} fill="currentColor" />
    </Doodle>
    <Doodle className="absolute bottom-20 right-10 animate-float" style={{ animationDelay: '1s' }}>
      <Heart size={48} fill="currentColor" />
    </Doodle>
    <Doodle className="absolute top-40 right-20 animate-float" style={{ animationDelay: '2s' }}>
      <Sparkles size={40} />
    </Doodle>

    <div className="relative z-10 text-center max-w-3xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="relative inline-block mb-6">
          <WashiTape color="var(--color-tape-blue)" rotation="3deg" className="-top-4 -left-8" />
          <h1 className="text-7xl md:text-9xl font-hand text-slate-800 relative z-10">
            Fatimah Az Zahra
          </h1>
        </div>
        <p className="font-accent text-2xl md:text-3xl text-pink-500 mb-8">
          Student & Dreamer
        </p>
        <p className="text-lg md:text-xl text-slate-600 max-w-xl mx-auto mb-10 leading-relaxed">
          Welcome to my digital scrapbook! I'm a design student passionate about 
          turning messy ideas into beautiful, functional experiences.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <a href="#portfolio">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-slate-800 text-white px-8 py-3 rounded-full font-medium flex items-center gap-2 scrapbook-shadow"
            >
              View My Work <ArrowRight size={18} />
            </motion.button>
          </a>
          <a href="#contact">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-slate-800 px-8 py-3 rounded-full font-medium scrapbook-shadow"
            >
              Say Hello
            </motion.button>
          </a>
        </div>
      </motion.div>
    </div>

    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
      <div className="w-6 h-10 border-2 border-slate-400 rounded-full flex justify-center p-1">
        <div className="w-1 h-2 bg-slate-400 rounded-full" />
      </div>
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-24 px-4 bg-paper-pink/30 relative">
    <div className="max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="relative">
          <WashiTape color="var(--color-tape-green)" rotation="-5deg" className="-top-6 left-1/4" />
          <Polaroid 
            src="https://i.pinimg.com/736x/58/6c/bc/586cbcd150feb1a1c8d74c60dcab9c84.jpg" 
            caption="✨" 
            rotation="-3deg"
            className="w-full max-w-md mx-auto"
          />
          <Doodle className="absolute -bottom-8 -left-8 rotate-12">
            <Heart size={64} />
          </Doodle>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-5xl mb-8 text-slate-800">A Little About Me...</h2>
          <NotebookCard className="mb-8">
            <p className="text-lg text-slate-700 leading-loose mb-4">
              Hi there! I'm Fatimah, Portofolio ini merupakan hasil dari tugas-tugas mata pelajaran TIK yang saya kerjakan dari kelas 10 hingga kelas 12. Di sini Anda akan menemukan bagaimana cara saya berpikir, memproses masalah, dan menuangkannya ke dalam karya tulis maupun praktikum.
            </p>
          </NotebookCard>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/60 p-4 rounded-lg border border-pink-200 scrapbook-shadow">
              <h4 className="font-hand text-2xl text-pink-500 mb-1">Education</h4>
              <p className="text-sm text-slate-600">SMAIT As Syifa Boarding School, Jalancagak-Subang.</p>
            </div>
            <div className="bg-white/60 p-4 rounded-lg border border-blue-200 scrapbook-shadow">
              <h4 className="font-hand text-2xl text-blue-500 mb-1">Location</h4>
              <p className="text-sm text-slate-600">Swiss</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

const Projects = () => {
  const { projects, loading, isConfigured } = useProjects();

  if (!isConfigured) {
    return (
      <section id="portfolio" className="py-24 px-4 relative">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white p-12 scrapbook-shadow border-2 border-dashed border-pink-200 text-center">
            <Sparkles className="mx-auto text-pink-400 mb-6" size={64} />
            <h2 className="text-4xl font-hand mb-4">Supabase Setup Required</h2>
            <p className="text-slate-600 mb-8 text-lg">
              To see your creations, you need to connect your Supabase account.
            </p>
            <div className="bg-slate-50 p-6 rounded-lg text-left mb-8 font-mono text-sm">
              <p className="font-bold mb-2 text-slate-800">Instructions:</p>
              <ol className="list-decimal list-inside space-y-2 text-slate-600">
                <li>Go to <strong>Settings</strong> in AI Studio</li>
                <li>Add <code>VITE_SUPABASE_URL</code></li>
                <li>Add <code>VITE_SUPABASE_ANON_KEY</code></li>
                <li>Refresh the page</li>
              </ol>
            </div>
            <p className="text-xs text-slate-400 uppercase tracking-widest">
              Check .env.example for the variable names
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-6xl mb-4 text-slate-800">My Creations</h2>
          <p className="font-accent text-2xl text-pink-500">A collection of things I've made with love</p>
        </div>

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-12 h-12 border-4 border-pink-200 border-t-pink-500 rounded-full animate-spin mb-4" />
            <p className="font-hand text-xl text-slate-500">Opening the scrapbook...</p>
          </div>
        ) : projects.length === 0 ? (
          <div className="text-center py-20">
            <p className="font-hand text-2xl text-slate-400">No projects found yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {projects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <Polaroid 
                  src={project.image} 
                  caption={project.title} 
                  rotation={index % 2 === 0 ? '2deg' : '-2deg'}
                  className="w-full"
                />
                <div className="absolute inset-0 bg-slate-900/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center text-white rounded-sm m-2">
                  <p className="text-sm font-accent text-pink-300 mb-2">{project.category}</p>
                  <p className="text-sm mb-4">{project.description}</p>
                  <div className="flex flex-col gap-2 w-full">
                    {project.link && (
                      <a 
                        href={project.link} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs uppercase tracking-widest bg-pink-500 text-white px-4 py-2 hover:bg-pink-600 transition-colors flex items-center justify-center gap-2"
                      >
                        Link Tugas <ExternalLink size={14} />
                      </a>
                    )}
                    <button className="text-xs uppercase tracking-widest border border-white/40 px-4 py-2 hover:bg-white hover:text-slate-900 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

const Skills = () => {
  const skillGroups = [
    {
      icon: <Palette className="text-pink-500" />,
      title: "Design",
      skills: ["UI/UX", "Branding", "Illustration", "Typography"]
    },
    {
      icon: <Code className="text-blue-500" />,
      title: "Dev",
      skills: ["React", "TypeScript", "Tailwind", "Node.js"]
    },
    {
      icon: <Camera className="text-green-500" />,
      title: "Other",
      skills: ["Photography", "Copywriting", "Motion Design", "Strategy"]
    }
  ];

  return (
    <section id="skills" className="py-24 px-4 bg-paper-blue/30 relative overflow-hidden">
      <Doodle className="absolute top-10 right-10 rotate-45">
        <Sparkles size={100} />
      </Doodle>
      
      <div className="max-w-6xl mx-auto relative z-10">
        <h2 className="text-5xl mb-16 text-center text-slate-800">Toolbox & Talents</h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {skillGroups.map((group, index) => (
            <motion.div
              key={index}
              whileHover={{ y: -10 }}
              className="bg-white p-8 scrapbook-shadow relative"
              style={{ transform: `rotate(${index % 2 === 0 ? '1deg' : '-1deg'})` }}
            >
              <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center scrapbook-shadow border border-slate-100">
                  {group.icon}
                </div>
              </div>
              <h3 className="text-3xl text-center mt-4 mb-6 text-slate-700">{group.title}</h3>
              <ul className="space-y-3">
                {group.skills.map((skill, sIdx) => (
                  <li key={sIdx} className="flex items-center gap-3 text-slate-600">
                    <div className="w-2 h-2 rounded-full bg-slate-300" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState('idle');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    try {
      const { error } = await supabase
        .from('messages')
        .insert([formData]);

      if (error) throw error;
      setFormState('success');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending message:', error);
      alert('Failed to send message. Please try again.');
      setFormState('idle');
    }
  };

  return (
    <section id="contact" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-5xl mb-6 text-slate-800">Let's Chat!</h2>
            <p className="text-lg text-slate-600 mb-8">
              Whether you have a project idea, a question, or just want to say hi, 
              I'd love to hear from you.
            </p>
            
            <div className="space-y-6">
              <a href="mailto:ftmahzraa@gmail.com" className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center scrapbook-shadow group-hover:bg-pink-50 transition-colors">
                  <Mail className="text-pink-500" size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-400">Email Me</p>
                  <p className="text-slate-700 font-medium">ftmahzraa@gmail.com</p>
                </div>
              </a>
              
              <div className="flex gap-4">
                {[
                  { icon: <Github size={20} />, label: 'Github', href: 'https://github.com' },
                  { icon: <Twitter size={20} />, label: 'Twitter', href: 'https://twitter.com' },
                  { icon: <ExternalLink size={20} />, label: 'LinkedIn', href: 'https://linkedin.com' }
                ].map((social, i) => (
                  <motion.a 
                    key={i}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-white flex items-center justify-center scrapbook-shadow text-slate-600 hover:text-blue-500 transition-colors"
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </div>
          </div>

          <div className="relative">
            <WashiTape color="var(--color-tape-pink)" rotation="2deg" className="-top-4 -right-4" />
            <div className="bg-white p-8 scrapbook-shadow">
              <AnimatePresence mode="wait">
                {formState === 'success' ? (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <div className="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Heart fill="currentColor" />
                    </div>
                    <h3 className="text-3xl mb-2">Message Sent!</h3>
                    <p className="text-slate-500">Thanks for reaching out. I'll get back to you soon!</p>
                    <button 
                      onClick={() => setFormState('idle')}
                      className="mt-6 text-sm text-pink-500 underline"
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit} 
                    className="space-y-4"
                  >
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-slate-400 mb-1">Name</label>
                      <input 
                        required
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-slate-50 border-b-2 border-slate-200 p-2 focus:border-pink-400 outline-none transition-colors"
                        placeholder="Your lovely name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-slate-400 mb-1">Email</label>
                      <input 
                        required
                        type="email" 
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-slate-50 border-b-2 border-slate-200 p-2 focus:border-pink-400 outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-slate-400 mb-1">Message</label>
                      <textarea 
                        required
                        rows={4}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full bg-slate-50 border-b-2 border-slate-200 p-2 focus:border-pink-400 outline-none transition-colors resize-none"
                        placeholder="What's on your mind?"
                      />
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      disabled={formState === 'submitting'}
                      className="w-full bg-slate-800 text-white py-3 rounded-md font-medium flex items-center justify-center gap-2 scrapbook-shadow disabled:opacity-50"
                    >
                      {formState === 'submitting' ? 'Sending...' : (
                        <>Send Message <Send size={18} /></>
                      )}
                    </motion.button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-12 px-4 border-t border-slate-200">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="font-hand text-2xl text-slate-500">
        Made with ✨ and ☕ by Fatimah Az Zahra
      </p>
      <div className="flex gap-8 text-sm text-slate-400 uppercase tracking-widest">
        <a href="#about" className="hover:text-pink-500 transition-colors">About</a>
        <a href="#portfolio" className="hover:text-pink-500 transition-colors">Portfolio</a>
        <a href="#skills" className="hover:text-pink-500 transition-colors">Skills</a>
        <a href="#contact" className="hover:text-pink-500 transition-colors">Contact</a>
        <Link to="/login" className="hover:text-pink-500 transition-colors">Admin</Link>
      </div>
      <p className="text-xs text-slate-400">
        © {new Date().getFullYear()} Fatimah Az Zahra. All rights reserved.
      </p>
    </div>
  </footer>
);

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4 ${scrolled ? 'bg-white/80 backdrop-blur-md scrapbook-shadow' : ''}`}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="font-hand text-3xl text-slate-800">FA.</Link>
        <div className="hidden md:flex gap-8 items-center">
          {[
            { icon: <User size={16} />, label: 'About', href: '#about' },
            { icon: <Layers size={16} />, label: 'Portfolio', href: '#portfolio' },
            { icon: <Briefcase size={16} />, label: 'Skills', href: '#skills' },
            { icon: <Mail size={16} />, label: 'Contact', href: '#contact' }
          ].map((item, i) => (
            <a 
              key={i} 
              href={item.href} 
              className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-pink-500 transition-colors group"
            >
              <span className="opacity-0 group-hover:opacity-100 transition-opacity">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </div>
        <button className="md:hidden text-slate-800">
          <Layers size={24} />
        </button>
      </div>
    </nav>
  );
};

// --- Pages ---

const PortfolioPage = () => (
  <div className="relative">
    <MovingStars />
    <Navigation />
    <main>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Contact />
    </main>
    <Footer />
    
    {/* Floating Admin Button */}
    <Link 
      to="/login" 
      className="fixed bottom-8 right-8 z-50 bg-white p-4 rounded-full scrapbook-shadow hover:scale-110 transition-transform group flex items-center gap-2"
    >
      <div className="w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center">
        <User size={20} />
      </div>
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-hand text-xl whitespace-nowrap pr-2">
        Admin Access
      </span>
    </Link>

    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 opacity-10">
      <Star size={120} className="absolute top-[15%] left-[5%] rotate-12 text-pink-400" />
      <Heart size={150} className="absolute top-[45%] right-[2%] -rotate-12 text-pink-400" />
      <Sparkles size={100} className="absolute bottom-[10%] left-[8%] rotate-45 text-pink-400" />
    </div>
  </div>
);

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'miim' && password === 'fkhugm') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('Invalid credentials');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-paper-beige p-4">
      <div className="bg-white p-8 scrapbook-shadow max-w-md w-full relative">
        <WashiTape color="var(--color-tape-blue)" rotation="3deg" className="-top-4 -left-8" />
        
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')}
          className="absolute top-4 right-4 text-slate-400 hover:text-pink-500 flex items-center gap-1 text-sm transition-colors"
        >
          <ArrowRight size={16} className="rotate-180" /> Back
        </button>

        <h2 className="text-4xl font-hand mb-6 text-center mt-4">Admin Login</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-slate-400 mb-1">Username</label>
            <input 
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-slate-50 border-b-2 border-slate-200 p-2 focus:border-pink-400 outline-none transition-colors"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-slate-400 mb-1">Password</label>
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-slate-50 border-b-2 border-slate-200 p-2 focus:border-pink-400 outline-none transition-colors"
            />
          </div>
          {error && <p className="text-red-500 text-sm">{error}</p>}
          <button className="w-full bg-slate-800 text-white py-3 rounded-md font-medium scrapbook-shadow">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const { projects, loading, isConfigured, addProject, updateProject, deleteProject } = useProjects();
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const navigate = useNavigate();

  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  if (!isAdmin) return <Navigate to="/login" />;

  if (!isConfigured) {
    return (
      <div className="min-h-screen bg-paper-beige p-8 flex items-center justify-center">
        <div className="bg-white p-8 scrapbook-shadow max-w-md w-full text-center">
          <h2 className="text-3xl font-hand mb-4 text-red-500">Supabase Not Configured</h2>
          <p className="text-slate-600 mb-6">
            Please set your Supabase environment variables in the AI Studio settings to manage projects.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="bg-slate-800 text-white px-6 py-2 rounded-md font-medium"
          >
            Back to Portfolio
          </button>
        </div>
      </div>
    );
  }

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/login');
  };

  const ProjectForm = ({ project, onSave, onCancel }: { project?: Project, onSave: (p: any) => void, onCancel: () => void }) => {
    const [formData, setFormData] = useState(project || { title: '', category: '', image: '', description: '', link: '' });
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData({ ...formData, image: reader.result as string });
        };
        reader.readAsDataURL(file);
      }
    };

    return (
      <div className="bg-white p-6 scrapbook-shadow border-2 border-dashed border-slate-200">
        <h3 className="text-2xl font-hand mb-4">{project ? 'Edit Project' : 'Add New Project'}</h3>
        <div className="space-y-3">
          <input 
            placeholder="Title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className="w-full border-b p-2 outline-none"
          />
          <input 
            placeholder="Category"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className="w-full border-b p-2 outline-none"
          />
          
          <div className="space-y-2">
            <label className="block text-xs uppercase tracking-widest text-slate-400">Project Image</label>
            <div className="flex gap-2">
              <input 
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="flex-1 border-b p-2 outline-none"
              />
              <input 
                type="file" 
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/*"
                className="hidden"
              />
              <button 
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="bg-slate-100 p-2 rounded hover:bg-slate-200 transition-colors"
                title="Upload from file"
              >
                <Upload size={20} className="text-slate-600" />
              </button>
            </div>
            {formData.image && (
              <div className="mt-2 relative w-20 h-20 group">
                <img src={formData.image} className="w-full h-full object-cover rounded border" />
                <button 
                  onClick={() => setFormData({ ...formData, image: '' })}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X size={12} />
                </button>
              </div>
            )}
          </div>

          <input 
            placeholder="Link Tugas (URL)"
            value={formData.link}
            onChange={(e) => setFormData({ ...formData, link: e.target.value })}
            className="w-full border-b p-2 outline-none"
          />

          <textarea 
            placeholder="Description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className="w-full border-b p-2 outline-none"
          />
          <div className="flex gap-2 pt-4">
            <button onClick={() => onSave(formData)} className="bg-green-500 text-white px-4 py-2 rounded flex items-center gap-2">
              <Save size={16} /> Save
            </button>
            <button onClick={onCancel} className="bg-slate-200 px-4 py-2 rounded flex items-center gap-2">
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-paper-beige p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-12">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => navigate('/')}
              className="w-10 h-10 bg-white rounded-full flex items-center justify-center scrapbook-shadow text-slate-400 hover:text-pink-500 transition-colors"
              title="Back to Portfolio"
            >
              <ArrowRight size={20} className="rotate-180" />
            </button>
            <h1 className="text-5xl font-hand">Admin Dashboard</h1>
          </div>
          <div className="flex gap-4">
            <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded scrapbook-shadow flex items-center gap-2 hover:bg-red-600 transition-colors">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center bg-white p-4 scrapbook-shadow">
              <h2 className="text-3xl font-hand">Projects</h2>
              <button 
                onClick={() => setIsAdding(true)}
                className="bg-blue-500 text-white px-4 py-2 rounded flex items-center gap-2"
              >
                <Plus size={16} /> Add Project
              </button>
            </div>

            <AnimatePresence>
              {isAdding && (
                <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}>
                  <ProjectForm 
                    onSave={(data) => { addProject(data); setIsAdding(false); }} 
                    onCancel={() => setIsAdding(false)} 
                  />
                </motion.div>
              )}
            </AnimatePresence>

            <div className="space-y-4">
              {loading ? (
                <div className="bg-white p-12 scrapbook-shadow flex flex-col items-center justify-center">
                  <div className="w-8 h-8 border-4 border-slate-100 border-t-blue-500 rounded-full animate-spin mb-4" />
                  <p className="text-slate-400">Loading projects...</p>
                </div>
              ) : projects.length === 0 ? (
                <div className="bg-white p-12 scrapbook-shadow text-center">
                  <p className="text-slate-400">No projects yet. Click "Add Project" to start!</p>
                </div>
              ) : (
                projects.map(project => (
                  <div key={project.id} className="bg-white p-4 scrapbook-shadow flex items-center gap-4">
                    <img src={project.image} className="w-20 h-20 object-cover rounded" />
                    <div className="flex-1">
                      <h4 className="font-bold">{project.title}</h4>
                      <p className="text-sm text-slate-500">{project.category}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setEditingProject(project)} className="p-2 text-blue-500 hover:bg-blue-50 rounded">
                        <Edit size={20} />
                      </button>
                      <button onClick={() => deleteProject(project.id)} className="p-2 text-red-500 hover:bg-red-50 rounded">
                        <Trash2 size={20} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white p-6 scrapbook-shadow">
              <h3 className="text-2xl font-hand mb-4">Quick Stats</h3>
              <div className="space-y-2">
                <p className="flex justify-between"><span>Total Projects:</span> <strong>{projects.length}</strong></p>
                <p className="flex justify-between"><span>Status:</span> <strong className="text-green-500">Connected to Supabase</strong></p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {editingProject && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="max-w-md w-full">
            <ProjectForm 
              project={editingProject} 
              onSave={(data) => { updateProject({ ...editingProject, ...data }); setEditingProject(null); }} 
              onCancel={() => setEditingProject(null)} 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    if (!isSupabaseConfigured) {
      setLoading(false);
      return;
    }
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('id', { ascending: false });

      if (error) throw error;
      setProjects(data || []);
    } catch (error) {
      console.error('Error fetching projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (p: Omit<Project, 'id'>) => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .insert([p])
        .select();

      if (error) throw error;
      if (data) {
        setProjects([data[0], ...projects]);
      }
    } catch (error) {
      console.error('Error adding project:', error);
      alert('Failed to add project. Please ensure your Supabase table "projects" is set up correctly.');
    }
  };

  const updateProject = async (p: Project) => {
    try {
      const { error } = await supabase
        .from('projects')
        .update(p)
        .eq('id', p.id);

      if (error) throw error;
      setProjects(projects.map(proj => proj.id === p.id ? p : proj));
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const deleteProject = async (id: string) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setProjects(projects.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting project:', error);
    }
  };

  return (
    <ProjectContext.Provider value={{ projects, loading, isConfigured: isSupabaseConfigured, addProject, updateProject, deleteProject }}>
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </ProjectContext.Provider>
  );
}
