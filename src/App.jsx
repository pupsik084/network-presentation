import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Activity, Server, Database, ShieldCheck, Users, Calendar } from 'lucide-react';
import Dashboard from './components/Dashboard';
import NetworkMap from './components/NetworkMap';
import Equipment from './components/Equipment';
import FreedomProtocol from './components/FreedomProtocol';
import Contacts from './components/Contacts';
import Deployment from './components/Deployment';
import './styles/App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="border-b border-[rgba(255,255,255,0.1)] sticky top-0 z-50 bg-[#0d0d0d]/90 backdrop-blur-md">
          <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-gold rounded-full shadow-[0_0_10px_#F2C94C]"></div>
              <span className="text-xl font-bold tracking-wider font-mono-numbers">
                ITHub <span className="text-gold">NEO</span>
              </span>
            </div>

            <div className="flex gap-6">
              <NavLink to="/" className={({isActive}) => `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <Activity size={16} /> Главная
              </NavLink>
              <NavLink to="/network" className={({isActive}) => `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <Server size={16} /> Топология
              </NavLink>
              <NavLink to="/deployment" className={({isActive}) => `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <Calendar size={16} /> План
              </NavLink>
              <NavLink to="/equipment" className={({isActive}) => `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <Database size={16} /> Бюджет
              </NavLink>
              <NavLink to="/contacts" className={({isActive}) => `nav-link flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <Users size={16} /> Контакты
              </NavLink>
              <NavLink to="/freedom" className={({isActive}) => `nav-link freedom flex items-center gap-2 ${isActive ? 'active' : ''}`}>
                <ShieldCheck size={16} /> Protocol:Freedom
              </NavLink>
            </div>
          </div>
        </nav>

        {/* Content Area */}
        <main className="flex-grow container mx-auto px-6 py-8">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/network" element={<NetworkMap />} />
            <Route path="/deployment" element={<Deployment />} />
            <Route path="/equipment" element={<Equipment />} />
            <Route path="/contacts" element={<Contacts />} />
            <Route path="/freedom" element={<FreedomProtocol />} />
          </Routes>
        </main>

        <footer className="border-t border-[rgba(255,255,255,0.05)] py-6 text-center text-gray-600 text-sm font-mono-numbers">
          SYSTEM_STATUS: ONLINE // ENCRYPTED // ITHub Solutions 2025
        </footer>
      </div>
    </Router>
  );
}

export default App;
