
import React, { useState, useEffect } from 'react';
import { TimeState, Theme } from '../types';

interface ClockProps {
  theme: Theme;
}

const Clock: React.FC<ClockProps> = ({ theme }) => {
  const [time, setTime] = useState<TimeState | null>(null);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      let hoursRaw = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const seconds = now.getSeconds().toString().padStart(2, '0');
      const ampm = hoursRaw >= 12 ? 'PM' : 'AM';
      
      let hours = hoursRaw % 12;
      hours = hours ? hours : 12;
      const hoursStr = hours.toString().padStart(2, '0');

      const dateOptions: Intl.DateTimeFormatOptions = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      };
      const dateStr = now.toLocaleDateString('en-US', dateOptions);

      setTime({
        hours: hoursStr,
        minutes,
        seconds,
        ampm,
        date: dateStr
      });
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return null;

  const textColor = theme === 'dark' ? 'text-white' : 'text-slate-900';
  const subTextColor = theme === 'dark' ? 'text-slate-400' : 'text-slate-500';
  const glassBg = theme === 'dark' ? 'bg-white/10' : 'bg-black/5';

  return (
    <div className="flex flex-col items-center justify-center p-4 md:p-8 animate-in fade-in zoom-in duration-700">
      <div className={`relative ${glassBg} backdrop-blur-xl rounded-[3rem] p-10 md:p-20 shadow-2xl border ${theme === 'dark' ? 'border-white/20' : 'border-black/5'} transition-all duration-500`}>
        {/* Glow Effects */}
        <div className={`absolute -top-10 -left-10 w-40 h-40 rounded-full blur-[80px] opacity-40 transition-colors ${theme === 'dark' ? 'bg-cyan-500' : 'bg-blue-300'}`}></div>
        <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full blur-[80px] opacity-40 transition-colors ${theme === 'dark' ? 'bg-purple-500' : 'bg-pink-300'}`}></div>

        <div className="relative z-10 flex flex-col items-center">
          <p className={`${subTextColor} text-lg md:text-xl font-medium tracking-widest uppercase mb-4 opacity-80`}>
            {time.date}
          </p>
          
          <div className="flex items-baseline space-x-2 md:space-x-4">
            <div className="flex items-center space-x-1 md:space-x-3">
              <span 
                key={time.hours}
                className={`${textColor} font-mono text-7xl md:text-9xl font-bold transition-all tabular-nums tracking-tighter animate-tick`}
              >
                {time.hours}
              </span>
              <span className={`${textColor} text-6xl md:text-8xl font-light opacity-30`}>:</span>
              <span 
                key={time.minutes}
                className={`${textColor} font-mono text-7xl md:text-9xl font-bold transition-all tabular-nums tracking-tighter animate-tick`}
              >
                {time.minutes}
              </span>
              <span className={`${textColor} text-6xl md:text-8xl font-light opacity-30`}>:</span>
              <span 
                key={time.seconds}
                className={`${textColor} font-mono text-7xl md:text-9xl font-bold transition-all tabular-nums tracking-tighter animate-tick`}
              >
                {time.seconds}
              </span>
            </div>
            
            <span className={`${subTextColor} font-semibold text-2xl md:text-4xl tracking-wider ml-4 self-center`}>
              {time.ampm}
            </span>
          </div>

          <div className="w-full mt-8 flex justify-center space-x-1 opacity-20">
            {Array.from({ length: 12 }).map((_, i) => (
              <div 
                key={i} 
                className={`h-1.5 w-1.5 rounded-full ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                style={{ opacity: (parseInt(time.seconds) / 60) > (i / 12) ? 1 : 0.2 }}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Clock;
