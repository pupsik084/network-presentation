import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Server, Wifi, HardDrive, Layers } from 'lucide-react';
import InfoTooltip from './ui/InfoTooltip';

const equipmentData = [
  { id: 1, name: "Cisco ISR 4331", type: "Маршрутизатор (Core)", count: 2, price: 360000, icon: Server, u: 2, desc: "Осуществляет маршрутизацию между VLAN и выход в интернет (NAT). Поддерживает VPN." },
  { id: 2, name: "Cisco Catalyst 2960X", type: "Коммутатор L3 (Dist)", count: 3, price: 360000, icon: Server, u: 1, desc: "Агрегирует трафик с этажей. L3 означает, что он может сам маршрутизировать трафик внутри сети, разгружая ядро." },
  { id: 3, name: "TP-Link T1600G", type: "Коммутатор PoE (Access)", count: 9, price: 315000, icon: HardDrive, u: 1, desc: "Подключает пользователей. PoE питает телефоны и камеры по кабелю." },
  { id: 4, name: "Ubiquiti UniFi AC Pro", type: "Wi-Fi Точка доступа", count: 12, price: 144000, icon: Wifi, u: 0, desc: "Создает бесшовное покрытие Wi-Fi. Поддерживает 5GHz и 2.4GHz." },
];

const totalBudget = equipmentData.reduce((acc, item) => acc + item.price, 0);

// Mock Rack Data (42 Units) - unchanged structure, just keeping it consistent
const rackUnits = Array.from({ length: 42 }, (_, i) => {
    const u = 42 - i;
    let content = null;
    let color = 'bg-gray-800';

    if (u === 42) { content = 'Patch Panel (Fiber)'; color = 'bg-gray-700'; }
    else if (u === 41) { content = 'Cisco ISR 4331 (Primary)'; color = 'bg-gold/20 border border-gold text-gold'; }
    else if (u === 40) { content = 'Cisco ISR 4331 (Backup)'; color = 'bg-gold/20 border border-gold text-gold'; }
    else if (u === 39) { content = 'Cable Organizer'; color = 'bg-black'; }
    else if (u === 38) { content = 'Cisco Catalyst 2960X (Dist 1)'; color = 'bg-blue-900/40 border border-blue-500 text-blue-300'; }
    else if (u === 37) { content = 'Cisco Catalyst 2960X (Dist 2)'; color = 'bg-blue-900/40 border border-blue-500 text-blue-300'; }
    else if (u === 36) { content = 'Cisco Catalyst 2960X (Dist 3)'; color = 'bg-blue-900/40 border border-blue-500 text-blue-300'; }
    else if (u === 35) { content = 'Cable Organizer'; color = 'bg-black'; }
    else if (u >= 26 && u <= 34) { content = `TP-Link T1600G (Acc ${u-25})`; color = 'bg-cyan/10 border border-cyan/50 text-cyan'; }
    else if (u === 1 || u === 2) { content = 'APC Smart-UPS 3000VA'; color = 'bg-gray-600'; }

    return { u, content, color };
});

const Equipment = () => {
  return (
    <div className="space-y-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
         <h2 className="text-3xl font-bold flex items-center gap-3">
            <span className="w-1 h-8 bg-gold block"></span>
            БЮДЖЕТ И ОБОРУДОВАНИЕ
         </h2>
      </motion.div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Table Section */}
        <div className="xl:col-span-2 space-y-8">
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="neo-card overflow-visible"
            >
                <div className="p-4 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(255,255,255,0.05)]">
                    <h3 className="text-lg font-mono-numbers text-cyan uppercase">Спецификация</h3>
                </div>
                <table className="w-full text-left border-collapse">
                    <thead>
                    <tr className="text-gray-500 text-sm border-b border-[rgba(255,255,255,0.05)]">
                        <th className="p-4 font-normal">УСТРОЙСТВО</th>
                        <th className="p-4 font-normal">ТИП</th>
                        <th className="p-4 font-normal text-center">КОЛ-ВО</th>
                        <th className="p-4 font-normal text-right">СТОИМОСТЬ</th>
                    </tr>
                    </thead>
                    <tbody className="font-mono-numbers text-sm">
                    {equipmentData.map((item, i) => (
                        <tr key={item.id} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                        <td className="p-4 font-bold text-white flex items-center gap-2">
                            <item.icon size={16} className="text-gold opacity-70" /> 
                            {item.name}
                        </td>
                        <td className="p-4 text-gray-400 flex items-center">
                            {item.type}
                            <InfoTooltip title={item.name} description={item.desc} />
                        </td>
                        <td className="p-4 text-center text-gray-400">x{item.count}</td>
                        <td className="p-4 text-right text-gold">{item.price.toLocaleString()} ₽</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </motion.div>

            <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="neo-card p-8 flex flex-col items-center justify-center text-center border border-gold/30"
            >
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mb-6">
                    <ShoppingCart size={32} className="text-gold" />
                </div>
                <h3 className="text-gray-400 text-sm uppercase tracking-wider mb-2">Итоговая смета</h3>
                <div className="text-4xl font-bold text-white font-mono-numbers mb-2">
                    {totalBudget.toLocaleString()} <span className="text-xl text-gold">₽</span>
                </div>
                <p className="text-xs text-gray-500 mt-4 px-4">
                    Включает стоимость монтажа и настройки базовой конфигурации. Лицензии ПО рассчитываются отдельно.
                </p>
            </motion.div>
        </div>

        {/* Rack Visualizer */}
        <div className="xl:col-span-1">
             <motion.div 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="neo-card p-4 h-full flex flex-col overflow-hidden"
            >
                <div className="flex items-center gap-2 mb-4 text-gray-400 text-sm uppercase font-bold tracking-wider border-b border-gray-800 pb-2">
                    <Layers size={18} /> Физическое размещение (42U)
                </div>
                
                <div className="flex-grow overflow-y-auto bg-black/40 p-2 rounded border border-gray-800 custom-scrollbar max-h-[800px]">
                    <div className="flex flex-col gap-[2px]">
                        {rackUnits.map((unit) => (
                            <div key={unit.u} className="flex gap-2 items-center h-8 group">
                                <span className="w-6 text-[10px] text-gray-600 font-mono text-right">{unit.u}</span>
                                <div className={`flex-grow h-full rounded-sm flex items-center px-2 text-[10px] font-mono truncate transition-all ${unit.content ? unit.color + ' opacity-90 hover:opacity-100 cursor-pointer hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]' : 'bg-[#1a1a1a]'}`}>
                                    {unit.content && (
                                        <>
                                            <div className={`w-1.5 h-1.5 rounded-full mr-2 ${unit.content.includes('UPS') ? 'bg-green-500' : 'bg-green-400 animate-pulse'}`}></div>
                                            {unit.content}
                                        </>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="mt-4 text-[10px] text-gray-500 font-mono text-center">
                    SERVER RACK 01 / ROOM 104
                </div>
            </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Equipment;
