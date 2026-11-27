"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "@/components/icons";

type Panel = {
  key: string;
  label: string;
  blurb: string;
  href: string;
  video: string;
  poster: string;
};

const panels: Panel[] = [
  {
    key: "people",
    label: "For people",
    blurb: "Understand your routines to have personalized insights and guidance.",
    href: "/people",
    video: "/assets/people-hero.mp4",
    poster: "/assets/feature-2.webp",
  },
  {
    key: "athletes",
    label: "For athletes",
    blurb:
      "Train your mind as precisely as your body. Pre-performance routines and recovery insights.",
    href: "/athletes",
    video: "/assets/hero.mp4",
    poster: "/assets/feature-1.webp",
  },
  {
    key: "pets",
    label: "For pets",
    blurb:
      "Notice anxiety, stress, and negative behavior patterns that your pet cannot tell you about.",
    href: "/pets",
    video: "/assets/pets/hero-dog.mp4",
    poster: "/assets/pets/dev-collar.webp",
  },
];

/**
 * Tabbed video stage. Each clip stays `preload="none"` until its panel is
 * selected (and the initially-active one until the module nears the viewport),
 * so the home page never downloads three videos up front.
 *
 * Accessibility: the tabs are real buttons in a tablist (arrow keys move
 * between them), the looping clip has a pause control, and visitors who ask
 * for reduced motion get the still poster until they press play.
 */
export default function HowItWorks() {
  const [active, setActive] = useState(panels[0].key);
  const [paused, setPaused] = useState(false);
  const screen = useRef<HTMLDivElement>(null);
  const videos = useRef(new Map<string, HTMLVideoElement>());
  const tabs = useRef(new Map<string, HTMLButtonElement>());

  const play = (key: string) => {
    const v = videos.current.get(key);
    if (!v) return;
    v.muted = true;
    v.play()?.catch(() => {
      /* autoplay may be blocked until the user interacts */
    });
  };

  // Load the initially-active panel's video only when the module scrolls near.
  // Reduced-motion visitors start paused on the poster.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of a media query on mount
      setPaused(true);
      return;
    }
    const node = screen.current;
    if (!node) return;
    if (!("IntersectionObserver" in window)) {
      play(panels[0].key);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        play(panels[0].key);
        io.disconnect();
      },
      { rootMargin: "500px 0px" },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);

  const select = (key: string) => {
    videos.current.get(active)?.pause();
    setActive(key);
    if (!paused) play(key);
  };

  const togglePause = () => {
    const v = videos.current.get(active);
    if (paused) {
      setPaused(false);
      play(active);
    } else {
      setPaused(true);
      v?.pause();
    }
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next = -1;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (index + 1) % panels.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (index - 1 + panels.length) % panels.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = panels.length - 1;
    if (next < 0) return;
    e.preventDefault();
    const key = panels[next].key;
    select(key);
    tabs.current.get(key)?.focus();
  };

  return (
    <div className="how-stage reveal" data-delay="80">
      <div className="how-screen" ref={screen}>
        {panels.map((p) => (
          <div
            className={`how-panel${p.key === active ? " active" : ""}`}
            data-panel={p.key}
            id={`how-panel-${p.key}`}
            role="tabpanel"
            aria-labelledby={`how-tab-${p.key}`}
            key={p.key}
          >
            <video
              className="how-video"
              muted
              loop
              playsInline
              preload="none"
              poster={p.poster}
              aria-hidden="true"
              tabIndex={-1}
              ref={(el) => {
                if (el) videos.current.set(p.key, el);
                else videos.current.delete(p.key);
              }}
            >
              <source src={p.video} type="video/mp4" />
            </video>
            <span className="tag">
              <span className="dot" aria-hidden="true" />
              {p.label}
            </span>
          </div>
        ))}
        <button
          type="button"
          className="how-pause"
          onClick={togglePause}
          aria-pressed={paused}
          aria-label={paused ? "Play video" : "Pause video"}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5.5v13l10.5-6.5z" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" />
            </svg>
          )}
        </button>
      </div>

      <div className="how-tabs" role="tablist" aria-label="Who MoodChanger.ai is for">
        {panels.map((p, i) => {
          const on = p.key === active;
          return (
            <div className={`how-tab${on ? " active" : ""}`} data-tab={p.key} key={p.key}>
              <button
                type="button"
                role="tab"
                id={`how-tab-${p.key}`}
                aria-selected={on}
                aria-controls={`how-panel-${p.key}`}
                tabIndex={on ? 0 : -1}
                className="how-tab-btn"
                onClick={() => select(p.key)}
                onKeyDown={(e) => onTabKey(e, i)}
                ref={(el) => {
                  if (el) tabs.current.set(p.key, el);
                  else tabs.current.delete(p.key);
                }}
              >
                <span className="how-tab-title">{p.label}</span>
                <span className="how-tab-blurb">{p.blurb}</span>
              </button>
              <Link className="explore" href={p.href}>
                Explore<span className="sr-only"> {p.label.replace("For ", "MoodChanger.ai for ")}</span>
                <ArrowRight aria-hidden="true" />
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}
