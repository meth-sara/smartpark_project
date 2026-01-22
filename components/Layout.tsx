
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Map as MapIcon, CalendarRange, User, Bell, Search, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Sidebar = () => {
  const location = useLocation();
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: MapIcon, label: '3D Finder', path: '/booking' },
    { icon: CalendarRange, label: 'My Bookings', path: '/bookings' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <aside className="hidden md:flex flex-col w-64 h-screen glass sticky top-0 left-0 p-6 z-50">
      <div className="flex items-center gap-3 mb-10">
        <div className="p-2 bg-blue-600 rounded-xl shadow-lg shadow-blue-500/30">
          <Box className="w-6 h-6 text-white" />
        </div>
        <span className="text-xl font-extrabold tracking-tight">ParkMate<span className="text-blue-500">3D</span></span>
      </div>
      
      <nav className="flex-1 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 p-3.5 rounded-2xl transition-all font-semibold ${
                isActive ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' : 'text-gray-400 hover:text-white hover:bg-gray-800'
              }`}
            >
              <item.icon className="w-5 h-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto p-4 bg-gray-800/50 rounded-2xl border border-gray-700">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-500/20 border border-blue-500/50 flex items-center justify-center text-blue-500 font-bold">JD</div>
          <div>
            <p className="text-sm font-bold">John Doe</p>
            <p className="text-[10px] text-gray-500">Premium Member</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

const BottomNav = () => {
  const location = useLocation();
  const navItems = [
    { icon: LayoutDashboard, label: 'Home', path: '/' },
    { icon: MapIcon, label: '3D', path: '/booking' },
    { icon: CalendarRange, label: 'Bookings', path: '/bookings' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 h-20 glass border-t border-white/5 z-50 px-6 flex items-center justify-between pb-4">
      {navItems.map((item) => {
        const isActive = location.pathname === item.path;
        return (
          <Link key={item.path} to={item.path} className="flex flex-col items-center gap-1 group">
            <motion.div 
              whileTap={{ scale: 0.9 }}
              className={`p-2 rounded-xl transition-all ${isActive ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/40' : 'text-gray-400'}`}
            >
              <item.icon className="w-6 h-6" />
            </motion.div>
            <span className={`text-[10px] font-bold tracking-wide uppercase ${isActive ? 'text-blue-400' : 'text-gray-500'}`}>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gray-950 text-white">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <header className="h-16 md:h-20 flex items-center justify-between px-6 sticky top-0 glass z-40 md:bg-transparent md:backdrop-blur-none md:border-none">
          <div className="md:hidden flex items-center gap-2">
            <Box className="w-6 h-6 text-blue-500" />
            <span className="font-extrabold text-lg">ParkMate3D</span>
          </div>
          
          <div className="hidden md:flex relative w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <input 
              type="text" 
              placeholder="Search parking lots, areas..." 
              className="w-full bg-gray-800/50 border border-gray-700 rounded-xl py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
              <Bell className="w-6 h-6" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
            <div className="md:hidden w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-xs">JD</div>
          </div>
        </header>

        <main className="flex-1 pb-24 md:pb-0 relative overflow-x-hidden">
          {children}
        </main>
      </div>
      <BottomNav />
    </div>
  );
};

export default Layout;
