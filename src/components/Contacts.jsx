import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Globe, Hash } from 'lucide-react';

const Contacts = () => {
  const departments = [
    { name: "IT Department", vlan: 20, extension: "100-150", head: "Alex Tech", email: "tech@ithub.internal" },
    { name: "Accounting", vlan: 30, extension: "200-220", head: "Sarah Money", email: "accounting@ithub.internal" },
    { name: "Sales", vlan: 40, extension: "300-340", head: "John Deal", email: "sales@ithub.internal" },
    { name: "HR & Admin", vlan: 1, extension: "400-410", head: "Maria Care", email: "hr@ithub.internal" },
  ];

  return (
    <div className="space-y-8">
       <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <span className="w-1 h-8 bg-gold block"></span>
          КОРПОРАТИВНЫЙ ПОРТАЛ
        </h2>
        <div className="text-xs text-gray-500 font-mono-numbers border border-gray-800 p-2 rounded">
            INTERNAL NETWORK ONLY
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Info */}
        <div className="lg:col-span-1 space-y-6">
            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="neo-card p-6 border-t-4 border-t-gold"
            >
                <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                    <Globe size={20} className="text-gold"/> ITHub Solutions
                </h3>
                <div className="space-y-4 text-gray-300 text-sm">
                    <div className="flex items-start gap-3">
                        <MapPin size={18} className="text-gray-500 mt-1" />
                        <div>
                            <p className="font-bold text-white">Главный офис</p>
                            <p>ул. Кибернетическая, д. 42</p>
                            <p>Москва, Россия</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3">
                        <Phone size={18} className="text-gray-500" />
                        <span>+7 (495) 123-45-67</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <Mail size={18} className="text-gray-500" />
                        <span>contact@ithub.solutions</span>
                    </div>
                </div>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 }}
                className="neo-card p-6"
            >
                 <h4 className="text-sm font-bold text-gray-400 mb-4 uppercase">DNS Configuration (Стр. 8)</h4>
                 <div className="bg-black p-3 rounded font-mono text-xs text-green-400 border border-gray-800">
                    <p>Primary DNS: 192.168.1.10</p>
                    <p>Secondary DNS: 8.8.8.8</p>
                    <p className="mt-2 text-gray-500"># Internal Zones</p>
                    <p>crm.ithub.local A 192.168.1.50</p>
                    <p>wiki.ithub.local A 192.168.1.51</p>
                 </div>
            </motion.div>
        </div>

        {/* Departments Grid */}
        <div className="lg:col-span-2">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-4"
            >
                {departments.map((dept, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="neo-card p-6 hover:border-cyan transition-colors group"
                    >
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-lg font-bold text-white group-hover:text-cyan transition-colors">{dept.name}</h3>
                            <span className="text-xs bg-gray-800 text-gray-400 px-2 py-1 rounded">VLAN {dept.vlan}</span>
                        </div>
                        
                        <div className="space-y-3 text-sm">
                            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-500 flex items-center gap-2"><Hash size={14}/> Вн. номера</span>
                                <span className="text-gold font-mono-numbers">{dept.extension}</span>
                            </div>
                            <div className="flex items-center justify-between border-b border-gray-800 pb-2">
                                <span className="text-gray-500">Руководитель</span>
                                <span className="text-white">{dept.head}</span>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className="text-gray-500">Email</span>
                                <span className="text-gray-400 text-xs font-mono">{dept.email}</span>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contacts;
