"use client";

import Image from "next/image";
import { useRef } from "react";
import type { CSSProperties, PointerEvent } from "react";

import styles from "./styles.module.css";
import { WORK_IMAGES } from "./data";

export const Work = () => {
  const sectionRef = useRef<HTMLElement>(null);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    const section = sectionRef.current;

    if (!section || event.pointerType !== "mouse") return;

    const rect = section.getBoundingClientRect();

    const x = Math.max(
      -1,
      Math.min(1, ((event.clientX - rect.left) / rect.width - 0.5) * 2),
    );

    const y = Math.max(
      -1,
      Math.min(1, ((event.clientY - rect.top) / rect.height - 0.5) * 2),
    );

    section.style.setProperty("--mouse-x", `${x * -35}px`);
    section.style.setProperty("--mouse-y", `${y * -35}px`);
  };

  const handlePointerLeave = () => {
    const section = sectionRef.current;

    if (!section) return;

    section.style.setProperty("--mouse-x", "0px");
    section.style.setProperty("--mouse-y", "0px");
  };

  return (
    <section
      ref={sectionRef}
      id="work"
      className={styles.section}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {WORK_IMAGES.map((item) => (
        <div
          key={item.id}
          className={styles.item}
          style={
            {
              "--x": `${item.x}%`,
              "--y": `${item.y}%`,
              "--size": `${item.size}vw`,
              "--depth": item.depth,
              "--layer": Math.round(item.depth * 10),
              "--origin-x":
                item.x < 15 ? "left" : item.x > 85 ? "right" : "center",
              "--origin-y":
                item.y < 20 ? "top" : item.y > 80 ? "bottom" : "center",
            } as CSSProperties
          }
        >
          <div className={styles.image}>
            <Image
              src={`/work/arnecke-${item.id}.jpg`}
              alt={`Selected project ${item.id}`}
              width={600}
              height={450}
              sizes="(max-width: 640px) 35vw, 30vw"
              draggable={false}
              className="w-full h-auto select-none"
            />
          </div>
        </div>
      ))}
    </section>
  );
};
