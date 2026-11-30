'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Music,
  Plus,
  Trash2,
  GripVertical,
  Upload,
  Link2,
  Check,
  AlertCircle,
} from 'lucide-react';
import { useTheme } from '@/components/providers/ThemeProvider';

// ── Types ────────────────────────────────────────────────────────────────────
interface Track {
  id: string;
  title: string;
  artist: string;
  src: string; // base64 data URL (file) or plain URL
  cover?: string;
}

interface MusicManagerProps {
  isOpen: boolean;
  onClose: () => void;
  onTracksChange?: (tracks: Track[]) => void;
}

const STORAGE_KEY = 'portfolio-music-tracks';

// ── Helpers ──────────────────────────────────────────────────────────────────
function loadTracks(): Track[] | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

const TRACKS_UPDATED = 'portfolio-tracks-updated';

function saveTracks(tracks: Track[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tracks));
    window.dispatchEvent(new Event(TRACKS_UPDATED));
  } catch {
    // localStorage full
  }
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
}

// ── Component ────────────────────────────────────────────────────────────────
export default function MusicManager({ isOpen, onClose, onTracksChange }: MusicManagerProps) {
  const { theme } = useTheme();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [draggedIdx, setDraggedIdx] = useState<number | null>(null);
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'url' | 'file'>('url');
  const [urlInput, setUrlInput] = useState('');
  const [fileTitle, setFileTitle] = useState('');
  const [fileArtist, setFileArtist] = useState('');
  const [fileCover, setFileCover] = useState<File | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);

  // Load saved tracks on mount
  useEffect(() => {
    const saved = loadTracks();
    if (saved) setTracks(saved);
  }, []);

  // Persist + notify parent whenever tracks change
  useEffect(() => {
    if (tracks.length > 0) {
      saveTracks(tracks);
      onTracksChange?.(tracks);
    }
  }, [tracks, onTracksChange]);

  const showError = useCallback((msg: string) => {
    setError(msg);
    setTimeout(() => setError(null), 3500);
  }, []);

  const showSuccess = useCallback(() => {
    setSuccess(true);
    setTimeout(() => setSuccess(false), 2000);
  }, []);

  // ── Drag handlers ──────────────────────────────────────────────────────────
  const handleDragStart = (idx: number) => {
    setDraggedIdx(idx);
  };

  const handleDragOver = (e: React.DragEvent, idx: number) => {
    e.preventDefault();
    if (draggedIdx === null || draggedIdx === idx) return;
    setDragOverIdx(idx);
  };

  const handleDragEnd = () => {
    if (draggedIdx === null || dragOverIdx === null || draggedIdx === dragOverIdx) {
      setDraggedIdx(null);
      setDragOverIdx(null);
      return;
    }
    setTracks((prev) => {
      const next = [...prev];
      const [moved] = next.splice(draggedIdx, 1);
      next.splice(dragOverIdx, 0, moved);
      return next;
    });
    setDraggedIdx(null);
    setDragOverIdx(null);
  };

  // ── Add by URL ─────────────────────────────────────────────────────────────
  const addByUrl = useCallback(() => {
    const trimmed = urlInput.trim();
    if (!trimmed) { showError('Please enter a music URL'); return; }
    if (!trimmed.startsWith('http')) { showError('URL must start with http:// or https://'); return; }

    const autoTitle = trimmed.split('/').pop()?.replace(/\.[^/.]+$/, '') || 'Unknown Track';
    const newTrack: Track = {
      id: generateId(),
      title: autoTitle,
      artist: 'Unknown Artist',
      src: trimmed,
    };
    setTracks((prev) => [...prev, newTrack]);
    setUrlInput('');
    showSuccess();
  }, [urlInput, showError, showSuccess]);

  // ── Add by file upload ─────────────────────────────────────────────────────
  const addByFile = useCallback(async () => {
    if (!fileTitle.trim()) { showError('Please enter a track title'); return; }

    const file = await new Promise<File | null>((resolve) => {
      const input = fileInputRef.current;
      if (!input?.files?.[0]) { showError('Please select an audio file'); resolve(null); return; }
      resolve(input.files[0]);
    });
    if (!file) return;

    if (!file.type.startsWith('audio/')) { showError('Please select a valid audio file (MP3, OGG, WAV, etc.)'); return; }

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });

      let cover: string | undefined;
      if (fileCover) {
        cover = await new Promise<string>((resolve, reject) => {
          const reader = new FileReader();
          reader.onload = () => resolve(reader.result as string);
          reader.onerror = reject;
          reader.readAsDataURL(fileCover);
        });
      }

      const newTrack: Track = {
        id: generateId(),
        title: fileTitle.trim(),
        artist: fileArtist.trim() || 'Unknown Artist',
        src: dataUrl,
        cover,
      };
      setTracks((prev) => [...prev, newTrack]);
      setFileTitle('');
      setFileArtist('');
      setFileCover(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
      if (coverInputRef.current) coverInputRef.current.value = '';
      showSuccess();
    } catch {
      showError('Failed to read file. Please try again.');
    }
  }, [fileTitle, fileArtist, fileCover, showError, showSuccess]);

  // ── Remove track ───────────────────────────────────────────────────────────
  const removeTrack = useCallback((id: string) => {
    setTracks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  // ── Clear all ──────────────────────────────────────────────────────────────
  const clearAll = useCallback(() => {
    setTracks([]);
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event(TRACKS_UPDATED));
  }, []);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[9700] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Panel */}
          <motion.div
            className="fixed right-4 top-20 z-[9700] w-[420px] max-w-[92vw] rounded-2xl overflow-hidden shadow-2xl"
            style={{
              background: theme.id === 'osu'
                ? 'linear-gradient(135deg, rgba(37,10,18,0.97) 0%, rgba(22,7,11,0.96) 100%)'
                : 'var(--color-card)',
              border: `1px solid ${theme.id === 'osu' ? 'rgba(255,221,231,0.18)' : 'var(--color-border)'}`,
              backdropFilter: 'blur(24px)',
              boxShadow: theme.id === 'osu'
                ? '0 16px 48px rgba(0,0,0,0.7), 0 0 30px rgba(242,24,57,0.15)'
                : '0 16px 48px rgba(0,0,0,0.3)',
            }}
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.34, 1.56, 0.64, 1] }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b" style={{ borderColor: 'rgba(255,255,255,0.08)' }}>
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: theme.id === 'osu' ? 'rgba(242,24,57,0.2)' : 'rgba(255,255,255,0.08)' }}
                >
                  <Music className="w-4 h-4" style={{ color: theme.id === 'osu' ? '#F21839' : 'var(--color-primary)' }} />
                </div>
                <div>
                  <h2 className="font-display font-semibold text-sm" style={{ color: 'var(--color-foreground)' }}>
                    Music Manager
                  </h2>
                  <p className="text-[11px]" style={{ color: 'var(--color-muted-foreground)' }}>
                    {tracks.length} track{tracks.length !== 1 ? 's' : ''}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                {tracks.length > 0 && (
                  <motion.button
                    onClick={clearAll}
                    className="p-1.5 rounded-lg text-[var(--color-muted-foreground)] hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    title="Clear all tracks"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </motion.button>
                )}
                <motion.button
                  onClick={onClose}
                  className="p-1.5 rounded-lg text-[var(--color-muted-foreground)] hover:text-[var(--color-foreground)] hover:bg-white/5 transition-colors"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  aria-label="Close"
                >
                  <X className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Tabs */}
            <div className="flex px-5 pt-3 gap-2">
              {(['url', 'file'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setError(null); }}
                  className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-medium transition-all"
                  style={{
                    background: activeTab === tab
                      ? theme.id === 'osu' ? 'rgba(242,24,57,0.2)' : 'var(--color-primary)'
                      : 'rgba(255,255,255,0.05)',
                    color: activeTab === tab
                      ? theme.id === 'osu' ? '#F21839' : 'var(--color-primary-foreground)'
                      : 'var(--color-muted-foreground)',
                    border: '1px solid transparent',
                  }}
                >
                  {tab === 'url' ? (
                    <><Link2 className="w-3 h-3" /> Add by URL</>
                  ) : (
                    <><Upload className="w-3 h-3" /> Upload File</>
                  )}
                </button>
              ))}
            </div>

            {/* Add form */}
            <div className="px-5 py-3 space-y-2.5">
              {activeTab === 'url' ? (
                <>
                  <input
                    type="url"
                    placeholder="https://example.com/song.mp3"
                    value={urlInput ?? ''}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addByUrl()}
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--color-foreground)',
                    }}
                  />
                  <motion.button
                    onClick={addByUrl}
                    disabled={isAdding}
                    className="w-full py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                    style={{
                      background: theme.id === 'osu' ? 'linear-gradient(135deg, #F21839, #c41030)' : 'var(--color-primary)',
                      color: theme.id === 'osu' ? '#fff' : 'var(--color-primary-foreground)',
                      opacity: isAdding ? 0.6 : 1,
                    }}
                    whileHover={{ scale: isAdding ? 1 : 1.01 }}
                    whileTap={{ scale: isAdding ? 1 : 0.98 }}
                  >
                    <Plus className="w-4 h-4" /> Add Track
                  </motion.button>
                </>
              ) : (
                <>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="audio/*"
                    className="hidden"
                    id="audio-file-input"
                  />
                  <label
                    htmlFor="audio-file-input"
                    className="flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-all border border-dashed"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      borderColor: 'rgba(255,255,255,0.12)',
                      color: 'var(--color-muted-foreground)',
                    }}
                  >
                    <Upload className="w-4 h-4 flex-shrink-0" />
                    <span className="flex-1 truncate">
                      {fileInputRef.current?.files?.[0]?.name || 'Choose audio file (MP3, OGG, WAV...)'}
                    </span>
                  </label>

                  <input
                    type="text"
                    placeholder="Track title *"
                    value={fileTitle}
                    onChange={(e) => setFileTitle(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--color-foreground)',
                    }}
                  />

                  <input
                    type="text"
                    placeholder="Artist (optional)"
                    value={fileArtist}
                    onChange={(e) => setFileArtist(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl text-sm outline-none transition-all"
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      color: 'var(--color-foreground)',
                    }}
                  />

                  <label
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm cursor-pointer transition-all border border-dashed"
                    style={{
                      background: 'rgba(255,255,255,0.04)',
                      borderColor: 'rgba(255,255,255,0.12)',
                      color: 'var(--color-muted-foreground)',
                    }}
                  >
                    <input
                      ref={coverInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      id="cover-file-input"
                    />
                    <label htmlFor="cover-file-input" className="flex items-center gap-2 cursor-pointer w-full">
                      <Plus className="w-3.5 h-3.5" />
                      <span className="flex-1 truncate">
                        {fileCover ? fileCover.name : 'Add album cover (optional)'}
                      </span>
                    </label>
                  </label>

                  <motion.button
                    onClick={addByFile}
                    disabled={isAdding}
                    className="w-full py-2 rounded-xl text-sm font-medium transition-all flex items-center justify-center gap-2"
                    style={{
                      background: theme.id === 'osu' ? 'linear-gradient(135deg, #F21839, #c41030)' : 'var(--color-primary)',
                      color: theme.id === 'osu' ? '#fff' : 'var(--color-primary-foreground)',
                      opacity: isAdding ? 0.6 : 1,
                    }}
                    whileHover={{ scale: isAdding ? 1 : 1.01 }}
                    whileTap={{ scale: isAdding ? 1 : 0.98 }}
                  >
                    <Plus className="w-4 h-4" /> Add Track
                  </motion.button>
                </>
              )}

              {/* Error / success message */}
              <AnimatePresence>
                {error && (
                  <motion.div
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                    style={{ background: 'rgba(239,68,68,0.15)', color: '#fca5a5' }}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                    {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs"
                    style={{ background: 'rgba(34,197,94,0.15)', color: '#86efac' }}
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                  >
                    <Check className="w-3.5 h-3.5 flex-shrink-0" />
                    Track added successfully
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Track list */}
            <div className="px-5 pb-4 space-y-1.5 max-h-[50vh] overflow-y-auto" style={{ scrollbarWidth: 'thin' }}>
              {tracks.length === 0 ? (
                <div className="py-10 text-center" style={{ color: 'var(--color-muted-foreground)' }}>
                  <Music className="w-8 h-8 mx-auto mb-2 opacity-40" />
                  <p className="text-sm font-medium">No tracks yet</p>
                  <p className="text-xs mt-1 opacity-60">Add a track by URL or upload a file</p>
                </div>
              ) : (
                tracks.map((track, idx) => (
                  <motion.div
                    key={track.id}
                    draggable
                    onDragStart={() => handleDragStart(idx)}
                    onDragOver={(e) => handleDragOver(e, idx)}
                    onDragEnd={handleDragEnd}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-xl transition-all cursor-grab active:cursor-grabbing group"
                    style={{
                      background: draggedIdx === idx
                        ? 'rgba(242,24,57,0.15)'
                        : dragOverIdx === idx
                        ? 'rgba(255,255,255,0.08)'
                        : 'rgba(255,255,255,0.03)',
                      border: `1px solid ${draggedIdx === idx ? 'rgba(242,24,57,0.3)' : 'transparent'}`,
                      opacity: draggedIdx === idx ? 0.5 : 1,
                    }}
                    layout
                  >
                    {/* Drag handle */}
                    <GripVertical className="w-3.5 h-3.5 flex-shrink-0 opacity-30 group-hover:opacity-70 transition-opacity" style={{ color: 'var(--color-muted-foreground)' }} />

                    {/* Cover */}
                    {track.cover ? (
                      <img src={track.cover} alt={track.title} className="w-9 h-9 rounded-lg object-cover flex-shrink-0" />
                    ) : (
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ background: 'rgba(255,255,255,0.08)' }}
                      >
                        <Music className="w-4 h-4 opacity-50" style={{ color: 'var(--color-muted-foreground)' }} />
                      </div>
                    )}

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate" style={{ color: 'var(--color-foreground)' }}>{track.title}</p>
                      <p className="text-[11px] truncate" style={{ color: 'var(--color-muted-foreground)' }}>{track.artist}</p>
                    </div>

                    {/* Source badge */}
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded-md flex-shrink-0 font-mono"
                      style={{
                        background: track.src.startsWith('data:') ? 'rgba(255,255,255,0.06)' : 'rgba(242,24,57,0.1)',
                        color: track.src.startsWith('data:') ? 'var(--color-muted-foreground)' : theme.id === 'osu' ? '#F21839' : 'var(--color-primary)',
                      }}
                    >
                      {track.src.startsWith('data:') ? 'FILE' : 'URL'}
                    </span>

                    {/* Delete */}
                    <motion.button
                      onClick={() => removeTrack(track.id)}
                      className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                      style={{ color: '#f87171' }}
                      whileHover={{ scale: 1.15 }}
                      whileTap={{ scale: 0.85 }}
                      title="Remove track"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </motion.button>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer */}
            <div className="px-5 py-3 border-t text-center" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
              <p className="text-[11px]" style={{ color: 'var(--color-muted-foreground)' }}>
                Tracks are saved to your browser &middot; localStorage may limit file size
              </p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
