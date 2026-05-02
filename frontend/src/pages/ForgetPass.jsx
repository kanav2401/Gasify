import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { sendPasswordReset } from '../firebase/auth';
import { motion } from 'framer-motion';
import { Mail, ChevronRight, LockKeyhole } from 'lucide-react';
import toast from 'react-hot-toast';

const ForgetPass = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleChange = (e) => {
    setEmail(e.target.value);
  };

  const validateForm = () => {
    if (!email) {
      toast.error('Email is required');
      return false;
    } else if (!validateEmail(email)) {
      toast.error('Please enter a valid email address');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      const toastId = toast.loading('Sending reset link...');
      try {
        await sendPasswordReset(email);
        toast.success('Password reset email sent! Please check your inbox.', { id: toastId });
        setEmail('');
      } catch (error) {
        console.error('Password reset error:', error);
        toast.error(error.message || 'Failed to send password reset email.', { id: toastId });
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8 bg-slate-50">
      
      {/* Animated Background Gradients */}
      <div className="absolute top-[-10%] right-[-5%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[50%] h-[50%] bg-accent/20 rounded-full blur-[120px] -z-10 animate-pulse-slow" style={{ animationDelay: '1s' }} />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="text-center mb-10">
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
            className="w-20 h-20 bg-white rounded-3xl mx-auto flex items-center justify-center shadow-[0_8px_30px_rgb(0,0,0,0.08)] mb-6 border border-slate-100"
          >
            <LockKeyhole className="w-10 h-10 text-primary" />
          </motion.div>
          <h2 className="text-3xl font-extrabold text-slate-800 tracking-tight">Recover Password</h2>
          <p className="mt-3 text-slate-500 font-medium">Enter your email and we'll send a reset link</p>
        </div>

        <div className="glass-card p-8 md:p-10 border-t-4 border-t-primary relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
          
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="space-y-6">
              
              <div className="relative">
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={email}
                  onChange={handleChange}
                  className="floating-input pl-12"
                  placeholder=" "
                />
                <label htmlFor="email" className="floating-label ml-10">Email address</label>
                <div className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-400">
                  <Mail className="w-5 h-5 focus-within:text-primary transition-colors" />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full relative py-4 bg-primary hover:bg-primary/95 text-white rounded-xl font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-primary/30 transition-all hover:-translate-y-0.5 flex justify-center items-center gap-2 group-btn disabled:opacity-70 disabled:hover:translate-y-0 overflow-hidden"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full hover:translate-y-0 transition-transform duration-300 ease-in-out" />
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin relative z-10" />
                  <span className="relative z-10">Sending...</span>
                </>
              ) : (
                <>
                  <span className="relative z-10">Send Reset Link</span>
                  <ChevronRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-100 text-center">
            <p className="text-sm text-slate-600 font-medium">
              Remember your password?{' '}
              <Link to="/login" className="font-bold text-primary hover:text-primary/80 transition-colors uppercase tracking-wide text-xs ml-1">
                Back to Sign in
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ForgetPass;
