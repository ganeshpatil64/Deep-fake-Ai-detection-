import React, { useState, useRef } from 'react';
import { UploadCloud, Video, AudioLines, FileWarning, ShieldCheck } from 'lucide-react';

export default function MediaUpload({ onFileSelect }) {
  const [isDragActive, setIsDragActive] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const validateAndProcessFile = (file) => {
    setErrorMsg('');
    if (!file) return;

    const isVideo = file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.mov') || file.name.endsWith('.avi');
    const isAudio = file.type.startsWith('audio/') || file.name.endsWith('.wav') || file.name.endsWith('.mp3');

    if (!isVideo && !isAudio) {
      setErrorMsg("Unsupported file format. Please upload a secure MP4/MOV video or a WAV/MP3 audio file.");
      return;
    }

    const sizeMb = file.size / (1024 * 1024);
    if (sizeMb > 50) {
      setErrorMsg("File exceeds the 50MB hackathon sandbox limit. Please upload a smaller media clip.");
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const triggerInputClick = () => {
    fileInputRef.current.click();
  };

  // Mock demo samples to let users test instantly without uploading their own files
  const selectSampleFile = (type) => {
    let mockFile;
    if (type === 'video-fake') {
      mockFile = new File([""], "deepfake_politician_speech.mp4", { type: "video/mp4" });
      Object.defineProperty(mockFile, 'size', { value: 14200000 }); // 14.2MB
    } else if (type === 'audio-fake') {
      mockFile = new File([""], "synthesized_voiceprint_intercept.wav", { type: "audio/wav" });
      Object.defineProperty(mockFile, 'size', { value: 4800000 }); // 4.8MB
    } else {
      mockFile = new File([""], "authentic_ceo_interview.mp4", { type: "video/mp4" });
      Object.defineProperty(mockFile, 'size', { value: 9500000 }); // 9.5MB
    }
    onFileSelect(mockFile);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Main Drag-Drop Box */}
      <div
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        onClick={triggerInputClick}
        className={`relative w-full py-16 px-8 rounded-3xl border-2 border-dashed cursor-pointer transition-all duration-300 text-center glass-card ${
          isDragActive 
            ? 'border-gold-500 bg-gold-50/50 shadow-gold-glow scale-[1.01]' 
            : 'border-gold-300/40 hover:border-gold-400 hover:bg-gold-50/20 hover:shadow-gold-md'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="video/mp4,video/quicktime,video/x-msvideo,audio/wav,audio/mpeg"
          onChange={handleChange}
          className="hidden"
        />

        <div className="flex flex-col items-center space-y-4">
          {/* Animated Upload Icon */}
          <div className="p-5 rounded-2xl bg-gradient-to-tr from-gold-50 to-champagne-100/60 border border-gold-200/50 shadow-gold-sm relative group-hover:scale-105 transition-transform duration-300">
            <UploadCloud className="h-10 w-10 text-gold-600 animate-float" />
          </div>

          <div className="space-y-1">
            <h3 className="font-serif text-xl font-bold tracking-wide text-dark-500">
              Drag & Drop Digital Media
            </h3>
            <p className="text-xs text-dark-400 max-w-md mx-auto">
              Securely stream file layers for deepfake frequency detection and biometric micro-anomaly scanning.
            </p>
          </div>

          {/* Supported badges */}
          <div className="flex justify-center items-center space-x-4 pt-2">
            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gold-50 text-[10px] font-bold text-gold-700 border border-gold-200/40">
              <Video className="h-3.5 w-3.5" />
              <span>MP4 / MOV</span>
            </span>
            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gold-50 text-[10px] font-bold text-gold-700 border border-gold-200/40">
              <AudioLines className="h-3.5 w-3.5" />
              <span>WAV / MP3</span>
            </span>
          </div>

          <p className="text-[10px] text-dark-300 pt-2 font-mono">
            Max upload size: 50MB. All uploads processed entirely client-side to ensure absolute operational privacy.
          </p>
        </div>
      </div>

      {/* Error Alert */}
      {errorMsg && (
        <div className="mt-4 flex items-center space-x-3 p-4 bg-red-50 border border-red-200/60 rounded-2xl text-red-700 text-xs">
          <FileWarning className="h-5 w-5 shrink-0" />
          <span className="font-semibold">{errorMsg}</span>
        </div>
      )}

      {/* Demo Sample Files (Extremely Hot UX for hackathon presentation) */}
      <div className="mt-10 glass-card p-6 border-gold-200/30 text-center">
        <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-dark-400 font-bold mb-4 flex items-center justify-center space-x-2">
          <ShieldCheck className="h-4 w-4 text-gold-500" />
          <span>Quick Lab Sample Presets (No Upload Needed)</span>
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <button
            onClick={(e) => { e.stopPropagation(); selectSampleFile('video-fake'); }}
            className="flex flex-col items-center p-3 rounded-xl border border-gold-200/40 hover:border-gold-400 hover:bg-gold-50/50 hover:shadow-gold-sm transition-all text-center"
          >
            <Video className="h-5 w-5 text-red-500 mb-1" />
            <span className="text-[11px] font-bold text-dark-500">Politician Speech (Video)</span>
            <span className="text-[9px] text-red-500 uppercase tracking-widest font-semibold mt-0.5">Deepfake Suspect</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); selectSampleFile('audio-fake'); }}
            className="flex flex-col items-center p-3 rounded-xl border border-gold-200/40 hover:border-gold-400 hover:bg-gold-50/50 hover:shadow-gold-sm transition-all text-center"
          >
            <AudioLines className="h-5 w-5 text-amber-500 mb-1" />
            <span className="text-[11px] font-bold text-dark-500">Voiceprint Intercept (Audio)</span>
            <span className="text-[9px] text-amber-500 uppercase tracking-widest font-semibold mt-0.5">Synthetic Suspect</span>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); selectSampleFile('video-real'); }}
            className="flex flex-col items-center p-3 rounded-xl border border-gold-200/40 hover:border-gold-400 hover:bg-gold-50/50 hover:shadow-gold-sm transition-all text-center"
          >
            <Video className="h-5 w-5 text-emerald-500 mb-1" />
            <span className="text-[11px] font-bold text-dark-500">CEO Interview (Video)</span>
            <span className="text-[9px] text-emerald-500 uppercase tracking-widest font-semibold mt-0.5">Verified Authentic</span>
          </button>
        </div>
      </div>
    </div>
  );
}
