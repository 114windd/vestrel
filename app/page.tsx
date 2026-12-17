import { ArrowRight, CalendarCheck, FileSignature, KeyRound, LockKeyhole, Mail, Send, Trash2, UserCheck } from "lucide-react";
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { CompanyBelt, ToolBelt } from "@/components/belt";
import { AdminChart, BuildDiagram, CapacityChart, EnquiriesChart, ImproveDiagram, TalkDiagram, TaxChart } from "@/components/charts";
import { AdsDemo, ContentDemo, CustomDemo, DashboardDemo, LeadDemo, SeoDemo, SyncDemo, WebsiteDemo } from "@/components/demos";
import { FilmPlayer } from "@/components/films/player";
import type { FilmId } from "@/components/films/films";
import { Firms } from "@/components/firms";
import { Logo } from "@/components/logo";
import { Reveal } from "@/components/reveal";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { buttonVariants } from "@/components/ui/button";
import { photo, site } from "@/lib/site";
import { cn } from "@/lib/utils";

const links = [["Growth", "#growth"], ["Automation", "#automation"], ["How it works", "#process"], ["Security", "#security"], ["Questions", "#questions"]];

const feed = [
  { icon: Mail, title: "New enquiry", text: "Limited company, needs an accountant" },
  { icon: Send, title: "Reply sent", text: "With a link to pick a time" },
  { icon: CalendarCheck, title: "Call booked", text: "Thursday, 10:00" },
];

const outcomes = [
  { title: "Win more clients", text: "Get found, and answer every enquiry.", Chart: EnquiriesChart },
  { title: "Cut the admin", text: "Less chasing, filing and retyping.", Chart: AdminChart },
  { title: "Grow without hiring", text: "Take on more work with the same team.", Chart: CapacityChart },
  { title: "Stay ahead of MTD", text: "The income threshold drops each April.", Chart: TaxChart },
];

const growth = [
  { title: "Website", text: "Turns visitors into enquiries.", Demo: WebsiteDemo, span: "md:col-span-3" },
  { title: "SEO", text: "Puts you in front of local businesses.", Demo: SeoDemo, span: "md:col-span-3" },
  { title: "Content", text: "Posts that bring people back.", Demo: ContentDemo, span: "md:col-span-2" },
  { title: "Paid ads", text: "Reach firms that are looking now.", Demo: AdsDemo, span: "md:col-span-2" },
  { title: "Lead follow-up", text: "Every enquiry answered and tracked.", Demo: LeadDemo, span: "md:col-span-2" },
];

const growthFilms: FilmId[] = ["enquiries"];
const adminFilms: FilmId[] = ["documents", "mtd", "email", "books", "onboarding"];

const bespoke = [
  { title: "CRM and integrations", Demo: SyncDemo },
  { title: "Practice dashboards", Demo: DashboardDemo },
  { title: "Anything bespoke", Demo: CustomDemo },
];

const process = [
  { title: "Talk", badge: "30 minutes", text: "Show us how work moves through your practice.", Diagram: TalkDiagram },
  { title: "Build", badge: "Around your tools", text: "We connect what you already use and automate the gaps.", Diagram: BuildDiagram },
  { title: "Improve", badge: "Ongoing", text: "We keep adjusting it as your practice changes.", Diagram: ImproveDiagram },
];

const security = [
  { icon: UserCheck, title: "A person approves", text: "Nothing consequential goes out alone." },
  { icon: FileSignature, title: "Agreed in writing", text: "Data processing agreement first." },
  { icon: KeyRound, title: "Least access", text: "Only what each workflow needs." },
  { icon: Trash2, title: "Yours to remove", text: "Deleted when you ask." },
];

const faqs = [
  ["Where do we start?", "Usually with your website and enquiry follow-up. Automation builds come once we know how your practice works."],
  ["How soon will SEO work?", "SEO takes months. Faster follow-up helps with the enquiries you already get."],
  ["Do we have to change our software?", "No. We build around what you already use, including Xero and QuickBooks."],
  ["Will it give clients tax advice?", "No. Tax questions go to an accountant, and drafted replies wait for someone to approve them."],
  ["What does it cost?", "It depends on what you need, so we work it out on a call."],
];

function Book({ className }: { className?: string }) {
  return (
    <a
      href={site.booking}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(buttonVariants(), "group h-13 gap-2 rounded-full bg-lime px-7 text-base font-semibold text-neutral-950 hover:bg-white", className)}
    >
      Book a call
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
    </a>
  );
}

function Band({ id, dark = false, children }: { id?: string; dark?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={cn("overflow-hidden", dark && "bg-neutral-950 text-white")}>
      <div className="mx-auto max-w-6xl px-5 py-24 md:py-32">{children}</div>
    </section>
  );
}

/* Lime text is unreadable on the light bands, so there it becomes a highlight behind dark text */
function Accent({ dark = false, children }: { dark?: boolean; children: ReactNode }) {
  return <span className={cn("block", dark ? "text-lime" : "mt-2 -ml-1 w-fit rounded-2xl bg-lime px-3 pt-0.5 pb-2")}>{children}</span>;
}

