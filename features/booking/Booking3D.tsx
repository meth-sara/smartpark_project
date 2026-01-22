
import React, { Suspense, useState, useRef } from 'react';
import { Canvas, useFrame, ThreeElements } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, ContactShadows, Environment, Float, Html } from '@react-three/drei';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, Info, CreditCard, ChevronLeft, MapPin, Box } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

// Extend the global JSX namespace to include Three.js elements supported by @react-three/fiber
declare global {
  namespace JSX {
    interface IntrinsicElements extends ThreeElements {}
  }
}

// Simple 3D Slot Component
const ParkingSlot3D = ({ position, label, status, onClick }: any) => {
  const [hovered, setHover] = useState(false);
  const color = status === 'occupied' ? '#EF4444' : status === 'selected' ? '#3B82F6' : '#10B981';

  return (
    <group position={position} onClick={onClick} onPointerOver={() => setHover(true)} onPointerOut={() => setHover(false)}>
      {/* Slot base */}
      <mesh receiveShadow>
        <boxGeometry args={[2.5, 0.1, 4.5]} />
        <meshStandardMaterial color={hovered ? '#374151' : '#1F2937'} />
      </mesh>
      
      {/* Marking lines */}
      <mesh position={[1.25, 0.06, 0]}>
        <boxGeometry args={[0.1, 0.01, 4.5]} />
        <meshStandardMaterial color="white" opacity={0.5} transparent />
      </mesh>

      {/* Indicator Light */}
      <Float speed={5} rotationIntensity={0.5} floatIntensity={0.5}>
        <mesh position={[0, 2, 0]}>
          <sphereGeometry args={[0.1, 16, 16]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={2} />
          <pointLight color={color} intensity={5} distance={3} />
        </mesh>
      </Float>

      {/* Hover Info */}
      <Html distanceFactor={10} position={[0, 2.5, 0]} style={{ transition: 'all 0.2s', opacity: hovered ? 1 : 0, pointerEvents: 'none' }}>
        <div className="bg-gray-900 border border-white/10 px-3 py-1.5 rounded-xl shadow-2xl backdrop-blur-md">
          <p className="text-[10px] font-black text-white whitespace-nowrap uppercase tracking-widest">{label}</p>
          <p className="text-[8px] text-gray-400 uppercase font-bold">{status}</p>
        </div>
      </Html>
    </group>
  );
};

const Booking3D: React.FC = () => {
  const navigate = useNavigate();
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  
  const slots = [
    { id: 'A1', pos: [-6, 0, -4] as [number, number, number], status: 'occupied' },
    { id: 'A2', pos: [-3, 0, -4] as [number, number, number], status: 'available' },
    { id: 'A3', pos: [0, 0, -4] as [number, number, number], status: 'occupied' },
    { id: 'A4', pos: [3, 0, -4] as [number, number, number], status: 'available' },
    { id: 'A5', pos: [6, 0, -4] as [number, number, number], status: 'occupied' },
    { id: 'B1', pos: [-6, 0, 4] as [number, number, number], status: 'available' },
    { id: 'B2', pos: [-3, 0, 4] as [number, number, number], status: 'available' },
    { id: 'B3', pos: [0, 0, 4] as [number, number, number], status: 'occupied' },
    { id: 'B4', pos: [3, 0, 4] as [number, number, number], status: 'available' },
    { id: 'B5', pos: [6, 0, 4] as [number, number, number], status: 'available' },
  ];

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] md:h-screen w-full bg-gray-950 overflow-hidden">
      
      {/* UI Control Panel */}
      <div className="w-full md:w-[400px] glass z-30 p-6 md:p-10 flex flex-col md:border-r border-white/5 order-2 md:order-1 shrink-0">
        <button onClick={() => navigate('/')} className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white mb-10 transition-colors">
          <ChevronLeft className="w-5 h-5" /> Back to Dashboard
        </button>

        <div className="flex items-center justify-between mb-8">
          <div>
             <h2 className="text-2xl font-black">Grand Plaza</h2>
             <p className="text-gray-500 text-xs flex items-center gap-1 mt-1"><MapPin className="w-3 h-3" /> Area A, Level 2</p>
          </div>
          <div className="bg-blue-600/20 text-blue-500 p-2 rounded-xl">
             <Box className="w-6 h-6" />
          </div>
        </div>

        <div className="space-y-6 flex-1 overflow-y-auto no-scrollbar pb-6">
           <div className="bg-gray-800/50 p-5 rounded-3xl border border-white/5">
             <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Selected Spot</span>
                <span className="text-sm font-black text-blue-500">{selectedSlot || 'NONE'}</span>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                   <p className="text-[10px] text-gray-500 uppercase font-bold">Estimated Stay</p>
                   <div className="flex items-center gap-2 font-bold text-sm"><Clock className="w-4 h-4 text-blue-500" /> 2 Hours</div>
                </div>
                <div className="space-y-1">
                   <p className="text-[10px] text-gray-500 uppercase font-bold">Rate</p>
                   <div className="flex items-center gap-2 font-bold text-sm"><CreditCard className="w-4 h-4 text-emerald-500" /> 12$/hr</div>
                </div>
             </div>
           </div>

           <div className="space-y-3">
              <h3 className="font-bold text-sm flex items-center gap-2"><Info className="w-4 h-4 text-gray-500" /> Parking Etiquette</h3>
              <ul className="text-xs text-gray-400 space-y-2">
                 <li className="flex gap-2"><span>•</span> Arrive within 15 minutes of reservation</li>
                 <li className="flex gap-2"><span>•</span> Use the mobile QR to scan at exit</li>
                 <li className="flex gap-2"><span>•</span> Overstay incurs 2x rate penalty</li>
              </ul>
           </div>
        </div>

        <button 
          disabled={!selectedSlot}
          className={`w-full py-5 rounded-[2rem] font-extrabold text-lg shadow-2xl transition-all ${
            selectedSlot ? 'bg-blue-600 shadow-blue-600/30 active:scale-95' : 'bg-gray-800 text-gray-600 cursor-not-allowed'
          }`}
        >
          Confirm Reservation
        </button>
      </div>

      {/* 3D Canvas */}
      <div className="flex-1 h-[40vh] md:h-full relative order-1 md:order-2">
        <div className="absolute top-6 left-6 z-10 flex gap-3">
           <div className="glass px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span> Available
           </div>
           <div className="glass px-3 py-1.5 rounded-full text-[10px] font-bold flex items-center gap-2">
              <span className="w-2 h-2 bg-red-500 rounded-full"></span> Occupied
           </div>
        </div>

        <Canvas shadows className="bg-[#050505]">
          <PerspectiveCamera makeDefault position={[12, 12, 12]} />
          <OrbitControls 
            enablePan={false} 
            maxPolarAngle={Math.PI / 2.1} 
            minDistance={8} 
            maxDistance={25}
            dampingFactor={0.05}
          />
          
          <ambientLight intensity={0.5} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
          <Environment preset="city" />

          <Suspense fallback={null}>
            <group position={[0, -2, 0]}>
              {/* Ground plane */}
              <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
                <planeGeometry args={[50, 50]} />
                <meshStandardMaterial color="#080808" roughness={0.8} />
              </mesh>
              
              <ContactShadows position={[0, -0.01, 0]} opacity={0.4} scale={20} blur={2.4} far={4.5} />

              {/* Render Slots */}
              {slots.map((s) => (
                <ParkingSlot3D 
                  key={s.id} 
                  label={s.id} 
                  position={s.pos} 
                  status={selectedSlot === s.id ? 'selected' : s.status} 
                  onClick={() => s.status === 'available' && setSelectedSlot(s.id)}
                />
              ))}

              {/* Decorative structure elements */}
              <mesh position={[0, 0, 0]}>
                 <gridHelper args={[30, 30, '#111', '#0a0a0a']} rotation={[0, 0, 0]} />
              </mesh>
            </group>
          </Suspense>
        </Canvas>

        {/* Interaction Guide */}
        <div className="absolute bottom-6 right-6 pointer-events-none">
           <div className="glass p-3 rounded-2xl flex items-center gap-3">
              <div className="w-8 h-8 flex flex-col items-center justify-center border border-white/20 rounded-lg text-[10px] font-bold">3D</div>
              <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Orbit to explore</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Booking3D;
