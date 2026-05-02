import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from '../lib/axios';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend
} from 'chart.js';
import Sidebar from '../components/Sidebar';
import { auth } from '../firebase/auth';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, BarChart3, Users, BellPlus, Check, X, Megaphone, Calendar, Send, Settings, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [notices, setNotices] = useState([]);
  const [newNotice, setNewNotice] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem('admin') !== 'true') {
      navigate('/');
    }
  }, [navigate]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        if (!auth.currentUser) return;
        const token = await auth.currentUser.getIdToken();
        const headers = { Authorization: `Bearer ${token}` };
        
        const [bookingsRes, noticesRes] = await Promise.all([
          axios.get('/bookings/all', { headers }),
          axios.get('/notices', { headers }),
        ]);
        setBookings(bookingsRes.data);
        setNotices(noticesRes.data);
      } catch (err) {
        console.error('Admin data fetch error:', err);
      } finally {
        setLoading(false);
      }
    };
    
    // We should wait for auth to be initialized before fetching
    const unsub = auth.onAuthStateChanged(user => {
      if (user) {
        fetchData();
      } else {
        setLoading(false);
      }
    });
    
    return () => unsub();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await axios.patch(`/bookings/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setBookings((prev) => prev.map((b) => b._id === id ? { ...b, status: res.data.status } : b));
      toast.success(`Booking ${status} successfully`);
    } catch (err) {
      console.error('Status update failed:', err);
      toast.error('Status update failed');
    }
  };

  const postNotice = async () => {
    if (!newNotice.trim()) {
      toast.error('Notice cannot be empty');
      return;
    }
    const toastId = toast.loading('Posting notice...');
    try {
      const token = await auth.currentUser.getIdToken();
      const res = await axios.post('/notices', {
        title: 'Notice Update',
        content: newNotice,
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNotices((prev) => [res.data, ...prev]);
      setNewNotice('');
      toast.success('Notice posted globally', { id: toastId });
    } catch (err) {
      console.error('Posting notice failed:', err);
      toast.error('Failed to post notice', { id: toastId });
    }
  };

  const pendingCount = bookings.filter((b) => b.status === 'Pending').length;
  const approvedCount = bookings.filter((b) => b.status === 'Approved').length;
  const rejectedCount = bookings.filter((b) => b.status === 'Rejected').length;

  const chartData = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [
      {
        label: 'Booking Status',
        data: [pendingCount, approvedCount, rejectedCount],
        backgroundColor: ['#f59e0b', '#10b981', '#ef4444'],
        borderRadius: 8,
      },
    ],
  };

  if (loading) {
    return (
      <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-10 h-10 border-4 border-slate-300 border-t-slate-800 rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
      <Sidebar isAdmin={true} />

      <div className="flex-1 space-y-8 min-w-0">
        
        {/* Admin Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl glass-card border-none bg-slate-900 text-white p-8 sm:p-10 shadow-xl"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-700 rounded-full blur-3xl -z-10 opacity-50" />
          <div className="absolute bottom-0 left-20 w-40 h-40 bg-slate-800 rounded-full blur-2xl -z-10" />
          
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold mb-2 tracking-tight flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-primary" />
                Admin Interface
              </h1>
              <p className="text-slate-400 font-medium tracking-wide">System Control Panel & Analytics</p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/5 text-center shrink-0">
                <p className="text-3xl font-bold text-amber-400">{pendingCount}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1">Action Required</p>
              </div>
              <div className="bg-white/10 backdrop-blur-sm px-4 py-3 rounded-2xl border border-white/5 text-center shrink-0">
                <p className="text-3xl font-bold text-slate-100">{bookings.length}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider text-slate-300 mt-1">Total Bookings</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Main Bookings Panel */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="xl:col-span-2 glass-card overflow-hidden flex flex-col"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-white/50">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" /> User Bookings
              </h3>
            </div>

            {bookings.length === 0 ? (
              <div className="p-12 text-center text-slate-500">No bookings found in the system.</div>
            ) : (
              <div className="overflow-x-auto flex-1 custom-scrollbar">
                <table className="w-full text-left border-collapse whitespace-nowrap">
                  <thead>
                    <tr className="bg-slate-50/80 text-slate-500 text-[11px] uppercase tracking-wider font-bold border-b border-slate-100">
                      <th className="px-6 py-4">User</th>
                      <th className="px-5 py-4">Date</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Method</th>
                      <th className="px-5 py-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100/80 text-sm">
                    <AnimatePresence>
                      {bookings.sort((a,b) => new Date(b.bookingDate) - new Date(a.bookingDate)).map((booking) => (
                        <motion.tr 
                          key={booking._id} 
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-slate-50/50 transition-colors group"
                        >
                          <td className="px-6 py-4">
                            <div>
                              <p className="font-bold text-slate-800 truncate max-w-[120px]" title={booking.userId || booking.userEmail}>{booking.userId || booking.userEmail || 'Unknown'}</p>
                              <div className="text-[10px] text-slate-500 font-mono tracking-tight bg-slate-100 inline-block px-1.5 py-0.5 rounded truncate max-w-[120px]">{booking._id.substring(0,8)}...</div>
                            </div>
                          </td>
                          <td className="px-5 py-4 font-medium text-slate-600">
                            {new Date(booking.bookingDate).toLocaleDateString()}
                          </td>
                          <td className="px-5 py-4">
                            <span className={`inline-flex items-center px-2 py-1 rounded-md text-[11px] font-bold uppercase tracking-wide
                              ${
                                booking.status === 'Approved' 
                                  ? 'bg-green-100 text-green-700' 
                                  : booking.status === 'Pending'
                                  ? 'bg-amber-100 text-amber-700 ring-1 ring-amber-400/50'
                                  : 'bg-red-100 text-red-700'
                              }
                            `}>
                              {booking.status}
                            </span>
                          </td>
                          <td className="px-5 py-4 text-xs font-semibold text-slate-500">
                            {booking.paymentMode}
                          </td>
                          <td className="px-5 py-4 text-right">
                            {booking.status === 'Pending' ? (
                              <div className="flex justify-end gap-2">
                                <button
                                  onClick={() => updateStatus(booking._id, 'Approved')}
                                  className="w-8 h-8 rounded-lg bg-green-50 text-green-600 hover:bg-green-500 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                                  title="Approve"
                                >
                                  <Check className="w-4 h-4 block" strokeWidth={3} />
                                </button>
                                <button
                                  onClick={() => updateStatus(booking._id, 'Rejected')}
                                  className="w-8 h-8 rounded-lg bg-red-50 text-red-600 hover:bg-red-500 hover:text-white flex items-center justify-center transition-colors shadow-sm"
                                  title="Reject"
                                >
                                  <X className="w-4 h-4 block" strokeWidth={3} />
                                </button>
                              </div>
                            ) : (
                              <div className="flex justify-end pr-2">
                                <CheckCircle2 className="w-5 h-5 text-slate-300" />
                              </div>
                            )}
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>
            )}
            <div className="p-4 bg-slate-50/50 border-t border-slate-100 text-center sm:text-right">
              <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">End of Bookings</p>
            </div>
          </motion.div>

          <div className="space-y-8">
            
            {/* Analytics Chart */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-6"
            >
              <h3 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" /> Overview
              </h3>
              <div className="h-48">
                <Bar 
                  data={chartData} 
                  options={{
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                      y: { border: { display: false }, grid: { display:false, color: '#f1f5f9' }, min: 0 } ,
                      x: { border: { display: false }, grid: { display: false } }
                    }
                  }} 
                />
              </div>
            </motion.div>

            {/* Broadcast Notice */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-6"
            >
              <h3 className="font-bold text-slate-800 text-lg mb-4 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-accent" /> Broadcast Notice
              </h3>
              
              <div className="space-y-4">
                <div className="relative">
                  <textarea 
                    className="w-full bg-slate-50 border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-primary rounded-xl px-4 py-3 text-sm resize-none custom-scrollbar transition-shadow placeholder:text-slate-400" 
                    rows="4" 
                    value={newNotice} 
                    onChange={(e) => setNewNotice(e.target.value)} 
                    placeholder="Write a public announcement to all users..." 
                  />
                </div>
                <button 
                  onClick={postNotice} 
                  disabled={!newNotice.trim()}
                  className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold shadow-lg shadow-slate-900/20 transition-all flex justify-center items-center gap-2 group disabled:opacity-50 disabled:hover:bg-slate-900"
                >
                  <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /> Publish Now
                </button>
              </div>

              {notices.length > 0 && (
                 <div className="mt-8 pt-6 border-t border-slate-100">
                   <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider mb-4 flex items-center gap-2">
                     <BellPlus className="w-4 h-4" /> Recent Notices ({notices.length})
                   </h4>
                   <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                     {notices.map((n) => (
                        <div key={n._id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                          <p className="text-sm font-semibold text-slate-800 mb-1">{n.title}</p>
                          <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed mb-2">{n.content}</p>
                          <div className="flex items-center text-[10px] text-slate-400 font-bold tracking-tight uppercase gap-1">
                            <Calendar className="w-3 h-3" /> {new Date(n.createdAt).toLocaleDateString()}
                          </div>
                        </div>
                     ))}
                   </div>
                 </div>
              )}
            </motion.div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;;
