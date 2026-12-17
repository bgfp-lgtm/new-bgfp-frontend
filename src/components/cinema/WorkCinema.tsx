"use client";

import { useState } from "react";
import VideoModal from "@/components/projectpage/VideoModal";
import PosterCylinder, { type Poster } from "./PosterCylinder";
import WorkIndex from "./WorkIndex";

/** Our Work: the 3D reel of posters, then the full index. One player for both. */
export default function WorkCinema({ posters }: { posters: Poster[] }) {
  const [playing, setPlaying] = useState<Poster | null>(null);
  return (
    <>
      <PosterCylinder
        eyebrow="The reel"
        title="Every film, in one turn"
        posters={posters}
        onPlay={setPlaying}
      />
      <WorkIndex
        eyebrow="The index"
        title="All our films"
        posters={posters}
        onPlay={setPlaying}
      />
      <VideoModal
        open={Boolean(playing)}
        videoUrl={playing?.link ?? null}
        title={playing?.title}
        onClose={() => setPlaying(null)}
      />
    </>
  );
}
