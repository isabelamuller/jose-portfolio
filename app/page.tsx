"use client";

import { Portfolio } from "@/views/portfolio";
import { Work } from "@/views/work";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

export default function Home() {
  const logoRef = useRef<HTMLDivElement>(null);
  const animatedLogoRef = useRef<HTMLImageElement>(null);
  const scrollFrameRef = useRef<number | null>(null);

  const scrollToSection = (
    event: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    event.preventDefault();

    const target = document.getElementById(id);

    if (!target) return;

    if (scrollFrameRef.current !== null) {
      cancelAnimationFrame(scrollFrameRef.current);
    }

    const start = window.scrollY;
    const end = target.getBoundingClientRect().top + start;
    const distance = end - start;
    const duration = 1800;

    let startTime: number | null = null;

    const animate = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;

      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      const easing =
        progress < 0.5
          ? 4 * progress ** 3
          : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      window.scrollTo({
        top: start + distance * easing,
        behavior: "instant",
      });

      if (progress < 1) {
        scrollFrameRef.current = requestAnimationFrame(animate);
      } else {
        scrollFrameRef.current = null;
      }
    };

    scrollFrameRef.current = requestAnimationFrame(animate);
  };

  useLayoutEffect(() => {
    const placeholder = logoRef.current;
    const logo = animatedLogoRef.current;

    if (!placeholder || !logo) return;

    let frame: number | null = null;

    let initialTop = 0;
    let initialLeft = 0;
    let initialWidth = 0;

    const finalTop = 0;
    const finalLeft = 20;
    const finalWidth = 150;
    const scrollDistance = 360;

    const updateLogo = () => {
      frame = null;

      if (!initialWidth) return;

      const scrollY = Math.max(window.scrollY, 0);
      const progress = Math.min(scrollY / scrollDistance, 1);

      const x = initialLeft + (finalLeft - initialLeft) * progress;
      const y = initialTop + (finalTop - initialTop) * progress;

      const scale = 1 + (finalWidth / initialWidth - 1) * progress;

      logo.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
    };

    const measureLogo = () => {
      const rect = placeholder.getBoundingClientRect();

      initialTop = rect.top + window.scrollY;
      initialLeft = rect.left;
      initialWidth = rect.width;

      logo.style.width = `${initialWidth}px`;

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      updateLogo();

      logo.style.visibility = "visible";
    };

    const handleScroll = () => {
      if (frame !== null) return;

      frame = requestAnimationFrame(updateLogo);
    };

    const cancelSmoothScroll = () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
    };

    measureLogo();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", measureLogo);
    window.addEventListener("wheel", cancelSmoothScroll, {
      passive: true,
    });
    window.addEventListener("touchstart", cancelSmoothScroll, {
      passive: true,
    });
    window.addEventListener("keydown", cancelSmoothScroll);

    const observer = new ResizeObserver(measureLogo);
    observer.observe(placeholder);

    return () => {
      observer.disconnect();

      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", measureLogo);
      window.removeEventListener("wheel", cancelSmoothScroll);
      window.removeEventListener("touchstart", cancelSmoothScroll);
      window.removeEventListener("keydown", cancelSmoothScroll);

      if (frame !== null) {
        cancelAnimationFrame(frame);
      }

      cancelSmoothScroll();
    };
  }, []);

  return (
    <main className="uppercase">
      <Image
        ref={animatedLogoRef}
        data-transition-logo
        src="/logo/logo-1.png"
        alt="Logo José Arnecke"
        width={400}
        height={400}
        className="fixed top-0 left-0 z-50 h-auto origin-top-left will-change-transform transition-none"
        style={{ visibility: "hidden" }}
        priority
      />
      <div className="page-fade-content">
        <section className="h-screen flex">
          <div className="flex justify-between items-center px-5 w-full">
            <div className="max-w-[400px] w-full min-w-0 [container-type:inline-size]">
              <div ref={logoRef} data-home-logo-placeholder>
                <Image
                  src="/logo/logo-1.png"
                  alt=""
                  width={400}
                  height={400}
                  className="h-auto w-full invisible"
                  priority
                />
              </div>
              <div className="whitespace-nowrap select-none">
                <div className="leading-[0.72]">
                  <h1 className="font-bold text-[7.8cqw]">
                    José Alberto Arnecke
                  </h1>
                  <span className="font-light block italic text-[9.1cqw]">
                    creative strategy
                  </span>
                </div>
                <div className="flex items-baseline font-medium italic mt-2">
                  <span className="text-[3.5cqw] tracking-[1.5em]">
                    brazil{" "}
                  </span>
                  <span className="text-[1.5cqw] tracking-[1.5em] lowercase">
                    and{" "}
                  </span>
                  <span className="text-[3.5cqw] tracking-[1.5em]">europe</span>
                </div>
              </div>
            </div>
            <nav>
              <ul className="list-none flex flex-col items-end gap-1 text-2xl">
                <li className="cursor-pointer hover:underline w-fit">
                  <a
                    href="#portfolio"
                    onClick={(event) => scrollToSection(event, "portfolio")}
                  >
                    portfolio
                  </a>
                </li>
                <li className="cursor-pointer hover:underline w-fit">
                  <a
                    href="#work"
                    onClick={(event) => scrollToSection(event, "work")}
                  >
                    work
                  </a>
                </li>
                <li className="cursor-pointer hover:underline w-fit">
                  contact
                </li>
              </ul>
            </nav>
          </div>
        </section>
        <Portfolio />
        <Work />
      </div>
    </main>
  );
}
