import React from 'react';
import { motion } from 'framer-motion';
import InfoTooltip from './ui/InfoTooltip';

const vlans = [
  { id: 10, name: "Servers (Серверная)", subnet: "192.168.1.0/24", gateway: "192.168.1.1" },
  { id: 20, name: "IT Department (Разработка)", subnet: "192.168.2.0/24", gateway: "192.168.2.1" },
  { id: 30, name: "Accounting (Бухгалтерия)", subnet: "192.168.3.0/24", gateway: "192.168.3.1" },
  { id: 40, name: "Sales (Продажи)", subnet: "192.168.4.0/24", gateway: "192.168.4.1" },
  { id: 50, name: "Guest WiFi (Гости)", subnet: "192.168.5.0/24", gateway: "192.168.5.1" }
];

const NetworkMap = () => {
  return (
    <div className="space-y-8">
      <motion.h2 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="text-3xl font-bold mb-6 flex items-center gap-3"
      >
        <span className="w-1 h-8 bg-cyan block"></span>
        ТОПОЛОГИЯ И VLAN
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* VLAN Table */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="neo-card p-0 overflow-visible" 
        >
          <div className="p-4 bg-[rgba(255,255,255,0.03)] border-b border-[rgba(255,255,255,0.05)] flex items-center">
            <h3 className="text-lg font-mono-numbers text-cyan">ТАБЛИЦА VLAN (СЕГМЕНТАЦИЯ)</h3>
            <InfoTooltip 
                title="VLAN (Virtual LAN)"
                description="Технология логического разделения одной физической сети на несколько изолированных. Устройства из разных VLAN не видят друг друга без маршрутизатора."
                usage="Мы изолируем Бухгалтерию от Гостей и IT-отдела для безопасности. Если вирус попадет в гостевую сеть, он не затронет серверы."
            />
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-gray-500 text-sm border-b border-[rgba(255,255,255,0.05)]">
                <th className="p-4 font-normal">
                    ID
                    <InfoTooltip 
                        title="VLAN ID (Tag)"
                        description="Уникальный номер (от 1 до 4094), который добавляется в заголовок кадра (802.1Q). Коммутаторы смотрят на этот номер и понимают, куда отправлять данные."
                    />
                </th>
                <th className="p-4 font-normal">ОТДЕЛ</th>
                <th className="p-4 font-normal">
                    ПОДСЕТЬ
                    <InfoTooltip 
                        title="CIDR /24 (Subnet)"
                        description="Маска подсети /24 (255.255.255.0) означает, что первые 3 числа адреса — это сеть, а последнее — устройство. Дает 254 адреса."
                        usage="Используем частные адреса RFC 1918 (192.168.x.x), чтобы не платить за публичные и скрыть структуру сети из интернета."
                    />
                </th>
                <th className="p-4 font-normal">
                    ШЛЮЗ
                    <InfoTooltip 
                        title="Default Gateway"
                        description="IP-адрес интерфейса маршрутизатора в этой подсети. Это «выходная дверь» для трафика, который идет в интернет или в другие отделы."
                    />
                </th>
              </tr>
            </thead>
            <tbody className="font-mono-numbers text-sm">
              {vlans.map((vlan, i) => (
                <tr key={vlan.id} className="border-b border-[rgba(255,255,255,0.02)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
                  <td className="p-4 text-cyan">VLAN {vlan.id}</td>
                  <td className="p-4 text-white font-sans">{vlan.name}</td>
                  <td className="p-4 text-gray-400">{vlan.subnet}</td>
                  <td className="p-4 text-gray-400">{vlan.gateway}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Visual Topology Tree */}
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="neo-card p-6 relative flex flex-col items-center justify-center min-h-[400px] overflow-visible"
        >
             <h3 className="absolute top-4 left-4 text-lg font-mono-numbers text-gold flex items-center">
                 ФИЗИЧЕСКАЯ СХЕМА
                 <InfoTooltip 
                    title="Иерархическая модель"
                    description="Классическая архитектура Cisco: Ядро (Core), Распределение (Distribution), Доступ (Access). Топология «Звезда»."
                    usage="Обеспечивает масштабируемость (легко добавить свитч) и отказоустойчивость (если сломался один свитч доступа, остальные работают)."
                 />
             </h3>
             
             {/* Core */}
             <div className="flex flex-col items-center z-10 w-full">
                <div className="border border-gold text-gold px-6 py-3 rounded mb-8 bg-black/50 shadow-[0_0_15px_rgba(242,201,76,0.2)] text-center relative group">
                    <div className="text-xs text-gray-400 mb-1">ЯДРО СЕТИ (CORE)</div>
                    Cisco ISR 4331 x2
                    <div className="text-[10px] text-green-400 mt-1 flex items-center justify-center">
                        HSRP ACTIVE/STANDBY
                        <InfoTooltip 
                            title="HSRP (Hot Standby Router Protocol)"
                            description="Протокол резервирования шлюза. Два роутера создают один виртуальный IP. Если главный сгорает, второй подхватывает работу мгновенно."
                        />
                    </div>
                </div>
                <div className="h-8 w-px bg-gray-600 mb-8 -mt-8"></div>
             </div>

             {/* Distribution */}
             <div className="flex flex-col items-center z-10 w-full">
                <div className="border border-gray-500 text-gray-300 px-6 py-3 rounded mb-8 bg-black/50 text-center relative">
                    <div className="text-xs text-gray-400 mb-1">РАСПРЕДЕЛЕНИЕ (DISTRIBUTION)</div>
                    Cisco Catalyst 2960X x3
                    <div className="text-[10px] text-gray-500 mt-1 flex items-center justify-center">
                        LACP AGGREGATION
                        <InfoTooltip 
                            title="LACP (EtherChannel)"
                            description="Объединение нескольких физических кабелей в один логический канал."
                            usage="Увеличивает скорость (2 кабеля по 1 Гбит = 2 Гбит) и надежность (если один кабель порвется, связь не пропадет)."
                        />
                    </div>
                </div>
                <div className="h-8 w-px bg-gray-600 mb-8 -mt-8"></div>
             </div>

             {/* Access */}
             <div className="flex justify-center gap-4 w-full z-10 flex-wrap">
                 <div className="border border-gray-600 text-gray-400 px-4 py-2 rounded text-sm bg-black/50 text-center flex items-center gap-2">
                    <div>
                        <div className="text-[10px] mb-1">ДОСТУП (ACCESS)</div>
                        TP-Link T1600G
                    </div>
                    <InfoTooltip 
                        title="Уровень доступа"
                        description="Сюда подключаются конечные пользователи (ПК, принтеры). Здесь настраивается Port Security и VLAN."
                    />
                 </div>
                 <div className="border border-cyan text-cyan px-4 py-2 rounded text-sm bg-black/50 shadow-[0_0_10px_rgba(0,240,255,0.2)] text-center flex items-center gap-2">
                    <div>
                        <div className="text-[10px] mb-1">БЕСПРОВОДНАЯ СЕТЬ</div>
                        UniFi AC Pro
                    </div>
                    <InfoTooltip 
                        title="PoE (Power over Ethernet)"
                        description="Технология передачи электричества через витую пару. Точкам доступа не нужна розетка 220В, они питаются от коммутатора."
                    />
                 </div>
             </div>

             {/* Connecting Lines Effect */}
             <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                 <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-cyan/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
             </div>
        </motion.div>
      </div>
    </div>
  );
};

export default NetworkMap;
