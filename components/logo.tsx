import { site } from "@/lib/site";

export function Logo() {
  return (
    <span className="flex items-center gap-2 text-2xl leading-none font-semibold tracking-[-0.05em] text-white">
      <svg viewBox="2 12 96 76" className="h-5.5 w-auto" aria-hidden="true">
        <path d="M2 12H30L60 88H32Z" fill="currentColor" />
        <path d="M70 12H98L68 88H64L52 57.6Z" className="fill-lime" />
      </svg>
      {site.name.toLowerCase()}
    </span>
  );
}
