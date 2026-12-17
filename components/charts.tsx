import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

const order = (i: number, style: CSSProperties = {}) => ({ "--i": i, ...style }) as CSSProperties;

export function EnquiriesChart() {
  return (
    <div className="flex h-full items-end gap-2 border-b border-neutral-200">
      {[26, 34, 31, 50, 70, 94].map((h, i) => (
        <span key={h} className={cn("bar flex-1 rounded-t-lg", i === 5 ? "bg-lime" : i > 3 ? "bg-neutral-950" : "bg-neutral-200")} style={order(i, { height: `${h}%` })} />
      ))}
    </div>
  );
}

export function AdminChart() {
  return (
    <div className="flex h-full flex-col justify-center gap-5 text-xs font-medium text-neutral-500">
      {[["By hand", "w-full bg-neutral-200"], ["Automated", "w-1/4 bg-lime"]].map(([label, bar], i) => (
        <div key={label}>
          {label}
          <div className={cn("wide mt-2 h-4 rounded-full", bar)} style={order(i * 4)} />
        </div>
      ))}
    </div>
  );
}

export function CapacityChart() {
  return (
    <svg viewBox="0 0 200 100" className="h-full w-full" fill="none" strokeLinecap="round">
      <path d="M4 78H196" stroke="#a3a3a3" strokeWidth="2" strokeDasharray="1 7" />
      <path className="draw" pathLength={1} d="M4 76C60 72 90 58 120 42S170 18 192 12" stroke="#111111" strokeWidth="3.5" />
      <circle cx="192" cy="12" r="6" fill="#c7f36b" stroke="#111111" strokeWidth="3" />
      <g fontSize="11" fontWeight="500" fill="#737373"><text x="84" y="30">Clients</text><text x="166" y="94">Team</text></g>
    </svg>
  );
}

export function TaxChart() {
  return (
    <div className="flex h-full items-end gap-2 text-center text-xs font-semibold">
      {[["£50k", "2026", "46%"], ["£30k", "2027", "70%"], ["£20k", "2028", "96%"]].map(([amount, year, height], i) => (
        <div key={year} className={cn("bar flex flex-1 flex-col justify-between rounded-2xl py-2.5", i === 1 ? "bg-neutral-950 text-lime" : "bg-neutral-200")} style={order(i * 2, { height })}>
          <span>{amount}</span>
          <span className="font-medium opacity-60">{year}</span>
        </div>
      ))}
    </div>
  );
}

export function TalkDiagram() {
  return (
    <div className="flex h-full items-center gap-1.5">
      {[30, 55, 80, 45, 95, 60, 35, 75, 50, 100, 65, 40, 85, 55, 30, 70, 45, 25].map((h, i) => (
        <span key={i} className={cn("wave w-full max-w-2 rounded-full", i % 3 ? "bg-white/25" : "bg-lime")} style={order(i, { height: `${h}%` })} />
      ))}
    </div>
  );
}

export function BuildDiagram() {
  return (
    <div className="grid h-full max-w-56 grid-cols-3 gap-2">
      {["Forms", "CRM", "Email", "Files", "Xero", "Alerts"].map((block, i) => (
        <span key={block} className={cn("snap grid place-items-center rounded-2xl text-xs font-semibold", i % 4 ? "bg-white/15" : "bg-lime text-neutral-950")} style={order(i)}>{block}</span>
      ))}
    </div>
  );
}

export function ImproveDiagram() {
  return (
    <svg viewBox="0 0 224 96" className="h-full w-full max-w-56" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <path d="M8 84H60V56H124V32H180V10H216" stroke="#fff" strokeOpacity=".2" strokeWidth="3" />
      <path className="redraw" pathLength={1} d="M8 84H60V56H124V32H180V10H216" stroke="#c7f36b" strokeWidth="3" />
    </svg>
  );
}
