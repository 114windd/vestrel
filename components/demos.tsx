import { ArrowRight, Check, FileText, Mail, Search } from "lucide-react";

const delay = (s: number) => ({ animationDelay: `${s}s` });

export function WebsiteDemo() {
  return (
    <div className="relative h-full rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="flex gap-1.5">{[0, 1, 2].map((i) => <span key={i} className="size-2 rounded-full bg-neutral-200" />)}</div>
      <div className="mt-4 h-4 w-2/3 rounded-full bg-neutral-900" />
      <div className="mt-2 h-2.5 w-1/2 rounded-full bg-neutral-200" />
      <div className="mt-4 h-7 w-24 rounded-full bg-lime" />
      <div className="mt-4 grid grid-cols-3 gap-2">{[0, 1, 2].map((i) => <div key={i} className="h-10 rounded-xl bg-neutral-100" />)}</div>
      <div className="pop absolute right-3 bottom-3 flex items-center gap-2 rounded-full border border-neutral-200 bg-white py-2 pr-4 pl-2 text-xs font-semibold shadow-lg" style={delay(1)}>
        <span className="grid size-6 place-items-center rounded-full bg-neutral-900 text-white"><Mail className="size-3" /></span>
        New enquiry
      </div>
    </div>
  );
}

export function SeoDemo() {
  return (
    <div className="h-full rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="flex items-center gap-2 rounded-full bg-neutral-100 px-3 py-2 text-xs font-medium">
        <Search className="size-3.5 shrink-0" />
        <span className="type">accountant near me</span>
      </div>
      <div className="relative mt-3 h-[152px]">
        {[0, 1, 2].map((i) => (
          <div key={i} className="shift absolute inset-x-0 flex h-8 items-center gap-3 rounded-xl bg-neutral-100 px-3" style={{ top: i * 40 }}>
            <span className="size-4 rounded-full bg-neutral-300" />
            <span className="h-2 rounded-full bg-neutral-300" style={{ width: `${55 - i * 8}%` }} />
          </div>
        ))}
        <div className="climb absolute inset-x-0 top-0 flex h-8 items-center gap-3 rounded-xl bg-neutral-900 px-3 text-xs font-semibold text-white">
          <span className="size-4 rounded-full bg-lime" />
          Your practice
        </div>
      </div>
    </div>
  );
}

export function ContentDemo() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4">
      <div className="flex flex-wrap gap-2">
        {["VAT deadlines", "MTD explained", "Year end"].map((post, i) => (
          <span key={post} className="pop flex items-center gap-1.5 rounded-full bg-neutral-100 px-3 py-1.5 text-xs font-semibold" style={delay(i * 0.6)}>
            <FileText className="size-3" />
            {post}
          </span>
        ))}
      </div>
      <div className="mt-auto flex h-24 items-end gap-2">
        {[22, 30, 36, 48, 55, 70, 82, 96].map((h, i) => (
          <span key={h} className={`grow flex-1 rounded-t-md ${i === 7 ? "bg-lime" : "bg-neutral-900"}`} style={{ height: `${h}%`, ...delay(i * 0.12) }} />
        ))}
      </div>
    </div>
  );
}

export function AdsDemo() {
  return (
    <div className="flex h-full flex-col rounded-2xl border border-neutral-200 bg-white p-4 text-xs font-semibold">
      <div className="pop rounded-xl bg-neutral-950 p-3 text-white">
        <span className="rounded-full bg-lime px-2 py-0.5 text-neutral-950">Ad</span>
        <p className="mt-2 text-sm">Accountant for your business</p>
      </div>
      <div className="mt-auto space-y-2">
        {[["Clicks", "w-full bg-neutral-950 text-white"], ["Enquiries", "w-3/5 bg-neutral-950 text-white"], ["Clients", "w-2/5 bg-lime text-neutral-950"]].map(([stage, bar], i) => (
          <p key={stage} className={`pop rounded-lg px-3 py-1.5 ${bar}`} style={delay(0.5 + i * 0.5)}>{stage}</p>
        ))}
      </div>
    </div>
  );
}

export function LeadDemo() {
  return (
    <div className="flex h-full flex-col justify-center rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
      <div className="h-1.5 overflow-hidden rounded-full bg-neutral-200"><div className="fill-bar h-full rounded-full bg-neutral-900" /></div>
      <div className="mt-4 grid grid-cols-2 gap-2">
        {["Enquiry", "Reply sent", "Follow-up", "Call booked"].map((step, i) => (
          <span key={step} className="light flex items-center justify-center gap-1.5 rounded-full border border-neutral-200 bg-white px-2 py-2.5 text-xs font-semibold whitespace-nowrap text-neutral-500" style={delay(i * 0.9)}>
            <Check className="size-3.5" />
            {step}
          </span>
        ))}
      </div>
    </div>
  );
}

export function SyncDemo() {
  return (
    <div className="flex h-full items-center">
      {["Inbox", "CRM", "Xero"].map((node, i) => (
        <div key={node} className="contents">
          {i > 0 && (
            <div className="relative h-px flex-1 bg-neutral-300">
              <span className="travel absolute -top-1 size-2 rounded-full bg-neutral-900" style={delay(i * 0.6)} />
            </div>
          )}
          <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-neutral-200 bg-white text-xs font-semibold shadow-sm">{node}</span>
        </div>
      ))}
    </div>
  );
}

export function DashboardDemo() {
  return (
    <div className="flex h-full items-end gap-2 rounded-xl border border-neutral-200 bg-white p-3">
      {[60, 35, 80, 50, 95, 70].map((h, i) => (
        <span key={i} className={`grow flex-1 rounded-md ${i % 2 ? "bg-lime" : "bg-neutral-950"}`} style={{ height: `${h}%`, ...delay(i * 0.25) }} />
      ))}
    </div>
  );
}

export function CustomDemo() {
  return (
    <div className="grid h-full place-items-center rounded-xl border border-dashed border-neutral-300">
      <span className="flex items-center gap-2 text-sm font-semibold">
        Your workflow <ArrowRight className="size-4" /> automated
      </span>
    </div>
  );
}
