import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Users, Building, Activity, Zap, Globe, Shield, Target, CheckCircle, Server, Monitor, Phone, Video, Printer, Terminal as TerminalIcon, BookOpen } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import InfoTooltip from './ui/InfoTooltip';

const Dashboard = () => {
  // --- Data & State for Live Graph ---
  const [data, setData] = useState([]);
  const [logs, setLogs] = useState([]);
  const logsContainerRef = useRef(null);

  // Initial stats with tooltips
  const stats = [
    { 
        label: "Офис", value: "3 Этажа", icon: Building, color: "text-white",
        tipTitle: "Физическая инфраструктура",
        tipDesc: "Каждый этаж имеет свой кроссовый шкаф (IDF), соединенный оптикой с серверной (MDF) на 1-м этаже."
    },
    { 
        label: "Персонал", value: "150 Чел.", icon: Users, color: "text-gold",
        tipTitle: "Масштабируемость",
        tipDesc: "Сеть рассчитана на 250+ портов, что дает запас 40% для роста компании в будущем."
    },
    { 
        label: "Uptime Сети", value: "99.9%", icon: Activity, color: "text-green-400",
        tipTitle: "High Availability (HA)",
        tipDesc: "Отказоустойчивость достигается дублированием ядра (HSRP) и кольцевой топологией коммутаторов. 99.9% = не более 8 часов простоя в год."
    },
    { 
        label: "Канал", value: "2 Гбит/с", icon: Zap, color: "text-cyan",
        tipTitle: "Агрегация каналов (LACP)",
        tipDesc: "Два физических линка по 1 Гбит/с объединены в один логический канал 2 Гбит/с."
    },
    { 
        label: "Задержка", value: "< 50ms", icon: Activity, color: "text-purple-400",
        tipTitle: "QoS (Quality of Service)",
        tipDesc: "Приоритезация трафика. Голос (VoIP) и видео получают высший приоритет, торренты и обновления — низший."
    },
  ];

  // Simulation Effect (Same as before)
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('ru-RU', { hour12: false });
      setData(prev => {
        const newData = [...prev, {
          name: timeStr,
          uv: Math.floor(Math.random() * (1900 - 800) + 800),
          pv: Math.floor(Math.random() * (50 - 10) + 10)
        }];
        if (newData.length > 20) newData.shift();
        return newData;
      });
      const logTypes = ['INFO', 'WARN', 'TRAFFIC', 'SEC'];
      const actions = ['TCP Handshake', 'SSL Session', 'VLAN Auth', 'DPI Check', 'VLESS Obfuscation', 'SIP Call', 'Backup Start'];
      const newLog = `[${timeStr}] [${logTypes[Math.floor(Math.random() * 4)]}] ${actions[Math.floor(Math.random() * 7)]}`;
      setLogs(prev => [...prev.slice(-9), newLog]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Auto-scroll logs container ONLY
  useEffect(() => { 
    if (logsContainerRef.current) {
        logsContainerRef.current.scrollTop = logsContainerRef.current.scrollHeight;
    }
  }, [logs]);

  const services = [
    { name: "1С: Предприятие", icon: Server },
    { name: "Электронная почта", icon: Monitor },
    { name: "Видеоконференции", icon: Video },
    { name: "Файловый обмен", icon: Server },
    { name: "IP-Телефония", icon: Phone },
    { name: "Видеонаблюдение", icon: Video },
    { name: "Гостевой Wi-Fi", icon: Globe },
  ];

  const goals = [
    { title: "Безопасность", desc: "Шифрование и сегментация", color: "text-green-400", tooltip: "Используем ACL списки доступа и изоляцию портов." },
    { title: "Удобство", desc: "DHCP и стабильный Wi-Fi", color: "text-blue-400", tooltip: "Бесшовный роуминг Wi-Fi: при переходе между этажами связь не прерывается." },
    { title: "Эффективность", desc: "Оптимизация бюджета", color: "text-gold", tooltip: "Использование TP-Link на уровне доступа сэкономило 30% бюджета без потери качества." },
    { title: "Функциональность", desc: "Доступ к внешним ресурсам", color: "text-purple-400", tooltip: "Настроен NAT и проброс портов для удаленных сотрудников." },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <h2 className="text-3xl font-bold flex items-center gap-3">
          <span className="w-1 h-8 bg-gold block"></span>
          ОБЗОР ИНФРАСТРУКТУРЫ
        </h2>
        <div className="flex items-center gap-2 px-4 py-2 bg-[rgba(0,255,0,0.1)] border border-green-500/30 rounded text-green-400 font-mono-numbers text-sm animate-pulse">
          <Globe size={16} /> LIVE DATA STREAM
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="neo-card p-6 flex flex-col justify-between h-32 overflow-visible"
          >
            <div className="flex justify-between items-start">
              <h3 className="text-gray-400 text-sm uppercase tracking-wider flex items-center">
                  {stat.label}
                  <InfoTooltip title={stat.tipTitle} description={stat.tipDesc} />
              </h3>
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
            <div className={`text-3xl font-bold font-mono-numbers ${stat.color}`}>
              {stat.value}
            </div>
          </motion.div>
        ))}
        
        {/* Live Traffic Graph */}
        <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="neo-card p-4 md:col-span-2 lg:col-span-3 h-64 relative overflow-hidden group"
        >
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
                 <Activity size={18} className="text-cyan"/>
                 <h3 className="text-white font-bold text-sm">NETWORK TRAFFIC (Mbps)</h3>
            </div>
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#00F0FF" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#00F0FF" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" vertical={false} />
                    <XAxis dataKey="name" hide />
                    <YAxis hide domain={[0, 2000]} />
                    <Area type="monotone" dataKey="uv" stroke="#00F0FF" strokeWidth={2} fillOpacity={1} fill="url(#colorUv)" isAnimationActive={false} />
                </AreaChart>
            </ResponsiveContainer>
        </motion.div>
      </div>

       {/* Supported Services */}
       <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-8">
            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Поддерживаемые сервисы</h3>
            <div className="flex flex-wrap gap-3">
                {services.map((service, i) => (
                    <div key={i} className="neo-card px-4 py-2 flex items-center gap-2 text-sm text-gray-300 border border-gray-700">
                        <service.icon size={14} className="text-cyan" /> {service.name}
                    </div>
                ))}
            </div>
       </motion.div>

      {/* Project Goals with Tooltips */}
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }} className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
         {goals.map((goal, i) => (
             <div key={i} className="neo-card p-4 flex items-center gap-4 border-l-2 border-gray-700 hover:border-gold transition-colors overflow-visible">
                 <CheckCircle size={24} className={goal.color} />
                 <div>
                     <div className="flex items-center">
                        <h4 className="font-bold text-white">{goal.title}</h4>
                        <InfoTooltip title={goal.title} description={goal.tooltip} />
                     </div>
                     <p className="text-xs text-gray-400">{goal.desc}</p>
                 </div>
             </div>
         ))}
      </motion.div>

      {/* Knowledge Base / Logs Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Logs */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-2 neo-card p-0 overflow-hidden flex flex-col h-64">
              <div className="bg-gray-900/80 p-2 border-b border-gray-800 flex items-center gap-2 px-4">
                  <TerminalIcon size={14} className="text-gray-400" />
                  <span className="text-xs text-gray-400 font-mono">system_logs.log — tail -f</span>
              </div>
              <div 
                ref={logsContainerRef}
                className="p-4 font-mono text-xs overflow-y-auto flex-grow bg-black/50 custom-scrollbar scroll-smooth"
              >
                  {logs.map((log, i) => (
                      <div key={i} className="mb-1">
                          <span className={log.includes('WARN') ? 'text-gold' : log.includes('SEC') ? 'text-red-400' : 'text-green-400'}>{log}</span>
                      </div>
                  ))}
              </div>
          </motion.div>

          {/* Useful Info / Theory */}
          <div className="neo-card p-6 bg-gray-900/20 border border-gray-700">
              <h4 className="font-bold text-white mb-4 flex items-center gap-2 border-b border-gray-700 pb-2">
                  <BookOpen size={18} className="text-gold"/> Теория (База знаний)
              </h4>
              <ul className="space-y-4 text-xs text-gray-400">
                  <li>
                      <strong className="text-cyan block mb-1">Зачем учить проектирование?</strong>
                      Это объединяет адресацию, DNS и безопасность в практическое решение (Стр. 2).
                  </li>
                  <li>
                      <strong className="text-cyan block mb-1">Стандарты</strong>
                      Используем IEEE 802.3 (Ethernet) и 802.11 (Wi-Fi) для совместимости оборудования разных брендов.
                  </li>
                  <li>
                      <strong className="text-cyan block mb-1">Оптимизация</strong>
                      MikroTik вместо Cisco мог бы сэкономить 30%, но мы выбрали надежность Cisco для ядра.
                  </li>
              </ul>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;