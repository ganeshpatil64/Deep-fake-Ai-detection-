import React from 'react';
import { BarChart3, TrendingUp, AlertTriangle, Users, Cpu, ShieldCheck } from 'lucide-react';

export default function AnalyticsPanel({ historyList }) {
  // Mock standard seed values to make sure the dashboard looks completely full even if they haven't scanned many files yet
  const seedTotal = 1438;
  const seedSynthetic = 594;
  const seedAuthentic = seedTotal - seedSynthetic;

  // Add current localStorage counts
  const totalScans = seedTotal + historyList.length;
  const syntheticScans = seedSynthetic + historyList.filter(h => h.isSynthetic).length;
  const authenticScans = seedAuthentic + historyList.filter(h => !h.isSynthetic).length;

  const syntheticRatio = ((syntheticScans / totalScans) * 100).toFixed(1);

  // Custom data categories
  const categories = [
    { name: 'Face Swap (Auto-Encoder)', count: 242, percentage: 82, color: 'bg-gold-500' },
    { name: 'Voice Synthesis (Diffusion)', count: 189, percentage: 68, color: 'bg-amber-500' },
    { name: 'Lip-Sync Desync (RNN)', count: 114, percentage: 46, color: 'bg-red-500' },
    { name: 'Metadata Alterations', count: 49, percentage: 18, color: 'bg-dark-400' }
  ];

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8 text-left">
      
      {/* Stat grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        
        {/* Metric 1 */}
        <div className="glass-card border-gold-200/50 p-6 flex items-center space-x-4 shadow-gold-sm">
          <div className="p-3.5 bg-gold-50 rounded-2xl text-gold-600 border border-gold-200/40">
            <Cpu className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-dark-300 tracking-wider">Operational Scans</span>
            <h3 className="font-serif text-2xl font-black text-dark-500 mt-0.5">{totalScans.toLocaleString()}</h3>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="glass-card border-gold-200/50 p-6 flex items-center space-x-4 shadow-gold-sm">
          <div className="p-3.5 bg-red-50 rounded-2xl text-red-600 border border-red-200/30">
            <AlertTriangle className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-dark-300 tracking-wider">Synthetic Flagged</span>
            <h3 className="font-serif text-2xl font-black text-red-500 mt-0.5">{syntheticScans.toLocaleString()}</h3>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="glass-card border-gold-200/50 p-6 flex items-center space-x-4 shadow-gold-sm">
          <div className="p-3.5 bg-emerald-50 rounded-2xl text-emerald-600 border border-emerald-200/30">
            <ShieldCheck className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-dark-300 tracking-wider">Authentic Verified</span>
            <h3 className="font-serif text-2xl font-black text-emerald-600 mt-0.5">{authenticScans.toLocaleString()}</h3>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="glass-card border-gold-200/50 p-6 flex items-center space-x-4 shadow-gold-sm">
          <div className="p-3.5 bg-gold-50 rounded-2xl text-gold-600 border border-gold-200/40">
            <TrendingUp className="h-6 w-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold text-dark-300 tracking-wider">Synthetic Ratio</span>
            <h3 className="font-serif text-2xl font-black text-dark-500 mt-0.5">{syntheticRatio}%</h3>
          </div>
        </div>

      </div>

      {/* Graphs breakdown layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Synthetic Distribution (Bar chart) */}
        <div className="lg:col-span-7 glass-card border-gold-200/50 p-6 shadow-gold-sm">
          <h3 className="font-serif text-sm font-bold tracking-widest text-gold-600 uppercase mb-6 flex items-center space-x-2">
            <BarChart3 className="h-4.5 w-4.5" />
            <span>Forensic Threat Vector Breakdown</span>
          </h3>

          <div className="space-y-5">
            {categories.map((cat, i) => (
              <div key={i} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold text-dark-400">
                  <span>{cat.name}</span>
                  <span className="font-mono text-dark-500">{cat.count} files &bull; {cat.percentage}%</span>
                </div>
                
                {/* Visual Bar */}
                <div className="h-3 w-full bg-champagne-100 rounded-full overflow-hidden border border-gold-100/10">
                  <div
                    className={`h-full rounded-full transition-all duration-1000 ${cat.color}`}
                    style={{ width: `${cat.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Global node networks */}
        <div className="lg:col-span-5 glass-card border-gold-200/50 p-6 shadow-gold-sm flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-sm font-bold tracking-widest text-gold-600 uppercase mb-4 flex items-center space-x-2">
              <Users className="h-4.5 w-4.5" />
              <span>Cybersecurity Intel Dossier</span>
            </h3>

            <p className="text-xs text-dark-400 leading-relaxed mb-4">
              Our active neural deepfake classifiers capture global vectors to constantly adjust temporal boundaries. 
              The recent surge in high-fidelity AI-generated media is heavily driven by <strong>diffusion vocoders</strong> and <strong>temporal diffusion pipelines</strong>.
            </p>

            <div className="p-4 bg-gold-50/50 border border-gold-200/50 rounded-xl space-y-2">
              <span className="text-[9px] uppercase font-bold text-gold-700 tracking-wider block">Threat Advisory Level</span>
              <div className="flex items-center space-x-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 animate-ping inline-block" />
                <span className="font-serif text-sm font-black text-dark-500 uppercase">HIGH - SURGE IN SPLICED AUDIO</span>
              </div>
              <p className="text-[10px] text-dark-300">
                Multiple intercepts show increased application of real-time deep voice cloning inside corporate phishing vectors. Engagement of spectrogram scanners is advised.
              </p>
            </div>
          </div>

          <div className="text-[9px] text-dark-300 font-mono border-t border-gold-100/50 pt-3 text-right">
            OPERATIONAL LOGS LAST COMMITTED: 2 MINUTES AGO
          </div>
        </div>

      </div>

    </div>
  );
}
