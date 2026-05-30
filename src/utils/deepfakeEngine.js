/**
 * DeepGuard Digital Forensics Simulation Engine
 * Generates detailed forensic reports, anomalies, and animation coordinates for local video/audio scan demos.
 */

// Sample mock databases of deepfake anomalies
const VIDEO_ANOMALIES = [
  {
    time: 2.4,
    label: "Facial Edge Inconsistency",
    severity: "CRITICAL",
    category: "Visual Boundaries",
    description: "Subtle micro-tearing along the left jawline. Typical indicator of auto-encoder face-swapping."
  },
  {
    time: 5.1,
    label: "Unnatural Blinking Coherence",
    severity: "WARNING",
    category: "Biometric Coherence",
    description: "Eye blink duration lasts 0.08 seconds, which violates natural physiological blinking distributions (0.1 - 0.4 seconds)."
  },
  {
    time: 8.7,
    label: "Chromatic Aberration Incoherence",
    severity: "CRITICAL",
    category: "Sensor Noise",
    description: "Mismatch between foreground and background light scatter patterns, indicating two distinct capture sensors."
  },
  {
    time: 12.3,
    label: "Pixel Jittering (Lip Sync)",
    severity: "WARNING",
    category: "Temporal Flow",
    description: "Optical flow analysis detected high-frequency pixel warping surrounding the orbicularis oris muscle during plosive speech."
  }
];

const AUDIO_ANOMALIES = [
  {
    time: 1.8,
    label: "Spectrogram Phase Cutoff",
    severity: "CRITICAL",
    category: "Spectral Anomaly",
    description: "Abrupt high-frequency filter brick-walling at 16kHz, indicating neural audio synthesizers (e.g., Tacotron, WaveNet)."
  },
  {
    time: 4.5,
    label: "Synthetic Inharmonicity",
    severity: "WARNING",
    category: "Harmonic Coherence",
    description: "Abnormal fundamental frequency (F0) harmonics ratio. The speech shows micro-vibrations commonly left by diffusion models."
  },
  {
    time: 9.2,
    label: "Splicing Phase Incoherence",
    severity: "CRITICAL",
    category: "Splicing",
    description: "Phase shift detected at word boundary. Suggests deep voice cloning insertion into an authentic audio stream."
  }
];

/**
 * Returns a forensic deepfake report based on the file characteristics
 */
export function analyzeMedia(file) {
  const isVideo = file.type.startsWith('video') || file.name.endsWith('.mp4') || file.name.endsWith('.mov') || file.name.endsWith('.avi');
  const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
  
  // Deterministic but random-looking score based on name string
  let syntheticScore = 12; // default low score (authentic)
  if (file.name.toLowerCase().includes('fake') || file.name.toLowerCase().includes('synth') || file.name.toLowerCase().includes('deep') || file.name.toLowerCase().includes('test')) {
    // Generate a high synthetic score if it suggests fake media
    syntheticScore = Math.floor(Math.random() * 20) + 75; // 75% to 94%
  } else {
    // Standard file uploads get a random interesting score
    const hash = file.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    syntheticScore = (hash % 65) + 15; // 15% to 80%
  }

  const isSynthetic = syntheticScore > 50;
  const confidenceText = isSynthetic 
    ? (syntheticScore > 75 ? "HIGHLY SYNTHETIC" : "SUSPICIOUS MEDIA") 
    : (syntheticScore < 30 ? "VERIFIED AUTHENTIC" : "MARGINAL AUTHENTICITY");

  // Select anomalies
  let anomalies = [];
  if (isSynthetic) {
    anomalies = isVideo 
      ? [...VIDEO_ANOMALIES].slice(0, Math.floor(Math.random() * 2) + 2) // 2-3 anomalies
      : [...AUDIO_ANOMALIES].slice(0, Math.floor(Math.random() * 2) + 1); // 1-2 anomalies
  } else {
    // Authentic files may have 0 or 1 warnings
    if (Math.random() > 0.6) {
      anomalies = isVideo ? [VIDEO_ANOMALIES[1]] : [AUDIO_ANOMALIES[1]];
    }
  }

  // Generate fake metadata report
  const metadata = {
    fileName: file.name,
    fileSize: `${sizeMb} MB`,
    mimeType: file.type || (isVideo ? "video/mp4" : "audio/wav"),
    duration: isVideo ? "14.2s" : "11.5s",
    resolution: isVideo ? "1920x1080" : "N/A",
    fps: isVideo ? "30 fps" : "N/A",
    audioCodec: isVideo ? "AAC (LC)" : "PCM Mono",
    videoCodec: isVideo ? "h264 (Main)" : "N/A",
    sampleRate: isVideo ? "48000 Hz" : "44100 Hz",
    hash: 'SHA-256: ' + Array.from({length: 8}, () => Math.floor(Math.random()*16).toString(16)).join('').toUpperCase() + '...'
  };

  return {
    id: `RPT-${Math.floor(Math.random() * 900000) + 100000}`,
    timestamp: new Date().toLocaleString(),
    isVideo,
    syntheticScore,
    isSynthetic,
    confidenceText,
    metadata,
    anomalies
  };
}

