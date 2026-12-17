"use client";

import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { direct } from "./director";
import { films, type FilmId } from "./films";
import "./films.css";

/** Plays short product films drawn live in the page. They run only while on screen. */
export function FilmPlayer({ ids }: { ids: FilmId[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const timeline = useRef<gsap.core.Timeline | null>(null);
  const visible = useRef(false);
  const held = useRef(false);

  const film = films[ids[index]];
  const { Art } = film;

  useEffect(() => {
    const root = stage.current;
    const box = frame.current;
    if (!root || !box) return;
    let context: gsap.Context | undefined;
    let gone = false;

    const start = async () => {
      const { gsap } = await import("gsap");
      if (gone) return;
      context = gsap.context(() => {
        const d = direct(gsap, root);
        film.cut(d);
        d.tl.eventCallback("onUpdate", () => box.style.setProperty("--played", String(d.tl.progress())));
        d.tl.eventCallback("onComplete", () => {
          if (ids.length > 1) setIndex((i) => (i + 1) % ids.length);
          else d.tl.restart();
        });
        timeline.current = d.tl;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches && !root.dataset.started) {
          held.current = true;
          setPaused(true);
          d.tl.time(film.poster);
        }
        root.dataset.started = "";
        if (visible.current && !held.current) d.tl.play();
      }, root);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible.current = entry.isIntersecting;
        if (entry.isIntersecting && !timeline.current && !context) void start();
        else if (entry.isIntersecting && !held.current) timeline.current?.play();
        else timeline.current?.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(box);

    return () => {
      gone = true;
      observer.disconnect();
      timeline.current = null;
      context?.revert();
      box.style.setProperty("--played", "0");
    };
  }, [film, ids]);

  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[index] as HTMLElement | undefined;
    if (row && tab) row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 16, behavior: "smooth" });
  }, [index]);

  const toggle = () => {
    const next = !paused;
    held.current = next;
    setPaused(next);
    if (next) timeline.current?.pause();
    else timeline.current?.play();
  };

  const choose = (i: number) => {
    held.current = false;
    setPaused(false);
    if (i === index) timeline.current?.restart();
    else setIndex(i);
  };

  return (
    <div ref={frame}>
      <div className="film" role="img" aria-label={film.alt}>
        <div key={film.id} ref={stage} className="film-in" aria-hidden="true"><Art /></div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-4 text-sm font-medium">
        <button type="button" onClick={toggle} className="flex h-11 items-center gap-2 rounded-full bg-lime px-5 font-semibold text-neutral-950 transition-colors hover:bg-white">
          {paused ? <Play className="size-4 fill-current" aria-hidden="true" /> : <Pause className="size-4 fill-current" aria-hidden="true" />}
          {paused ? "Play" : "Pause"}
        </button>
        {ids.length === 1 && <span className="film-track mx-2 h-1 flex-1 overflow-hidden rounded-full bg-white/20"><i className="film-fill" /></span>}
        <span>Example data</span>
      </div>
      {ids.length > 1 && (
        <div ref={tabs} className="film-tabs mt-4 flex gap-3 overflow-x-auto pb-2 lg:grid lg:grid-cols-5">
          {ids.map((id, i) => (
            <button
              key={id}
              type="button"
              aria-pressed={i === index}
              onClick={() => choose(i)}
              className={cn(
                "min-w-52 shrink-0 overflow-hidden rounded-3xl p-5 text-left transition-colors duration-300 lg:min-w-0",
                i === index ? "bg-neutral-950 text-white" : "bg-neutral-100 hover:bg-lime",
              )}
            >
              <span className="mb-4 block h-1 overflow-hidden rounded-full bg-neutral-950/15">{i === index && <i className="film-fill" />}</span>
              <span className="block text-lg leading-tight font-semibold tracking-tight">{films[id].tab}</span>
              <span className="mt-1.5 block text-sm">{films[id].text}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
