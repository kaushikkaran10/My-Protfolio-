import { useState, useRef } from 'react';
import TerminalWindow from './components/TerminalWindow';
import CommandPrompt from './components/CommandPrompt';
import StartupSequence from './components/StartupSequence';
import GlitchBackground from './components/GlitchBackground';
import CommandLoader from './components/CommandLoader';

const ASCII_HEADER = `
 _____   ____  _____ _______ ______ ____  _      _____  ____  
|  __ \\ / __ \\|  __ \\__   __|  ____/ __ \\| |    |_   _|/ __ \\ 
| |__) | |  | | |__) | | |  | |__ | |  | | |      | | | |  | |
|  ___/| |  | |  _  /  | |  |  __|| |  | | |      | | | |  | |
| |    | |__| | | \\ \\  | |  | |   | |__| | |____ _| |_| |__| |
|_|     \\____/|_|  \\_\\ |_|  |_|    \\____/|______|_____|\\____/ 
                                                              
`;

export default function App() {
  const [history, setHistory] = useState([]);
  const [isBooting, setIsBooting] = useState(true);
  const entryIdRef = useRef(0);

  const handleCommand = (cmd) => {
    const cleanCmd = cmd.toLowerCase().trim();
    let output = "";

    switch (cleanCmd) {
      case 'help':
        output = (
          <div className="flex flex-col gap-3 mt-4 text-xs sm:text-sm">
             <div className="text-[#39ff14]/80 mb-2">Available commands:</div>
             <div className="flex items-start gap-3"><span className="text-yellow-400">▶</span><span className="w-24 text-[#39ff14] font-bold">about_me</span><span className="text-[#39ff14]/60">Learn about my background.</span></div>
             <div className="flex items-start gap-3"><span className="text-yellow-400">▶</span><span className="w-24 text-[#39ff14] font-bold">projects</span><span className="text-[#39ff14]/60">View a selection of my work.</span></div>
             <div className="flex items-start gap-3"><span className="text-yellow-400">▶</span><span className="w-24 text-[#39ff14] font-bold">experience</span><span className="text-[#39ff14]/60">Check my timeline & academic.</span></div>
             <div className="flex items-start gap-3"><span className="text-yellow-400">▶</span><span className="w-24 text-[#39ff14] font-bold">contact</span><span className="text-[#39ff14]/60">Get in touch via social links.</span></div>
             <div className="flex items-start gap-3"><span className="text-yellow-400">▶</span><span className="w-24 text-[#39ff14] font-bold">clear</span><span className="text-[#39ff14]/60">Clear the terminal screen.</span></div>
          </div>
        );
        break;
      case 'about_me':
        output = (
          <div className="mt-2 text-xs sm:text-sm leading-relaxed flex flex-col gap-3">
            <div>
              <span className="text-white font-bold">Hi, I'm Kaushik Karan.</span>
              <span className="text-yellow-400"> &gt; </span>
              <span className="text-[#39ff14]/80">
                I'm a 2nd-year B.Tech Computer Science and Engineering student at{' '}
                <span className="text-[#39ff14] font-semibold">ITER, Siksha 'O' Anusandhan</span>, on a continuous
                journey to master full-stack development and unlock the deep, transformative potential of AI. I thrive
                on taking complex logic — from Python algorithms to AI models — and turning it into seamless,
                user-centric digital experiences.
              </span>
            </div>
            <div>
              <div className="text-[#39ff14] font-bold mb-1">My Tech Stack:</div>
              <div className="text-[#39ff14]/70 flex flex-wrap gap-x-2 gap-y-1">
                {['React.js','Node.js','Express.js','MongoDB','Python','JavaScript','HTML/CSS','REST APIs'].map(tech => (
                  <span key={tech} className="bg-[#39ff14]/10 border border-[#39ff14]/30 px-2 py-0.5 rounded text-[#39ff14]">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        );
        break;
      case 'projects':
        output = (() => {
          const projects = [
            {
              num: '01',
              title: 'Airogya',
              subtitle: 'AI-Driven Healthcare Chatbot',
              desc: 'Engineered a multilingual AI chatbot designed to break down language barriers and make vital medical information instantly accessible.',
            },
            {
              num: '02',
              title: 'Adaptive Decision-Making AI',
              subtitle: 'Reinforcement Learning Model',
              desc: 'Built an intelligent ML agent capable of learning, adapting, and optimizing its choices to make strategic, high-level decisions in dynamic environments.',
            },
            {
              num: '03',
              title: 'Adaptive Epidemic Dynamics',
              subtitle: 'Computational Simulation',
              desc: 'Engineered a mathematical model using Python to simulate and analyze how infectious diseases spread under varying, real-world intervention strategies.',
            },
            {
              num: '04',
              title: 'Bolt Finance',
              subtitle: 'AI-Powered Investment Platform',
              desc: 'Developed a comprehensive tech-driven platform combining smart financial education with AI-powered investment intelligence to help users optimize their financial health.',
            },
          ];
          return (
            <div className="mt-2 flex flex-col gap-4 text-xs sm:text-sm">
              {projects.map(p => (
                <div key={p.num} className="border-l-2 border-[#39ff14]/40 pl-3 flex flex-col gap-0.5">
                  <div className="flex items-baseline gap-2">
                    <span className="text-[#39ff14]/40 font-bold text-[10px]">[{p.num}]</span>
                    <span className="text-[#39ff14] font-bold">{p.title}</span>
                    <span className="text-yellow-400/70 text-[10px]">| {p.subtitle}</span>
                  </div>
                  <p className="text-[#39ff14]/60 leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          );
        })();
        break;
      case 'experience':
        output = (
          <div className="mt-4 text-xs sm:text-sm flex flex-col gap-3">
             <div className="border-l-2 border-[#39ff14]/40 pl-3">
               <div className="text-[#39ff14] font-bold">B.Tech CSE Student</div>
               <div className="text-[#39ff14]/60">ITER, Siksha 'O' Anusandhan</div>
               <div className="text-yellow-400/70 text-[10px] mt-0.5">2024 – Present</div>
             </div>
             <div className="border-l-2 border-[#39ff14]/40 pl-3">
               <div className="text-[#39ff14] font-bold">Web Developer</div>
               <div className="text-[#39ff14]/60">Full-Stack Development</div>
               <div className="text-yellow-400/70 text-[10px] mt-0.5">2025 – Present</div>
             </div>
          </div>
        );
        break;
      case 'contact':
         output = (
          <div className="mt-4 text-xs sm:text-sm flex flex-col gap-3">
             {/* Email */}
             <div className="flex items-center gap-3">
               <svg className="w-4 h-4 text-[#39ff14] shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>
               <a href="mailto:kaushikkaran4545@gmail.com" className="text-white hover:text-[#39ff14] transition-colors">kaushikkaran4545@gmail.com</a>
             </div>
             {/* GitHub */}
             <div className="flex items-center gap-3">
               <svg className="w-4 h-4 text-[#39ff14] shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
               <a href="https://github.com/kaushikkaran10" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#39ff14] transition-colors">github.com/kaushikkaran10</a>
             </div>
             {/* X / Twitter */}
             <div className="flex items-center gap-3">
               <svg className="w-4 h-4 text-[#39ff14] shrink-0" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
               <a href="https://x.com/KaushikKar29097" target="_blank" rel="noopener noreferrer" className="text-white hover:text-[#39ff14] transition-colors">x.com/KaushikKar29097</a>
             </div>
          </div>
        );
        break;
      case 'clear':
        setHistory([]);
        return;
      case '':
        output = null;
        break;
      default:
        output = <div className="mt-2 text-red-400 text-xs sm:text-sm">Command not found: {cmd}. Type 'help' to see available commands.</div>;
    }

    const id = ++entryIdRef.current;
    const isError = cleanCmd !== '' && !['help','about_me','projects','experience','contact','clear'].includes(cleanCmd);
    setHistory((prev) => [...prev, { id, command: cmd, output, isError }]);
  };

  return (
    <div className="min-h-screen text-shadow selection:bg-[#39ff14] selection:text-black relative font-mono overflow-hidden">
      
      {/* Glitch Static Data Background Effect */}
      <GlitchBackground />

      <TerminalWindow>
        <div className="animate-in fade-in duration-700 w-full flex flex-col max-w-full h-full p-6 pr-4">
          
          {isBooting ? (
            <StartupSequence onComplete={() => setIsBooting(false)} />
          ) : (
            <>
              <div className="mb-4 relative">
                <pre className="text-[#39ff14] text-[7px] sm:text-[9px] font-bold leading-tight mb-2 terminal-glow-intense overflow-x-hidden whitespace-pre">
                  {ASCII_HEADER}
                </pre>
                
                <div className="mt-2">
                  <h1 className="text-[#39ff14] text-base sm:text-lg font-bold tracking-tight">
                    Kaushik OS <span className="text-[#39ff14]/50 font-normal text-xs">| v1.0.1</span>
                  </h1>
                </div>

                <div className="mt-4 mb-2">
                   <p className="text-[#39ff14]/50 mb-2 text-xs">Run a command to navigate:</p>
                   <div className="flex flex-col gap-1 text-xs">
                     <div className="flex items-start gap-2"><span className="text-yellow-400">▶</span><span className="w-20 text-[#39ff14] hover:text-white cursor-pointer transition-colors" onClick={() => handleCommand('about_me')}>about_me</span></div>
                     <div className="flex items-start gap-2"><span className="text-yellow-400">▶</span><span className="w-20 text-[#39ff14] hover:text-white cursor-pointer transition-colors" onClick={() => handleCommand('projects')}>projects</span></div>
                     <div className="flex items-start gap-2"><span className="text-yellow-400">▶</span><span className="w-20 text-[#39ff14] hover:text-white cursor-pointer transition-colors" onClick={() => handleCommand('experience')}>experience</span></div>
                     <div className="flex items-start gap-2"><span className="text-yellow-400">▶</span><span className="w-20 text-[#39ff14] hover:text-white cursor-pointer transition-colors" onClick={() => handleCommand('contact')}>contact</span></div>
                     <div className="flex items-start gap-2"><span className="text-yellow-400">▶</span><span className="w-20 text-[#39ff14] hover:text-white cursor-pointer transition-colors" onClick={() => handleCommand('help')}>help</span></div>
                   </div>
                </div>
              </div>
              
              <div className="mt-2 w-full flex-1">
                 <CommandPrompt history={history} onCommand={handleCommand} />
              </div>
            </>
          )}
          
        </div>
      </TerminalWindow>
    </div>
  );
}
