import React from 'react';
import { ShieldAlert, Fingerprint, Activity, Clock, Sun, Moon } from 'lucide-react';

export default function Header({ currentTab, setCurrentTab, historyCount, darkMode, setDarkMode }) {
  return (
    <header className="sticky top-0 z-40 bg-white/80 dark:bg-dark-600/80 backdrop-blur-md border-b border-gold-200/50 dark:border-dark-300/10 shadow-gold-sm transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          
          {/* Logo Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setCurrentTab('dashboard')}>
            <div className="relative p-2.5 bg-gradient-to-br from-gold-400 to-gold-600 rounded-xl shadow-gold-glow animate-pulse-subtle">
              <ShieldAlert className="h-6 w-6 text-white" />
              <div className="absolute inset-0 border border-white/20 rounded-xl" />
            </div>
            <div>
              <span className="font-serif text-2xl font-black uppercase tracking-wider gold-text-gradient block">
                DeepGuard
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] font-semibold text-dark-400 dark:text-dark-300 block -mt-1">
                Forensic Intelligence
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="hidden md:flex space-x-8">
            <button
              onClick={() => setCurrentTab('dashboard')}
              className={`font-serif tracking-widest text-xs uppercase font-bold py-2 transition-all duration-300 relative ${
                currentTab === 'dashboard'
                  ? 'text-gold-600 dark:text-gold-400'
                  : 'text-dark-400 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400'
              }`}
            >
              Forensic Lab
              {currentTab === 'dashboard' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] gold-gradient rounded-full animate-pulse-subtle" />
              )}
            </button>

            <button
              onClick={() => setCurrentTab('history')}
              className={`font-serif tracking-widest text-xs uppercase font-bold py-2 transition-all duration-300 relative flex items-center space-x-1.5 ${
                currentTab === 'history'
                  ? 'text-gold-600 dark:text-gold-400'
                  : 'text-dark-400 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400'
              }`}
            >
              <Clock className="h-3.5 w-3.5" />
              <span>Scan Vault</span>
              {historyCount > 0 && (
                <span className="flex h-4 w-4 items-center justify-center rounded-full bg-gold-500 text-[9px] font-sans font-bold text-white shadow-gold-glow">
                  {historyCount}
                </span>
              )}
              {currentTab === 'history' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] gold-gradient rounded-full animate-pulse-subtle" />
              )}
            </button>

            <button
              onClick={() => setCurrentTab('analytics')}
              className={`font-serif tracking-widest text-xs uppercase font-bold py-2 transition-all duration-300 relative flex items-center space-x-1.5 ${
                currentTab === 'analytics'
                  ? 'text-gold-600 dark:text-gold-400'
                  : 'text-dark-400 dark:text-dark-300 hover:text-gold-600 dark:hover:text-gold-400'
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              <span>Deep-Forensic Trends</span>
              {currentTab === 'analytics' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2px] gold-gradient rounded-full animate-pulse-subtle" />
              )}
            </button>
          </nav>

          {/* Secure SSL Tag & Toggle controls */}
          <div className="flex items-center space-x-3">
            <div className="hidden lg:flex flex-col text-right">
              <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 flex items-center justify-end space-x-1">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 dark:bg-emerald-400 animate-ping inline-block mr-1" />
                SECURE ENDPOINT ACTIVE
              </span>
              <span className="text-[9px] text-dark-300 dark:text-dark-400 tracking-wider">SHA-256 ENCRYPTED</span>
            </div>

            {/* Dark Mode Switch Button */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2.5 glass-card border-gold-200/50 dark:border-dark-300/10 hover:bg-gold-50 dark:hover:bg-dark-500 text-gold-500 cursor-pointer flex items-center justify-center transition-all duration-300"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="h-5 w-5 text-amber-400 animate-float" />
              ) : (
                <Moon className="h-5 w-5 text-gold-600" />
              )}
            </button>

            <div className="p-2.5 glass-card border-gold-200/50 dark:border-dark-300/10 hover:bg-gold-50 dark:hover:bg-dark-500 cursor-pointer transition-all duration-300">
              <Fingerprint className="h-5 w-5 text-gold-500" />
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
