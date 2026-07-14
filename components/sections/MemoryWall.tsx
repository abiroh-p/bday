"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { siteContent } from "@/lib/content";

export function MemoryWall() {
  return (
    <section id="wall" className="cinematic-section" data-scene>
      <div className="section-shell">
        <p className="text-sm uppercase tracking-[0.35em] text-stargold/80">Scene 03</p>
        <h2 className="mt-4 font-display text-5xl text-white sm:text-7xl">A wall of little forever things</h2>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {siteContent.wallPhotos.map((photo, index) => (
            <motion.figure
              key={photo.id}
              whileHover={{ y: -8, rotate: 0, scale: 1.03 }}
              className={`rounded-sm bg-white p-3 pb-5 text-midnight shadow-2xl transition ${index % 2 === 0 ? "-rotate-2" : "rotate-2"}`}
            >
              <Image
                src={photo.image}
                alt={photo.caption}
                width={640}
                height={760}
                className="aspect-[4/5] w-full rounded-sm object-cover"
              />
              <figcaption className="mt-4 font-display text-2xl">{photo.caption}</figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
