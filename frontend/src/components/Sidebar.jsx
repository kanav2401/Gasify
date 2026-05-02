import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, ShoppingCart, History, ShieldEllipsis } from 'lucide-react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

const Sidebar = ({ isAdmin }) => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { name: 'Book Cylinder', path: '/booking', icon: <ShoppingCart className="w-5 h-5" /> },
    { name: 'History', path: '/booking-history', icon: <History className="w-5 h-5" /> },
  ];

  return (
    <aside className="w-full lg:w-64 flex-shrink-0">
      <div className="glass-card p-4 sticky top-28 hidden lg:block">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">Navigation</h3>
        <nav className="space-y-2">
          {menuItems.map((item) => (
             <Link
               key={item.path}
               to={item.path}
               className={cn(
                 "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300 relative overflow-hidden group",
                 location.pathname === item.path 
                  ? "text-primary bg-primary/10 shadow-sm" 
                  : "text-slate-600 hover:bg-slate-50 hover:text-primary"
               )}
             >
               {location.pathname === item.path && (
                  <motion.div layoutId="sidebar-active" className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-md" />
               )}
               {item.icon}
               <span className="relative z-10">{item.name}</span>
             </Link>
          ))}
          {isAdmin && (
             <>
               <div className="h-px bg-slate-100 my-4" />
               <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-3">Admin</h3>
               <Link
                 to="/admin/dashboard"
                 className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 hover:text-primary transition-all duration-300"
               >
                 <ShieldEllipsis className="w-5 h-5" />
                 <span>Admin Panel</span>
               </Link>
             </>
          )}
        </nav>
      </div>

      {/* Mobile Horizontal scroll nav */}
      <div className="lg:hidden glass-card mb-6 overflow-x-auto no-scrollbar rounded-2xl">
         <div className="flex p-2 gap-2 min-w-max">
            {menuItems.map((item) => (
               <Link
                 key={item.path}
                 to={item.path}
                 className={cn(
                   "flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold transition-all duration-300",
                   location.pathname === item.path 
                    ? "text-primary bg-primary/10" 
                    : "text-slate-600 hover:bg-slate-50"
                 )}
               >
                 {item.icon}
                 <span>{item.name}</span>
               </Link>
            ))}
            {isAdmin && (
               <Link
                 to="/admin/dashboard"
                 className="flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-slate-600 hover:bg-slate-50 transition-all duration-300 border border-slate-100"
               >
                 <ShieldEllipsis className="w-5 h-5" />
                 <span>Admin</span>
               </Link>
            )}
         </div>
      </div>
    </aside>
  );
};

export default Sidebar;
