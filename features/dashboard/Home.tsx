
import React from 'react';
import { Search, MapPin, Navigation, TrendingUp, Clock, Filter, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const ParkingAreaCard = ({ name, location, occupancy, price, id }: any) => {
  const navigate = useNavigate();
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      onClick={() => navigate('/booking')}
      className="glass p-5 rounded-[2rem] cursor-pointer group transition-all hover:shadow-2xl hover:shadow-blue-500/10"
    >
      <div className="h-40 bg-gray-800 rounded-2xl mb-4 relative overflow-hidden">
         <div className="absolute inset-0 bg-gradient-to-t from-gray-900 to-transparent opacity-60"></div>
         <img src={`https://picsum.photos/seed/${id}/400/300`} alt={name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
         <div className="absolute top-3 left-3 bg-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
           {price}$/hr
         </div>
      </div>
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-lg leading-tight">{name}</h3>
          <p className="text-gray-500 text-xs flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-blue-500" /> {location}
          </p>
        </div>
        <div className="text-right">
          <span className={`text-[10px] font-bold px-2 py-1 rounded-lg ${occupancy > 80 ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'}`}>
            {100 - occupancy}% Free
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between mt-4">
        <div className="flex gap-4">
          <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase font-bold">
            <Navigation className="w-3 h-3" /> 0.8km
          </div>
          <div className="flex items-center gap-1 text-[10px] text-gray-400 uppercase font-bold">
            <Clock className="w-3 h-3" /> 4 mins
          </div>
        </div>
        <button className="p-2 bg-blue-600 rounded-xl group-hover:bg-blue-500 transition-colors">
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
};

const Home: React.FC = () => {
  return (
    <div className="p-6 md:p-10 space-y-10 max-w-7xl mx-auto">
      {/* Mobile Hero */}
      <div className="md:hidden space-y-4">
        <h1 className="text-3xl font-extrabold">Where are you <br/><span className="text-blue-500">going today?</span></h1>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search destination..." 
            className="w-full bg-gray-800 border-none rounded-2xl py-4 pl-12 text-sm focus:ring-2 focus:ring-blue-600"
          />
        </div>
      </div>

      {/* Desktop Hero Section */}
      <section className="hidden md:flex glass p-10 rounded-[3rem] items-center justify-between relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-blue-600/10 blur-[100px] rounded-full"></div>
        <div className="space-y-6 z-10 max-w-xl">
          <h1 className="text-5xl font-black leading-tight tracking-tight">
            Find and Book <br/>Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-600">Perfect Spot.</span>
          </h1>
          <p className="text-gray-400 text-lg leading-relaxed">
            Real-time 3D parking visualization for a smarter, faster city experience. Reserve, navigate, and pay in seconds.
          </p>
          <div className="flex gap-4">
            <button className="bg-blue-600 hover:bg-blue-500 px-8 py-4 rounded-2xl font-bold shadow-2xl shadow-blue-600/20 transition-all flex items-center gap-2">
               Explore Areas <Navigation className="w-5 h-5" />
            </button>
            <button className="bg-white/5 hover:bg-white/10 px-8 py-4 rounded-2xl font-bold backdrop-blur border border-white/10 transition-all">
               Recent Trips
            </button>
          </div>
        </div>
        <div className="hidden lg:block w-96 h-64 bg-gray-800 rounded-3xl relative">
            <div className="absolute inset-0 flex items-center justify-center">
               <TrendingUp className="w-20 h-20 text-blue-500/20" />
            </div>
            <div className="absolute -bottom-6 -left-6 glass p-6 rounded-3xl animate-bounce-slow">
               <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Time Saved</p>
               <p className="text-2xl font-black">2.4 Hours</p>
            </div>
        </div>
      </section>

      {/* Popular Areas Section */}
      <section>
        <div className="flex items-center justify-between mb-8 px-2">
          <h2 className="text-xl md:text-2xl font-black">Popular Parking Lots</h2>
          <button className="flex items-center gap-2 text-blue-500 font-bold text-sm">
            View All <Filter className="w-4 h-4" />
          </button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          <ParkingAreaCard id="1" name="Grand Plaza Tower" location="Downtown District" occupancy={85} price={12} />
          <ParkingAreaCard id="2" name="Liberty Square" location="West Side" occupancy={30} price={8} />
          <ParkingAreaCard id="3" name="Central Terminal" location="Transit Hub" occupancy={60} price={15} />
          <ParkingAreaCard id="4" name="Riverwalk Garage" location="Waterfront" occupancy={45} price={10} />
          <ParkingAreaCard id="5" name="Silicon Heights" location="Tech District" occupancy={92} price={18} />
          <ParkingAreaCard id="6" name="Heritage Mall" location="Old Town" occupancy={15} price={6} />
        </div>
      </section>
    </div>
  );
};

export default Home;
