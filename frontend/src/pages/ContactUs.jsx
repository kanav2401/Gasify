import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

const ContactUs = () => {
  const [focused, setFocused] = useState('');
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      toast.success("Message sent successfully! We'll get back to you soon.");
      setFormData({ name: '', email: '', message: '' });
    } else {
      toast.error('Please fill in all fields.');
    }
  };

  const formVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const contactCards = [
    { icon: Phone, title: 'Call Us directly', desc: '+91 8804700079', color: 'text-blue-500', bg: 'bg-blue-50' },
    { icon: Mail, title: 'Send an Email', desc: 'info@gasify.com', color: 'text-green-500', bg: 'bg-green-50' },
    { icon: MapPin, title: 'Visit our Office', desc: 'Jalandhar, Punjab, India', color: 'text-indigo-500', bg: 'bg-indigo-50' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      
      {/* Header Section */}
      <section className="relative pt-32 pb-24 bg-slate-950 text-white text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-6">
          <motion.h1 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-extrabold mb-6 tracking-tight"
          >
            Get in Touch
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-lg text-slate-400 font-medium max-w-xl mx-auto"
          >
            We're here to help. Reach out to our dedicated support team for any queries or assistance you need with your gas booking.
          </motion.p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-20 relative -mt-10 z-20">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-5 gap-12 lg:gap-8 items-start">
          
          {/* Contact Details (Left Column) */}
          <div className="lg:col-span-2 space-y-6">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-8 pl-2">Contact Information</h2>
            
            {contactCards.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl hover:border-primary/20 transition-all duration-300 flex items-center gap-6 group"
                >
                  <div className={`w-14 h-14 rounded-2xl ${card.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className={`w-6 h-6 ${card.color}`} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-1">{card.title}</p>
                    <p className="text-lg font-bold text-slate-800">{card.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Contact Form (Right Column) */}
          <motion.div 
            variants={formVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-3 glass-card p-8 md:p-12 shadow-2xl border-t-4 border-t-primary rounded-[2.5rem] bg-white relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl -z-10 pointer-events-none transform translate-x-1/2 -translate-y-1/2"></div>
            
            <div className="mb-8">
              <h3 className="text-3xl font-extrabold text-slate-900 mb-2">Send us a Message</h3>
              <p className="text-slate-500">Fill out the form below and we will get back to you shortly.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="relative z-0 w-full group">
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused('')}
                    className="block py-4 px-4 w-full text-sm text-slate-900 bg-slate-50 border-2 border-transparent rounded-xl appearance-none focus:outline-none focus:ring-0 focus:border-primary focus:bg-white transition-all peer"
                    placeholder=" "
                  />
                  <label 
                    htmlFor="name" 
                    className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 ${focused === 'name' || formData.name ? 'text-primary' : 'text-slate-400'}`}
                  >
                    Full Name
                  </label>
                </div>

                {/* Email */}
                <div className="relative z-0 w-full group">
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused('')}
                    className="block py-4 px-4 w-full text-sm text-slate-900 bg-slate-50 border-2 border-transparent rounded-xl appearance-none focus:outline-none focus:ring-0 focus:border-primary focus:bg-white transition-all peer"
                    placeholder=" "
                  />
                  <label 
                    htmlFor="email" 
                    className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-2 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:top-1/2 peer-focus:top-2 peer-focus:scale-75 peer-focus:-translate-y-4 left-2 ${focused === 'email' || formData.email ? 'text-primary' : 'text-slate-400'}`}
                  >
                    Email Address
                  </label>
                </div>
              </div>

              {/* Message */}
              <div className="relative z-0 w-full group">
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  onFocus={() => setFocused('message')}
                  onBlur={() => setFocused('')}
                  rows="5"
                  className="block py-4 px-4 w-full text-sm text-slate-900 bg-slate-50 border-2 border-transparent rounded-xl appearance-none focus:outline-none focus:ring-0 focus:border-primary focus:bg-white transition-all resize-none peer custom-scrollbar"
                  placeholder=" "
                />
                <label 
                  htmlFor="message" 
                  className={`absolute text-sm duration-300 transform -translate-y-4 scale-75 top-4 z-10 origin-[0] bg-transparent px-2 peer-focus:px-2 peer-focus:text-primary peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:-translate-y-4 left-2 ${focused === 'message' || formData.message ? 'text-primary' : 'text-slate-400'}`}
                >
                  Write your message...
                </label>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 px-8 py-4 font-bold text-white shadow-xl shadow-primary/20 transition-all duration-300 hover:shadow-primary/40 hover:-translate-y-1"
              >
                Send Message <Send className="w-5 h-5 ml-2" />
              </button>
            </form>
          </motion.div>

        </div>
      </section>

      {/* Map Section */}
      <section className="w-full h-96 relative bg-slate-200 mt-12 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden group">
        {/* Placeholder Map Pattern */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cartographer.png')] opacity-10"></div>
        <iframe 
          title="office location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d109043.68266497354!2d75.50158226065532!3d31.332309197940226!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391a5a5747a9eb91%3A0xc74b34c05aa5b4b8!2sJalandhar%2C%20Punjab!5e0!3m2!1sen!2sin!4v1700689972322!5m2!1sen!2sin" 
          width="100%" 
          height="100%" 
          style={{ border: 0 }} 
          allowFullScreen="" 
          loading="lazy" 
          referrerPolicy="no-referrer-when-downgrade"
          className="opacity-70 group-hover:opacity-100 transition-opacity duration-700 mix-blend-multiply"
        ></iframe>
        <div className="absolute inset-0 pointer-events-none ring-1 ring-inset ring-black/10"></div>
      </section>

    </div>
  );
};

export default ContactUs;