import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';

export default function App() {
  return (
    <div id="app-root" className="flex flex-col h-screen w-full bg-[#050505] text-[#00F3FF] overflow-hidden p-8 font-sans">
      {/* Header Section */}
      <header id="app-header" className="flex justify-between items-baseline border-b border-[#00F3FF]/30 pb-4 mb-8">
        <div className="flex flex-col">
          <h1 id="app-title" className="text-7xl font-black uppercase leading-none tracking-tighter italic select-none">
            SNAKE<span className="text-white">//</span>SYNC
          </h1>
          <p id="app-version" className="text-xs tracking-[0.3em] font-mono opacity-60 mt-2">VERSION 4.0.2 // RHYTHM-BASED KINETICS</p>
        </div>
      </header>

      {/* Main Content Area */}
      <main id="app-main" className="flex-1 grid grid-cols-12 gap-8 min-h-0">
        
        {/* Left Column: Playlist */}
        <aside id="playlist-sidebar" className="col-span-3 flex flex-col gap-6 overflow-hidden">
          <div id="neural-playback-card" className="p-4 border border-[#00F3FF]/20 bg-[#00F3FF]/5">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] mb-4 text-white">Neural Playback</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-3 border-l-2 border-[#00F3FF] pl-3 py-1">
                <div className="flex-1">
                  <p className="text-sm font-bold truncate uppercase">Neon Nightshade</p>
                  <p className="text-[10px] opacity-60 font-mono">BITRATE: 320KBPS</p>
                </div>
                <div className="w-2 h-2 bg-[#00F3FF] shadow-[0_0_8px_#00F3FF] animate-pulse"></div>
              </div>
              <div className="flex items-center gap-3 border-l-2 border-transparent pl-3 py-1 opacity-40">
                <div className="flex-1">
                  <p className="text-sm font-bold truncate uppercase">Cybernetic Pulse</p>
                  <p className="text-[10px] font-mono">GEN: AI_FLUX_09</p>
                </div>
              </div>
              <div className="flex items-center gap-3 border-l-2 border-transparent pl-3 py-1 opacity-40">
                <div className="flex-1">
                  <p className="text-sm font-bold truncate uppercase">Static Horizon</p>
                  <p className="text-[10px] font-mono">LEN: 04:12</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col justify-end">
            <div className="text-[10px] uppercase tracking-widest text-white/40 mb-2 font-mono">Signal Strength</div>
            <div id="signal-strength-indicator" className="h-24 flex items-end gap-1">
              <div className="w-full bg-[#00F3FF]/20 h-[60%]"></div>
              <div className="w-full bg-[#00F3FF]/20 h-[85%]"></div>
              <div className="w-full bg-[#00F3FF] h-[100%] shadow-[0_0_15px_#00F3FF]"></div>
              <div className="w-full bg-[#00F3FF]/20 h-[45%]"></div>
              <div className="w-full bg-[#00F3FF]/20 h-[70%]"></div>
              <div className="w-full bg-[#00F3FF]/20 h-[30%]"></div>
            </div>
          </div>
        </aside>

        {/* Center: Game Window */}
        <section id="game-section" className="col-span-6 relative border-x border-[#00F3FF]/10 flex flex-col h-full overflow-hidden">
          <SnakeGame />
        </section>

        {/* Right Column: Stats/Metadata */}
        <aside id="stats-sidebar" className="col-span-3 flex flex-col justify-between overflow-hidden">
          <div className="space-y-8">
            <div id="multiplier-stat-card" className="border-b border-white/10 pb-4">
              <h3 className="text-xs font-bold text-white uppercase mb-2">Multipliers</h3>
              <div className="text-3xl font-mono text-white">x4.2</div>
            </div>
            <div id="difficulty-setting-card" className="border-b border-white/10 pb-4">
              <h3 className="text-xs font-bold text-white uppercase mb-2">Difficulty</h3>
              <div className="text-sm uppercase tracking-widest px-2 py-1 bg-white text-black inline-block font-bold">Expert Mode</div>
            </div>
            <div id="leaderboard-card">
              <h3 className="text-xs font-bold text-white uppercase mb-4 italic">Global Leaderboard</h3>
              <ol id="leaderboard-list" className="text-[11px] font-mono space-y-2 opacity-70">
                <li className="flex justify-between border-b border-white/5 pb-1">
                  <span>01. USER_ALPHA</span>
                  <span>12,004</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-1">
                  <span>02. SYNTH_WAVE</span>
                  <span>11,850</span>
                </li>
                <li className="flex justify-between border-b border-white/5 pb-1 text-[#00F3FF] font-bold">
                  <span>03. YOU</span>
                  <span>00,482</span>
                </li>
              </ol>
            </div>
          </div>
        </aside>
      </main>

      {/* Bottom: Media Controls */}
      <footer id="media-controls-footer" className="border-t border-[#00F3FF]/30 pt-6 mt-4 shrink-0">
        <MusicPlayer />
      </footer>
    </div>
  );
}
