import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';

const STARTUP_LOGS = [
  { text: "> SYSTEM BOOT SEQUENCE INITIATED...", delay: 200, color: "text-[#39ff14] font-bold" },
  { text: "  Loading kernel modules [OK]", delay: 800, color: "text-[#39ff14]/80" },
  { text: "  Mounting virtual filesystems [OK]", delay: 1100, color: "text-[#39ff14]/80" },
  { text: "> DIAGNOSTICS:", delay: 1500, color: "text-neutral-400" },
  { text: "  CPU: Cyber-Neural Processor v9.4", delay: 1700, color: "text-neutral-500" },
  { text: "  RAM: 128TB Quantum Matrix [OK]", delay: 1900, color: "text-neutral-500" },
  { text: "  GPU: Display Array Synaptic Link [OK]", delay: 2100, color: "text-neutral-500" },
  { text: "> ESTABLISHING SECURE CONNECTION...", delay: 2600, color: "text-yellow-400" },
  { text: "  Handshake confirmed. Encryption active.", delay: 3200, color: "text-[#39ff14]/60" },
  { text: "  Bypassing mainframe security... [ACCESS GRANTED]", delay: 3800, color: "text-[#39ff14] font-bold" },
  { text: "> LAUNCHING KAUSHIK OS v1.0.1", delay: 4500, color: "text-black bg-[#39ff14] px-2 inline-block font-bold mt-2" },
  { text: "  Handing over control to user...", delay: 5200, color: "text-neutral-500 mt-2" },
];

export default function StartupSequence({ onComplete }) {
  const [logs, setLogs] = useState([]);
  const [started, setStarted] = useState(false);

  const playBootSound = (ctx) => {
    const playTone = (freq, startTime, duration, type = 'sine', gainVal = 0.15) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + startTime);
      gain.gain.setValueAtTime(gainVal, ctx.currentTime + startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startTime + duration);
      osc.start(ctx.currentTime + startTime);
      osc.stop(ctx.currentTime + startTime + duration);
    };

    playTone(80,   0.0,  0.6,  'sawtooth', 0.1);
    playTone(220,  0.2,  0.15, 'square',   0.1);
    playTone(440,  0.4,  0.15, 'square',   0.1);
    playTone(880,  0.6,  0.15, 'square',   0.08);
    playTone(1760, 0.8,  0.1,  'square',   0.06);
    playTone(440,  1.0,  0.3,  'sine',     0.12);
    playTone(660,  1.3,  0.5,  'sine',     0.1);
    playTone(1200, 2.0,  1.5,  'sine',     0.08);
  };

  const handleBoot = () => {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioContext();
      playBootSound(ctx);
    } catch { /* silent fail — browser may block audio */ }
    setStarted(true);
  };

  useEffect(() => {
    if (!started) return;
    let timeouts = [];

    STARTUP_LOGS.forEach((log) => {
      const timeout = setTimeout(() => {
        setLogs((prev) => [...prev, log]);
      }, log.delay);
      timeouts.push(timeout);
    });

    const finalTimeout = setTimeout(() => {
      if (onComplete) onComplete();
    }, STARTUP_LOGS[STARTUP_LOGS.length - 1].delay + 600);

    timeouts.push(finalTimeout);
    return () => timeouts.forEach(clearTimeout);
  }, [started, onComplete]);

  if (!started) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-6 py-8">
        <div className="text-[#39ff14]/40 text-[10px] tracking-widest uppercase">Kaushik OS v1.0.1</div>
        <button
          onClick={handleBoot}
          className="group relative flex flex-col items-center gap-3 cursor-pointer"
        >
          {/* Power button ring */}
          <div className="w-16 h-16 rounded-full border-2 border-[#39ff14]/50 flex items-center justify-center group-hover:border-[#39ff14] group-hover:shadow-[0_0_20px_rgba(57,255,20,0.5)] transition-all duration-300">
            <svg viewBox="0 0 24 24" className="w-7 h-7 text-[#39ff14]/70 group-hover:text-[#39ff14] transition-colors" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v6M6.8 6.8a8 8 0 1 0 10.4 0"/>
            </svg>
          </div>
          <span className="text-[#39ff14]/60 text-xs tracking-widest group-hover:text-[#39ff14] transition-colors animate-pulse">
            CLICK TO BOOT
          </span>
        </button>
        <div className="text-[#39ff14]/20 text-[9px] tracking-wider">[ SYSTEM STANDBY ]</div>
      </div>
    );
  }


  return (
    <div className="flex flex-col gap-1 w-full font-mono">
      <AnimatePresence>
        {logs.map((log, index) => (
          <div key={index} className={`whitespace-pre-wrap animate-in slide-in-from-left-2 duration-200 ${log.color}`}>
            {log.text}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
