"use client";

import { useEffect, useRef, useState } from "react";
import { FiVolume2, FiVolumeX } from "react-icons/fi";

export function SoundToggle() {
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio("/audio/ambient-piano.mp3");
    audioRef.current.loop = true;
    audioRef.current.volume = 0.26;
    audioRef.current.muted = true;

    const start = () => {
      if (!audioRef.current) {
        return;
      }
      audioRef.current.muted = false;
      setMuted(false);
      audioRef.current.play().catch((err) => {
        // Handle playback failures (missing/unsupported source, autoplay restrictions, etc.)
        // eslint-disable-next-line no-console
        console.warn("Ambient audio playback failed:", err);
      });
    };

    window.addEventListener("birthday:start-audio", start);
    return () => {
      window.removeEventListener("birthday:start-audio", start);
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggle = () => {
    setMuted((current) => {
      const next = !current;
      if (audioRef.current) {
        audioRef.current.muted = next;
        if (!next) {
          audioRef.current.play().catch((err) => {
            // eslint-disable-next-line no-console
            console.warn("Ambient audio playback failed:", err);
          });
        }
      }
      return next;
    });
  };

  return (
    <button
      type="button"
      aria-label={muted ? "Unmute ambient sound" : "Mute ambient sound"}
      title={muted ? "Unmute" : "Mute"}
      onClick={toggle}
      className="fixed right-4 top-4 z-50 grid size-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white shadow-glow backdrop-blur-xl transition hover:bg-white/15"
    >
      {muted ? <FiVolumeX aria-hidden /> : <FiVolume2 aria-hidden />}
    </button>
  );
}
