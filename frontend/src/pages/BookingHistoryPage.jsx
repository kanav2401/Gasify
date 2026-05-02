import React, { useEffect, useState } from 'react';
import axios from '../lib/axios';
import { auth } from '../firebase/auth';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';
import { History, Calendar, MapPin, IndianRupee, QrCode, CreditCard, Clock, CheckCircle2, ChevronRight, SearchX, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const BookingHistoryPage = () => {
  const [bookings, setBookings] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        setUser(firebaseUser);
        const token = await firebaseUser.getIdToken();
        fetchBookings(token);
      } else {
        setLoading(false);
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchBookings = async (token) => {
    try {
      const res = await axios.get('/bookings', {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBookings(res.data);
    } catch (err) {
      console.error('Error fetching bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  const getPaymentIcon = (method) => {
    switch(method) {
      case 'Cash': return <CreditCard className="w-4 h-4 mr-1.5" />;
      case 'UPI': return <CheckCircle2 className="w-4 h-4 mr-1.5" />;
      case 'Paytm': return <QrCode className="w-4 h-4 mr-1.5" />;
      default: return <CreditCard className="w-4 h-4 mr-1.5" />;
    }
  };

  const getStatusIcon = (status) => {
    switch(status?.toLowerCase()) {
      case 'approved': return <CheckCircle2 className="w-4 h-4 mr-1.5" />;
      case 'pending': return <Clock className="w-4 h-4 mr-1.5 animate-pulse" />;
      case 'cancelled': return <XCircle className="w-4 h-4 mr-1.5" />;
      default: return <Clock className="w-4 h-4 mr-1.5" />;
    }
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
      <Sidebar isAdmin={user?.email === 'uday11brar@gmail.com'} />

      <div className="flex-1 space-y-8 min-w-0">
        
        {/* Banner Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl glass-card border-none bg-gradient-to-r from-slate-900 to-slate-800 text-white p-8 sm:p-10 shadow-xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-20 w-40 h-40 bg-accent/20 rounded-full blur-2xl -z-10" />
          
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold mb-2 tracking-tight flex items-center gap-3">
                <History className="w-8 h-8 text-primary" />
                Booking History
              </h1>
              <p className="text-slate-300 font-medium">Track your past and current gas cylinder orders</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/10 text-center shrink-0">
              <p className="text-4xl font-black">{bookings.length}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300 mt-1">Total Orders</p>
            </div>
          </div>
        </motion.div>

        {bookings.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-12 text-center flex flex-col items-center justify-center min-h-[400px]"
          >
            <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mb-6 border-8 border-white shadow-sm">
              <SearchX className="w-8 h-8 text-slate-400" />
            </div>
            <h3 className="text-xl font-bold text-slate-800 mb-2">No Bookings Found</h3>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">
              You haven't made any gas cylinder bookings yet. Book your first one today!
            </p>
            <Link 
              to="/booking" 
              className="px-8 py-3.5 bg-primary hover:bg-primary/90 text-white rounded-xl font-bold shadow-lg shadow-primary/30 transition-all hover:-translate-y-0.5 inline-flex items-center gap-2 group"
            >
              Book Now <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card overflow-hidden"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/50">
              <h3 className="font-bold text-slate-800 text-lg">All Orders</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse whitespace-nowrap">
                <thead>
                  <tr className="bg-slate-50/80 text-slate-500 text-xs uppercase tracking-wider font-semibold border-b border-slate-100">
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Status</th>
                    <th className="px-6 py-4">Payment</th>
                    <th className="px-6 py-4 hidden sm:table-cell">Delivery Address</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100/80 text-sm">
                  {bookings.map((booking, index) => (
                    <motion.tr 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      key={booking._id} 
                      className="hover:bg-slate-50/50 transition-colors group"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center shrink-0 group-hover:bg-white group-hover:shadow-sm transition-all border border-transparent group-hover:border-slate-200">
                            <Calendar className="w-4 h-4 text-slate-500" />
                          </div>
                          <div>
                            <p className="font-bold text-slate-800">{new Date(booking.bookingDate).toLocaleDateString()}</p>
                            <p className="text-xs text-slate-500 mt-0.5">{new Date(booking.bookingDate).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide
                          ${
                            booking.status === 'Approved' 
                              ? 'bg-green-50 text-green-700 border border-green-200/50' 
                              : booking.status === 'Pending'
                              ? 'bg-amber-50 text-amber-700 border border-amber-200/50'
                              : 'bg-red-50 text-red-700 border border-red-200/50'
                          }
                        `}>
                          {getStatusIcon(booking.status)}
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-6 py-5">
                        <span className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold
                          ${
                            booking.paymentMode === 'Cash' 
                              ? 'bg-slate-100 text-slate-700'
                              : booking.paymentMode === 'UPI'
                              ? 'bg-purple-50 text-purple-700'
                              : 'bg-blue-50 text-blue-700'
                          }
                        `}>
                          {getPaymentIcon(booking.paymentMode)}
                          {booking.paymentMode}
                        </span>
                      </td>
                      <td className="px-6 py-5 hidden sm:table-cell max-w-[200px] lg:max-w-[300px]">
                        <div className="flex items-start gap-2 text-slate-600 truncate">
                          <MapPin className="w-4 h-4 shrink-0 text-slate-400 mt-0.5" />
                          <span className="truncate" title={booking.address}>{booking.address || 'N/A'}</span>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center sm:text-right">
              <p className="text-xs text-slate-500 font-medium">Displaying {bookings.length} records</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default BookingHistoryPage;
