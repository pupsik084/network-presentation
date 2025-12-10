import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Smartphone, Globe, QrCode, Copy, Check } from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import InfoTooltip from './ui/InfoTooltip';

const FreedomProtocol = () => {
  const [vlessKey, setVlessKey] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
      if (!vlessKey) return;
      navigator.clipboard.writeText(vlessKey);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="neo-card p-8 border border-cyan/50 shadow-[0_0_30px_rgba(0,240,255,0.15)] relative overflow-visible"
      >
        <div className="absolute top-0 right-0 p-4 opacity-20 pointer-events-none">
            <ShieldCheck size={120} className="text-cyan" />
        </div>
        
        <h2 className="text-3xl font-bold mb-4 flex items-center gap-3 text-cyan">
          <span className="w-1 h-8 bg-cyan block"></span>
          PROTOCOL: FREEDOM (VLESS + REALITY)
        </h2>
        
        <div className="max-w-3xl relative z-10">
            <h3 className="text-lg font-bold text-white mb-2 flex items-center">
                ГЕНЕРАТОР КОНФИГУРАЦИИ
                <InfoTooltip 
                    title="VLESS (VMess Lightweight)"
                    description="Облегченная версия протокола VMess. Не имеет собственного шифрования (полагается на TLS), поэтому работает быстрее и потребляет меньше ресурсов на мобильных устройствах."
                />
            </h3>
            <p className="text-gray-300 leading-relaxed mb-4 text-sm">
                Сгенерируйте QR-код для подключения. Протокол маскирует VPN под обычный HTTPS трафик, используя технологию 
                <span className="text-cyan font-bold mx-1">Reality</span>
                <InfoTooltip 
                    title="XTLS-Reality"
                    description="Технология, которая позволяет серверу притворяться другим популярным сайтом (например, microsoft.com) при проверке цензором. Она крадет настоящий TLS-сертификат «на лету»."
                />.
            </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* QR Generator Section */}
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="neo-card p-6 flex flex-col"
        >
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                <QrCode size={20} className="text-gold" /> QR GENERATOR
            </h3>
            
            <div className="mb-6">
                <label className="flex items-center text-xs text-gray-500 mb-2 uppercase font-mono">
                    Вставьте VLESS ссылку
                    <InfoTooltip title="Как получить ссылку?" description="Зайдите в панель 3X-UI на вашем VPS, создайте пользователя, нажмите QR-код и скопируйте ссылку." />
                </label>
                <div className="relative">
                    <input 
                        type="text" 
                        value={vlessKey}
                        onChange={(e) => setVlessKey(e.target.value)}
                        placeholder="vless://uuid@ip:443?security=reality..."
                        className="w-full bg-black border border-gray-700 rounded p-3 text-cyan font-mono text-xs focus:border-cyan focus:outline-none transition-colors pr-10"
                    />
                    <button onClick={handleCopy} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors">
                        {copied ? <Check size={16} className="text-green-400" /> : <Copy size={16} />}
                    </button>
                </div>
            </div>

            <div className="flex-grow flex items-center justify-center bg-white p-4 rounded border border-gray-700 min-h-[250px]">
                {vlessKey ? (
                    <QRCodeSVG value={vlessKey} size={200} />
                ) : (
                    <div className="text-gray-400 text-center text-sm">
                        <QrCode size={48} className="mx-auto mb-2 opacity-20" />
                        Ожидание ключа...
                    </div>
                )}
            </div>
        </motion.div>

        {/* Instructions */}
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="flex flex-col gap-6">
             <div className="neo-card p-6 flex-grow overflow-visible">
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-white">
                    <Smartphone size={20} className="text-gold" /> КЛИЕНТЫ
                </h3>
                <div className="space-y-4">
                    {/* Android */}
                    <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded border border-gray-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-green-900/20 rounded flex items-center justify-center text-green-400">A</div>
                            <div>
                                <div className="font-bold text-white">v2rayNG</div>
                                <div className="text-xs text-gray-500">Android</div>
                            </div>
                        </div>
                    </div>
                    {/* iOS */}
                    <div className="flex items-center justify-between p-4 bg-gray-900/50 rounded border border-gray-800">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 bg-gray-800 rounded flex items-center justify-center text-white">i</div>
                            <div>
                                <div className="font-bold text-white flex items-center gap-2">
                                    V2Box / Streisand
                                    <InfoTooltip title="iOS Ограничения" description="Apple часто удаляет VPN приложения из AppStore РФ. Если не находите, попробуйте сменить регион Apple ID." />
                                </div>
                                <div className="text-xs text-gray-500">iOS</div>
                            </div>
                        </div>
                    </div>
                </div>
             </div>

             <div className="neo-card p-6 border border-red-500/20 bg-red-900/5 overflow-visible">
                <div className="flex gap-3">
                    <Globe size={24} className="text-red-400 flex-shrink-0" />
                    <div>
                        <h4 className="font-bold text-red-400 mb-1 flex items-center gap-2">
                            ВАЖНО: SNI Spoofing
                            <InfoTooltip title="SNI (Server Name Indication)" description="Поле в запросе, которое говорит серверу, к какому домену мы обращаемся. Reality подменяет это поле на 'microsoft.com', поэтому DPI думает, что мы идем на сайт Microsoft." />
                        </h4>
                        <p className="text-xs text-gray-400 leading-relaxed">
                             Используйте порт 443. Это порт HTTPS трафика, который никогда не блокируется полностью, иначе интернет перестанет работать.
                        </p>
                    </div>
                </div>
             </div>
        </motion.div>
      </div>
    </div>
  );
};

export default FreedomProtocol;
