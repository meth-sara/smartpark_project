
import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { STATS_DATA, MOCK_HISTORY } from '../../constants';
import { User, Settings, LogOut, Shield, MapPin, Zap, ChevronRight, History } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="max-w-2xl mx-auto space-y-8">
      {/* Header Profile */}
      <div className="bg-white p-8 rounded-[40px] shadow-sm border border-gray-100 flex flex-col items-center text-center">
        <div className="relative mb-4">
           <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center border-4 border-white shadow-lg overflow-hidden">
             <img src="https://picsum.photos/200" alt="Avatar" className="w-full h-full object-cover" />
           </div>
           <div className="absolute bottom-0 right-0 bg-emerald-500 p-1.5 rounded-full border-2 border-white">
              <Shield className="w-3 h-3 text-white" />
           </div>
        </div>
        <h2 className="text-xl font-bold text-gray-900">Dilshan Senanayake</h2>
        <p className="text-sm text-gray-500">Elite Saver • Member since Oct 2023</p>

        <div className="grid grid-cols-3 gap-8 mt-8 w-full border-t border-gray-50 pt-8">
          <div>
            <p className="text-2xl font-black text-blue-600">48</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Queues</p>
          </div>
          <div>
            <p className="text-2xl font-black text-emerald-600">12h</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Saved</p>
          </div>
          <div>
            <p className="text-2xl font-black text-orange-600">4.9</p>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Rating</p>
          </div>
        </div>
      </div>

      {/* Analytics Section */}
      <section className="bg-white p-6 rounded-[40px] shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
               <Zap className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-gray-800">Time Saved This Month</h3>
          </div>
        </div>

        <div className="h-48 w-full -ml-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={STATS_DATA}>
              <defs>
                <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
              <XAxis dataKey="name" hide />
              <YAxis hide />
              <Tooltip
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="time" stroke="#2563EB" strokeWidth={3} fillOpacity={1} fill="url(#colorTime)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
           <p className="text-xs text-emerald-800 leading-relaxed">
             <strong>AI Analysis:</strong> Your efficiency increased by 15% compared to last month. Avoid Colombo 01 during 10 AM for best results.
           </p>
        </div>
      </section>

      {/* Visit History */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-2">
          <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
            <History className="w-5 h-5 text-gray-400" /> Recent Visits
          </h3>
          <button className="text-blue-600 text-xs font-bold">Clear All</button>
        </div>
        <div className="space-y-3">
          {MOCK_HISTORY.map(visit => (
            <div key={visit.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between group hover:border-blue-200 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-all">
                    <MapPin className="w-6 h-6" />
                 </div>
                 <div>
                    <h4 className="font-bold text-gray-800">{visit.serviceName}</h4>
                    <p className="text-xs text-gray-400">{visit.date}</p>
                 </div>
              </div>
              <div className="text-right">
                 <p className="text-sm font-bold text-emerald-600">-{visit.timeSaved}m</p>
                 <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Saved</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Account Settings */}
      <section className="bg-white p-2 rounded-[40px] shadow-sm border border-gray-100">
         <div className="divide-y divide-gray-50">
            <button className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-all rounded-t-[38px]">
              <div className="flex items-center gap-4">
                 <div className="p-2.5 bg-gray-100 rounded-xl text-gray-600">
                    <Settings className="w-5 h-5" />
                 </div>
                 <span className="font-bold text-gray-700">Account Settings</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
            <button className="w-full p-6 flex items-center justify-between hover:bg-gray-50 transition-all text-red-600 rounded-b-[38px]">
              <div className="flex items-center gap-4">
                 <div className="p-2.5 bg-red-50 rounded-xl text-red-600">
                    <LogOut className="w-5 h-5" />
                 </div>
                 <span className="font-bold">Log Out</span>
              </div>
              <ChevronRight className="w-5 h-5 text-red-400" />
            </button>
         </div>
      </section>
    </div>
  );
};

export default Profile;
