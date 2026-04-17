/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MusicPlayer } from './components/MusicPlayer';
import { SnakeGame } from './components/SnakeGame';
import { Gamepad2 } from 'lucide-react';

export default function App() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8 px-4 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-cyan-900/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-pink-900/10 blur-[100px] rounded-full pointer-events-none" />
      
      <header className="mb-8 z-10 flex flex-col items-center">
        <div className="flex items-center gap-3 mb-2">
          <Gamepad2 size={32} className="text-[#ff00ff] drop-shadow-[0_0_10px_#ff00ff]" />
          <h1 className="text-4xl md:text-5xl font-black italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#00ffff] to-[#ff00ff] drop-shadow-[0_0_10px_rgba(255,0,255,0.5)] uppercase">
            Neon Nexus Array
          </h1>
        </div>
        <p className="text-cyan-400 font-mono text-sm tracking-widest uppercase opacity-80 decoration-slate-900">
          Neural Pathway Initialized
        </p>
      </header>

      <main className="z-10 flex flex-col xl:flex-row items-center xl:items-start gap-12 w-full max-w-6xl justify-center">
        {/* Left/Top: Game Area */}
        <section className="flex flex-col items-center">
          <SnakeGame />
        </section>

        {/* Right/Bottom: Music Player */}
        <aside className="flex flex-col items-center xl:mt-16 w-full max-w-sm">
          <MusicPlayer />
        </aside>
      </main>
      
      {/* Scanline overlay for retro CRT effect */}
      <div className="pointer-events-none fixed inset-0 opacity-[0.03] bg-[linear-gradient(transparent_50%,rgba(0,0,0,1)_50%)] bg-[length:100%_4px] z-50"></div>
    </div>
  );
}
