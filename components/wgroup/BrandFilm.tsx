"use client";

import { forwardRef, useRef, useState, useCallback, useEffect } from "react";

interface BrandFilmProps {
  caption?: string;
  className?: string;
  src?: string;
  poster?: string;
}

const DEFAULT_SRC = "/wgroup-video.webm";
const DEFAULT_POSTER = "/wgroup-video-poster.jpg";

function SpeakerOff({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <line x1="23" y1="9" x2="17" y2="15" />
      <line x1="17" y1="9" x2="23" y2="15" />
    </svg>
  );
}

function SpeakerOn({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M11 5 6 9H2v6h4l5 4z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  );
}

function Expand({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M8 3H5a2 2 0 0 0-2 2v3" />
      <path d="M21 8V5a2 2 0 0 0-2-2h-3" />
      <path d="M3 16v3a2 2 0 0 0 2 2h3" />
      <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

const controlButton =
  "flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all duration-300 hover:bg-black/60 hover:border-white/40 hover:scale-105";

const BrandFilm = forwardRef<HTMLDivElement, BrandFilmProps>(function BrandFilm(
  { caption, className = "", src = DEFAULT_SRC, poster = DEFAULT_POSTER },
  ref
) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = useCallback(() => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    video.muted = next;
    if (!next) {
      // unmuting is a user gesture, so playback with sound is allowed
      void video.play().catch(() => {});
    }
    setMuted(next);
  }, []);

  const toggleFullscreen = useCallback(() => {
    const video = videoRef.current as
      | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
      | null;
    if (!video) return;
    if (document.fullscreenElement) {
      void document.exitFullscreen?.();
      return;
    }
    // Entering fullscreen — unmute for proper viewing. This runs inside the
    // click gesture, so playback with sound is allowed by the browser.
    video.muted = false;
    setMuted(false);
    void video.play().catch(() => {});
    if (video.requestFullscreen) {
      void video.requestFullscreen().catch(() => {});
    } else if (video.webkitEnterFullscreen) {
      // iOS Safari only supports native fullscreen on the video element
      video.webkitEnterFullscreen();
    }
  }, []);

  // Show native controls while fullscreen (seek / volume / exit); on exit,
  // return to the silent background loop.
  useEffect(() => {
    const onFsChange = () => {
      const video = videoRef.current;
      if (!video) return;
      const isFullscreen = document.fullscreenElement === video;
      video.controls = isFullscreen;
      if (!isFullscreen) {
        video.muted = true;
        setMuted(true);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden rounded-3xl bg-[#0a0f1e] ${className}`}
    >
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />

      <div className="absolute bottom-6 right-6 z-20 flex items-center gap-2">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Sesi aç" : "Sesi kapat"}
          aria-pressed={!muted}
          className={controlButton}
        >
          {muted ? <SpeakerOff className="h-5 w-5" /> : <SpeakerOn className="h-5 w-5" />}
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          aria-label="Tam ekran"
          className={controlButton}
        >
          <Expand className="h-5 w-5" />
        </button>
      </div>

      {caption && (
        <div className="absolute bottom-8 left-8 z-10">
          <span
            className="text-sm font-semibold tracking-widest text-white/70"
            style={{
              fontFamily: "var(--font-barlow), system-ui, sans-serif",
              textShadow: "0 1px 14px rgba(0,0,0,0.75)",
            }}
          >
            {caption}
          </span>
        </div>
      )}
    </div>
  );
});

export default BrandFilm;
