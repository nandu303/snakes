import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';

const TRACKS = [
  { id: 1, title: 'Neon Nexus (AI Gen)', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 2, title: 'Cybernetic Serenade', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 3, title: 'Digital Dreamscape', src: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error('Audio play error:', e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [currentTrackIndex, isPlaying]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(e => console.error('Audio play error:', e));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const total = audioRef.current.duration;
      setProgress(total ? (current / total) * 100 : 0);
    }
  };

  const handleTrackEnded = () => {
    nextTrack();
  };

  const currentTrack = TRACKS[currentTrackIndex];

  return (
    <div className="w-full max-w-sm mt-8 p-6 bg-slate-900 border-2 border-cyan-500 rounded-xl shadow-[0_0_20px_rgba(6,182,212,0.4)] text-cyan-50">
      <div className="flex flex-col items-center">
        <h3 className="font-mono text-xs uppercase tracking-widest text-cyan-400 mb-2">Now Playing</h3>
        <p className="text-xl font-bold font-sans tracking-tight mb-4 text-center text-white drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">
          {currentTrack.title}
        </p>

        {/* Progress Bar */}
        <div className="w-full h-1 bg-slate-800 rounded-full mb-6 overflow-hidden">
          <div 
            className="h-full bg-cyan-400 shadow-[0_0_10px_#22d3ee] transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Controls */}
        <div className="flex items-center gap-6 mb-6">
          <button 
            onClick={prevTrack} 
            className="p-2 text-cyan-400 hover:text-white hover:drop-shadow-[0_0_8px_cyan] transition-all"
          >
            <SkipBack size={24} />
          </button>
          
          <button 
            onClick={togglePlay}
            className="p-4 bg-cyan-500 rounded-full text-slate-900 hover:bg-cyan-300 hover:shadow-[0_0_15px_#67e8f9] transition-all"
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} className="translate-x-[2px]" />}
          </button>
          
          <button 
            onClick={nextTrack} 
            className="p-2 text-cyan-400 hover:text-white hover:drop-shadow-[0_0_8px_cyan] transition-all"
          >
            <SkipForward size={24} />
          </button>
        </div>

        {/* Volume */}
        <div className="flex items-center gap-3 w-full px-4">
          <Volume2 size={16} className="text-cyan-600" />
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-cyan-400 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:shadow-[0_0_8px_#22d3ee]"
          />
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.src}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnded}
      />
    </div>
  );
}
