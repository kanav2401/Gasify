import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../firebase/auth';
import axios from '../lib/axios';
import { Bar, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend
} from 'chart.js';
import Sidebar from '../components/Sidebar';
import { motion } from 'framer-motion';
import { CheckCircle2, Clock, AlertCircle, Bell, ChevronRight, TrendingUp } from 'lucide-react';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [notices, setNotices] = useState([]);

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged(async (firebaseUser) => {
      if (firebaseUser) {
        const token = await firebaseUser.getIdToken();
        setUser(firebaseUser);
        fetchDashboardData(token);
      } else {
        navigate('/login');
      }
    });

    return () => unsubscribe();
  }, [navigate]);

  const fetchDashboardData = async (token) => {
    try {
      const bookingsRes = await axios.get('/bookings', { headers: { Authorization: `Bearer ${token}` } });
      setBookings(bookingsRes.data);

      const noticesRes = await axios.get('/notices', { headers: { Authorization: `Bearer ${token}` } });
      setNotices(noticesRes.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const getMonthlyBookingData = () => {
    const dataMap = {};
    bookings.forEach(({ bookingDate }) => {
      const month = new Date(bookingDate).toLocaleString('default', { month: 'short' });
      dataMap[month] = (dataMap[month] || 0) + 1;
    });
    return { labels: Object.keys(dataMap), values: Object.values(dataMap) };
  };

  const getPaymentDistribution = () => {
    const dataMap = { Cash: 0, UPI: 0, Paytm: 0 };
    bookings.forEach(({ paymentMode }) => {
      dataMap[paymentMode] = (dataMap[paymentMode] || 0) + 1;
    });
    return { labels: Object.keys(dataMap), values: Object.values(dataMap) };
  };

  if (!user) return null;

  const monthly = getMonthlyBookingData();
  const payment = getPaymentDistribution();
  const activeBookings = bookings.filter(b => b.status === 'Pending');
  const pastBookings = bookings.filter(b => b.status !== 'Pending');

  return (
    <div className="flex flex-col lg:flex-row gap-8 min-h-screen">
      <Sidebar isAdmin={user.email === 'uday11brar@gmail.com'} />
      
      <div className="flex-1 space-y-8">
        
        {/* Welcome Banner */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-3xl glass-card border-none bg-gradient-to-r from-primary to-accent text-white p-8 sm:p-10 shadow-lg shadow-primary/20"
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -z-10" />
          <div className="absolute bottom-0 left-20 w-40 h-40 bg-white/10 rounded-full blur-2xl -z-10" />
          
          <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h1 className="text-3xl font-extrabold mb-2 tracking-tight">Welcome back!</h1>
              <p className="text-primary-foreground/90 font-medium">
                {user.email}
              </p>
            </div>
            <div className="flex gap-4">
              <div className="bg-white/20 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-center">
                <p className="text-3xl font-bold">{activeBookings.length}</p>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Active</p>
              </div>
              <div className="bg-white/20 backdrop-blur-md px-4 py-3 rounded-2xl border border-white/20 text-center">
                <p className="text-3xl font-bold">{pastBookings.length}</p>
                <p className="text-xs font-semibold uppercase tracking-wider opacity-80">Completed</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Quick Actions & Recent */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-card p-6 flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                 <Clock className="text-accent w-5 h-5" /> Recent Booking
              </h3>
              <button onClick={() => navigate('/booking-history')} className="text-sm font-semibold text-primary hover:text-primary/80 flex items-center gap-1 group">
                 View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            {bookings.length === 0 ? (
               <div className="flex-1 flex flex-col items-center justify-center text-slate-400 min-h-[150px]">
                 <AlertCircle className="w-8 h-8 mb-2 opacity-50" />
                 <p className="text-sm">No bookings found</p>
               </div>
            ) : (
               <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 relative overflow-hidden group hover:border-primary/20 transition-all">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-xl group-hover:bg-primary/10 transition-colors" />
                 
                 <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mb-1">Status</p>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${
                        bookings[bookings.length-1].status === 'Approved' ? 'bg-green-100 text-green-700' : 
                        bookings[bookings.length-1].status === 'Pending' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {bookings[bookings.length-1].status === 'Approved' && <CheckCircle2 className="w-3 h-3" />}
                        {bookings[bookings.length-1].status === 'Pending' && <Clock className="w-3 h-3" />}
                        {bookings[bookings.length-1].status.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-right">
                       <p className="text-xs text-slate-500 font-medium tracking-wide uppercase mb-1">Date</p>
                       <p className="text-sm font-bold text-slate-800">{new Date(bookings[bookings.length-1].bookingDate).toLocaleDateString()}</p>
                    </div>
                 </div>
                 <div className="h-px bg-slate-200 mb-4" />
                 <div className="flex justify-between items-center">
                    <p className="text-sm text-slate-600"><span className="font-medium text-slate-900">Payment:</span> {bookings[bookings.length-1].paymentMode}</p>
                 </div>
               </div>
            )}
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6 border-t-4 border-t-accent flex flex-col"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                 <Bell className="text-accent w-5 h-5 fill-accent/20" /> Agency Notices
              </h3>
            </div>
            
            {notices.length === 0 ? (
               <div className="flex-1 flex flex-col items-center justify-center text-slate-400 min-h-[150px]">
                 <p className="text-sm">No notices available at the moment.</p>
               </div>
            ) : (
               <div className="space-y-4 flex-1 overflow-y-auto max-h-[200px] pr-2 custom-scrollbar">
                 {notices.map((notice) => (
                   <div key={notice._id} className="p-4 bg-blue-50/50 rounded-xl border border-blue-100/50 hover:bg-blue-50 transition-colors">
                     <h4 className="font-bold text-slate-800 mb-1">{notice.title}</h4>
                     <p className="text-slate-600 text-sm leading-relaxed mb-2">{notice.content}</p>
                     <p className="text-xs font-semibold text-primary">{new Date(notice.createdAt).toLocaleDateString()}</p>
                   </div>
                 ))}
               </div>
            )}
          </motion.div>
        </div>

        {/* Charts Section */}
        {bookings.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-8"
          >
             <div className="glass-card p-6 lg:col-span-2">
               <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2 mb-6">
                 <TrendingUp className="text-primary w-5 h-5" /> Monthly Bookings
               </h3>
               <div className="h-64">
                 <Bar
                   data={{
                     labels: monthly.labels,
                     datasets: [{
                       label: 'Orders',
                       data: monthly.values,
                       backgroundColor: '#2563eb', // primary
                       borderRadius: 8,
                     }],
                   }}
                   options={{ 
                     responsive: true, 
                     maintainAspectRatio: false,
                     plugins: { legend: { display: false } },
                     scales: {
                       y: { beginAtZero: true, grid: { color: '#f1f5f9' }, border: { display: false } },
                       x: { grid: { display: false }, border: { display: false } }
                     }
                   }}
                 />
               </div>
             </div>

             <div className="glass-card p-6">
               <h3 className="font-bold text-slate-800 text-lg mb-6">Payment Methods</h3>
               <div className="h-64 flex justify-center items-center">
                 <Pie
                   data={{
                     labels: payment.labels,
                     datasets: [{
                       data: payment.values,
                       backgroundColor: ['#22c55e', '#2563eb', '#f59e0b'],
                       borderWidth: 0,
                       hoverOffset: 4
                     }],
                   }}
                   options={{ 
                     responsive: true,
                     maintainAspectRatio: false,
                     plugins: { legend: { position: 'bottom', labels: { usePointStyle: true, padding: 20 } } } 
                   }}
                 />
               </div>
             </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;