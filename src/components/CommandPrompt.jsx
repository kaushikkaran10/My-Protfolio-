import { useState, useRef, useEffect, useCallback } from 'react';
import CommandLoader from './CommandLoader';

export default function CommandPrompt({ history, onCommand }) {
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(true);
  // Use a Set of entry IDs (not array indexes) to avoid stale state after `clear`
  const [loadedIds, setLoadedIds] = useState(new Set());
  const inputRef = useRef(null);
  const bottomRef = useRef(null);

  // Auto-focus input on click anywhere in the terminal area
  useEffect(() => {
    const handleGlobalClick = (e) => {
      // Don't interfere if clicking interactive elements
      if (e.target.tagName === 'A' || e.target.tagName === 'BUTTON') return;
      inputRef.current?.focus();
    };
    document.addEventListener('click', handleGlobalClick);
    return () => document.removeEventListener('click', handleGlobalClick);
  }, []);

  // Derive active set: only keep IDs that exist in the current history
  // (handles the `clear` command resetting history without calling setState in an effect)
  const activeHistoryIds = new Set(history.map(item => item.id));
  const visibleLoadedIds = new Set([...loadedIds].filter(id => activeHistoryIds.has(id)));

  // Scroll to bottom only when a new command is added (not mid-animation)
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history.length]);

  const handleLoaded = useCallback((id) => {
    setLoadedIds((prev) => new Set([...prev, id]));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (trimmed) {
      onCommand(trimmed);
      setInput('');
    }
  };

  return (
    <div className="flex flex-col gap-4 font-mono">
      {history.map((item) => (
        <div key={item.id} className="flex flex-col gap-1 w-full animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex items-start gap-2 text-neutral-300">
            <span className="text-[#39ff14] shrink-0 font-bold">kaushik@portfolio:~$</span>
            <span className="break-all text-white font-bold">{item.command}</span>
          </div>

          {/* Skip loader for error entries — show instantly */}
          {item.isError || visibleLoadedIds.has(item.id) ? (
            <div className="whitespace-pre-wrap ml-2 animate-in fade-in duration-300">
              {item.output}
            </div>
          ) : (
            <CommandLoader onComplete={() => handleLoaded(item.id)} />
          )}
        </div>
      ))}

      <form onSubmit={handleSubmit} className="flex items-center gap-2 relative mt-2">
        <span className="text-[#39ff14] shrink-0 font-bold">kaushik@portfolio:~$</span>

        <div className="relative flex-1 flex items-center h-6">
          <span className="absolute text-white whitespace-pre pointer-events-none font-bold">
            {input}
            {isFocused && <span className="inline-block w-2.5 h-5 bg-[#39ff14] ml-0.5 align-middle cursor-blink" />}
          </span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full bg-transparent outline-none border-none text-transparent caret-transparent focus:ring-0 z-10"
            autoFocus
            spellCheck="false"
            autoComplete="off"
          />
        </div>
      </form>
      {/* Invisible zero-height scroll anchor — no visible black block */}
      <div ref={bottomRef} />
    </div>
  );
}


