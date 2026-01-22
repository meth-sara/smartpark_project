
import React from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, ArrowRight, Zap } from 'lucide-react';
import { Token } from '../types';
import { Link } from 'react-router-dom';

interface TokenCardProps {
  token: Token;
}

const TokenCard: React.FC<TokenCardProps> = ({ token }) => {
  const isYourTurn = token.status === 'Your Turn';

  return (
    <motion.div
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className={`relative overflow-hidden rounded-3xl p-6 shadow-xl text-white ${
        isYourTurn ? 'bg-gradient-to-br from-emerald-500 to-green-600' : 'bg-gradient-to-br from-blue-600 to-blue-800'
      }`}
    >
      <div className="absolute top-0 right-0 p-4">
        <div className="flex items-center gap-1.5 px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider">
          <span className={`w-2 h-2 rounded-full ${isYourTurn ? 'bg-white animate-pulse' : 'bg-emerald-400 animate-pulse'}`}></span>
          {token.status}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-white/80 text-sm font-medium mb-1">{token.serviceName}</h3>
        <div className="text-5xl font-black tracking-tight">{token.tokenNumber}</div>
      </div>

      <div className="grid grid-cols-3 gap-4 border-t border-white/20 pt-6">
        <div className="flex flex-col">
          <span className="text-white/60 text-[10px] uppercase font-bold mb-1">Counter</span>
          <span className="text-lg font-bold">{token.counter}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-white/60 text-[10px] uppercase font-bold mb-1">Position</span>
          <span className="text-lg font-bold">#{token.queuePosition}</span>
        </div>
        <div className="flex flex-col">
          <span className="text-white/60 text-[10px] uppercase font-bold mb-1">Est. Wait</span>
          <div className="flex items-baseline gap-1">
            <span className="text-lg font-bold">{token.estWaitMinutes}</span>
            <span className="text-[10px]">mins</span>
          </div>
        </div>
      </div>

      <Link
        to="/tokens"
        className="mt-6 flex items-center justify-between w-full bg-white/20 hover:bg-white/30 backdrop-blur-md p-4 rounded-2xl transition-all group"
      >
        <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-xl">
                <Clock className="w-5 h-5" />
            </div>
            <span className="font-semibold text-sm">View Digital Ticket</span>
        </div>
        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

export default TokenCard;
