import { useState, useEffect, useRef } from 'react';
import { styled, useTheme } from '@mui/material/styles';
import { Box, IconButton, Typography } from '@mui/material';
import {Icon } from '@iconify/react'
import ReactPlayer from 'react-player';
import { AnimatePresence, motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import MoodSelection from './MoodSelection';
import { PixelCard} from './components/ui/PixelCard';
import {Visualizer} from './components/ui/Visualizer';
import { PixelButton } from './components/ui/PixelButton';
import { loFi, hipHop, afrobeats, rnb } from 'src/data/songData'; // Import your song data as needed
import {
  Play,
  Pause,
  SkipForward,
  SkipBack,
  Settings2,
  Minus,
  Maximize2,
  Volume2,
  VolumeX,
  Radio,
  Music,
} from "lucide-react";

const Widget = styled('div')(({ theme }) => ({
  padding: 16,
  borderRadius: 16,
  width: 450,
  maxWidth: '100%',
  margin: 'auto',
  position: 'relative',
  zIndex: 1,
  backgroundColor: 'var(--background-primary)',
  color: 'var(--text-base)',
  backdropFilter: 'blur(40px)',
  boxShadow: theme.shadows[3],
  perspective: 1000,
}));

const TinyText = styled(Typography)({
  fontSize: '0.75rem',
  opacity: 0.38,
  fontWeight: 500,
  letterSpacing: 0.2,
});


export default function MusicSlider() {
  const theme = useTheme();
  const [mood, setMood] = useState('lofi');
  const [volume, setVolume] = useState(0.5);
  const [flipped, setFlipped] = useState(false);
  const [minimized, setMinimized] = useState(false);
  const [selectedMood, setSelectedMood] = useState('lofi');
  const currentPlaylist = loFi; 
  const [isLoading, setIsLoading] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [songs, setSongs] = useState(currentPlaylist);
  const [isMuted, setIsMuted] = useState(false);
  const [mode, setMode] = useState("full");
  const [side, setSide] = useState("front");
  const [playedSeconds, setPlayedSeconds] = useState(0);
  const [duration, setDuration] = useState(0);
 

  const handleMinimize = () => {
    setMinimized(!minimized);
  };



  const playerRef = useRef(null);

  const currentSong = songs[currentSongIndex];

  useEffect(() => {
    setCurrentSongIndex(0);
    setIsPlaying(false);
    setIsLoading(false);
  }, [mood]);

  const handlePlayPause = () => setIsPlaying(!isPlaying);

  const handleNext = () => {
    if (songs.length === 0) return;
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
  };

  const handlePrev = () => {
    if (songs.length === 0) return;
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
  };

  const handleProgress = (state) => {
    setPlayedSeconds(state.playedSeconds);
  };

  const handleDuration = (dur) => {
    setDuration(dur);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  if (!isLoading && songs.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 relative">
        <div className="absolute inset-0 pointer-events-none z-50 crt-overlay opacity-50" />
        <PixelCard className="text-center max-w-md w-full">
          <h2 className="text-xl font-pixel text-primary mb-4" data-testid="text-no-signal">
            NO SIGNAL
          </h2>
          <p className="font-retro text-lg mb-6">No tapes found for mood: {mood}</p>
          <PixelButton onClick={() => setMood("lofi")} data-testid="button-return-base">
            RETURN TO BASE
          </PixelButton>
        </PixelCard>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background text-foreground overflow-hidden relative">
      <div className="absolute inset-0 pointer-events-none z-50 crt-overlay opacity-30 mix-blend-overlay" />

      <div className="absolute top-10 left-10 text-primary/20 font-pixel text-9xl select-none -z-10 animate-pulse">
        MUSIC
      </div>
      <div className="absolute bottom-10 right-10 text-secondary/20 font-pixel text-9xl select-none -z-10 animate-pulse delay-700">
        PLAYER
      </div>

      <AnimatePresence mode="wait">
        {mode === "full" ? (
          <motion.div
            key="full-player"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="w-full max-w-md perspective-1000"
          >
            <motion.div
              animate={{ rotateY: side === "front" ? 0 : 180 }}
              transition={{ duration: 0.6, type: "spring", stiffness: 60 }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full"
            >
              {/* FRONT SIDE - PLAYER */}
              <div
                className="backface-hidden w-full relative z-10"
                style={{ backfaceVisibility: "hidden" }}
              >
                <PixelCard
                  variant="secondary"
                  className="bg-black border-secondary shadow-[8px_8px_0px_0px_rgba(34,211,238,0.2)]"
                >
                  <div className="flex justify-between items-center mb-6 border-b-2 border-secondary/20 pb-2">
                    <div className="flex items-center gap-2">
                      <Radio className="w-4 h-4 animate-pulse text-primary" />
                      <span className="font-pixel text-xs text-primary" data-testid="text-live-broadcast">
                        LIVE BROADCAST
                      </span>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => setSide("back")}
                        className="p-1 hover:text-primary transition-colors"
                        title="Moods"
                        data-testid="button-flip-moods"
                      >
                        <Settings2 className="w-5 h-5" />
                      </button>
                      <button
                        onClick={() => setMode("mini")}
                        className="p-1 hover:text-primary transition-colors"
                        title="Minimize"
                        data-testid="button-minimize"
                      >
                        <Minus className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  <div className="bg-black border-4 border-white/10 p-4 mb-6 relative overflow-hidden rounded-sm">
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/10 to-transparent pointer-events-none z-10" />

                    <div className="relative z-0 h-48 flex items-center justify-center bg-zinc-900 mb-4">
                      <div className="hidden">
                        <ReactPlayer
                          ref={playerRef}
                          url={
                            currentSong
                              ? `https://www.youtube.com/watch?v=${currentSong.youtubeId}`
                              : ""
                          }
                          playing={isPlaying}
                          volume={isMuted ? 0 : volume}
                          onProgress={handleProgress}
                          onDuration={handleDuration}
                          onEnded={handleNext}
                          width="0"
                          height="0"
                        />
                      </div>

                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        {currentSong?.coverUrl ? (
                          <div className="absolute inset-0 opacity-40 grayscale contrast-125">
                            <img
                              src={currentSong.coverUrl}
                              alt="Cover"
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : null}

                        <div className="z-10 w-full px-8">
                          <Visualizer isPlaying={isPlaying} color="var(--primary)" />
                        </div>
                      </div>
                    </div>

                    <div
                      className="font-retro text-xl text-center text-secondary tracking-widest uppercase truncate pixel-text-shadow"
                      data-testid="text-song-title"
                    >
                      {currentSong ? currentSong.title : "INSERT TAPE"}
                    </div>
                    <div
                      className="font-pixel text-[10px] text-center text-zinc-500 mt-1 uppercase"
                      data-testid="text-song-artist"
                    >
                      {currentSong ? currentSong.artist : "..."}
                    </div>
                  </div>

                  <div className="mb-6 px-1">
                    <div className="flex justify-between gap-2 text-[10px] font-pixel text-zinc-500 mb-1">
                      <span data-testid="text-played-time">{formatTime(playedSeconds)}</span>
                      <span data-testid="text-duration">{formatTime(duration)}</span>
                    </div>
                    <div className="w-full h-3 bg-zinc-900 border border-zinc-700 relative">
                      <motion.div
                        className="h-full bg-primary"
                        style={{
                          width: `${duration ? (playedSeconds / duration) * 100 : 0}%`,
                        }}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 items-center mb-6">
                    <PixelButton
                      variant="ghost"
                      onClick={handlePrev}
                      className="flex justify-center"
                      data-testid="button-prev"
                    >
                      <SkipBack className="w-6 h-6" />
                    </PixelButton>

                    <PixelButton
                      variant="primary"
                      onClick={handlePlayPause}
                      className="h-16 w-full flex items-center justify-center text-xl shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]"
                      data-testid="button-play-pause"
                    >
                      {isPlaying ? (
                        <Pause fill="currentColor" />
                      ) : (
                        <Play fill="currentColor" />
                      )}
                    </PixelButton>

                    <PixelButton
                      variant="ghost"
                      onClick={handleNext}
                      className="flex justify-center"
                      data-testid="button-next"
                    >
                      <SkipForward className="w-6 h-6" />
                    </PixelButton>
                  </div>

                  <div className="flex items-center gap-3 px-4">
                    <button onClick={() => setIsMuted(!isMuted)} data-testid="button-mute">
                      {isMuted ? (
                        <VolumeX className="w-4 h-4" />
                      ) : (
                        <Volume2 className="w-4 h-4" />
                      )}
                    </button>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.01}
                      value={volume}
                      onChange={(e) => {
                        setVolume(parseFloat(e.target.value));
                        setIsMuted(false);
                      }}
                      className="w-full h-2 bg-zinc-800 accent-primary appearance-none cursor-pointer"
                      data-testid="input-volume"
                    />
                  </div>
                </PixelCard>
              </div>

              {/* BACK SIDE - MOOD SELECTOR */}
              <div
                className="absolute top-0 left-0 w-full h-full backface-hidden"
                style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
              >
                <PixelCard
                  variant="primary"
                  className="bg-black h-full border-primary shadow-[8px_8px_0px_0px_rgba(236,72,153,0.2)]"
                >
                  <div className="flex justify-between items-center mb-8 border-b-2 border-primary/20 pb-2">
                    <div className="flex items-center gap-2">
                      <Music className="w-4 h-4 text-primary" />
                      <span className="font-pixel text-xs text-primary">SELECT TAPE</span>
                    </div>
                    <button
                      onClick={() => setSide("front")}
                      className="p-1 hover:text-primary transition-colors font-pixel text-[10px]"
                      data-testid="button-flip-back"
                    >
                      [BACK]
                    </button>
                  </div>

                  <div className="space-y-4">
                    {["lofi", "hiphop", "afrobeats", "rnb"].map((m) => (
                      <PixelButton
                        key={m}
                        variant={mood === m ? "primary" : "ghost"}
                        onClick={() => {
                          setMood(m);
                          setSide("front");
                        }}
                        className={cn(
                          "w-full text-left justify-start uppercase h-14",
                          mood === m ? "border-primary" : "border-zinc-800"
                        )}
                        data-testid={`button-mood-${m}`}
                      >
                        {m} RADIO
                      </PixelButton>
                    ))}
                  </div>

                  <div className="mt-8 p-4 bg-primary/5 border border-primary/20 text-center">
                    <p className="font-retro text-lg text-primary/80" data-testid="text-track-count">
                      CURRENT: {songs.length} TRACKS
                    </p>
                  </div>
                </PixelCard>
              </div>
            </motion.div>
          </motion.div>
        ) : (
          /* MINI PLAYER MODE */
          <motion.div
            key="mini-player"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-full max-w-sm z-40"
          >
            <PixelCard
              variant="accent"
              className="bg-black py-3 px-4 flex items-center justify-between gap-4 shadow-[4px_4px_0px_0px_rgba(250,204,21,0.2)]"
            >
              <div className="flex items-center gap-4 flex-1 min-w-0">
                <div
                  className={`w-2 h-2 rounded-full ${isPlaying ? "bg-accent animate-pulse" : "bg-zinc-700"}`}
                />
                <div className="flex flex-col min-w-0">
                  <span
                    className="font-pixel text-[10px] text-accent truncate"
                    data-testid="text-mini-title"
                  >
                    {currentSong ? currentSong.title : "PAUSED"}
                  </span>
                  <span className="font-retro text-sm text-zinc-400 truncate">
                    {currentSong ? currentSong.artist : "..."}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3 pl-4 border-l border-zinc-800 ml-4">
                <button
                  onClick={handlePlayPause}
                  className="hover:text-accent transition-colors"
                  data-testid="button-mini-play"
                >
                  {isPlaying ? (
                    <Pause className="w-5 h-5" />
                  ) : (
                    <Play className="w-5 h-5" />
                  )}
                </button>
                <button
                  onClick={handleNext}
                  className="hover:text-accent transition-colors"
                  data-testid="button-mini-next"
                >
                  <SkipForward className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setMode("full")}
                  className="hover:text-accent transition-colors ml-2"
                  data-testid="button-maximize"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </PixelCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
