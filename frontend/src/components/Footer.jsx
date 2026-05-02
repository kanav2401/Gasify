import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-slate-950 border-t border-slate-900 mt-12 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary opacity-80" />
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Brand + Newsletter */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <img src="/logo.png" alt="Gasify Logo" className="h-16 w-auto object-contain" />
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Experience seamless, secure, and fast gas cylinder bookings with our premium platform. Your trusted energy partner.
            </p>
            <form className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1 focus-within:ring-2 focus-within:ring-primary/50 focus-within:border-primary transition-all">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full px-3 py-2 bg-transparent text-sm text-slate-200 placeholder-slate-500 focus:outline-none"
              />
              <button
                type="button"
                className="bg-primary hover:bg-primary/90 text-white p-2 rounded-lg transition-transform transform hover:scale-105"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { name: 'Terms of Service', path: '/terms' },
                { name: 'Privacy Policy', path: '/privacy' },
                { name: 'Contact Us', path: '/contact' },
                { name: 'FAQs', path: '/faq' },
              ].map((link) => (
                <li key={link.name}>
                  <Link to={link.path} className="text-sm text-slate-400 hover:text-white transition-colors duration-200">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Why Gasify */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Why Gasify?</h4>
            <ul className="space-y-3">
              {[
                'Trusted by 10k+ Customers',
                '4.8 ★ Google Reviews',
                'Superfast 24h Delivery',
                '24/7 Dedicated Support',
              ].map((item, idx) => (
                <li key={idx} className="text-sm text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent/80" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                <Phone className="w-4 h-4 mt-0.5 text-primary" />
                <span>+91 8804700079</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                <Mail className="w-4 h-4 mt-0.5 text-primary" />
                <span>info@gasify.com</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-slate-400 hover:text-white transition-colors">
                <MapPin className="w-4 h-4 mt-0.5 text-primary" />
                <span>Jalandhar, Punjab</span>
              </div>
            </div>
            
            {/* Socials */}
            <div className="flex items-center gap-4 mt-6">
              <a href="https://www.linkedin.com/" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-primary/50 transition-all">
                <FaLinkedin className="w-4 h-4" />
              </a>
              <a href="https://www.facebook.com/" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-primary/50 transition-all">
                <FaFacebook className="w-4 h-4" />
              </a>
              <a href="https://www.instagram.com/" className="p-2 rounded-full bg-white/5 text-slate-400 hover:text-white hover:bg-accent/50 transition-all">
                <FaInstagram className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-slate-800/60 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">© {currentYear} Gasify. All rights reserved.</p>
          <p className="text-slate-500 text-sm font-medium flex items-center gap-1">
            Made with <span className="text-red-500 animate-pulse">❤️</span> for our customers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
