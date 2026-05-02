import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, Database, Share2, UserCheck, Mail } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-blue-50 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-blue-100 shadow-sm"
          >
            <ShieldCheck className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Privacy Policy</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            How we protect and handle your information. Last updated: {new Date().toLocaleDateString()}
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-8"
        >
          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Eye className="w-6 h-6 text-primary" /> Introduction
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Gasify ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our gas cylinder booking service.
            </p>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
              <Database className="w-6 h-6 text-primary" /> Information We Collect
            </h2>
            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-3">
                <h3 className="font-bold text-slate-800">Personal Information</h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Name and contact information (email, phone number)</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Delivery address</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Payment information</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Account credentials</li>
                </ul>
              </div>
              <div className="space-y-3">
                <h3 className="font-bold text-slate-800">Usage Information</h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"/> Booking history and preferences</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"/> Device information and IP address</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-accent mt-1.5 shrink-0"/> Usage patterns and interactions</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Lock className="w-6 h-6 text-primary" /> Data Security
            </h2>
            <p className="text-slate-600 leading-relaxed mb-6">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. Your data is encrypted and stored securely.
            </p>
            <ul className="grid sm:grid-cols-2 gap-3 text-sm text-slate-600">
              <li className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500" /> End-to-end encryption
              </li>
              <li className="bg-slate-50 p-3 rounded-lg border border-slate-100 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-500" /> Regular security audits
              </li>
            </ul>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Share2 className="w-6 h-6 text-primary" /> Data Sharing
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              We do not sell, trade, or otherwise transfer your personal information to third parties without your explicit consent, except in the following circumstances:
            </p>
            <ul className="space-y-2 text-slate-600 text-sm">
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> To fulfill your orders and provide delivery services</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> To comply with legal requirements</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> To protect our rights and safety</li>
              <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> With your explicit consent</li>
            </ul>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <UserCheck className="w-6 h-6 text-primary" /> Your Rights
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {['Access your personal information', 'Correct inaccurate data', 'Request deletion of your data', 'Withdraw consent for data processing', 'Object to certain types of processing'].map((item, i) => (
                <div key={i} className="flex items-center gap-2 text-sm text-slate-600 bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                  <div className="w-2 h-2 rounded-full bg-primary" /> {item}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8 bg-gradient-to-br from-slate-900 to-slate-800 text-white border-none">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Mail className="w-6 h-6 text-accent" /> Contact Us
            </h2>
            <p className="text-slate-300 mb-6">
              If you have any questions about this Privacy Policy or our data practices, please contact us:
            </p>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/10 backdrop-blur-sm">
              <p className="text-slate-200 space-y-2 text-sm">
                <span className="block"><strong className="text-white">Email:</strong> uday11brar@gmail.com</span>
                <span className="block"><strong className="text-white">Phone:</strong> +91 8804700079</span>
                <span className="block"><strong className="text-white">Address:</strong> Model Town, Jalandhar, Punjab, India</span>
              </p>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;