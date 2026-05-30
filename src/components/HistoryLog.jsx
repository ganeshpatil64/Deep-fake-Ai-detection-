import React, { useState } from 'react';
import { ShieldCheck, ShieldAlert, Trash2, Search, Video, AudioLines, FileText, ArrowRight, ShieldQuestion } from 'lucide-react';

export default function HistoryLog({ historyList, onSelectReport, onDeleteReport }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all'); // all, synthetic, authentic

  const filteredHistory = historyList.filter((item) => {
    // Search filter
    const matchesSearch = item.metadata.fileName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          item.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    // Type filter
    if (filterType === 'synthetic') {
      return matchesSearch && item.isSynthetic;
    }
    if (filterType === 'authentic') {
      return matchesSearch && !item.isSynthetic;
    }
    return matchesSearch;
  });

  return (
    <div className="w-full max-w-5xl mx-auto space-y-6">
      
      {/* Filters & search header */}
      <div className="glass-card border-gold-200/50 p-6 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4">
        
        {/* Search */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-dark-300" />
          <input
            type="text"
            placeholder="Search dossier ID or media file name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gold-200/60 focus:outline-none focus:ring-2 focus:ring-gold-500/50 focus:border-gold-500 text-xs font-mono text-dark-500"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-xl text-xs font-serif tracking-wider font-semibold transition-all border ${
              filterType === 'all'
                ? 'bg-gold-500 border-gold-500 text-white shadow-gold-sm'
                : 'bg-white border-gold-200 text-gold-700 hover:bg-gold-50'
            }`}
          >
            All Vault ({historyList.length})
          </button>

          <button
            onClick={() => setFilterType('synthetic')}
            className={`px-4 py-2 rounded-xl text-xs font-serif tracking-wider font-semibold transition-all border ${
              filterType === 'synthetic'
                ? 'bg-red-500 border-red-500 text-white shadow-sm'
                : 'bg-white border-gold-200 text-gold-700 hover:bg-gold-50'
            }`}
          >
            Suspect ({historyList.filter(h => h.isSynthetic).length})
          </button>

          <button
            onClick={() => setFilterType('authentic')}
            className={`px-4 py-2 rounded-xl text-xs font-serif tracking-wider font-semibold transition-all border ${
              filterType === 'authentic'
                ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                : 'bg-white border-gold-200 text-gold-700 hover:bg-gold-50'
            }`}
          >
            Authentic ({historyList.filter(h => !h.isSynthetic).length})
          </button>
        </div>
      </div>

      {/* History List Container */}
      {filteredHistory.length === 0 ? (
        <div className="glass-card border-gold-200/50 p-12 text-center text-dark-400 space-y-4">
          <div className="inline-block p-4 rounded-full bg-gold-50 border border-gold-200/40">
            <ShieldQuestion className="h-8 w-8 text-gold-500 animate-float" />
          </div>
          <h3 className="font-serif text-lg font-bold tracking-wide">No Digital Dossiers Found</h3>
          <p className="text-xs max-w-md mx-auto">
            Operational vault is currently empty or query did not match any stored records. Run a fresh media forensic analysis scan from the dashboard.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredHistory.map((item) => (
            <div
              key={item.id}
              onClick={() => onSelectReport(item)}
              className="glass-card glass-card-hover border-gold-200/40 p-5 flex flex-col justify-between cursor-pointer text-left relative overflow-hidden group"
            >
              {/* Highlight strip indicating state */}
              <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                item.isSynthetic ? 'bg-red-500' : 'bg-emerald-500'
              }`} />

              <div className="space-y-3 pl-2.5">
                <div className="flex justify-between items-start">
                  <span className="font-mono text-[9px] font-extrabold text-gold-600 tracking-wider">
                    DOSSIER ID: {item.id}
                  </span>
                  
                  <span className="text-[10px] text-dark-300 font-mono">
                    {item.timestamp.split(',')[0]}
                  </span>
                </div>

                <div className="flex items-center space-x-2.5">
                  {item.isVideo ? (
                    <Video className="h-4 w-4 text-gold-500 shrink-0" />
                  ) : (
                    <AudioLines className="h-4 w-4 text-gold-500 shrink-0" />
                  )}
                  <h4 className="font-serif text-sm font-bold text-dark-500 tracking-wide truncate max-w-[200px]">
                    {item.metadata.fileName}
                  </h4>
                </div>

                <div className="flex justify-between items-center border-t border-gold-100/40 pt-3">
                  <div className="flex items-center space-x-1.5">
                    {item.isSynthetic ? (
                      <>
                        <ShieldAlert className="h-4 w-4 text-red-500" />
                        <span className="text-[10px] font-bold text-red-500 font-mono">
                          {item.syntheticScore}% SYNTHETIC
                        </span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4 text-emerald-500" />
                        <span className="text-[10px] font-bold text-emerald-500 font-mono">
                          {item.syntheticScore}% SYNTHETIC
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteReport(item.id);
                      }}
                      className="p-1.5 rounded-lg text-dark-300 hover:text-red-500 hover:bg-red-50 transition-colors"
                      title="Purge record permanently"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                    
                    <span className="p-1 rounded-lg text-gold-500 group-hover:bg-gold-50 group-hover:text-gold-700 transition-all">
                      <ArrowRight className="h-4 w-4 transform group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>
      )}

    </div>
  );
}
