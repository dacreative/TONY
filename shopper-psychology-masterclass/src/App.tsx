/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Users, 
  Target, 
  Lightbulb, 
  ShoppingBag, 
  ArrowRight, 
  CheckCircle2, 
  Calendar, 
  MapPin, 
  Clock,
  Menu,
  X,
  Linkedin,
  ChevronRight
} from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex items-center">
            <img 
              src="https://i.postimg.cc/K8DjBV4x/SEE-PLUS-logo.png" 
              alt="SEE PLUS Community Logo" 
              className="h-16 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-medium text-black/60 hover:text-black transition-colors">About</a>
            <a href="#takeaways" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Takeaways</a>
            <a href="#speaker" className="text-sm font-medium text-black/60 hover:text-black transition-colors">Speaker</a>
            <a href="#register" className="px-5 py-2.5 bg-brand-primary text-white text-sm font-semibold rounded-full hover:bg-black transition-all">
              Register Now
            </a>
          </div>

          <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-b border-black/5 overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              <a href="#about" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>About</a>
              <a href="#takeaways" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Takeaways</a>
              <a href="#speaker" className="block text-lg font-medium" onClick={() => setIsOpen(false)}>Speaker</a>
              <a href="#register" className="block w-full py-4 bg-brand-primary text-white text-center font-bold rounded-xl" onClick={() => setIsOpen(false)}>
                Register Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#e6f2f7] text-brand-primary text-[10px] font-bold uppercase tracking-widest mb-8">
              <span className="w-2 h-2 rounded-full bg-brand-accent"></span>
              Exclusive One-Day Masterclass
            </div>
            <h1 className="font-serif text-6xl lg:text-[5.5rem] leading-[1.05] text-brand-primary mb-12 font-medium">
              The application of <span className="italic">shopper psychology</span> to change behaviour
            </h1>
            <p className="text-xl text-black/60 leading-relaxed mb-12 max-w-xl">
              How do shoppers really make decisions? Join Tony Durham, former Director of Shopper Based Design at P&G, for a masterclass designed for branded grocery teams.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#register" className="px-8 py-4 bg-brand-primary text-white font-bold rounded-full flex items-center justify-center gap-2 hover:scale-105 transition-transform">
                Secure Your Spot <ArrowRight size={18} />
              </a>
              <div className="flex items-center gap-4 px-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3].map((i) => (
                    <img 
                      key={i}
                      src={`https://picsum.photos/seed/user${i}/100/100`} 
                      className="w-10 h-10 rounded-full border-2 border-white"
                      alt="Attendee"
                      referrerPolicy="no-referrer"
                    />
                  ))}
                </div>
                <span className="text-sm font-medium text-black/40">Join 50+ industry leaders</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/4] rounded-[0.5rem] overflow-hidden shadow-2xl relative">
              <img 
                src="https://i.postimg.cc/pLZtXM1x/SEE-PLUS-landing-Page-page.jpg" 
                className="w-full h-full object-cover"
                alt="Shopper Psychology"
                referrerPolicy="no-referrer"
              />
              
              {/* Date & Time Overlay */}
              <div className="absolute bottom-6 left-6 bg-black/40 backdrop-blur-md p-4 rounded-2xl text-white flex items-center gap-4">
                <div className="p-2 bg-white/20 rounded-xl">
                  <Calendar size={20} />
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-widest opacity-70">06.05.26 & 10:00-18:00</p>
                  <p className="text-sm font-bold">Register for upcoming dates</p>
                </div>
              </div>
            </div>
            
            {/* Floating CPD Card */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-10 -right-4 bg-white p-6 rounded-2xl shadow-2xl border border-black/5 z-20 max-w-[280px]"
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="w-6 h-6 bg-green-50 text-green-600 rounded-full flex items-center justify-center border border-green-100">
                  <CheckCircle2 size={14} />
                </div>
                <span className="font-bold text-sm text-brand-primary">CPD Accredited</span>
              </div>
              <p className="text-xs text-black/40 leading-tight">Professional development for marketing teams</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Takeaways = () => {
  const points = [
    {
      title: "Influence Shopper Behaviour",
      desc: "Learn the small changes you can make to influence purchasing decisions at the critical moment.",
      icon: Users
    },
    {
      title: "Attract Attention",
      desc: "Learn how the brain decides where to direct its focus and how to hold it in a noisy environment.",
      icon: Target
    },
    {
      title: "Reason to Change",
      desc: "Influence and shift beliefs to change behaviour at the point of sale, both in-store and online.",
      icon: Lightbulb
    },
    {
      title: "Gain Shopper Attention",
      desc: "Master packaging and materials that cut through the noise and encourage the buy decision.",
      icon: ShoppingBag
    },
    {
      title: "Seamless Brand Story",
      desc: "Ensure every touchpoint, from advertising to packaging, works together for maximum impact.",
      icon: CheckCircle2
    }
  ];

  return (
    <section id="takeaways" className="py-24 bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-20">
          <h2 className="font-serif text-4xl lg:text-5xl mb-6">What you will master</h2>
          <p className="text-white/60 text-lg max-w-2xl">
            This masterclass equips you with the insights and strategies to dominate the fiercely competitive grocery landscape.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {points.map((point, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
            >
              <div className="w-12 h-12 bg-brand-accent rounded-2xl flex items-center justify-center mb-6">
                <point.icon className="text-white" size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">{point.title}</h3>
              <p className="text-white/50 leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Speaker = () => {
  return (
    <section id="speaker" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="inline-block px-3 py-1 rounded-full bg-black/5 text-black/40 text-[10px] font-bold uppercase tracking-widest mb-6">
              Expert Facilitator
            </div>
            <h2 className="font-serif text-4xl lg:text-6xl mb-8">Tony Durham</h2>
            <p className="text-xl font-medium text-brand-accent mb-6">
              Former Director of Shopper Based Design (EMEA) at Procter & Gamble
            </p>
            <div className="space-y-6 text-black/60 text-lg leading-relaxed">
              <p>
                Tony Durham is a world-renowned expert in shopper psychology and design. During his tenure at P&G, he led the Shopper Based Design department, revolutionizing how the company approached retail environments.
              </p>
              <p>
                He specializes in how humans make choices, what attracts their attention, and how to trigger previously learned brand associations to win against competitors.
              </p>
            </div>
            
            <div className="mt-10 flex items-center gap-6">
              <a 
                href="https://www.linkedin.com/in/tonyrdurham/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-black font-bold hover:text-brand-accent transition-colors"
              >
                <Linkedin size={20} />
                View Profile
              </a>
              <div className="h-4 w-[1px] bg-black/10" />
              <span className="text-sm text-black/40 italic">"The shopper's attention is the hardest thing to attract."</span>
            </div>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="aspect-square rounded-[40px] overflow-hidden rotate-3 shadow-2xl">
                <img 
                  src="https://i.postimg.cc/tCT8hvkx/tony-durham.jpg" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  alt="Tony Durham"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 w-48 h-48 bg-brand-accent rounded-full -z-10 opacity-20 blur-3xl" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const RegistrationForm = () => {
  useEffect(() => {
    const script = document.createElement('script');
    script.id = 'luma-checkout';
    script.src = 'https://embed.lu.ma/checkout-button.js';
    script.async = true;
    document.body.appendChild(script);
    return () => {
      const existingScript = document.getElementById('luma-checkout');
      if (existingScript) {
        document.body.removeChild(existingScript);
      }
    };
  }, []);

  return (
    <section id="register" className="py-24 bg-brand-primary text-white overflow-hidden relative">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-accent/20 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-accent/10 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="font-serif text-4xl lg:text-6xl mb-6">Join the Masterclass</h2>
          <p className="text-white/60 text-lg">
            Secure your spot for the upcoming session. Click the button below to complete your registration via Luma.
          </p>
        </div>

        <div className="max-w-xl mx-auto text-center">
          <a
            href="https://luma.com/event/evt-oghSC8KvM8a9DUm"
            className="luma-checkout--button inline-block px-12 py-5 bg-brand-accent text-white font-bold rounded-2xl hover:scale-[1.05] transition-all shadow-xl shadow-brand-accent/30"
            data-luma-action="checkout"
            data-luma-event-id="evt-oghSC8KvM8a9DUm"
          >
            Register for Event
          </a>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 bg-white border-t border-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <img 
              src="https://i.postimg.cc/K8DjBV4x/SEE-PLUS-logo.png" 
              alt="SEE PLUS Community Logo" 
              className="h-8 w-auto"
              referrerPolicy="no-referrer"
            />
          </div>
          
          <div className="flex gap-8 text-sm text-black/40">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black transition-colors">Contact Us</a>
          </div>
          
          <p className="text-sm text-black/40">
            © {new Date().getFullYear()} SEE Community. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-brand-primary selection:bg-brand-accent selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <section id="about" className="py-24 bg-stone-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div>
                <h2 className="font-serif text-4xl lg:text-5xl mb-8 leading-tight">
                  Understand the <span className="italic">why</span> behind shopper decisions.
                </h2>
                <div className="space-y-6 text-black/60 text-lg leading-relaxed">
                  <p>
                    The shopper’s attention is the hardest thing to attract in an environment which is overwhelming, whether this is related to marketing material, packaging, POS or standing out in-store or online.
                  </p>
                  <p>
                    To be successful, it is necessary to understand how humans make choices of where to focus, what attracts their attention, and what holds it.
                  </p>
                </div>
                <div className="mt-10 grid grid-cols-2 gap-8">
                  <div>
                    <p className="text-3xl font-serif text-brand-accent mb-2">100%</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40">Practical Insights</p>
                  </div>
                  <div>
                    <p className="text-3xl font-serif text-brand-accent mb-2">25+</p>
                    <p className="text-xs font-bold uppercase tracking-widest text-black/40">Years Experience</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-12 rounded-[40px] shadow-xl border border-black/5">
                <h3 className="text-2xl font-bold mb-8">Who should attend?</h3>
                <ul className="space-y-6">
                  {[
                    "Marketing Directors & Managers",
                    "Category Management Teams",
                    "Shopper Insights Specialists",
                    "Sales Teams in Branded Grocery",
                    "Packaging Design Leads"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 bg-brand-accent/10 rounded-full flex items-center justify-center flex-shrink-0">
                        <ChevronRight size={14} className="text-brand-accent" />
                      </div>
                      <span className="font-medium text-black/80">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
        <Takeaways />
        <Speaker />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}

