import React, { useState } from 'react';
import { HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const InfoTooltip = ({ title, description, usage }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div 
      className="relative inline-block ml-2 align-middle z-50"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      <HelpCircle 
        size={16} 
        className="text-gray-500 hover:text-cyan cursor-help transition-colors" 
      />
      
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-72 bg-[#0a0a0a] border border-cyan/30 rounded-lg p-4 shadow-[0_0_20px_rgba(0,240,255,0.15)] z-[100] backdrop-blur-xl"
          >
            {/* Arrow */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#0a0a0a] border-b border-r border-cyan/30 rotate-45"></div>

            <h4 className="text-cyan font-bold text-sm mb-2 border-b border-gray-800 pb-1 font-mono">
              {title}
            </h4>
            
            <div className="space-y-2">
              <div>
                <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">ЧТО ЭТО:</span>
                <p className="text-xs text-gray-300 leading-relaxed">
                  {description}
                </p>
              </div>
              
              {usage && (
                <div className="bg-cyan/5 p-2 rounded border border-cyan/10">
                  <span className="text-[10px] text-gold uppercase font-bold tracking-wider">ПРИМЕНЕНИЕ:</span>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">
                    {usage}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default InfoTooltip;
