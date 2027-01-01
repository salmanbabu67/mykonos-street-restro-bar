import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import type { Img } from "@/lib/media";
import { cn } from "@/lib/utils";

export function Picture({
  image,
  alt,
  className,
  eager = false,
  sizes,
}: {
  image: Img;
  alt: string;
  className?: string;
  eager?: boolean;
  sizes?: string;
}) {
  return (
    <img
      src={image.src}
      width={image.w}
      height={image.h}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={eager ? "high" : "auto"}
      className={cn("block", className)}
    />
  );
}

// Muted, looping, inline video. It fetches nothing until it nears the screen, pauses when it
// leaves, stays still for visitors who prefer reduced motion, and has a visible pause button.
export function LoopVideo({
  src,
  poster,
  label,
  className,
  eager = false,
}: {
  src: string;
  poster: string;
  label: string;
  className?: string;
  eager?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const stopped = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      stopped.current = true;
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (!stopped.current) void el.play().catch(() => undefined);
        } else {
          el.pause();
        }
      },
      { rootMargin: "150px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      stopped.current = false;
      void el.play().catch(() => undefined);
    } else {
      stopped.current = true;
      el.pause();
    }
  };

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload={eager ? "metadata" : "none"}
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="h-full w-full object-cover"
      />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? `Pause video: ${label}` : `Play video: ${label}`}
        className="absolute right-3 bottom-3 z-10 flex size-11 items-center justify-center rounded-full bg-night/70 text-background backdrop-blur-sm transition-colors hover:bg-night"
      >
        {playing ? <Pause className="size-4" /> : <Play className="size-4" />}
      </button>
    </div>
  );
}
