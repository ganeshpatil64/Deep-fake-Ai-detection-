import React, { useEffect, useState, useRef } from 'react';
import { Shield, Loader, Terminal as TerminalIcon, AlertTriangle } from 'lucide-react';
import { generateFaceLandmarks } from '../utils/deepfakeEngine';

export default function ScanningView({ file, onScanComplete }) {
  const [progress, setProgress] = useState(0);
  const [currentStep, setCurrentStep] = useState(0);
  const [logs, setLogs] = useState([]);
  
  const canvasRef = useRef(null);
  const animationFrameRef = useRef(null);
  const frameCountRef = useRef(0);

  const steps = [
    { title: "Container Deconstruction", desc: "Reading container header & metadata tags" },
    { title: "Vector Frame Extraction", desc: "Extracting reference I-frames & mapping temporal flow" },
    { title: "Biometric Alignment", desc: "Running facial coordinate mesh tracking" },
    { title: "Audio Spectral Scan", desc: "Analyzing high-frequency cutoff ratios" },
    { title: "Neural Core Classification", desc: "Calculating synthetic artifact confidence ratios" }
  ];

  const forensicLogs = [
    "INF: Initializing DeepGuard Sandbox Core v2.4.1...",
    `INF: Open operational socket on file: "${file.name}"`,
    `INF: Detected Mime-Type: ${file.type || 'unknown/media'} | Size: ${(file.size / (1024*1024)).toFixed(2)}MB`,
    "INF: Extracting container audio track & sub-frame sequence...",
    "DBUG: Keyframe matrix alignment successful (124 keyframes extracted)",
    "DBUG: Running facial bounding-box network inference...",
    "WARN: Blinking patterns deviate from natural human normal curve",
    "DBUG: Extracting sound wave Fourier spectrogram coefficient arrays...",
    "WARN: High-frequency spectrum brick-walling detected at 16,000Hz boundary",
    "DBUG: Feeding tensor inputs to DeepGuard DenseNet-121 Classifier...",
    "INF: Classification output obtained. Structuring final forensic dossier..."
  ];

  const isVideo = file.type.startsWith('video/') || file.name.endsWith('.mp4') || file.name.endsWith('.mov') || file.name.endsWith('.avi');

  // Progress simulation
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onScanComplete();
          }, 600);
          return 100;
        }
        
        // Progress increment
        const next = prev + Math.floor(Math.random() * 4) + 1;
        const normalized = Math.min(next, 100);
        
        // Step update
        const stepIdx = Math.floor((normalized / 100) * steps.length);
        setCurrentStep(Math.min(stepIdx, steps.length - 1));

        return normalized;
      });
    }, 120);

    return () => clearInterval(timer);
  }, [onScanComplete]);

  // Terminal log simulation
  useEffect(() => {
    const logInterval = setInterval(() => {
      const logIdx = Math.floor((progress / 100) * forensicLogs.length);
      const activeLogs = forensicLogs.slice(0, Math.min(logIdx + 1, forensicLogs.length));
      setLogs(activeLogs);
    }, 200);

    return () => clearInterval(logInterval);
  }, [progress]);

  // Canvas forensic scanning visualizer (Facial Mesh vs. Audio Waveform)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Make canvas sharp on Retina displays
    const dpr = window.devicePixelRatio || 1;
    const width = 480;
    const height = 300;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const render = () => {
      frameCountRef.current += 1;
      const frame = frameCountRef.current;
      
      // Clear canvas
      ctx.fillStyle = '#080C14'; // Dark luxury container background (Royal Obsidian)
      ctx.fillRect(0, 0, width, height);

      // Draw subtle glowing background grid (cybernetics aesthetic)
      ctx.strokeStyle = 'rgba(139, 92, 246, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 20;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      if (isVideo) {
        // Video: Simulated facial landmark mesh tracking
        const { bounds, landmarks } = generateFaceLandmarks(width, height, frame);

        // Draw bounding box
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.35)';
        ctx.lineWidth = 2;
        ctx.strokeRect(bounds.x, bounds.y, bounds.w, bounds.h);

        // Draw bounding box crosshair corners
        const cornerLen = 15;
        ctx.strokeStyle = '#8B5CF6';
        ctx.lineWidth = 3;
        
        // Top-Left corner
        ctx.beginPath();
        ctx.moveTo(bounds.x, bounds.y + cornerLen);
        ctx.lineTo(bounds.x, bounds.y);
        ctx.lineTo(bounds.x + cornerLen, bounds.y);
        ctx.stroke();

        // Top-Right
        ctx.beginPath();
        ctx.moveTo(bounds.x + bounds.w - cornerLen, bounds.y);
        ctx.lineTo(bounds.x + bounds.w, bounds.y);
        ctx.lineTo(bounds.x + bounds.w, bounds.y + cornerLen);
        ctx.stroke();

        // Bottom-Left
        ctx.beginPath();
        ctx.moveTo(bounds.x, bounds.y + bounds.h - cornerLen);
        ctx.lineTo(bounds.x, bounds.y + bounds.h);
        ctx.lineTo(bounds.x + cornerLen, bounds.y + bounds.h);
        ctx.stroke();

        // Bottom-Right
        ctx.beginPath();
        ctx.moveTo(bounds.x + bounds.w - cornerLen, bounds.y + bounds.h);
        ctx.lineTo(bounds.x + bounds.w, bounds.y + bounds.h);
        ctx.lineTo(bounds.x + bounds.w, bounds.y + bounds.h - cornerLen);
        ctx.stroke();

        // Draw telemetry label
        ctx.fillStyle = '#8B5CF6';
        ctx.font = '10px monospace';
        ctx.fillText(`BIOMETRIC FACE_TRACK_MESH [FPS: 30]`, bounds.x, bounds.y - 8);

        // Draw scanning laser beam line moving up/down inside face box
        const scanSpeed = 0.02;
        const scanY = bounds.y + (Math.sin(frame * scanSpeed) * 0.5 + 0.5) * bounds.h;
        
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(bounds.x, scanY);
        ctx.lineTo(bounds.x + bounds.w, scanY);
        ctx.stroke();

        // Draw laser glow gradient
        const laserGlow = ctx.createLinearGradient(0, scanY - 12, 0, scanY);
        laserGlow.addColorStop(0, 'transparent');
        laserGlow.addColorStop(1, 'rgba(139, 92, 246, 0.15)');
        ctx.fillStyle = laserGlow;
        ctx.fillRect(bounds.x, scanY - 12, bounds.w, 12);

        // Draw facial mesh connections (lines connecting dots)
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.12)';
        ctx.lineWidth = 1;
        for (let i = 0; i < landmarks.length; i++) {
          for (let j = i + 1; j < landmarks.length; j++) {
            const dist = Math.hypot(landmarks[i].x - landmarks[j].x, landmarks[i].y - landmarks[j].y);
            if (dist < 42) {
              ctx.beginPath();
              ctx.moveTo(landmarks[i].x, landmarks[i].y);
              ctx.lineTo(landmarks[j].x, landmarks[j].y);
              ctx.stroke();
            }
          }
        }

        // Draw facial landmark dots
        landmarks.forEach((pt) => {
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, 2.5, 0, 2 * Math.PI);
          
          if (pt.type === 'eye') {
            ctx.fillStyle = '#A78BFA'; // highlighted violet
          } else if (pt.type === 'mouth') {
            ctx.fillStyle = '#D8B4FE'; // lighter lavender
          } else {
            ctx.fillStyle = '#8B5CF6'; // primary ultraviolet
          }
          ctx.fill();
        });

      } else {
        // Audio: Dynamic spectrogram frequency waves
        ctx.strokeStyle = '#8B5CF6';
        ctx.lineWidth = 1.5;
        ctx.beginPath();

        const points = [];
        const baseHeight = height / 2;
        const waveCount = 5;

        // Draw moving multi-frequencies
        for (let x = 0; x < width; x++) {
          let yOffset = 0;
          for (let w = 1; w <= waveCount; w++) {
            const speed = 0.04 * w;
            const freq = 0.015 * w;
            const amp = (w === 2 || w === 4) ? 22 : 12;
            yOffset += Math.sin(x * freq + frame * speed) * amp;
          }

          // Inject sharp artificial noise artifacts during "high-frequency scan" steps
          if (frame % 80 > 40 && x > 280 && x < 350) {
            yOffset += (Math.random() - 0.5) * 18; // Fake high frequency noise
          }

          points.push({ x, y: baseHeight + yOffset });
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.stroke();

        // Color spectrogram base filling gradient (Ultraviolet overlay)
        const audioGrad = ctx.createLinearGradient(0, baseHeight - 60, 0, baseHeight + 60);
        audioGrad.addColorStop(0, 'rgba(139, 92, 246, 0.01)');
        audioGrad.addColorStop(0.5, 'rgba(139, 92, 246, 0.08)');
        audioGrad.addColorStop(1, 'rgba(139, 92, 246, 0.01)');
        ctx.fillStyle = audioGrad;
        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < points.length; i++) {
          ctx.lineTo(points[i].x, points[i].y);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fill();

        // Draw frequency anomaly alert boxes
        if (frame % 80 > 40) {
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.5)';
          ctx.lineWidth = 1;
          ctx.strokeRect(280, baseHeight - 40, 70, 80);
          ctx.fillStyle = 'rgba(239, 68, 68, 0.8)';
          ctx.font = '8px monospace';
          ctx.fillText(`SYNTHETIC ARTIFACT SIGNATURE`, 282, baseHeight - 45);
        }

        // Draw soundwave oscilloscope grid overlays
        ctx.fillStyle = '#8B5CF6';
        ctx.font = '10px monospace';
        ctx.fillText(`AUDIO SPECTRUM SPECTROGRAM SCAN [dB]`, 20, 25);
      }

      animationFrameRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVideo]);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-8">
      {/* Visual Scanning Core Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Visual Canvas Block */}
        <div className="lg:col-span-7 glass-card border-gold-200/50 p-6 overflow-hidden flex flex-col justify-between items-center bg-dark-900 shadow-gold-glow">
          <div className="w-full flex justify-between items-center text-gold-500 font-mono text-[10px] tracking-widest border-b border-gold-950 pb-2 mb-4">
            <span className="flex items-center space-x-1.5">
              <Shield className="h-3.5 w-3.5 animate-spin" />
              <span>SCANNING MATRIX SYSTEM ACTIVE</span>
            </span>
            <span>PROG: {progress}%</span>
          </div>

          <div className="relative border border-gold-500/20 rounded-lg overflow-hidden bg-black flex items-center justify-center">
            <canvas ref={canvasRef} className="block shadow-inner" />
            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-lg" />
          </div>

          <div className="w-full grid grid-cols-3 gap-2 text-center text-dark-300 font-mono text-[9px] mt-4 pt-3 border-t border-gold-950">
            <div>BOUND_CHECK: OK</div>
            <div className="text-gold-500 font-semibold animate-pulse">VECTOR_ALIGNING</div>
            <div>MODEL: DEEP_CLASSIFIER_V2</div>
          </div>
        </div>

        {/* Forensic Execution checklist */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="glass-card border-gold-200/30 p-6 flex-1">
            <h3 className="font-serif text-lg font-bold tracking-wide mb-4 text-gold-600 flex items-center space-x-2">
              <Loader className="h-5 w-5 animate-spin text-gold-500" />
              <span>Real-Time Scanning Operations</span>
            </h3>

            <div className="space-y-4">
              {steps.map((st, idx) => {
                const isActive = idx === currentStep;
                const isCompleted = idx < currentStep;

                return (
                  <div
                    key={idx}
                    className={`flex items-start space-x-3.5 p-2 rounded-xl transition-all duration-300 ${
                      isActive 
                        ? 'bg-gold-50/50 border border-gold-200 shadow-gold-sm translate-x-1' 
                        : 'border border-transparent'
                    }`}
                  >
                    <div className={`mt-0.5 h-4 w-4 rounded-full flex items-center justify-center border font-mono text-[9px] font-bold ${
                      isCompleted 
                        ? 'bg-gold-500 border-gold-500 text-white' 
                        : isActive 
                          ? 'border-gold-500 text-gold-500 animate-ping' 
                          : 'border-dark-200 text-dark-300'
                    }`}>
                      {isCompleted ? "✓" : idx + 1}
                    </div>

                    <div className="flex-1">
                      <h4 className={`text-xs font-bold ${isActive ? 'text-gold-700' : isCompleted ? 'text-dark-400' : 'text-dark-300'}`}>
                        {st.title}
                      </h4>
                      <p className="text-[10px] text-dark-300 mt-0.5">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>

      {/* Forensic Log Terminal */}
      <div className="glass-card border-gold-200/40 p-6 bg-dark-900 shadow-inner">
        <h4 className="font-serif text-xs uppercase tracking-[0.2em] text-gold-500 font-bold mb-3 flex items-center space-x-2">
          <TerminalIcon className="h-4 w-4" />
          <span>DeepGuard Security Operational Logs</span>
        </h4>
        
        <div className="bg-black/80 rounded-xl p-4 font-mono text-[10px] leading-relaxed text-emerald-400 h-44 overflow-y-auto space-y-1.5 shadow-inner border border-gold-950">
          {logs.map((lg, i) => (
            <div key={i} className="flex items-start space-x-1.5">
              <span className="text-gold-600/70 select-none">❯</span>
              <span className={lg.includes('WARN') ? 'text-amber-400 font-semibold' : ''}>{lg}</span>
            </div>
          ))}
          {progress < 100 && (
            <div className="flex items-center space-x-1 animate-pulse text-gold-500">
              <span className="select-none">❯</span>
              <span>Running model classifier tensor convolutions...</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
