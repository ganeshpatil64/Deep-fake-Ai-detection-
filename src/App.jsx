import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import MediaUpload from './components/MediaUpload';
import ScanningView from './components/ScanningView';
import ReportView from './components/ReportView';
import HistoryLog from './components/HistoryLog';
import AnalyticsPanel from './components/AnalyticsPanel';
import { analyzeMedia } from './utils/deepfakeEngine';
import { ShieldCheck, ShieldAlert, Cpu, Eye, UserCheck } from 'lucide-react';
import './App.css';

export default function App() {
  const [currentTab, setCurrentTab] = useState('dashboard');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isScanning, setIsScanning] = useState(false);
  const [activeReport, setActiveReport] = useState(null);
  const [historyList, setHistoryList] = useState([]);
  
  // Theme dark mode toggle state
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const stored = localStorage.getItem('deepguard_dark_mode');
      if (stored !== null) {
        return stored === 'true';
      }
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch (e) {
      return false;
    }
  });

  // Sync dark class on mount & toggle
  useEffect(() => {
    try {
      if (darkMode) {
        document.documentElement.classList.add('dark');
        localStorage.setItem('deepguard_dark_mode', 'true');
      } else {
        document.documentElement.classList.remove('dark');
        localStorage.setItem('deepguard_dark_mode', 'false');
      }
    } catch (e) {
      console.error(e);
    }
  }, [darkMode]);

  // Load history list from LocalStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('deepguard_scan_history');
      if (stored) {
        setHistoryList(JSON.parse(stored));
      }
    } catch (e) {
      console.error("Failed to load forensics logs from local storage.", e);
    }
  }, []);

  // Save history helper
  const saveHistory = (newList) => {
    setHistoryList(newList);
    localStorage.setItem('deepguard_scan_history', JSON.stringify(newList));
  };

  // Trigger scan when file selected
  const handleFileSelect = (file) => {
    setSelectedFile(file);
    setIsScanning(true);
    setActiveReport(null);
    setCurrentTab('dashboard'); // ensure we stay on lab tab during scan
  };

  // Trigger report when scan completes
  const handleScanComplete = () => {
    setIsScanning(false);
    if (!selectedFile) return;

    // Analyze using our forensics engine
    const reportResult = analyzeMedia(selectedFile);
    setActiveReport(reportResult);

    // Save report in storage history list
    const updatedHistory = [reportResult, ...historyList];
    saveHistory(updatedHistory);
  };

  // Select historical report
  const handleSelectReport = (report) => {
    setActiveReport(report);
    setCurrentTab('dashboard'); // switch back to lab to view report details
  };

  // Delete historical report
  const handleDeleteReport = (reportId) => {
    const updated = historyList.filter(item => item.id !== reportId);
    saveHistory(updated);
    
    // If active report is the deleted one, clear active report
    if (activeReport && activeReport.id === reportId) {
      setActiveReport(null);
    }
  };

  // Reset lab dashboard state
  const handleReset = () => {
    setSelectedFile(null);
    setActiveReport(null);
    setIsScanning(false);
  };

  return (
    <div className="min-h-screen flex flex-col justify-between">
      
      {/* Header bar */}
      <Header 
        currentTab={currentTab} 
        setCurrentTab={setCurrentTab} 
        historyCount={historyList.length} 
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Container */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 text-center">
        
        {/* TAB 1: FORENSIC LAB DASHBOARD */}
        {currentTab === 'dashboard' && (
          <div className="space-y-12">
            
            {/* Header intro if not scanning or showing report */}
            {!isScanning && !activeReport && (
              <div className="space-y-4 max-w-3xl mx-auto animate-float">
                <span className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-gold-100/50 dark:bg-gold-950/30 border border-gold-300/40 dark:border-gold-800/30 text-[10px] tracking-[0.2em] font-serif font-black uppercase text-gold-700 dark:text-gold-300 shadow-gold-sm">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>DeepGuard Forensic Intelligence Platform</span>
                </span>
                
                <h1 className="font-serif text-3xl sm:text-5xl font-black uppercase tracking-wide text-dark-500 dark:text-white">
                  Verify Digital <span className="gold-text-gradient">Authenticity</span>
                </h1>
                
                <p className="text-xs sm:text-sm text-dark-400 dark:text-champagne-300 max-w-2xl mx-auto leading-relaxed">
                  DeepGuard runs convolutional AI scans to deconstruct audio and video files. 
                  Upload your digital media asset below to inspect facial edge alignment matrices and acoustic frequency boundaries.
                </p>

                {/* Cyber Intel Features Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-left max-w-2xl mx-auto font-sans">
                  <div className="flex space-x-3 items-start p-3 bg-white/40 dark:bg-dark-500/20 border border-gold-100/30 dark:border-dark-300/5 rounded-xl">
                    <Cpu className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[11px] font-bold text-dark-500 dark:text-gold-300 uppercase tracking-wide">Biometric Meshing</h4>
                      <p className="text-[10px] text-dark-300 dark:text-champagne-400 mt-0.5">Scans frame ocular blinking cycles and facial contours.</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 items-start p-3 bg-white/40 dark:bg-dark-500/20 border border-gold-100/30 dark:border-dark-300/5 rounded-xl">
                    <Eye className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[11px] font-bold text-dark-500 dark:text-gold-300 uppercase tracking-wide">Spectral Fourier</h4>
                      <p className="text-[10px] text-dark-300 dark:text-champagne-400 mt-0.5">Exposes high-frequency cutoff points & splice anomalies.</p>
                    </div>
                  </div>

                  <div className="flex space-x-3 items-start p-3 bg-white/40 dark:bg-dark-500/20 border border-gold-100/30 dark:border-dark-300/5 rounded-xl">
                    <UserCheck className="h-5 w-5 text-gold-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-[11px] font-bold text-dark-500 dark:text-gold-300 uppercase tracking-wide">Operational Privacy</h4>
                      <p className="text-[10px] text-dark-300 dark:text-champagne-400 mt-0.5">Secure client-side sandbox execution to safeguard identity.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Render scanning engine view */}
            {isScanning && (
              <ScanningView 
                file={selectedFile} 
                onScanComplete={handleScanComplete} 
              />
            )}

            {/* Render completed forensic report */}
            {activeReport && !isScanning && (
              <ReportView 
                report={activeReport} 
                onReset={handleReset} 
              />
            )}

            {/* Render default file upload gateway */}
            {!isScanning && !activeReport && (
              <MediaUpload 
                onFileSelect={handleFileSelect} 
              />
            )}

          </div>
        )}

        {/* TAB 2: STORED SCAN VAULT */}
        {currentTab === 'history' && (
          <div className="space-y-6">
            <div className="max-w-xl mx-auto text-center space-y-2 mb-8">
              <h2 className="font-serif text-3xl font-black uppercase text-dark-500 dark:text-white tracking-wide">
                Secure Scan Vault
              </h2>
              <p className="text-xs text-dark-300 dark:text-champagne-300">
                Operational records of certified media scans. Click on any record item to inspect the complete forensic dossier.
              </p>
            </div>

            <HistoryLog 
              historyList={historyList} 
              onSelectReport={handleSelectReport} 
              onDeleteReport={handleDeleteReport} 
            />
          </div>
        )}

        {/* TAB 3: ANALYTICS PANEL */}
        {currentTab === 'analytics' && (
          <div className="space-y-6">
            <div className="max-w-xl mx-auto text-center space-y-2 mb-8">
              <h2 className="font-serif text-3xl font-black uppercase text-dark-500 dark:text-white tracking-wide">
                Deep-Forensic Trends
              </h2>
              <p className="text-xs text-dark-300 dark:text-champagne-300">
                Global telemetry and distribution ratios of detected synthetic generator networks.
              </p>
            </div>

            <AnalyticsPanel 
              historyList={historyList} 
            />
          </div>
        )}

      </main>

      {/* Cybernetic Footer */}
      <footer className="bg-white dark:bg-dark-600 border-t border-gold-200/50 dark:border-dark-300/10 py-8 no-print mt-12 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-dark-300 dark:text-champagne-400">
          <div className="flex items-center space-x-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 inline-block animate-pulse-subtle" />
            <span>OPERATIONAL STATUS: CERTIFIED LAB READY</span>
          </div>
          <div>
            &copy; {new Date().getFullYear()} DEEPGUARD SECURITY. HACKATHON OPERATIONAL PROTOTYPE.
          </div>
          <div className="flex space-x-6 text-[10px] uppercase font-bold text-gold-600 dark:text-gold-400">
            <a href="#" className="hover:underline">operational guidelines</a>
            <a href="#" className="hover:underline">forensic api v2.4</a>
          </div>
        </div>
      </footer>

    </div>
  );
}
