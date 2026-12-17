"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";

const TRANSITION_DURATION = 350;
const LOGO_DURATION = 900;

interface LogoFlight {
  top: number;
  left: number;
  width: number;
  fromPath: string;
}

const TransitionContext = createContext<
  (href: string, logo?: HTMLImageElement | null) => void
>(() => {});

export const PageTransition = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const pathname = usePathname();

  const [leavingPath, setLeavingPath] = useState<string | null>(null);
  const [logoFlight, setLogoFlight] = useState<LogoFlight | null>(null);

  const timeoutRef = useRef<number | null>(null);
  const flyingLogoRef = useRef<HTMLImageElement>(null);

  const isLeaving = leavingPath === pathname;

  const navigate = (href: string, logo?: HTMLImageElement | null) => {
    if (isLeaving || timeoutRef.current !== null || logoFlight) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }

    const shouldAnimateLogo = href === "/" && logo;

    if (shouldAnimateLogo) {
      const rect = logo.getBoundingClientRect();

      setLogoFlight({
        top: rect.top,
        left: rect.left,
        width: rect.width,
        fromPath: pathname,
      });
    }

    setLeavingPath(pathname);

    timeoutRef.current = window.setTimeout(() => {
      timeoutRef.current = null;

      if (shouldAnimateLogo) {
        router.push(href, { scroll: false });
      } else {
        router.push(href);
      }
    }, TRANSITION_DURATION);
  };

  useLayoutEffect(() => {
    setLeavingPath(null);
  }, [pathname]);

  useLayoutEffect(() => {
    if (!logoFlight) return;

    if (pathname !== "/") {
      if (pathname !== logoFlight.fromPath) {
        setLogoFlight(null);
      }

      return;
    }

    const logo = flyingLogoRef.current;

    if (!logo) return;

    let frame = 0;
    let animation: Animation | null = null;

    const deadline = performance.now() + 4000;

    const animateLogo = () => {
      const placeholder = document.querySelector<HTMLElement>(
        "[data-home-logo-placeholder]",
      );

      if (!placeholder) {
        if (performance.now() < deadline) {
          frame = requestAnimationFrame(animateLogo);
        } else {
          setLogoFlight(null);
        }

        return;
      }

      window.scrollTo({
        top: 0,
        behavior: "instant",
      });

      const target = placeholder.getBoundingClientRect();

      const finalScale = target.width / logoFlight.width;

      animation = logo.animate(
        [
          {
            transform: `
              translate3d(
                ${logoFlight.left}px,
                ${logoFlight.top}px,
                0
              ) scale(1)
            `,
          },
          {
            transform: `
              translate3d(
                ${target.left}px,
                ${target.top}px,
                0
              ) scale(${finalScale})
            `,
          },
        ],
        {
          duration: LOGO_DURATION,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          fill: "forwards",
        },
      );

      animation.onfinish = () => {
        setLogoFlight(null);
      };
    };

    frame = requestAnimationFrame(animateLogo);

    return () => {
      cancelAnimationFrame(frame);

      if (animation) {
        animation.onfinish = null;
        animation.cancel();
      }
    };
  }, [pathname, logoFlight]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        window.clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  return (
    <TransitionContext.Provider value={navigate}>
      <div
        key={pathname}
        className="page-transition"
        data-leaving={isLeaving}
        data-logo-transition={Boolean(logoFlight)}
      >
        {children}
      </div>

      {logoFlight && (
        <Image
          ref={flyingLogoRef}
          src="/logo/logo-1.png"
          alt=""
          width={400}
          height={400}
          aria-hidden="true"
          className="fixed top-0 left-0 z-[9999] h-auto origin-top-left pointer-events-none will-change-transform"
          style={{
            width: logoFlight.width,
            transform: `
              translate3d(
                ${logoFlight.left}px,
                ${logoFlight.top}px,
                0
              )
            `,
          }}
          priority
        />
      )}
    </TransitionContext.Provider>
  );
};

interface TransitionLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
  animateLogo?: boolean;
}

export const TransitionLink = ({
  href,
  children,
  className,
  animateLogo = false,
}: TransitionLinkProps) => {
  const navigate = useContext(TransitionContext);
  const linkRef = useRef<HTMLAnchorElement>(null);

  return (
    <Link
      ref={linkRef}
      href={href}
      className={className}
      onNavigate={(event) => {
        const target = new URL(href, window.location.href);

        if (target.pathname === window.location.pathname) return;

        event.preventDefault();

        const logo = animateLogo ? linkRef.current?.querySelector("img") : null;

        navigate(href, logo);
      }}
    >
      {children}
    </Link>
  );
};
