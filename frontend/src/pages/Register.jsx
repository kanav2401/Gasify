import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { registerUser } from '../firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Mail, Lock, Eye, EyeOff, Phone, MapPin, UserPlus, AlertCircle } from 'lucide-react';

const Register = ({ setUser }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [authError, setAuthError] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    setAuthError('');
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!formData.confirmPassword) newErrors.confirmPassword = 'Confirm your password';
    if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match';
    if (!formData.phone) newErrors.phone = 'Phone number is required';
    if (!formData.address) newErrors.address = 'Address is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setLoading(true);
      setAuthError('');
      try {
        const { user, idToken } = await registerUser(formData.email, formData.password);
        sessionStorage.setItem('user', JSON.stringify({
          name: formData.name || user.displayName || "No Name",
          email: user.email,
          uid: user.uid
        }));
        if (typeof setUser === 'function') setUser({
          name: formData.name || user.displayName || "No Name",
          email: user.email,
          uid: user.uid
        });
        localStorage.setItem('authToken', idToken);
        navigate('/dashboard');
      } catch (error) {
        setAuthError(error.message);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-6rem)] flex items-center justify-center relative overflow-hidden py-12 px-4 sm:px-6 lg:px-8">
      {/* Background elements */}
      <div className="absolute inset-0 bg-slate-50 -z-10" />
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse-slow" />

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-xl w-full"
      >
        <div className="glass-card p-10 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent via-primary to-accent" />
          
          <div className="text-center mb-8">
            <Link to="/" className="inline-block mb-4">
              <motion.img whileHover={{ scale: 1.05 }} src="/logo.png" alt="Gasify Logo" className="h-16 w-auto object-contain mx-auto" />
            </Link>
            <h1 className="text-2xl font-bold text-slate-900 mb-2">Create an Account</h1>
            <p className="text-sm text-slate-500">Join Gasify for seamless gas delivery</p>
          </div>

          <AnimatePresence>
            {authError && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mb-6 p-4 bg-red-50 border border-red-100 rounded-xl flex gap-3 text-red-600 overflow-hidden"
              >
                <AlertCircle className="w-5 h-5 shrink-0" />
                <p className="text-sm font-medium">{authError}</p>
              </motion.div>
            )}
          </AnimatePresence>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-2">
              <div className="relative group md:col-span-2">
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder=" "
                  className={`floating-input pl-12 ${errors.name ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="name" className="floating-label ml-10">Full Name</label>
                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                {errors.name && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.name}</p>}
              </div>

              <div className="relative group md:col-span-2">
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder=" "
                  className={`floating-input pl-12 ${errors.email ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="email" className="floating-label ml-10">Email Address</label>
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                {errors.email && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.email}</p>}
              </div>

              <div className="relative group">
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder=" "
                  className={`floating-input pl-12 pr-12 ${errors.password ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="password" className="floating-label ml-10">Password</label>
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {errors.password && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.password}</p>}
              </div>

              <div className="relative group">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  placeholder=" "
                  className={`floating-input pl-12 pr-12 ${errors.confirmPassword ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="confirmPassword" className="floating-label ml-10">Confirm Password</label>
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
                {errors.confirmPassword && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.confirmPassword}</p>}
              </div>

              <div className="relative group md:col-span-2">
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder=" "
                  className={`floating-input pl-12 ${errors.phone ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="phone" className="floating-label ml-10">Phone Number</label>
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                {errors.phone && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.phone}</p>}
              </div>

              <div className="relative group md:col-span-2">
                <textarea
                  id="address"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder=" "
                  rows="3"
                  className={`floating-input pl-12 py-3 resize-none ${errors.address ? 'border-red-300 focus:ring-red-500' : ''}`}
                />
                <label htmlFor="address" className="floating-label ml-10">Delivery Address</label>
                <MapPin className="absolute left-4 top-4 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                {errors.address && <p className="absolute -bottom-5 left-2 text-xs text-red-500 font-medium">{errors.address}</p>}
              </div>
            </div>

            <button 
              type="submit" 
              disabled={loading} 
              className="w-full py-4 mt-6 bg-accent hover:bg-accent/90 text-white rounded-xl font-bold shadow-lg shadow-accent/30 transition-all hover:-translate-y-0.5 flex justify-center items-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0"
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <>
                  <UserPlus className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  <span>Create Account</span>
                </>
              )}
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <p className="text-sm text-slate-500">
              Already have an account?{' '}
              <Link 
                to="/login" 
                className="font-bold text-accent hover:text-accent/80 transition-colors duration-200"
              >
                Sign In
              </Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;
