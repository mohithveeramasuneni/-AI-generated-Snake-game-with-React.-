import React, { useState, useRef, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, SkipBack, SkipForward } from 'lucide-react';

const TRACKS = [
  { 
    id: 1, 
    title: 'Neon Nightshade', 
    label: '[AI Gen AI_FLUX_09]',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'
  },
  { 
    id: 2, 
    title: 'Cybernetic Pulse', 
    label: '[AI Gen AI_FLUX_09]',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3'
  },
  { 
    id: 3, 
    title: 'Static Horizon', 
    label: '[AI Gen AI_FLUX_09]',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3'
  },
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIdx, setCurrentTrackIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const currentTrack = TRACKS[currentTrackIdx];

  // Auto-play when track changes if it was already playing
  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => {
          setIsPlaying(false);
        });
      }
    }
  }, [currentTrackIdx]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
      audioRef.current.muted = isMuted;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play().then(() => {
        setIsPlaying(true);
      }).catch(err => {
        console.error("Autoplay prevented:", err);
      });
    }
  };

  const playNext = () => {
    setCurrentTrackIdx((prev) => (prev + 1) % TRACKS.length);
  };

  const playPrev = () => {
    setCurrentTrackIdx((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
  };

  const handleEnded = () => {
    playNext();
  };

  const formatTime = (time: number) => {
    if (isNaN(time)) return "00:00";
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
      setProgress((audioRef.current.currentTime / audioRef.current.duration) * 100);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;
    const bounds = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - bounds.left;
    const percentage = x / bounds.width;
    audioRef.current.currentTime = percentage * audioRef.current.duration;
  };

  return (
    <div id="music-player-container" className="flex items-center justify-between w-full font-sans">
      <audio 
        id="music-audio-element"
        ref={audioRef} 
        src={currentTrack.url} 
        onEnded={handleEnded}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={() => setDuration(audioRef.current?.duration || 0)}
        preload="metadata"
      />
      
      <div id="playback-controls-container" className="flex items-center gap-4">
        <button id="btn-play-prev" onClick={playPrev} className="w-12 h-12 border border-[#00F3FF] flex items-center justify-center hover:bg-[#00F3FF]/20 transition-all focus:outline-none shadow-[0_0_10px_rgba(0,243,255,0.1)] hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] group">
          <SkipBack className="w-5 h-5 text-[#00F3FF] drop-shadow-[0_0_8px_#00F3FF]" />
        </button>
        <button id="btn-toggle-play" onClick={togglePlay} className="w-14 h-14 bg-transparent border-2 border-[#00F3FF] flex items-center justify-center shadow-[0_0_20px_rgba(0,243,255,0.3)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] transition-all active:scale-95 focus:outline-none hover:bg-[#00F3FF]/10 group">
          {isPlaying ? (
             <Pause className="w-6 h-6 text-[#00F3FF] drop-shadow-[0_0_12px_#00F3FF]" />
          ) : (
             <Play className="w-6 h-6 text-[#00F3FF] ml-1 drop-shadow-[0_0_12px_#00F3FF]" />
          )}
        </button>
        <button id="btn-play-next" onClick={playNext} className="w-12 h-12 border border-[#00F3FF] flex items-center justify-center hover:bg-[#00F3FF]/20 transition-all focus:outline-none shadow-[0_0_10px_rgba(0,243,255,0.1)] hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] group">
          <SkipForward className="w-5 h-5 text-[#00F3FF] drop-shadow-[0_0_8px_#00F3FF]" />
        </button>
      </div>

      <div id="track-timeline-container" className="flex-1 px-12">
        <div id="track-info-labels" className="flex justify-between text-[10px] mb-2 font-mono uppercase tracking-widest text-[#00F3FF]">
          <span id="track-current-time">{formatTime(currentTime)}</span>
          <span id="track-title" className="truncate mx-4">{currentTrack.title} - <span className="opacity-70">{currentTrack.label}</span></span>
          <span id="track-duration">{formatTime(duration)}</span>
        </div>
        <div id="track-progress-bar" className="h-1 bg-white/10 w-full relative cursor-pointer" onClick={handleSeek}>
          <div id="track-progress-fill" className="absolute left-0 top-0 h-full bg-[#00F3FF]" style={{ width: `${progress}%` }}></div>
          <div id="track-progress-handle" className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[#00F3FF] rounded-full shadow-[0_0_10px_#00F3FF]" style={{ left: `calc(${progress}% - 6px)` }}></div>
        </div>
      </div>

      <div id="volume-controls-container" className="flex items-center gap-6">
        <div id="audio-fidelity-info" className="flex flex-col items-end">
          <span className="text-[9px] uppercase tracking-widest text-white/40 font-mono">Audio Fidelity</span>
          <span className="text-sm font-bold text-white">HQ_LOSSY</span>
        </div>
        <button 
           id="btn-toggle-mute"
           onClick={() => setIsMuted(!isMuted)}
           className="w-12 h-12 border border-[#00F3FF]/50 rounded-full flex items-center justify-center hover:border-[#00F3FF] hover:bg-[#00F3FF]/10 shadow-[0_0_10px_rgba(0,243,255,0.1)] hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all focus:outline-none text-[#00F3FF]"
        >
          {isMuted || volume === 0 ? <VolumeX className="w-5 h-5 drop-shadow-[0_0_5px_#00F3FF]" /> : <Volume2 className="w-5 h-5 drop-shadow-[0_0_5px_#00F3FF]" />}
        </button>
      </div>
    </div>
  );
};
