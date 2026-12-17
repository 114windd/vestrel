"use client";

import { Building2, Calculator, Landmark, User, Users } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { photo } from "@/lib/site";
import { cn } from "@/lib/utils";

const firms = [
  { icon: User, title: "Sole practitioners", src: photo("1664382951020-41874ae61a44"), points: ["Enquiries answered while you work", "Records chased for you"] },
  { icon: Users, title: "Growing firms", src: photo("1674916972844-f5c163ffbc68"), points: ["Every client set up the same way", "Deadlines on one dashboard"] },
  { icon: Landmark, title: "Tax advisers", src: photo("1787532378729-fe4241197405"), points: ["Reminders sent on time", "Missing documents flagged"] },
  { icon: Calculator, title: "Bookkeepers", src: photo("1706169582307-8ae586631e8a"), points: ["Receipts collected for you", "Client queries followed up"] },
  { icon: Building2, title: "Multi-office firms", src: photo("1581279813860-8edec43af634"), points: ["Systems that talk to each other", "Access set for each person"] },
];

export function Firms() {
  const [open, setOpen] = useState(0);

  return (
    <div className="flex flex-col gap-3 md:h-[32rem] md:flex-row">
      {firms.map(({ icon: Icon, title, src, points }, i) => {
        const active = i === open;
        return (
          <button
            key={title}
            type="button"
            aria-expanded={active}
            onClick={() => setOpen(i)}
            onMouseEnter={() => setOpen(i)}
            onFocus={() => setOpen(i)}
            className={cn(
              "relative isolate basis-0 overflow-hidden rounded-[2rem] bg-neutral-900 text-left text-white outline-offset-4 transition-all duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] focus-visible:outline-2 focus-visible:outline-neutral-950 max-md:basis-auto md:h-full",
              active ? "h-96 md:grow-[6]" : "h-20 md:grow",
            )}
          >
            <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className={cn("-z-20 object-cover grayscale transition-transform duration-1000", active && "scale-105")} />
            <span className={cn("absolute inset-0 -z-10 transition-colors duration-700", active ? "bg-linear-to-t from-neutral-950 via-neutral-950/40 to-transparent" : "bg-neutral-950/60")} />
            <span className={cn("absolute top-5 left-5 grid size-10 place-items-center rounded-full text-neutral-950 transition-colors duration-500", active ? "bg-lime" : "bg-white")}><Icon className="size-5" aria-hidden="true" /></span>
            <span className={cn("absolute font-semibold whitespace-nowrap transition-opacity duration-300 max-md:top-6.5 max-md:left-20 md:bottom-6 md:left-1/2 md:-translate-x-1/2 md:rotate-180 md:[writing-mode:vertical-rl]", active && "opacity-0")}>{title}</span>
            <span aria-hidden={!active} className={cn("absolute bottom-0 left-0 w-full min-w-72 p-7 transition-opacity", active ? "opacity-100 delay-300 duration-500" : "opacity-0 duration-150")}>
              <span className="block text-3xl font-semibold tracking-tight">{title}</span>
              {points.map((point) => <span key={point} className="mt-2 block text-neutral-200">{point}</span>)}
            </span>
          </button>
        );
      })}
    </div>
  );
}
