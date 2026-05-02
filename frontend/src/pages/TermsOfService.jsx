import React from 'react';
import { motion } from 'framer-motion';
import { FileText, CheckCircle2, User, Truck, CreditCard, Ban, FileWarning, Mail } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="min-h-[calc(100vh-6rem)] relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-center">
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-blue-50 rounded-2xl mx-auto mb-6 flex items-center justify-center border border-blue-100 shadow-sm"
          >
            <FileText className="w-8 h-8 text-primary" />
          </motion.div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Terms of Service</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Our terms and conditions for using Gasify. Last updated: {new Date().toLocaleDateString()}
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
              <CheckCircle2 className="w-6 h-6 text-primary" /> Acceptance of Terms
            </h2>
            <p className="text-slate-600 leading-relaxed">
              By accessing and using Gasify's gas cylinder booking service, you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
            </p>
          </div>

          <div className="glass-card p-8 border-l-4 border-l-primary">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <User className="w-6 h-6 text-primary" /> User Responsibilities
            </h2>
            <div className="grid sm:grid-cols-2 gap-8 mt-6">
              <div>
                <h3 className="font-bold text-slate-800 mb-3 bg-slate-50 inline-block px-3 py-1 rounded-lg">Account Registration</h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Provide accurate and complete information</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Maintain the security of your account credentials</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Notify us immediately of unauthorized use</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Must be at least 18 years old</li>
                </ul>
              </div>
              <div>
                <h3 className="font-bold text-slate-800 mb-3 bg-slate-50 inline-block px-3 py-1 rounded-lg">Booking Actions</h3>
                <ul className="space-y-2 text-slate-600 text-sm">
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Ensure accurate delivery address information</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Complete payment as per selected method</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Be available at delivery address</li>
                  <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-1.5 shrink-0"/> Provide valid identification if required</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="glass-card p-8">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <Truck className="w-6 h-6 text-primary" /> Delivery Terms
              </h2>
              <ul className="space-y-3 text-slate-600 text-sm">
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Delivery typically within 24 hours of approval</li>
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Someone must be present at address</li>
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> Valid ID may be required</li>
                <li className="flex items-start gap-2"><div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0"/> We reserve right to refuse delivery in unsafe conditions</li>
              </ul>
            </div>

            <div className="glass-card p-8 bg-blue-50/50 border-none">
              <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <CreditCard className="w-6 h-6 text-primary" /> Payment Terms
              </h2>
              <p className="text-sm text-slate-600 mb-4">Accepted methods (All prices in INR):</p>
              <div className="space-y-3">
                <div className="bg-white p-3 rounded-xl shadow-sm text-sm border border-blue-100 flex items-center gap-3"><strong className="text-slate-800">Cash</strong> <span className="text-slate-500">Upon delivery</span></div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-sm border border-blue-100 flex items-center gap-3"><strong className="text-slate-800">UPI</strong> <span className="text-slate-500">8804700079@ptsbi</span></div>
                <div className="bg-white p-3 rounded-xl shadow-sm text-sm border border-blue-100 flex items-center gap-3"><strong className="text-slate-800">Paytm</strong> <span className="text-slate-500">Scan QR</span></div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <Ban className="w-6 h-6 text-red-500" /> Prohibited Activities
            </h2>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                'Illegal or unauthorized purpose',
                'False or misleading information',
                'Unauthorized access to systems',
                'Interfere with or disrupt service',
                'Harm others or property',
                'Violate laws or regulations'
              ].map((text, i) => (
                <div key={i} className="bg-red-50 text-red-700 text-sm p-3 rounded-xl border border-red-100 flex items-center gap-2 font-medium">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" /> {text}
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-4 flex items-center gap-3">
              <FileWarning className="w-6 h-6 text-amber-500" /> Limitation of Liability
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Gasify shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to loss of profits, data, or use, arising out of or relating to your use of our services. We reserve the right to modify these terms at any time; changes will be effective immediately upon posting.
            </p>
          </div>

          <div className="glass-card p-8 text-center bg-white shadow-md">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">Got Questions?</h2>
            <p className="text-slate-600 mb-6">Contact our support team for clarification on any terms.</p>
            <div className="inline-flex items-center gap-6 text-slate-500 text-sm font-medium">
              <span className="flex items-center gap-2"><Mail className="w-4 h-4 text-primary" /> uday11brar@gmail.com</span>
            </div>
          </div>

        </motion.div>
      </div>
    </div>
  );
};

export default TermsOfService;