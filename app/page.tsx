"use client";

import { Portfolio } from "@/views/portfolio";
import { Work } from "@/views/work";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

export default function Home() {
  const logoRef = useRef<HTMLDivElement>(null);
  const animatedLogoRef = useRef<HTMLImageElement>(null);
  const scrollFrameRef = useRef<number | null>(null);
  const scrollTriggerRef = useRef<HTMLDivElement>(null);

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
    const duration = 1500;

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
    const scrollTrigger = scrollTriggerRef.current;

    if (!placeholder || !logo || !scrollTrigger) return;

    const measureLogo = () => {
      const rect = placeholder.getBoundingClientRect();

      if (!rect.width) return;

      const isMobile = window.innerWidth < 768;
      const finalLeft = isMobile ? 8 : 20;
      const finalWidth = isMobile ? 90 : 150;

      const initialTop = rect.top + window.scrollY;
      const initialLeft = rect.left;
      const initialWidth = rect.width;

      logo.style.width = `${initialWidth}px`;

      logo.style.setProperty("--logo-x", `${initialLeft}px`);
      logo.style.setProperty("--logo-y", `${initialTop}px`);
      logo.style.setProperty("--logo-scale", `${finalWidth / initialWidth}`);
      logo.style.setProperty("--logo-final-x", `${finalLeft}px`);

      logo.style.visibility = "visible";
    };

    logo.dataset.compact = String(window.scrollY >= 101);

    const scrollObserver = new IntersectionObserver(
      ([entry]) => {
        logo.dataset.compact = String(entry.boundingClientRect.bottom <= 0);
      },
      {
        threshold: 0,
      },
    );

    scrollObserver.observe(scrollTrigger);

    const resizeObserver = new ResizeObserver(measureLogo);

    resizeObserver.observe(placeholder);

    const hero = placeholder.closest("section");

    if (hero) {
      resizeObserver.observe(hero);
    }

    const cancelSmoothScroll = () => {
      if (scrollFrameRef.current !== null) {
        cancelAnimationFrame(scrollFrameRef.current);
        scrollFrameRef.current = null;
      }
    };

    measureLogo();

    window.addEventListener("resize", measureLogo);
    window.addEventListener("wheel", cancelSmoothScroll, {
      passive: true,
    });
    window.addEventListener("touchstart", cancelSmoothScroll, {
      passive: true,
    });
    window.addEventListener("keydown", cancelSmoothScroll);

    return () => {
      resizeObserver.disconnect();
      scrollObserver.disconnect();

      window.removeEventListener("resize", measureLogo);
      window.removeEventListener("wheel", cancelSmoothScroll);
      window.removeEventListener("touchstart", cancelSmoothScroll);
      window.removeEventListener("keydown", cancelSmoothScroll);

      cancelSmoothScroll();
    };
  }, []);

  return (
    <main className="relative uppercase">
      <div
        ref={scrollTriggerRef}
        aria-hidden="true"
        className="absolute top-[100px] left-0 h-px w-px pointer-events-none"
      />
      <Image
        ref={animatedLogoRef}
        data-transition-logo
        src="/logo/logo-1.png"
        alt="Logo José Arnecke"
        width={400}
        height={400}
        className="home-scroll-logo fixed top-0 left-0 z-50 h-auto"
        style={{ visibility: "hidden" }}
        priority
      />
      <div className="page-fade-content">
        <section className="h-svh flex">
          <div className="flex justify-between items-center px-2 md:px-5 w-full">
            <div className="w-full min-w-0 max-w-[180px] md:max-w-[400px] [container-type:inline-size]">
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
