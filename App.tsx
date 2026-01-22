
import React from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './features/dashboard/Home';
import Booking3D from './features/booking/Booking3D';

const Placeholder = ({ title }: { title: string }) => (
  <div className="h-[80vh] flex items-center justify-center p-10 text-center">
    <div className="space-y-4">
      <h1 className="text-4xl font-black">{title}</h1>
      <p className="text-gray-500">This section is currently under construction.</p>
    </div>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/booking" element={<Booking3D />} />
          <Route path="/bookings" element={<Placeholder title="My Bookings" />} />
          <Route path="/profile" element={<Placeholder title="My Profile" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
