import React, { useEffect, useState } from 'react';
import axios from '../lib/axios';
import { auth } from '../firebase/auth';
import Sidebar from '../components/Sidebar';
import { motion, AnimatePresence } from 'framer-motion';
import { CreditCard, MapPin, QrCode, Timer, ShieldCheck, Smartphone, CheckCircle2, ChevronRight, Bell } from 'lucide-react';
import toast from 'react-hot-toast';

const BookingPage = () => {
  const [paymentMode, setPaymentMode] = useState('Cash');
  const [address, setAddress] = useState('');
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((u) => {
      if (u) setUser(u);
    });
    return () => unsubscribe();
  }, []);

  const fetchNotices = async () => {
    try {
      if (!auth.currentUser) return;
      const token = await auth.currentUser.getIdToken();
      const res = await axios.get('/notices', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotices(res.data);
    } catch (error) {
      console.error('Failed to load notices:', error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const token = await auth.currentUser.getIdToken();
      await axios.post(
        '/bookings',
        { paymentMode, address },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success('Gas cylinder booked successfully!');
      setAddress('');
      setPaymentMode('Cash');
    } catch (err) {
      console.error('Booking failed:', err);
      toast.error('Booking failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, [user]);

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
      <Sidebar isAdmin={user?.email === 'uday11brar@gmail.com'} />
      
      <div className="flex-1 space-y-8">
        
        {/* Banner Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl glass-card bg-primary text-white p-8 md:p-10 shadow-lg shadow-primary/20"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-10" />
          
          <div className="relative z-10">
            <h1 className="text-3xl font-extrabold mb-3 tracking-tight">Book Your Gas Cylinder</h1>
            <p className="text-primary-foreground/90 font-medium max-w-xl text-sm leading-relaxed">
              Order your domestic gas cylinder anytime, anywhere. Fast processing, secure payments, and quick delivery directly to your doorstep.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Booking Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="xl:col-span-2 glass-card p-6 md:p-8 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-primary" />
            
            <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                1
              </span>
              Booking Details
            </h3>

            <form onSubmit={handleBooking} className="space-y-8">
              
              <div className="space-y-4">
                <label className="text-sm font-semibold text-slate-700 ml-1 block">Select Payment Method</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {['Cash', 'UPI', 'Paytm'].map((method) => (
                    <label 
                      key={method}
                      className={`cursor-pointer flex flex-col items-center justify-center p-4 border rounded-2xl transition-all duration-200 ${
                        paymentMode === method 
                          ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/20 shadow-sm' 
                          : 'border-slate-200 bg-white text-slate-600 hover:border-primary/50 hover:bg-slate-50'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name="paymentMode" 
                        value={method} 
                        checked={paymentMode === method}
                        onChange={(e) => setPaymentMode(e.target.value)}
                        className="sr-only" 
                      />
                      {method === 'Cash' && <CreditCard className="w-6 h-6 mb-2" />}
                      {method === 'UPI' && <CheckCircle2 className="w-6 h-6 mb-2" />}
                      {method === 'Paytm' && <QrCode className="w-6 h-6 mb-2" />}
                      <span className="font-semibold text-sm">{method}</span>
                    </label>
                  ))}
                </div>
              </div>

              <AnimatePresence mode="wait">
                {paymentMode === 'Paytm' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex flex-col sm:flex-row items-center gap-6 overflow-hidden"
                  >
                    <div className="bg-white p-2 rounded-xl shadow-sm shrink-0">
                      <img src="/paytm-qr.jpg" alt="Paytm QR" className="w-32 h-32 object-cover rounded-lg" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-900 mb-1">Pay with Paytm</h4>
                      <p className="text-sm text-blue-800/80 mb-3">Scan the QR code using your Paytm app to securely complete your payment.</p>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-lg uppercase tracking-wide">
                        <QrCode className="w-3 h-3" /> Secure Payment
                      </div>
                    </div>
                  </motion.div>
                )}

                {paymentMode === 'UPI' && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="p-6 bg-accent/5 rounded-2xl border border-accent/20 overflow-hidden"
                  >
                    <h4 className="font-bold text-accent mb-2">Direct UPI Transfer</h4>
                    <p className="text-sm text-slate-600 mb-4">You can easily transfer the amount directly using our UPI ID from any app.</p>
                    <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-slate-100 shadow-sm">
                      <div>
                        <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mb-1">Company UPI ID</p>
                        <p className="font-bold text-slate-800 font-mono tracking-tight bg-slate-50 px-2 py-1 rounded inline-block">8804700079@ptsbi</p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-4 border-t border-slate-100">
                <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                  <span className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    2
                  </span>
                  Delivery Address
                </h3>
                
                <div className="relative group">
                  <textarea
                    id="address"
                    name="address"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder=" "
                    required
                    rows={4}
                    className="floating-input pl-12 py-4 resize-none"
                  />
                  <label htmlFor="address" className="floating-label ml-10">Complete Delivery Address</label>
                  <MapPin className="absolute left-4 top-5 w-5 h-5 text-slate-400 group-focus-within:text-primary transition-colors" />
                </div>
                <p className="text-xs text-slate-500 mt-2 ml-1">Please provide accurate house number, street name, and landmarks for faster delivery.</p>
              </div>

              <div className="pt-4">
                <button 
                  type="submit" 
                  disabled={loading}
                  className="w-full py-4 bg-primary hover:bg-primary/95 text-white rounded-xl font-bold shadow-[0_8px_30px_rgb(0,0,0,0.12)] shadow-primary/30 transition-all hover:-translate-y-0.5 flex justify-center items-center gap-2 group disabled:opacity-70 disabled:hover:translate-y-0"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      <span>Processing...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Booking</span>
                      <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </motion.div>

          {/* Right Sidebar widgets */}
          <div className="space-y-8">
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-accent" /> Why Choose Us
              </h3>
              
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                    <Timer className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">24-Hour Delivery</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Book today and get your cylinder delivered by tomorrow.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Verified Quality</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Every cylinder goes through stringent safety checks.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 text-sm">Easy Tracking</h4>
                    <p className="text-xs text-slate-500 mt-1 leading-relaxed">Monitor your delivery status right from your dashboard.</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6 border-l-4 border-l-primary"
            >
              <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <Bell className="w-5 h-5 text-primary" /> Important Updates
              </h3>
              
              {notices.length === 0 ? (
                <p className="text-sm text-slate-500 py-4 text-center">No new notices.</p>
              ) : (
                <div className="space-y-4">
                  {notices.map((notice) => (
                    <div key={notice._id} className="pb-4 border-b border-slate-100 last:border-0 last:pb-0">
                      <h4 className="font-semibold text-slate-800 text-sm mb-1">{notice.title}</h4>
                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed">{notice.content}</p>
                      <p className="text-[10px] text-primary font-bold mt-2 uppercase tracking-tight">
                        {new Date(notice.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default BookingPage;
