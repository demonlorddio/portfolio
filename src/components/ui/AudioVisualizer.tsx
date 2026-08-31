'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from '@/components/providers/ThemeProvider';

interface AudioVisualizerProps {
  audioElement: HTMLAudioElement | null;
}

export default function AudioVisualizer({ audioElement }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const dataArrayRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const { theme } = useTheme();
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize audio context and analyser
  // NOTE: AudioContext starts in "suspended" state in modern browsers.
  // We must await resume() before connecting the media element source,
  // otherwise the suspended destination blocks all audio output.
  useEffect(() => {
    if (!audioElement || theme.id !== 'osu') {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      return;
    }

    let cancelled = false;

    const init = async () => {
      try {
        const AudioContextClass =
          (window.AudioContext || (window as any).webkitAudioContext);
        const audioContext = new AudioContextClass();
        audioContextRef.current = audioContext;

        await audioContext.resume();
        if (cancelled) return;

        const analyser = audioContext.createAnalyser();
        analyser.fftSize = 256;
        const source = audioContext.createMediaElementSource(audioElement);

        source.connect(analyser);
        analyser.connect(audioContext.destination);

        const bufferLength = Number(analyser.frequencyBinCount);
        const dataArray = new Uint8Array(bufferLength);

        analyserRef.current = analyser;
        dataArrayRef.current = dataArray;
        setIsInitialized(true);
      } catch (error) {
        if (!cancelled) console.warn('Audio visualizer initialization failed:', error);
      }
    };

    init();

    return () => {
      cancelled = true;
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
        animationRef.current = null;
      }
      analyserRef.current?.disconnect();
      audioContextRef.current?.close();
      analyserRef.current = null;
      audioContextRef.current = null;
      setIsInitialized(false);
    };
  }, [audioElement, theme.id]);

  // Render visualization
  useEffect(() => {
    if (!isInitialized || !analyserRef.current || !dataArrayRef.current || theme.id !== 'osu') {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const analyser = analyserRef.current!;
    const dataArray = dataArrayRef.current!;
    const bufferLength = Number(analyser.frequencyBinCount);

    const draw = () => {
      animationRef.current = requestAnimationFrame(draw);

      analyser.getByteFrequencyData(dataArray);

      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const barWidth = canvas.width / bufferLength * 2.5;
      let x = 0;

      // Draw bars with osu! pink gradient
      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height * 0.8;

        // Create gradient for each bar using DDLC skin combo colors
        const gradient = ctx.createLinearGradient(0, canvas.height - barHeight, 0, canvas.height);
        const comboColors = ['#FFC000', '#00CA00', '#127CFF', '#F21839']; // DDLC Combo1-4
        const colorIdx = Math.floor(i / bufferLength * comboColors.length) % comboColors.length;
        gradient.addColorStop(0, comboColors[colorIdx]);
        gradient.addColorStop(0.5, comboColors[(colorIdx + 1) % comboColors.length]);
        gradient.addColorStop(1, '#FF8DB0');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, canvas.height - barHeight, barWidth - 2, barHeight);

        // Add glow effect with DDLC red
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#F21839';

        x += barWidth;
      }

      ctx.shadowBlur = 0;
    };

    draw();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [isInitialized, theme.id]);

  if (theme.id !== 'osu') return null;

  return (
    <canvas
      ref={canvasRef}
      width={300}
      height={60}
      className="w-full h-full rounded-lg"
      style={{ maxWidth: '300px', maxHeight: '60px' }}
    />
  );
}
