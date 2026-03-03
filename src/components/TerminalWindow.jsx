import React from 'react';

// Apple Logo SVG (Simplified Apple shape)
const AppleIcon = () => (
  <svg 
    viewBox="0 0 1024 1024" 
    className="w-5 h-5 fill-neutral-300 drop-shadow-[0_1px_1px_rgba(255,255,255,0.2)]"
    version="1.1" 
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M512 0c-44 0-96 24-124 58-26 31-41 77-33 118 47 3 94-22 121-55 24-30 42-73 36-121z m-163 194c-83-2-159 47-203 125-90 156-23 388 64 514 43 62 94 130 161 128 65-2 88-42 165-42 76 0 96 40 164 42 70 2 113-60 154-120 48-70 68-138 70-143-2-2-132-51-134-203-2-127 104-187 109-190-60-88-154-99-192-101-82-8-161 48-204 48-42 0-108-56-155-58z" />
  </svg>
);

export default function TerminalWindow({ children }) {
  return (
    <div className="w-full max-w-4xl mx-auto h-[95vh] flex flex-col items-center justify-center p-4 relative z-10 transition-all duration-500">
      
      {/* The Macintosh Outer Casing */}
      <div className="mac-casing w-full max-w-[700px] aspect-[3/4] flex flex-col p-6 sm:p-10 pb-8 relative shadow-2xl transition-all duration-500 min-h-0 max-h-full">
        
        {/* Inner Dark Bezel Area */}
        <div className="mac-bezel w-full flex-1 flex flex-col p-4 sm:p-8 relative min-h-0">
          
          {/* The Actual Glass Screen */}
          <div className="mac-screen flex-1 relative animate-in zoom-in-95 duration-1000 min-h-0 flex flex-col">
             {/* CRT Scanline Overlay - Fixed positioning so it doesn't scroll with content */}
             <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(57,255,20,0.05)_0%,transparent_100%)] z-10 mix-blend-screen"></div>
             
             {/* Scrolling Sweep Line effect */}
             <div className="crt-sweep-line"></div>
             
             {/* Content Container - flex-1 fills screen, bg matches screen color so bottom gap is invisible */}
             <div className="flex-1 overflow-y-auto overflow-x-hidden terminal-glow text-sm leading-relaxed flex flex-col min-h-0 bg-[#030803]">
               {children}
             </div>
          </div>
          
        </div>
        
        {/* Bottom Casing Details (Drive & Logo) */}
        <div className="h-24 sm:h-32 w-full mt-4 flex items-end justify-between px-2 sm:px-4 shrink-0">
          
          {/* Rainbow/Apple Logo Area */}
          <div className="flex flex-col items-center mb-6 relative group">
             <AppleIcon />
             <div className="h-1 w-6 bg-neutral-800 rounded mt-1 shadow-[inset_0_1px_1px_rgba(0,0,0,0.8),0_1px_0_rgba(255,255,255,0.1)]"></div>
          </div>

          {/* Floppy Disk Drive */}
          <div className="flex items-center gap-2 mb-6 pointer-events-none">
            {/* Drive Slot */}
            <div className="floppy-drive w-24 sm:w-32 h-2 sm:h-3 relative rounded-sm flex items-center justify-end pr-1">
               {/* Read/Write Indent */}
               <div className="h-[2px] w-6 bg-black shadow-[inset_0_1px_2px_rgba(0,0,0,1)] rounded-sm"></div>
            </div>
            {/* Small Eject Hole */}
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-black shadow-[inset_0_1px_2px_rgba(0,0,0,1),0_1px_0_rgba(255,255,255,0.1)] align-bottom mb-[-2px]"></div>
          </div>

        </div>

        {/* Casing Vent Grooves (Left side) */}
        <div className="absolute left-[-2px] bottom-16 h-24 w-4 overflow-hidden hidden sm:flex flex-col gap-1 py-2 opacity-30">
           {[...Array(8)].map((_, i) => (
             <div key={i} className="w-full h-1 bg-black shadow-[0_1px_0_rgba(255,255,255,0.2)] rounded-r-md"></div>
           ))}
        </div>
        
      </div>

    </div>
  );
}
