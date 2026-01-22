
import React from 'react';
import { useAppContext } from '../../context/AppContext';
import { motion } from 'framer-motion';
import { QrCode, Clock, Share2, AlertCircle, X, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const TimelineStep = ({ label, active, completed }: { label: string, active: boolean, completed: boolean }) => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center">
      <div className={`w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
        completed ? 'bg-emerald-500 border-emerald-500' :
        active ? 'bg-white border-blue-500 ring-4 ring-blue-50' :
        'bg-white border-gray-200'
      }`}>
        {completed ? <CheckCircle2 className="w-4 h-4 text-white" /> : <div className={`w-2 h-2 rounded-full ${active ? 'bg-blue-600' : 'bg-transparent'}`} />}
      </div>
      <div className="w-0.5 h-10 bg-gray-100" />
    </div>
    <div className="pt-0.5">
      <span className={`text-sm font-bold ${active ? 'text-blue-900' : completed ? 'text-gray-400' : 'text-gray-400'}`}>
        {label}
      </span>
    </div>
  </div>
);

const TokenView: React.FC = () => {
  const { activeToken, leaveQueue, snoozeQueue } = useAppContext();

  if (!activeToken) {
    return (
      <div className="max-w-md mx-auto h-[70vh] flex flex-col items-center justify-center text-center space-y-4">
        <div className="bg-gray-100 p-6 rounded-full">
           <QrCode className="w-12 h-12 text-gray-300" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">No Active Ticket</h2>
        <p className="text-gray-500">You don't have any active queue tokens at the moment.</p>
        <Link to="/search" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-200 transition-all active:scale-95">
          Find a Service
        </Link>
      </div>
    );
  }

  const isYourTurn = activeToken.status === 'Your Turn';

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div className="text-center mb-2">
         <h2 className="text-xl font-bold text-gray-900">Digital Ticket</h2>
         <p className="text-xs text-gray-500">Show this QR at the counter</p>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-[40px] shadow-2xl overflow-hidden relative"
      >
        <div className={`p-8 text-center border-b-2 border-dashed border-gray-100 ${isYourTurn ? 'bg-emerald-50' : 'bg-blue-50/50'}`}>
           <span className="text-[10px] font-black uppercase text-blue-600 tracking-[0.2em] mb-2 block">
             Official Token
           </span>
           <h3 className="text-lg font-bold text-blue-900 mb-6">{activeToken.serviceName}</h3>

           {/* Mock QR Code */}
           <div className="relative w-48 h-48 mx-auto bg-white p-4 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-center group">
              <QrCode className={`w-full h-full transition-colors duration-500 ${isYourTurn ? 'text-emerald-500' : 'text-blue-900'}`} strokeWidth={1.5} />
              <div className="absolute inset-0 bg-white/40 backdrop-blur-[1px] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-3xl">
                 <button className="bg-white p-3 rounded-full shadow-lg text-blue-600">
                    <Share2 className="w-5 h-5" />
                 </button>
              </div>
           </div>

           <div className="mt-6">
              <span className="text-xs font-bold text-gray-400 uppercase">Token Number</span>
              <div className={`text-6xl font-black mt-1 ${isYourTurn ? 'text-emerald-600' : 'text-blue-900'}`}>
                {activeToken.tokenNumber}
              </div>
           </div>
        </div>

        <div className="p-8">
           <div className="grid grid-cols-2 gap-8 mb-8">
              <div>
                <span className="text-[10px] uppercase font-bold text-gray-400">Counter</span>
                <p className="text-xl font-bold text-gray-800">{activeToken.counter}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-gray-400">Wait Time</span>
                <p className="text-xl font-bold text-blue-600">{activeToken.estWaitMinutes} mins</p>
              </div>
           </div>

           <div className="space-y-0">
             <TimelineStep label="Joined Queue" active={false} completed={true} />
             <TimelineStep label="Verification Pending" active={activeToken.status === 'Waiting'} completed={activeToken.status !== 'Waiting'} />
             <TimelineStep label="Near Counter" active={activeToken.status === 'Checking In'} completed={activeToken.status === 'Your Turn'} />
             <TimelineStep label="Your Turn" active={activeToken.status === 'Your Turn'} completed={false} />
           </div>
        </div>

        {isYourTurn && (
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="absolute bottom-4 left-4 right-4 bg-emerald-600 text-white p-4 rounded-2xl flex items-center justify-between shadow-xl"
          >
            <div className="flex items-center gap-3">
               <div className="bg-white/20 p-2 rounded-lg">
                  <CheckCircle2 className="w-5 h-5" />
               </div>
               <div>
                  <p className="text-sm font-bold">It's Your Turn!</p>
                  <p className="text-[10px] opacity-80">Proceed to Counter {activeToken.counter}</p>
               </div>
            </div>
          </motion.div>
        )}
      </motion.div>

      {!isYourTurn && (
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => snoozeQueue(10)}
            className="bg-white border border-gray-100 text-gray-700 p-4 rounded-3xl font-bold flex flex-col items-center gap-1 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <Clock className="w-5 h-5 text-blue-600" />
            <span className="text-sm">Snooze 10m</span>
          </button>
          <button
            onClick={leaveQueue}
            className="bg-red-50 text-red-600 p-4 rounded-3xl font-bold flex flex-col items-center gap-1 hover:bg-red-100 transition-colors border border-red-100 shadow-sm"
          >
            <X className="w-5 h-5" />
            <span className="text-sm">Leave Queue</span>
          </button>
        </div>
      )}

      <div className="flex items-center gap-2 text-center justify-center text-gray-400 text-xs px-8">
        <AlertCircle className="w-4 h-4" />
        Please arrive at least 5 mins before your turn.
      </div>
    </div>
  );
};

export default TokenView;
