"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function useSound(src = "/audio/ambient-piano.mp3") {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [muted, setMuted] = useState(true);

  useEffect(() => {
    audioRef.current = new Audio(src);
    audioRef.current.loop = true;
    audioRef.current.volume = 0.28;
    audioRef.current.muted = muted;
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, [src, muted]);

  const start = useCallback(async () => {
    if (!audioRef.current) {
      return;
    }
    audioRef.current.muted = false;
    setMuted(false);
    try {
      await audioRef.current.play();
    } catch {
      setMuted(true);
    }
  }, []);

  const toggle = useCallback(() => {
    setMuted((current) => {
      const next = !current;
      if (audioRef.current) {
        audioRef.current.muted = next;
        if (!next) {
          void audioRef.current.play();
        }
      }
      return next;
    });
  }, []);

  return { muted, start, toggle };
}
