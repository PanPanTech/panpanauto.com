"use client";

import { useState } from "react";
import type { BayVideo } from "@/lib/installations";

type Props = {
  video: BayVideo;
  loop?: boolean;
  className?: string;
};

// Click-to-play facade: keeps initial page payload free of multi-megabyte MP4
// downloads until the visitor chooses to watch the bay clip.
export function ProcessVideo({ video, loop = false, className = "" }: Props) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video
        className={`block h-auto w-full bg-navy-950 ${className}`}
        style={{ aspectRatio: `${video.width} / ${video.height}` }}
        width={video.width}
        height={video.height}
        controls
        autoPlay
        muted
        playsInline
        poster={video.poster}
        preload="auto"
        loop={loop}
        aria-label={video.description}
      >
        <source src={video.src} type={video.type ?? "video/mp4"} />
      </video>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play installation video: ${video.title}`}
      className={`group relative block w-full overflow-hidden bg-navy-950 text-left ${className}`}
      style={{ aspectRatio: `${video.width} / ${video.height}` }}
    >
      <img
        src={video.poster}
        alt={video.description}
        width={video.width}
        height={video.height}
        loading="lazy"
        decoding="async"
        className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/15 to-transparent"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 flex items-center justify-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-brass-bright text-navy-950 shadow-lg transition-transform duration-200 group-hover:scale-105">
          <svg viewBox="0 0 24 24" className="ml-0.5 h-6 w-6 fill-current" focusable="false">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
      <span className="absolute bottom-3 left-3 rounded-full bg-navy-950/80 px-3 py-1 text-xs font-semibold text-paper">
        Play bay clip
      </span>
    </button>
  );
}
