import { siBnbchain, siCalendly, siGmail, siGooglecalendar, siGoogledrive, siHubspot, siQuickbooks, siStripe, siWhatsapp, siXero } from "simple-icons";
import { pudgy } from "@/lib/pudgy";

const tools = [siXero, siQuickbooks, siHubspot, siGmail, siGooglecalendar, siWhatsapp, siStripe, siGoogledrive, siCalendly];

function Mark({ icon }: { icon: { title: string; path: string } }) {
  return (
    <span className="flex items-center gap-3 text-xl font-semibold whitespace-nowrap">
      <svg viewBox="0 0 24 24" className="size-7 fill-current"><path d={icon.path} /></svg>
      {icon.title}
    </span>
  );
}

function Belt({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="fade-edges overflow-hidden">
      <p className="sr-only">{label}</p>
      <div className="marquee" aria-hidden="true">
        {[0, 1].map((half) => <div key={half} className="flex shrink-0 items-center gap-20 pr-20">{children}</div>)}
      </div>
    </div>
  );
}

export function CompanyBelt() {
  return (
    <>
      <svg className="absolute size-0" aria-hidden="true">
        <symbol id="pudgy" viewBox="0 0 1280 660"><path fillRule="evenodd" d={pudgy} /></symbol>
      </svg>
      <Belt label="BNB Chain and Pudgy Penguins">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="flex items-center gap-20">
            <Mark icon={siBnbchain} />
            <svg className="h-14 w-27 fill-current"><use href="#pudgy" /></svg>
          </div>
        ))}
      </Belt>
    </>
  );
}

export function ToolBelt() {
  return (
    <Belt label={tools.map((tool) => tool.title).join(", ")}>
      {tools.map((tool) => <Mark key={tool.title} icon={tool} />)}
    </Belt>
  );
}
