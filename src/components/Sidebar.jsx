import React from 'react';

export default function Sidebar() {
  return (
    <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[#39ff14]/30 p-4 flex flex-col gap-6 shrink-0 relative overflow-hidden">
      
      {/* System Status */}
      <div>
        <h2 className="text-[#39ff14] font-bold mb-2 uppercase tracking-widest border-b border-[#39ff14]/30 pb-1">System Status</h2>
        <ul className="text-xs space-y-2 mt-3 text-[#39ff14]/80">
          <li className="flex justify-between">
            <span>CPU</span> <span>[|||||||---] 72%</span>
          </li>
          <li className="flex justify-between">
            <span>RAM</span> <span>[|||||-----] 4GB/8GB</span>
          </li>
          <li className="flex justify-between">
            <span>NET</span> <span>UPLINK OK</span>
          </li>
          <li className="flex justify-between">
            <span>TMP</span> <span>42°C</span>
          </li>
        </ul>
      </div>

      {/* CodeChef Badge (8-bit style) */}
      <div className="mt-auto">
         <h2 className="text-[#39ff14] font-bold mb-2 uppercase tracking-widest border-b border-[#39ff14]/30 pb-1">Rankings</h2>
         <div className="mt-3 flex items-center gap-3">
           {/* Simple pixel art representation using flex blocks */}
           <div className="grid grid-cols-3 gap-1 w-12 h-12 bg-black border border-[#39ff14]/50 p-1 relative">
              <div className="bg-[#39ff14] shadow-[0_0_5px_#39ff14]"></div>
              <div></div>
              <div className="bg-[#39ff14] shadow-[0_0_5px_#39ff14]"></div>
              
              <div className="col-span-3 h-1 bg-black"></div>

              <div></div>
              <div className="bg-[#39ff14] shadow-[0_0_5px_#39ff14]"></div>
              <div></div>
           </div>
           <div className="text-xs flex flex-col">
             <span className="text-white font-bold tracking-wider">CODECHEF</span>
             <span className="text-[#39ff14] animate-pulse">★★★ 3-STAR</span>
           </div>
         </div>
      </div>
      
      {/* Glitch Overlay for sidebar */}
      <div className="absolute inset-0 pointer-events-none opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSI0IiBmaWxsPSIjZmZmIiAvPgo8cmVjdCB3aWR0aD0iMSIgaGVpZ2h0PSIxIiBmaWxsPSIjMDAwIiAvPgo8L3N2Zz4=')] mix-blend-overlay"></div>
    </div>
  );
}
