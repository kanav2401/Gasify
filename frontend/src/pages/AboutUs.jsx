import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, Clock, MapPin, Play, ArrowRight, Activity, Globe2, HeartHandshake } from 'lucide-react';

const AboutUs = () => {
  const features = [
    { icon: Clock, title: '24/7 Booking', desc: 'Secure your cylinder anytime, anywhere without waiting in lines.' },
    { icon: Truck, title: 'Fast Delivery', desc: 'Guaranteed prompt and reliable delivery to your doorstep.' },
    { icon: ShieldCheck, title: 'Reliable Service', desc: 'Certified and stress-free service during all conditions.' },
    { icon: MapPin, title: 'Easy Tracking', desc: 'Monitor your delivery in real-time with full transparency.' },
  ];

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white">
      
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-accent/20 opacity-50 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight">About <span className="bg-gradient-to-r from-blue-400 to-green-400 bg-clip-text text-transparent">Gasify</span></h1>
            <p className="text-xl md:text-2xl text-slate-300 max-w-2xl mx-auto font-medium">Simplifying Gas Booking for Everyone.</p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-50 text-red-600 font-bold text-sm mb-6 uppercase tracking-widest border border-red-100">
                <Globe2 className="w-4 h-4" /> The Problem
              </div>
              <h2 className="text-4xl font-extrabold text-slate-900 leading-tight mb-4">Born from necessity during challenging times.</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                Gasify was created to solve real-world problems faced during gas booking, especially during high-demand or crisis situations—like wartime or national emergencies—where access to essential services becomes incredibly difficult and stressful.
              </p>
            </div>
            
            <div className="space-y-4">
              {[
                'Long, unpredictable waiting times at local agencies.',
                'Severe uncertainty and lack of transparency in bookings.',
                'Unwanted stress during critical emergencies.',
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className="bg-red-100 text-red-500 p-2 rounded-full shrink-0 mt-0.5">
                    <Activity className="w-4 h-4" />
                  </div>
                  <p className="font-semibold text-slate-700">{item}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-accent/10 rounded-[3rem] transform rotate-3 scale-105 -z-10"></div>
            <div className="glass-card shadow-xl p-10 md:p-14 border border-slate-100 rounded-[3rem]">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 text-green-600 font-bold text-sm mb-6 uppercase tracking-widest border border-green-100">
                <HeartHandshake className="w-4 h-4" /> The Solution
              </div>
              <h3 className="text-3xl font-bold text-slate-900 mb-6">Our Mission</h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8">
                Gasify aims to completely remove the hassle from the booking process by digitizing the entire infrastructure. We are heavily focused on resilience, speed, and safety.
              </p>
              
              <ul className="space-y-4">
                {[
                  'Provide instant, guaranteed booking slots.',
                  'Ensure exceptionally fast and reliable delivery.',
                  'Offer a smooth, completely transparent digital experience.'
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-medium">
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Core Features</h2>
            <p className="text-lg text-slate-500">Everything you need, packed into one seamless platform.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white p-8 rounded-3xl border border-slate-100 hover:border-primary/30 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 group-hover:bg-primary border border-slate-100 group-hover:border-primary flex items-center justify-center text-slate-500 group-hover:text-white transition-colors duration-300 mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">{f.title}</h3>
                  <p className="text-slate-500 leading-relaxed text-sm">{f.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About Picture Section */}
      <section className="py-24 bg-white border-b border-slate-100">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-[3rem] overflow-hidden shadow-2xl ring-4 ring-slate-50 relative"
          >
            <img src="/about.png" alt="About Gasify" className="w-full h-auto object-cover" />
          </motion.div>
        </div>
      </section>

      {/* Hero CTA */}
      <section className="py-24 bg-white relative">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Start booking with ease today.</h2>
            <p className="text-lg text-slate-500 mb-10 max-w-xl mx-auto">Join thousands of households relying on Gasify to deliver energy without friction.</p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-10 py-5 font-bold text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-1 text-lg"
            >
              Book Now <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

    </div>
  );
};

export default AboutUs;
