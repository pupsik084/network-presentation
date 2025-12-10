import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle, Clock, Truck, Settings, PlayCircle } from 'lucide-react';

const Deployment = () => {
  const steps = [
    { 
      title: "Этап 1: Проектирование", 
      time: "1 неделя", 
      icon: Calendar,
      desc: "Анализ требований, разработка топологии, IP-адресации и выбор оборудования (Cisco/Ubiquiti).",
      status: "completed"
    },
    { 
      title: "Этап 2: Закупка оборудования", 
      time: "2-3 недели", 
      icon: Truck,
      desc: "Тендер, заказ маршрутизаторов ISR 4331, коммутаторов и точек доступа. Логистика.",
      status: "pending"
    },
    { 
      title: "Этап 3: Монтаж (СКС)", 
      time: "2 недели", 
      icon: Settings,
      desc: "Прокладка кабелей (Cat 6a), установка шкафов, монтаж точек доступа и камер видеонаблюдения.",
      status: "pending"
    },
    { 
      title: "Этап 4: Настройка и Конфигурация", 
      time: "1 неделя", 
      icon: Settings,
      desc: "Настройка VLAN, VLESS, Firewall, DHCP, DNS, VPN для удаленного доступа.",
      status: "pending"
    },
    { 
      title: "Этап 5: Тестирование и Запуск", 
      time: "3 дня", 
      icon: PlayCircle,
      desc: "Нагрузочное тестирование (iperf), проверка Wi-Fi покрытия, сдача проекта заказчику.",
      status: "pending"
    }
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
          ПЛАН РАЗВЁРТЫВАНИЯ
        </h2>
        <div className="text-xs text-gray-500 font-mono-numbers border border-gray-800 p-2 rounded flex items-center gap-2">
            <Clock size={14} /> ОБЩИЙ СРОК: ~6 НЕДЕЛЬ
        </div>
      </motion.div>

      <div className="relative border-l-2 border-gray-800 ml-4 md:ml-8 space-y-12 py-4">
        {steps.map((step, index) => (
            <motion.div 
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.15 }}
                className="relative pl-8 md:pl-12"
            >
                {/* Connector Node */}
                <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 ${step.status === 'completed' ? 'bg-green-500 border-green-500 shadow-[0_0_10px_#22c55e]' : 'bg-black border-gray-600'}`}></div>
                
                <div className="neo-card p-6 border-l-4 border-l-gray-700 hover:border-l-gold transition-colors">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                        <h3 className="text-xl font-bold text-white flex items-center gap-2">
                            <step.icon size={20} className="text-gold" /> {step.title}
                        </h3>
                        <span className="bg-gray-800 text-cyan text-xs font-mono px-3 py-1 rounded-full border border-gray-700">
                            {step.time}
                        </span>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed">
                        {step.desc}
                    </p>
                </div>
            </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Deployment;