function Heading({ title, accent, text, dark = false }: { title: string; accent: string; text: string; dark?: boolean }) {
  return (
    <Reveal className="mb-12 grid items-end gap-6 md:mb-16 md:grid-cols-[1.7fr_1fr]">
      <h2 className="text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl">
        <span className="block">{title}</span>
        <Accent dark={dark}>{accent}</Accent>
      </h2>
      <p className={cn("max-w-sm text-lg", dark ? "text-neutral-400" : "text-neutral-600")}>{text}</p>
    </Reveal>
  );
}

export default function Home() {
  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-neutral-950/95 text-white backdrop-blur">
        <nav className="mx-auto flex h-18 max-w-6xl items-center justify-between px-5">
          <a href="#top" aria-label={`${site.name} home`}><Logo /></a>
          <div className="flex items-center gap-8 text-sm font-medium text-neutral-300">
            {links.map(([label, href]) => <a key={href} className="transition-colors hover:text-white max-lg:hidden" href={href}>{label}</a>)}
            <Book className="h-10 px-5 text-sm" />
          </div>
        </nav>
        <div className="progress absolute inset-x-0 -bottom-px h-0.5 bg-lime" aria-hidden="true" />
      </header>

      <main id="top">
        <section className="relative isolate flex min-h-svh flex-col overflow-hidden bg-neutral-950 pt-18 text-white">
          <Image src={photo("1713947503588-8ff8196dc4a3")} alt="" fill preload fetchPriority="high" sizes="100vw" className="drift -z-20 object-cover object-[78%_center] grayscale" />
          <div className="absolute inset-0 -z-10 bg-neutral-950/35 bg-[linear-gradient(0deg,#111111_8%,transparent_55%),linear-gradient(90deg,#111111_8%,rgb(17_17_17/0.75)_42%,transparent_85%)]" />

          <div className="mx-auto grid w-full max-w-6xl flex-1 items-center gap-10 px-5 py-16 lg:grid-cols-[1.6fr_1fr]">
            <div>
              <h1 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] md:text-7xl lg:text-[5.25rem]">
                <span className="block">More clients in.</span>
                <Accent dark>Less admin after.</Accent>
              </h1>
              <p className="mt-7 max-w-md text-lg text-neutral-200 md:text-xl">Growth systems and custom automation for UK accounting practices.</p>
              <div className="mt-9 flex flex-wrap gap-3">
                <Book />
                <a href="#automation" className={cn(buttonVariants({ variant: "outline" }), "h-13 rounded-full border-white/30 bg-transparent px-7 text-base font-semibold hover:bg-white/10 hover:text-white")}>See it work</a>
              </div>
            </div>
            <div className="max-w-md space-y-3 lg:self-end" aria-hidden="true">
              {feed.map(({ icon: Icon, title, text }, i) => (
                <div key={title} className="pop flex items-center gap-4 rounded-3xl bg-white p-3 pr-5 text-neutral-950 shadow-2xl" style={{ animationDelay: `${0.6 + i * 1.1}s` }}>
                  <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-neutral-950 text-lime"><Icon className="size-5" /></span>
                  <p className="text-sm"><b className="block font-semibold">{title}</b><span className="text-neutral-600">{text}</span></p>
                </div>
              ))}
            </div>
          </div>

          <div className="pb-9">
            <p className="mb-5 px-5 text-center text-sm font-medium text-neutral-300">I&apos;ve built automation tools at billion-dollar companies</p>
            <CompanyBelt />
          </div>
        </section>

        <Band>
          <Heading title="What it does" accent="for your practice." text="Start with growth. Add automation when the work builds up." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map(({ title, text, Chart }, i) => (
              <Reveal key={title} delay={i * 110}>
                <article className="h-full rounded-[2rem] border border-neutral-200 bg-white p-6 shadow-[0_12px_40px_rgb(0_0_0/0.05)] transition-transform duration-500 hover:-translate-y-2">
                  <div className="h-32" aria-hidden="true"><Chart /></div>
                  <h3 className="mt-8 text-xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-1.5 text-neutral-600">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Band>

        <Band id="growth" dark>
          <Heading dark title="First, we help you" accent="get found." text="The easy place to start: a better website and no missed enquiries." />
          <Reveal className="mb-4"><FilmPlayer ids={growthFilms} /></Reveal>
          <div className="grid gap-4 md:grid-cols-6">
            {growth.map(({ title, text, Demo, span }, i) => (
              <Reveal key={title} delay={(i % 2) * 120} className={span}>
                <article className="h-full rounded-[2rem] border border-white/10 bg-white/5 p-4 transition-colors duration-500 hover:bg-white/10">
                  <div className="h-56 text-neutral-950" aria-hidden="true"><Demo /></div>
                  <h3 className="px-3 pt-6 text-2xl font-semibold tracking-tight">{title}</h3>
                  <p className="px-3 pt-1 pb-3 text-neutral-400">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Band>

        <Band id="automation">
          <Heading title="Then the admin" accent="does itself." text="Custom software built around how your practice already works." />
          <Reveal><FilmPlayer ids={adminFilms} /></Reveal>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {bespoke.map(({ title, Demo }, i) => (
              <Reveal key={title} delay={(i % 3) * 110}>
                <article className="rounded-[2rem] bg-neutral-100 p-5 transition-transform duration-500 hover:-translate-y-2">
                  <div className="h-32" aria-hidden="true"><Demo /></div>
                  <h3 className="px-1 pt-5 text-lg font-semibold tracking-tight">{title}</h3>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-20 mb-8 text-center font-medium text-neutral-600">Connects to the tools you already use</p>
          <ToolBelt />
        </Band>

        <Band id="process" dark>
          <Heading dark title="Three steps." accent="One person to talk to." text="You deal with the engineer who builds it, from the first call on." />
          <div className="grid gap-4 md:grid-cols-3">
            {process.map(({ title, badge, text, Diagram }, i) => (
              <Reveal key={title} delay={i * 130}>
                <article className="h-full rounded-[2rem] border border-white/10 bg-white/5 p-7">
                  <span className="rounded-full border border-white/20 px-3.5 py-1.5 text-sm text-neutral-300">{badge}</span>
                  <div className="my-10 h-24" aria-hidden="true"><Diagram /></div>
                  <h3 className="text-3xl font-semibold tracking-tight">{title}</h3>
                  <p className="mt-2 text-neutral-400">{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </Band>

        <Band>
          <Heading title="Built for practices" accent="like yours." text="Same approach, shaped to the way your firm runs." />
          <Reveal><Firms /></Reveal>
        </Band>

        <Band id="security" dark>
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="relative mx-auto grid aspect-square w-full max-w-sm place-items-center" aria-hidden="true">
              {[0, 1, 2].map((i) => <span key={i} className="ring absolute inset-0 rounded-full border border-lime" style={{ "--i": i } as CSSProperties} />)}
              <span className="grid size-28 place-items-center rounded-[2rem] bg-lime text-neutral-950"><LockKeyhole className="size-11" /></span>
            </div>
            <div>
              <Reveal>
                <h2 className="text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl">Your clients&apos; data, <Accent dark>protected.</Accent></h2>
              </Reveal>
              <div className="mt-10 grid gap-3 sm:grid-cols-2">
                {security.map(({ icon: Icon, title, text }, i) => (
                  <Reveal key={title} delay={i * 90}>
                    <article className="h-full rounded-3xl border border-white/10 bg-white/5 p-5 transition-colors duration-500 hover:bg-white/10">
                      <Icon className="size-6 text-lime" aria-hidden="true" />
                      <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                      <p className="mt-0.5 text-neutral-400">{text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </Band>

        <Band id="questions">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <h2 className="text-[2.4rem] leading-[1.05] font-semibold tracking-[-0.035em] md:text-6xl">Good <Accent>to know.</Accent></h2>
            </Reveal>
            <Accordion className="gap-3">
              {faqs.map(([question, answer]) => (
                <AccordionItem key={question} value={question} className="rounded-3xl bg-neutral-100 px-6 not-last:border-b-0">
                  <AccordionTrigger className="py-5 text-lg font-semibold hover:no-underline">{question}</AccordionTrigger>
                  <AccordionContent className="pb-6 text-base text-neutral-600">{answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </Band>

        <section className="relative isolate overflow-hidden bg-neutral-950 text-white">
          <Image src={photo("1448906654166-444d494666b3")} alt="" fill sizes="100vw" className="-z-20 object-cover grayscale" />
          <div className="absolute inset-0 -z-10 bg-neutral-950/55 bg-[linear-gradient(0deg,#111111,transparent_60%)]" />
          <Reveal className="mx-auto max-w-4xl px-5 py-32 text-center md:py-44">
            <h2 className="text-5xl leading-[1.02] font-semibold tracking-[-0.04em] text-balance md:text-7xl">Let&apos;s talk about your practice.</h2>
            <p className="mx-auto mt-6 max-w-md text-lg text-neutral-200">30 minutes with Korede, the engineer who builds it.</p>
            <Book className="mt-9" />
          </Reveal>
        </section>
      </main>

      <footer className="bg-neutral-950 text-neutral-400">
        <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-10 px-5 py-16">
          <div>
            <Logo />
            <p className="mt-4 max-w-64">Growth and automation for UK accounting practices.</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-x-14 gap-y-3 font-medium">
            {links.map(([label, href]) => <a key={href} className="transition-colors hover:text-white" href={href}>{label}</a>)}
            <a className="transition-colors hover:text-white" href={site.booking} target="_blank" rel="noopener noreferrer">Book a call</a>
          </nav>
        </div>
      </footer>
    </>
  );
}
