
import React, { useState, useMemo } from 'react';
import { Search, Filter, MapPin, Clock, Info, Zap } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Service } from '../../types';
import { motion, AnimatePresence } from 'framer-motion';

interface ServiceCardProps {
  service: Service;
  onJoin: (s: Service) => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, onJoin }) => {
  const getCrowdColor = (level: string) => {
    switch (level) {
      case 'Low': return 'text-emerald-600 bg-emerald-50';
      case 'Medium': return 'text-orange-600 bg-orange-50';
      case 'High': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-3xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow group"
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider mb-1 block">{service.category}</span>
          <h4 className="font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{service.name}</h4>
          <div className="flex items-center text-xs text-gray-500 mt-1">
            <MapPin className="w-3 h-3 mr-1" />
            {service.location} • {service.distance}
          </div>
        </div>
        <div className={`px-3 py-1 rounded-full text-[10px] font-bold ${getCrowdColor(service.crowdLevel)}`}>
          {service.crowdLevel} Crowd
        </div>
      </div>

      <div className="flex items-center gap-4 py-3 border-y border-gray-50 mb-4">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-semibold text-gray-700">~{service.waitDuration}m wait</span>
        </div>
        <div className="flex items-center gap-2 text-emerald-600">
          <Zap className="w-4 h-4 fill-emerald-100" />
          <span className="text-xs font-bold">Best: {service.bestTimeToVisit}</span>
        </div>
      </div>

      <button
        onClick={() => onJoin(service)}
        className="w-full py-3 bg-blue-50 text-blue-700 font-bold rounded-2xl hover:bg-blue-600 hover:text-white transition-all active:scale-95"
      >
        Join Queue
      </button>
    </motion.div>
  );
};

const ServiceSearch: React.FC = () => {
  const { services, joinQueue, activeToken } = useAppContext();
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Passport', 'Bank', 'Hospital', 'Grama Sewaka', 'Telecom'];

  const filteredServices = useMemo(() => {
    return services.filter(s => {
      const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === 'All' || s.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [services, searchTerm, activeCategory]);

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-4 py-4 bg-white border border-gray-100 rounded-3xl focus:ring-2 focus:ring-blue-500 focus:outline-none shadow-sm transition-all"
          placeholder="Where do you want to go?"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button className="absolute right-3 top-2.5 p-2 bg-gray-50 text-gray-400 rounded-2xl hover:bg-gray-100">
           <Filter className="w-5 h-5" />
        </button>
      </div>

      <div className="flex overflow-x-auto gap-2 pb-2 -mx-1 px-1 scrollbar-hide no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200'
                : 'bg-white text-gray-500 border border-gray-100 hover:border-blue-200'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {activeToken && (
        <div className="bg-orange-50 border border-orange-100 p-4 rounded-2xl flex items-center gap-3">
          <Info className="w-5 h-5 text-orange-500 shrink-0" />
          <p className="text-xs text-orange-800 font-medium leading-relaxed">
            You are currently in a queue for <strong>{activeToken.serviceName}</strong>. Joining a new queue may cancel your existing one.
          </p>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <AnimatePresence mode="popLayout">
          {filteredServices.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onJoin={(s) => {
                if (activeToken) {
                    if (confirm(`Cancel current token for ${activeToken.serviceName} and join ${s.name}?`)) {
                        joinQueue(s);
                    }
                } else {
                    joinQueue(s);
                }
              }}
            />
          ))}
        </AnimatePresence>
      </div>

      {filteredServices.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400 font-medium">No services found for "{searchTerm}"</p>
        </div>
      )}
    </div>
  );
};

export default ServiceSearch;