/**
 * Generates frame coordinates for scanning facial landmarks in videos
 */
export function generateFaceLandmarks(width, height, frame) {
  // Simulates a face moving slightly with breathing and facial points
  const centerX = width / 2 + Math.sin(frame / 10) * 15;
  const centerY = height / 2 + Math.cos(frame / 15) * 8 - 10;
  const radius = Math.min(width, height) * 0.28;

  // Key bounding coordinates
  const bounds = {
    x: centerX - radius,
    y: centerY - radius * 1.1,
    w: radius * 2,
    h: radius * 2.3
  };

  // Facial dots (eyes, nose, mouth, jawline)
  const landmarks = [];
  
  // Jawline
  for (let i = 0; i < 9; i++) {
    const angle = Math.PI - (i * Math.PI / 8);
    landmarks.push({
      x: centerX + Math.cos(angle) * radius * 0.9,
      y: centerY + Math.sin(angle) * radius * 1.1,
      type: 'jaw'
    });
  }

  // Left eye
  const leX = centerX - radius * 0.35;
  const leY = centerY - radius * 0.2;
  landmarks.push({ x: leX, y: leY, type: 'eye' });
  landmarks.push({ x: leX + 10, y: leY - 5, type: 'eye' });
  landmarks.push({ x: leX - 10, y: leY - 5, type: 'eye' });

  // Right eye
  const reX = centerX + radius * 0.35;
  const reY = centerY - radius * 0.2;
  landmarks.push({ x: reX, y: reY, type: 'eye' });
  landmarks.push({ x: reX + 10, y: reY - 5, type: 'eye' });
  landmarks.push({ x: reX - 10, y: reY - 5, type: 'eye' });

  // Nose bridge and tip
  const noseY = centerY + radius * 0.1;
  landmarks.push({ x: centerX, y: centerY - radius * 0.1, type: 'nose' });
  landmarks.push({ x: centerX, y: noseY - 10, type: 'nose' });
  landmarks.push({ x: centerX, y: noseY, type: 'nose' });
  landmarks.push({ x: centerX - 10, y: noseY + 5, type: 'nose' });
  landmarks.push({ x: centerX + 10, y: noseY + 5, type: 'nose' });

  // Mouth outline
  const mouthY = centerY + radius * 0.45;
  const mouthW = radius * 0.3;
  landmarks.push({ x: centerX - mouthW, y: mouthY, type: 'mouth' });
  landmarks.push({ x: centerX + mouthW, y: mouthY, type: 'mouth' });
  landmarks.push({ x: centerX, y: mouthY - 10, type: 'mouth' });
  landmarks.push({ x: centerX, y: mouthY + 10, type: 'mouth' });

  return { bounds, landmarks };
}
