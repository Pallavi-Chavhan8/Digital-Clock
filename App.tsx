
import React, { useState, useEffect } from 'react';
import Clock from './components/Clock';
import ThemeToggle from './components/ThemeToggle';
import { Theme } from './types';

const App: React.FC = () => {
  const [theme, setTheme] = useState<Theme>('dark');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  useEffect(() => {
    // Add logic to persist theme if needed, but keeping it simple for now
    document.documentElement.className = theme;
  }, [theme]);

  const bgGradient = theme === 'dark' 
    ? 'bg-slate-950 text-white' 
    : 'bg-slate-50 text-slate-900';

  return (
    <div className={`min-h-screen w-full flex items-center justify-center transition-colors duration-500 ease-in-out ${bgGradient} relative overflow-hidden`}>
      {/* Decorative Background Elements */}
      <div className={`absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20`}>
        <div className={`absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full blur-[120px] ${theme === 'dark' ? 'bg-indigo-900' : 'bg-blue-200'}`}></div>
        <div className={`absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full blur-[120px] ${theme === 'dark' ? 'bg-violet-900' : 'bg-purple-200'}`}></div>
      </div>

      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      <main className="z-10 w-full max-w-4xl mx-auto">
        <Clock theme={theme} />
        
        <div className="mt-12 text-center flex flex-col items-center space-y-2 opacity-40 hover:opacity-100 transition-opacity duration-300">
           <h2 className="text-2xl md:text-3xl font-semibold tracking-widest uppercase">Digital Experience</h2>
           <p className="text-lg md:text-xl font-medium max-w-[300px]">Precisely tracking every second of your journey.</p>
        </div>
      </main>
    </div>
  );
};

export default App;
