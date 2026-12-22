"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

interface SmartVideoProps {
  src: string;
  mobileSrc?: string;
  poster: string;
  alt: string;
  projectSlug?: string;
  className?: string;
  videoClassName?: string;
  autoPlay?: boolean;
  priority?: boolean;
  showControls?: boolean;
  onPlayStateChange?: (playing: boolean) => void;
}

// Global concurrent playback cap so off-screen/stacked videos never starve bandwidth or GPU
const activeVideos = new Set<HTMLVideoElement>();

function getMaxConcurrent(): number {
  if (typeof window === "undefined") return 2;
  return window.innerWidth < 768 ? 1 : 3;
}

export function SmartVideo({
  src,
  mobileSrc,
  poster,
  alt,
  projectSlug,
  className = "",
  videoClassName = "object-cover object-top",
  autoPlay = true,
  priority = false,
  showControls = true,
  onPlayStateChange,
}: SmartVideoProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [inView, setInView] = useState(priority);
  const [shouldLoad, setShouldLoad] = useState(priority);
  const [isPlaying, setIsPlaying] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [resolvedSrc, setResolvedSrc] = useState<string>(src);
  const trackedPlayRef = useRef(false);

  // Subscribe to reduced-motion and responsive src changes via callbacks
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMqChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const rafId = requestAnimationFrame(() => {
      setReducedMotion(mq.matches);
      setResolvedSrc(mobileSrc && window.innerWidth < 768 ? mobileSrc : src);
    });
    mq.addEventListener("change", onMqChange);

    const onResize = () => {
      setResolvedSrc(mobileSrc && window.innerWidth < 768 ? mobileSrc : src);
    };
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      mq.removeEventListener("change", onMqChange);
      window.removeEventListener("resize", onResize);
    };
  }, [src, mobileSrc]);

  // Lazy load + pause outside viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const loadObs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObs.disconnect();
        }
      },
      { rootMargin: "280px 0px" }
    );
    loadObs.observe(el);

    const viewObs = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );
    viewObs.observe(el);

    return () => {
      loadObs.disconnect();
      viewObs.disconnect();
    };
  }, []);

  // Controlled playback orchestration — state reflects actual <video> onPlay/onPause events
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !shouldLoad) return;

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean };
    };
    const saveData = Boolean(nav.connection?.saveData);
    const canAutoPlay = autoPlay && !reducedMotion && !saveData && !userPaused;

    if (inView && canAutoPlay) {
      const maxC = getMaxConcurrent();
      if (!activeVideos.has(video) && activeVideos.size >= maxC) {
        return;
      }
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            activeVideos.add(video);
            if (!trackedPlayRef.current && projectSlug) {
              trackedPlayRef.current = true;
              trackEvent("project_video_engagement", {
                project_slug: projectSlug,
                action: "autoplay_start",
              });
            }
          })
          .catch(() => {
            activeVideos.delete(video);
          });
      }
    } else {
      video.pause();
      activeVideos.delete(video);
    }

    return () => {
      activeVideos.delete(video);
    };
  }, [inView, shouldLoad, autoPlay, reducedMotion, userPaused, projectSlug]);

  const togglePlay = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const video = videoRef.current;
    if (!video) return;

    if (!shouldLoad) setShouldLoad(true);

    if (isPlaying) {
      setUserPaused(true);
      video.pause();
      activeVideos.delete(video);
      if (projectSlug) {
        trackEvent("project_video_engagement", {
          project_slug: projectSlug,
          action: "user_pause",
        });
      }
    } else {
      setUserPaused(false);
      video
        .play()
        .then(() => {
          activeVideos.add(video);
          if (projectSlug) {
            trackEvent("project_video_engagement", {
              project_slug: projectSlug,
              action: "user_play",
            });
          }
        })
        .catch(() => {});
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#111111] ${className}`}
    >
      {/* Crisp poster always rendered beneath for instant LCP and zero CLS */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={poster}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding={priority ? "sync" : "async"}
        className={`absolute inset-0 h-full w-full ${videoClassName} transition-opacity duration-500 ${
          isPlaying ? "opacity-0" : "opacity-100"
        }`}
      />

      {shouldLoad && (
        <video
          ref={videoRef}
          src={resolvedSrc}
          poster={poster}
          muted
          loop
          playsInline
          preload={priority ? "metadata" : "none"}
          aria-label={alt}
          onPlay={() => {
            setIsPlaying(true);
            onPlayStateChange?.(true);
          }}
          onPause={() => {
            setIsPlaying(false);
            onPlayStateChange?.(false);
          }}
          onEnded={() => {
            setIsPlaying(false);
            onPlayStateChange?.(false);
          }}
          className={`absolute inset-0 h-full w-full ${videoClassName} transition-opacity duration-500 ${
            isPlaying ? "opacity-100" : "opacity-0"
          }`}
        />
      )}

      {showControls && (
        <button
          type="button"
          onClick={togglePlay}
          aria-label={
            isPlaying ? `Pause ${alt} preview` : `Play ${alt} preview`
          }
          className="absolute bottom-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-[#111111]/65 text-white backdrop-blur-sm transition-colors hover:bg-[#111111]/90 cursor-pointer"
        >
          {isPlaying ? (
            <Pause className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <Play className="h-3.5 w-3.5 translate-x-[1px]" aria-hidden="true" />
          )}
        </button>
      )}
    </div>
  );
}
