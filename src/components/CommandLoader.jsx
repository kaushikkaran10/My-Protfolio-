import { useState, useEffect } from 'react';

const LOAD_STAGES = [
  { text: '> Initializing quantum data pipeline...', delay: 0,    color: 'text-yellow-400' },
  { text: '  pkg: data-core@3.14.1         [FETCHING]', delay: 200,  color: 'text-[#39ff14]/60' },
  { text: '  pkg: neural-matrix@9.0.2      [FETCHING]', delay: 420,  color: 'text-[#39ff14]/60' },
  { text: '  pkg: crypto-stream@7.7.7      [FETCHING]', delay: 640,  color: 'text-[#39ff14]/60' },
  { text: '  pkg: data-core@3.14.1         [INSTALLED ✓]', delay: 820,  color: 'text-[#39ff14]/80' },
  { text: '  pkg: neural-matrix@9.0.2      [INSTALLED ✓]', delay: 1000, color: 'text-[#39ff14]/80' },
  { text: '  pkg: crypto-stream@7.7.7      [INSTALLED ✓]', delay: 1180, color: 'text-[#39ff14]/80' },
  { text: '> Compiling response matrix...', delay: 1380, color: 'text-yellow-400' },
  { text: '  Encrypting data payload...    [OK]', delay: 1600, color: 'text-[#39ff14]/60' },
  { text: '  Verifying data integrity...   [OK]', delay: 1820, color: 'text-[#39ff14]/60' },
  { text: '  Building output structure...  [OK]', delay: 2050, color: 'text-[#39ff14]/60' },
  { text: '> ACCESS GRANTED. Output ready.', delay: 2300, color: 'text-[#39ff14] font-bold' },
];

const PROGRESS_STEPS = [0, 8, 17, 25, 42, 58, 75, 83, 91, 96, 100];

export default function CommandLoader({ onComplete }) {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timeouts = [];

    // Animate lines
    LOAD_STAGES.forEach((stage) => {
      const t = setTimeout(() => {
        setLines((prev) => [...prev, { text: stage.text, color: stage.color }]);
      }, stage.delay);
      timeouts.push(t);
    });

    // Animate progress bar in steps
    PROGRESS_STEPS.forEach((val, i) => {
      const t = setTimeout(() => setProgress(val), i * 230);
      timeouts.push(t);
    });

    // Finish
    const lastDelay = LOAD_STAGES[LOAD_STAGES.length - 1].delay;
    const finish = setTimeout(() => {
      setDone(true);
      onComplete?.();
    }, lastDelay + 350);
    timeouts.push(finish);

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="flex flex-col gap-0.5 text-[10px] sm:text-xs font-mono mt-1 ml-2">
      {/* Progress bar */}
      <div className="flex items-center gap-2 mb-1">
        <span className="text-[#39ff14]/40">LOADING</span>
        <div className="flex-1 h-1.5 bg-[#39ff14]/10 rounded-full overflow-hidden max-w-[140px]">
          <div
            className="h-full bg-[#39ff14] rounded-full transition-all duration-200 ease-out"
            style={{ width: `${progress}%`, boxShadow: '0 0 6px rgba(57,255,20,0.8)' }}
          />
        </div>
        <span className="text-[#39ff14]/50 tabular-nums w-8">{progress}%</span>
      </div>

      {/* Log lines */}
      {lines.map((line, i) => (
        <div
          key={i}
          className={`animate-in slide-in-from-left-3 duration-200 whitespace-pre-wrap break-words ${line.color}`}
        >
          {line.text}
        </div>
      ))}

      {/* Blinking cursor while loading */}
      {!done && (
        <div className="flex items-center gap-1 mt-1">
          <span className="text-[#39ff14]/40 text-[10px]">processing</span>
          <span className="inline-block w-2 h-3.5 bg-[#39ff14]/60 cursor-blink" />
        </div>
      )}
    </div>
  );
}
