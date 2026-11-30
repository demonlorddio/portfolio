'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { Music2, Volume2, VolumeX, SkipBack, SkipForward, Play, Pause, Repeat, Shuffle } from 'lucide-react';
import AudioVisualizer from './AudioVisualizer';
import { useTheme } from '@/components/providers/ThemeProvider';

// ── Storage key ──────────────────────────────────────────────────────────────
const STORAGE_KEY = 'portfolio-music-tracks';
const TRACKS_UPDATED = 'portfolio-tracks-updated';

interface Track {
  id: string;
  title: string;
  artist: string;
  src: string;
  cover?: string;
}

function loadCustomTracks(): Track[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// ── Component ────────────────────────────────────────────────────────────────
export default function MusicPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [volume, setVolume] = useState(portfolioData.music.volume);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [repeatMode, setRepeatMode] = useState<'off' | 'all' | 'one'>('off');
  const [isShuffled, setIsShuffled] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  // Tracks state — initialised from localStorage or portfolio defaults
  const defaultTracks: Track[] = portfolioData.music.tracks.map((t) => ({
    id: `default-${t.src}`,
    ...t,
  }));
  const [tracks, setTracks] = useState<Track[]>(() => loadCustomTracks() || defaultTracks);
  const currentTrack = tracks[currentTrackIndex];

  // Show player after a brief delay so the entrance animation works
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  // Re-read tracks from localStorage when MusicManager updates them (same tab)
  useEffect(() => {
    const handleTracksUpdated = () => {
      const saved = loadCustomTracks();
      if (saved && saved.length > 0) {
        setTracks(saved.map((t) => ({ ...t, id: t.id || `custom-${t.src}` })));
      } else {
        setTracks(defaultTracks);
      }
    };
    window.addEventListener(TRACKS_UPDATED, handleTracksUpdated);
    return () => window.removeEventListener(TRACKS_UPDATED, handleTracksUpdated);
  }, [defaultTracks]);

  // ── Handlers (defined early so updateMediaSession can reference them) ──
  const togglePlay = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  }, [isPlaying]);

  const handleNext = useCallback(() => {
    if (tracks.length === 0) return;
    if (repeatMode === 'one') {
      audioRef.current?.play().catch(() => {});
      return;
    }
    const nextIndex = isShuffled
      ? Math.floor(Math.random() * tracks.length)
      : (currentTrackIndex + 1) % tracks.length;
    setCurrentTrackIndex(nextIndex);
  }, [currentTrackIndex, tracks.length, repeatMode, isShuffled]);

  const handlePrevious = useCallback(() => {
    if (tracks.length === 0) return;
    if (currentTime > 3) {
      audioRef.current!.currentTime = 0;
    } else {
      const prevIndex = isShuffled
        ? Math.floor(Math.random() * tracks.length)
        : (currentTrackIndex - 1 + tracks.length) % tracks.length;
      setCurrentTrackIndex(prevIndex);
    }
  }, [currentTrackIndex, currentTime, tracks.length, isShuffled]);

  // ── Media Session API — keeps macOS/iOS from hijacking playback to their native player ──
  const updateMediaSession = useCallback(() => {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: currentTrack?.title ?? '',
        artist: currentTrack?.artist ?? '',
        album: 'Portfolio',
        artwork: currentTrack?.cover
          ? [{ src: currentTrack.cover, sizes: '512x512', type: 'image/jpeg' }]
          : [],
      });
      navigator.mediaSession.setActionHandler('play', () => togglePlay());
      navigator.mediaSession.setActionHandler('pause', () => togglePlay());
      navigator.mediaSession.setActionHandler('previoustrack', () => handlePrevious());
      navigator.mediaSession.setActionHandler('nexttrack', () => handleNext());
    } catch {
      // Ignore — browser may not support all features
    }
  }, [currentTrack, togglePlay, handlePrevious, handleNext]);

  // Sync isPlaying UI when media session (macOS lock screen / media keys) controls are used
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const audio = audioRef.current;
    if (!audio) return;

    const onPlay = () => setIsPlaying(true);
    const onPause = () => setIsPlaying(false);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onPause);

    return () => {
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onPause);
    };
  }, []);

  // Initialize audio
  useEffect(() => {
    if (!portfolioData.music.enabled || tracks.length === 0) return;

    audioRef.current = new Audio();
    audioRef.current.volume = volume;
    audioRef.current.preload = 'metadata';

    const audio = audioRef.current;

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
      // Sync media session position state
      if ('mediaSession' in navigator) {
        navigator.mediaSession.setPositionState({
          duration: audio.duration || 0,
          playbackRate: audio.playbackRate,
          position: audio.currentTime,
        });
      }
    };
    const handleLoadedMetadata = () => setDuration(audio.duration);
    const handleEnded = () => handleNext();
    const handleError = () => console.warn('Audio playback failed:', currentTrack?.src);

    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    audio.src = currentTrack.src;
    updateMediaSession();

    if (portfolioData.music.autoPlay) {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => setIsPlaying(true)).catch(() => {});
      }
    }

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
      if ('mediaSession' in navigator) {
        navigator.mediaSession.playbackState = 'none';
      }
    };
  }, []);

  // Load track when index changes
  useEffect(() => {
    if (!audioRef.current || tracks.length === 0) return;
    audioRef.current.src = currentTrack.src;
    audioRef.current.load();
    updateMediaSession();
    if (isPlaying) {
      audioRef.current.play().catch(() => setIsPlaying(false));
    }
  }, [currentTrackIndex, currentTrack?.src]);

  const handleProgressClick = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current || !progressRef.current) return;
    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audioRef.current.currentTime = percent * duration;
  }, [duration]);

  const handleVolumeChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (audioRef.current) audioRef.current.volume = newVolume;
    setIsMuted(newVolume === 0);
  }, []);

  const toggleMute = useCallback(() => {
    if (!audioRef.current) return;
    setIsMuted(!isMuted);
    audioRef.current.muted = !isMuted;
  }, [isMuted]);

  const formatTime = (time: number) => {
    if (isNaN(time)) return '0:00';
    const mins = Math.floor(time / 60);
    const secs = Math.floor(time % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  if (!portfolioData.music.enabled || tracks.length === 0) return null;

  return (
    <>
      <AnimatePresence>
        {isVisible && (
          <motion.div
            className="fixed inset-x-0 bottom-3 sm:bottom-4 z-50 mx-auto w-[94vw] max-w-2xl"
            initial={{ y: 80, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 80, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.45, ease: [0.34, 1.56, 0.64, 1] }}
          >
            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(37,10,18,0.94) 0%, rgba(22,7,11,0.92) 100%)',
                backdropFilter: 'blur(22px)',
                border: '1px solid rgba(255,221,231,0.18)',
                boxShadow: '0 8px 32px rgba(0,0,0,0.55), 0 0 20px rgba(242,24,57,0.12)',
              }}
            >
              {/* ── Top row: album art + info | progress + time | volume ── */}
              <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 sm:py-2.5">
                {/* Album art + track info */}
                <div className="flex items-center gap-2.5 min-w-0 flex-shrink">
                  {currentTrack.cover ? (
                    <img
                      src={currentTrack.cover}
                      alt={currentTrack.title}
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg object-cover flex-shrink-0 shadow-md"
                    />
                  ) : (
                    <div
                      className="w-9 h-9 sm:w-10 sm:h-10 rounded-lg flex items-center justify-center flex-shrink-0 shadow-md"
                      style={{ background: 'linear-gradient(135deg, var(--color-primary), var(--color-accent))' }}
                    >
                      <Music2 className="w-5 h-5" style={{ color: 'var(--color-primary-foreground)' }} />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p
                      className="font-semibold text-sm truncate leading-tight"
                      style={{ color: 'var(--color-foreground)' }}
                    >
                      {currentTrack.title}
                    </p>
                    <p
                      className="text-[11px] truncate leading-tight"
                      style={{ color: 'var(--color-muted-foreground)' }}
                    >
                      {currentTrack.artist}
                    </p>
                  </div>
                </div>

                {/* Progress bar + time */}
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div
                    ref={progressRef}
                    onClick={handleProgressClick}
                    className="w-full h-1.5 rounded-full cursor-pointer relative overflow-hidden group"
                    style={{ background: 'rgba(255,255,255,0.1)' }}
                  >
                    <motion.div
                      className="absolute top-0 left-0 h-full rounded-full"
                      style={{
                        background: theme.id === 'osu'
                          ? 'linear-gradient(90deg, #FFC000, #F21839)'
                          : 'linear-gradient(90deg, var(--color-primary), var(--color-accent))',
                      }}
                      animate={{ width: `${progress}%` }}
                      transition={{ duration: 0.08, ease: 'linear' }}
                    />
                    {/* Hover thumb */}
                    <div
                      className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow"
                      style={{
                        left: `${progress}%`,
                        transform: 'translate(-50%, -50%)',
                        backgroundColor: 'var(--color-primary)',
                        boxShadow: '0 0 6px var(--color-primary)',
                      }}
                    />
                  </div>
                  <div className="flex justify-between items-center px-0.5">
                    <span
                      className="text-[10px] font-mono tabular-nums"
                      style={{ color: 'var(--color-muted-foreground)' }}
                    >
                      {formatTime(currentTime)}
                    </span>
                    <span
                      className="text-[10px] font-mono tabular-nums"
                      style={{ color: 'var(--color-muted-foreground)' }}
                    >
                      {formatTime(duration)}
                    </span>
                  </div>
                </div>

                {/* Volume */}
                <div className="hidden sm:flex items-center gap-1.5 flex-shrink">
                  <button
                    onClick={toggleMute}
                    className="p-1.5 rounded-md hover:bg-white/5 transition-colors"
                    style={{ color: 'var(--color-muted-foreground)' }}
                    aria-label={isMuted ? 'Unmute' : 'Mute'}
                  >
                    {isMuted || volume === 0 ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                  <input
                    type="range"
                    min={0}
                    max={1}
                    step={0.05}
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-16 h-1 rounded-full cursor-pointer accent-none"
                    style={{
                      appearance: 'none',
                      background: `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${isMuted ? 0 : volume * 100}%, rgba(255,255,255,0.15) ${isMuted ? 0 : volume * 100}%, rgba(255,255,255,0.15) 100%)`,
                    }}
                    aria-label="Volume"
                  />
                </div>
              </div>

              {/* ── Bottom row: visualizer (osu) + controls ── */}
              <div className="flex items-center gap-2 px-3 sm:px-4 pb-2 sm:pb-2.5">
                {/* Visualizer — only in osu! theme */}
                {theme.id === 'osu' && (
                  <div className="h-6 flex items-center flex-shrink">
                    <AudioVisualizer audioElement={audioRef.current} />
                  </div>
                )}

                {/* Spacer */}
                <div className="flex-1" />

                {/* Controls */}
                <div className="flex items-center gap-1">
                  <button
                    onClick={() => setRepeatMode(repeatMode === 'off' ? 'all' : repeatMode === 'all' ? 'one' : 'off')}
                    className="p-1.5 rounded-md transition-all relative inline-flex items-center justify-center"
                    style={{
                      color: repeatMode !== 'off' ? 'var(--color-primary)' : 'var(--color-muted-foreground)',
                      backgroundColor: repeatMode !== 'off' ? 'rgba(242,24,57,0.12)' : 'transparent',
                    }}
                    aria-label={`Repeat: ${repeatMode}`}
                  >
                    <Repeat className="w-3.5 h-3.5" />
                    {repeatMode === 'one' && (
                      <span
                        className="absolute -top-0.5 -right-0.5 text-[7px] font-bold"
                        style={{ color: 'var(--color-primary)' }}
                      >
                        1
                      </span>
                    )}
                  </button>

                  <button
                    onClick={handlePrevious}
                    className="p-1.5 rounded-md hover:bg-white/5 transition-colors"
                    style={{ color: 'var(--color-muted-foreground)' }}
                    aria-label="Previous"
                    disabled={tracks.length <= 1}
                  >
                    <SkipBack className="w-4 h-4" />
                  </button>

                  <motion.button
                    onClick={togglePlay}
                    className="p-2 rounded-full transition-all"
                    style={{
                      backgroundColor: 'var(--color-primary)',
                      color: 'var(--color-primary-foreground)',
                      boxShadow: theme.id === 'osu'
                        ? '0 0 14px rgba(242,24,57,0.6)'
                        : '0 2px 8px rgba(0,0,0,0.3)',
                    }}
                    whileHover={{ scale: 1.12 }}
                    whileTap={{ scale: 0.9 }}
                    aria-label={isPlaying ? 'Pause' : 'Play'}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4 ml-0.5" />
                    )}
                  </motion.button>

                  <button
                    onClick={handleNext}
                    className="p-1.5 rounded-md hover:bg-white/5 transition-colors"
                    style={{ color: 'var(--color-muted-foreground)' }}
                    aria-label="Next"
                    disabled={tracks.length <= 1}
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => setIsShuffled(!isShuffled)}
                    className="p-1.5 rounded-md transition-all"
                    style={{
                      color: isShuffled ? 'var(--color-primary)' : 'var(--color-muted-foreground)',
                      backgroundColor: isShuffled ? 'rgba(242,24,57,0.12)' : 'transparent',
                    }}
                    aria-label={isShuffled ? 'Shuffle off' : 'Shuffle on'}
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
