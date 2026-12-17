import { ArrowUpRight, Building2, Check, Globe, Mail, Megaphone, MousePointer2, Paperclip, Search, ShieldCheck, UserRound } from "lucide-react";
import type { ReactNode } from "react";
import type { Director } from "./director";

/* Building blocks. Sizes are in em, so a film scales with its frame. */

function Words({ children }: { children: string }) {
  return children.split(" ").map((word, i) => <span key={i}><span className="wd"><i>{word}</i></span> </span>);
}

function Scene({ name, tone = "stone", children }: { name: string; tone?: "stone" | "ink" | "lime"; children: ReactNode }) {
  return (
    <div className={`sc sc-${name} ${tone === "lime" ? "sc-flip" : ""}`}>
      <div className={`sc-in t-${tone}`}><div className="cam"><div className="zoom">{children}</div></div></div>
    </div>
  );
}

const Title = ({ name = "title", tone, children }: { name?: string; tone: "ink" | "lime" | "stone"; children: string }) => (
  <Scene name={name} tone={tone}><p className="f-title"><Words>{children}</Words></p></Scene>
);

const End = ({ title, sub }: { title: string; sub: string }) => (
  <Scene name="end" tone="ink">
    <div className="f-end">
      <svg viewBox="2 12 96 76" className="f-mark"><path className="mk-a" fill="#fff" d="M2 12H30L60 88H32Z" /><path className="mk-b" fill="#c7f36b" d="M70 12H98L68 88H64L52 57.6Z" /></svg>
      <p className="f-title f-title-s"><Words>{title}</Words></p>
      <p className="f-sub">{sub}</p>
    </div>
  </Scene>
);

const Tick = () => <span className="tk"><Check strokeWidth={3.6} /></span>;
const Pointer = () => <MousePointer2 className="ptr" fill="#111" stroke="#fff" strokeWidth={1.5} />;
const Typed = ({ className, text }: { className: string; text: string }) => (
  <span className={className} data-text={text}><span /><span className="f-ghost">{text}</span></span>
);

function List({ name, items }: { name: string; items: string[] }) {
  return <ul className="f-list">{items.map((item, i) => <li key={item} className={`${name} ${name}-${i}`}><Tick />{item}</li>)}</ul>;
}

export type Film = { id: string; tab: string; text: string; alt: string; poster: number; Art: () => ReactNode; cut: (d: Director) => void };

/* 1. Document chasing */

const documents: Film = {
  id: "documents",
  tab: "Document chasing",
  text: "Reminders out, files in, checklist done.",
  alt: "A reminder goes to a client, a bank statement comes back, it is read and filed, and a person settles the one unclear document.",
  poster: 15.6,
  Art: () => (
    <>
      <Title tone="lime">Stop chasing clients for documents.</Title>
      <Scene name="send">
        <div className="f-two">
          <div className="f-card mail">
            <div className="f-head"><span className="f-av"><Mail /></span><div><b>Harbour Café Ltd</b><span>Two things left for your year end</span></div></div>
            <p className="f-text"><Typed className="ty" text="Hi Nina, we still need your March bank statement and payroll summary. Just reply to this email with them." /></p>
            <span className="f-chip lime sent"><Check />Sent automatically</span>
          </div>
          <div className="f-card dark need">
            <div className="f-row"><b className="f-h">Year end</b><span className="f-big"><span className="n1">3</span>/5</span></div>
            <div className="f-bar"><i className="b1" /></div>
            <List name="la" items={["Sales invoices", "Receipts", "VAT records", "March bank statement", "Payroll summary"]} />
          </div>
        </div>
      </Scene>
      <Scene name="read" tone="ink">
        <div className="f-read">
          <div className="f-paper">
            <div className="f-row"><b className="f-h">Statement</b><span className="f-opt">Page 1 of 2</span></div>
            <div className="f-lines">{[82, 64, 91, 55, 76, 88, 60, 79, 70].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
            <span className="f-scan" />
          </div>
          <div className="f-facts">
            {[["Client", "Harbour Café Ltd"], ["Document", "Bank statement"], ["Period", "March 2026"]].map(([k, v]) => <div key={k} className="f-fact"><span>{k}</span><b>{v}</b></div>)}
          </div>
        </div>
      </Scene>
      <Scene name="check">
        <div className="f-two">
          <div className="f-card ask">
            <span className="f-chip ink">Needs a person</span>
            <b className="f-h">Which month is this payroll summary for?</b>
            <div className="f-btns"><span className="f-btn march">March<Pointer /></span><span className="f-btn ghost">April</span></div>
          </div>
          <div className="f-card dark">
            <div className="f-row"><b className="f-h">Year end</b><span className="f-big"><span className="n2">4</span>/5</span></div>
            <div className="f-bar"><i className="b2" /></div>
            <List name="lb" items={["Sales invoices", "Receipts", "VAT records", "March bank statement", "Payroll summary"]} />
          </div>
        </div>
      </Scene>
      <End title="Chased. Read. Filed." sub="Your team only sees the ones that need a person." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.3);
    d.scene("send", 2.6);
    d.camera("send", 2.7, 5);
    d.tick(".la-0", 3.4); d.tick(".la-1", 3.55); d.tick(".la-2", 3.7);
    d.grow(".b1", 3.4, 0, 0.6);
    d.type(".ty", 3.6, 2.4);
    d.pop(".sent", 6.2);
    d.scene("read", 7.4);
    d.camera("read", 7.5, 4, 16);
    d.from(".f-scan", { top: "-4%" }, { top: "104%", duration: 1.8, ease: "power1.inOut" }, 8.2);
    d.rise(".f-fact", 8.8, 0.5);
    d.scene("check", 11.4);
    d.camera("check", 11.5, 4.6);
    for (const i of [0, 1, 2]) d.tick(`.lb-${i}`, 11.5);
    d.tick(".lb-3", 12.5);
    d.grow(".b2", 12.3, 0.6, 0.8, 0.6);
    d.focus("check", 12.2, ".ask");
    d.press(".march", 13);
    d.focus("check", 14);
    d.to(".march", { backgroundColor: "#c7f36b", color: "#111", duration: 0.2 }, 13.95);
    d.tick(".lb-4", 14.8);
    d.to(".b2", { scaleX: 1, duration: 0.6 }, 14.8);
    d.to(".n2", { textContent: 5, duration: 0.01 }, 14.9);
    d.end(16.4);
  },
};

/* 2. MTD readiness */

const clients = [
  ["Tom Reeve", "Plumber", "£62,400", "In now", "ink"],
  ["Priya Shah", "Landlord", "£41,200", "April 2027", "lime"],
  ["Maya Cole", "Designer", "£24,800", "April 2028", "line"],
  ["Leon Grant", "Courier", "£33,900", "April 2027", "lime"],
  ["Harbour Café Ltd", "Company", "n/a", "Not affected", "line"],
];

const mtd: Film = {
  id: "mtd",
  tab: "MTD readiness",
  text: "See who has to join, when, and who is ready.",
  alt: "The Making Tax Digital thresholds drop each April. A client list is sorted by joining date, and one client's readiness is tracked.",
  poster: 11.4,
  Art: () => (
    <>
      <Title tone="ink">Who&apos;s next for Making Tax Digital?</Title>
      <Scene name="steps">
        <div className="f-cols">
          {[["£50,000", "April 2026", "Already in"], ["£30,000", "April 2027", "Next"], ["£20,000", "April 2028", "After that"]].map(([sum, when, tag], i) => (
            <div key={when} className={`f-col c${i}`}><span>{tag}</span><b>{sum}</b><span>{when}</span></div>
          ))}
        </div>
      </Scene>
      <Scene name="list" tone="ink">
        <div className="f-card wide">
          <div className="f-row"><b className="f-h">Client list</b><span className="f-h"><span className="total">0</span> checked</span></div>
          {clients.map(([name, work, income, when, tone]) => (
            <div key={name} className="f-tr cl"><b>{name}</b><span className="f-opt">{work}</span><span>{income}</span><span className={`f-chip ${tone} when`}>{when}</span></div>
          ))}
        </div>
      </Scene>
      <Scene name="one" tone="lime">
        <div className="f-two">
          <div className="f-card dark">
            <div className="f-head"><span className="f-av lime">PS</span><div><b>Priya Shah</b><span>Joins 6 April 2027</span></div></div>
            <List name="rd" items={["Digital records started", "Software connected", "Signed up with HMRC"]} />
          </div>
          <div className="f-stack">
            <div className="f-card nudge"><div className="f-head"><span className="f-av"><Mail /></span><div><b>Reminder sent</b><span>How to keep digital records</span></div></div></div>
            <div className="f-card due"><span>First update due</span><b className="f-huge">7 August</b></div>
          </div>
        </div>
      </Scene>
      <End title="Know who's ready. Chase who isn't." sub="Every client's status and deadlines in one list." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.3);
    d.scene("steps", 2.6);
    d.from(".f-col", { yPercent: 110 }, { yPercent: 0, duration: 1, stagger: 0.35, ease: "expo.out" }, 3);
    d.to(".c1", { backgroundColor: "#c7f36b", color: "#111", duration: 0.3 }, 4.9);
    d.to(".c1", { scale: 1.04, duration: 0.6 }, 4.9);
    d.scene("list", 6.4);
    d.camera("list", 6.5, 5.2);
    d.rise(".cl", 6.9, 0.1);
    d.count(".total", 186, 7.1, 2.2);
    d.pop(".when", 8.3, 0.28);
    d.to(".cl:nth-child(3), .cl:nth-child(5)", { backgroundColor: "#eef7d8", duration: 0.4 }, 10.2);
    d.scene("one", 11.8);
    d.camera("one", 11.9, 4.6, 14);
    d.tick(".rd-0", 12.7);
    d.rise(".nudge", 13.1);
    d.tick(".rd-1", 14);
    d.rise(".due", 14.3);
    d.tick(".rd-2", 15);
    d.end(16.2);
  },
};

/* 3. Email assistant */

const inbox = [
  ["Maya Cole", "When is my tax return due?", "Deadline", "lime"],
  ["Harbour Café Ltd", "Payslip for a new starter", "Payroll", "line"],
  ["Tom Reeve", "Letter from HMRC attached", "Urgent", "ink"],
  ["Leon Grant", "Can I claim for my van?", "Needs an accountant", "line"],
  ["Priya Shah", "March rent statement", "Documents", "line"],
];

const email: Film = {
  id: "email",
  tab: "Email assistant",
  text: "Sorted, looked up and drafted for approval.",
  alt: "Incoming client emails are labelled. One gets a drafted reply from the client record, which a person approves. A tax question goes to an accountant.",
  poster: 11.5,
  Art: () => (
    <>
      <Title tone="lime">Your inbox, sorted before you open it.</Title>
      <Scene name="inbox">
        <div className="f-card wide">
          {inbox.map(([from, subject, tag, tone], i) => (
            <div key={from} className={`f-tr mailrow mr-${i}`}><span className="f-av">{from.split(" ").map((w) => w[0]).slice(0, 2).join("")}</span><div className="f-sub2"><b>{from}</b><span>{subject}</span></div><span className={`f-chip ${tone} tag`}>{tag}</span></div>
          ))}
        </div>
      </Scene>
      <Scene name="reply" tone="ink">
        <div className="f-two">
          <div className="f-stack">
            <div className="f-card q"><b className="f-h">When is my tax return due?</b><span>Maya Cole</span></div>
            <div className="f-facts">
              {[["Return", "2025/26"], ["Due online", "31 January 2027"], ["Found in", "Client record"]].map(([k, v]) => <div key={k} className="f-fact look"><span>{k}</span><b>{v}</b></div>)}
            </div>
          </div>
          <div className="f-card draft">
            <span className="f-chip line">Draft reply</span>
            <p className="f-text"><Typed className="ty" text="Hi Maya, your 2025/26 return is due online by 31 January 2027. We still need your bank interest figure to finish it." /></p>
            <div className="f-btns"><span className="f-btn ghost">Edit</span><span className="f-btn ok">Approve and send<Pointer /></span></div>
            <div className="f-done"><Tick /><b>Sent to Maya</b></div>
          </div>
        </div>
      </Scene>
      <Scene name="route">
        <div className="f-route">
          <div className="f-card"><b className="f-h">Can I claim for my van?</b><span>Leon Grant</span></div>
          <i className="f-wire" />
          <div className="f-card dark who"><div className="f-head"><span className="f-av lime"><UserRound /></span><div><b>Sarah, accountant</b><span>Tax advice stays with a person</span></div></div></div>
        </div>
      </Scene>
      <End title="It drafts. You approve." sub="Replies wait until someone says yes." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.4);
    d.scene("inbox", 2.7);
    d.camera("inbox", 2.8, 4.2);
    d.rise(".mailrow", 3.1, 0.12);
    d.pop(".tag", 4.5, 0.2);
    d.to(".mr-0", { backgroundColor: "#ecece8", duration: 0.3 }, 6.1);
    d.scene("reply", 6.9);
    d.camera("reply", 7, 6, 14);
    d.rise(".look", 8, 0.3);
    d.focus("reply", 8.9, ".draft");
    d.type(".ty", 9.2, 2.1);
    d.press(".ok", 11.5);
    d.show(".f-done", 12.6);
    d.tick(".f-done", 12.7);
    d.focus("reply", 12.9);
    d.scene("route", 13.8);
    d.camera("route", 13.9, 2.8);
    d.grow(".f-wire", 14.7, 0, 1, 0.7);
    d.rise(".who", 15.2);
    d.end(16.9);
  },
};

/* 4. Bookkeeping checks */

const ledger = ["Harbour Fish Co", "Northside Timber", "Kent Fuels", "Parcel & Post", "Brightline Print", "City Parking", "Oak Street Rent", "Mill Lane Coffee", "Summit Phones", "Dane Tools", "Westgate Linen", "Orchard Signs"];

const books: Film = {
  id: "books",
  tab: "Bookkeeping checks",
  text: "Finds the odd ones. You decide.",
  alt: "412 transactions are checked against invoices and receipts. Three are flagged: a duplicate, a missing receipt and a wrong category. A person reviews them.",
  poster: 9.7,
  Art: () => (
    <>
      <Title tone="ink">412 transactions. Three need you.</Title>
      <Scene name="ledger">
        <div className="f-two f-ledger">
          <div className="f-window">
            <div className="f-roll">
              {[0, 1, 2].flatMap((n) => ledger.map((name, i) => (
                <div key={`${n}-${i}`} className="f-tr"><span className="f-dot"><Check strokeWidth={3.6} /></span><b>{name}</b><span>£{((i * 37 + n * 53) % 240 + 12).toFixed(0)}.{(10 + ((i * 13 + n * 7) % 90)).toFixed(0)}</span></div>
              )))}
            </div>
          </div>
          <div className="f-count"><b className="f-huge matched">0</b><span className="f-h">matched to an invoice or receipt</span></div>
        </div>
      </Scene>
      <Scene name="queue" tone="lime">
        <div className="f-flags">
          <div className="f-card flag fl-0"><span className="f-chip ink">Possible duplicate</span><b className="f-h">Northside Timber</b><span>£184.20, twice on 12 March</span><span className="f-btn fb-0">Remove one<Pointer /></span></div>
          <div className="f-card flag fl-1"><span className="f-chip ink">No receipt</span><b className="f-h">Brightline Print</b><span>£96.00 on 18 March</span><span className="f-btn fb-1">Ask client<Pointer /></span></div>
          <div className="f-card flag fl-2"><span className="f-chip ink">Check category</span><b className="f-h">Kent Fuels</b><span>Filed as rent. Motor costs?</span><span className="f-btn fb-2">Change it<Pointer /></span></div>
        </div>
      </Scene>
      <End title="It finds them. You decide." sub="Works alongside Xero and QuickBooks." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.4);
    d.scene("ledger", 2.7);
    d.camera("ledger", 2.8, 5);
    d.from(".f-roll", { yPercent: 0 }, { yPercent: -68, duration: 4, ease: "power2.inOut" }, 3.2);
    d.count(".matched", 409, 3.2, 4);
    d.scene("queue", 8);
    d.from(".flag", { y: "26em", rotate: 6 }, { y: 0, rotate: 0, duration: 1.1, stagger: 0.16, ease: "expo.out" }, 8.5);
    [0, 1, 2].forEach((i) => {
      d.focus("queue", 9.9 + i * 1.7, `.fl-${i}`, 1.6);
      d.press(`.fb-${i}`, 10.6 + i * 1.7);
      d.to(`.fb-${i}`, { backgroundColor: "#c7f36b", color: "#111", duration: 0.2 }, 11.6 + i * 1.7);
    });
    d.focus("queue", 15.2);
    d.end(16.6);
  },
};

/* 5. Client onboarding */

const onboarding: Film = {
  id: "onboarding",
  tab: "Client onboarding",
  text: "One link in, a complete client file out.",
  alt: "A new client opens one link, fills in their details and uploads ID. The firm's checklist completes itself and the engagement letter waits for review.",
  poster: 11.2,
  Art: () => (
    <>
      <Title tone="lime">A new client, set up from one link.</Title>
      <Scene name="form">
        <div className="f-two">
          <div className="f-phone">
            <div className="f-head"><span className="f-av lime"><Building2 /></span><div><b>Your practice</b><span>Welcome aboard</span></div></div>
            {[["Business name", "Dane Studio Ltd"], ["VAT registered", "Yes, quarterly"], ["Previous accountant", "Mill & Co"]].map(([k, v], i) => (
              <div key={k} className={`f-field fi-${i}`}><span>{k}</span><b><Typed className={`fd-${i}`} text={v} /></b></div>
            ))}
            <div className="f-field up"><span><Paperclip /> Photo ID</span><div className="f-bar"><i className="bu" /></div></div>
            <span className="f-btn ok">Send<Pointer /></span>
          </div>
          <div className="f-card dark">
            <b className="f-h">Dane Studio Ltd</b>
            <List name="ob" items={["Client record created", "ID check sent to your provider", "Previous accountant contacted", "Engagement letter drafted"]} />
          </div>
        </div>
      </Scene>
      <Scene name="letter" tone="ink">
        <div className="f-read">
          <div className="f-paper">
            <b className="f-h">Engagement letter</b>
            <span>Dane Studio Ltd</span>
            <div className="f-lines">{[92, 84, 95, 60, 88, 91, 45].map((w, i) => <i key={i} style={{ width: `${w}%` }} />)}</div>
            <span className="f-stamp"><Check strokeWidth={3.4} />Approved</span>
          </div>
          <div className="f-stack">
            <div className="f-card"><span className="f-chip line"><ShieldCheck />Your template</span><b className="f-h">Ready for your review</b><span className="f-btn yes">Approve<Pointer /></span></div>
          </div>
        </div>
      </Scene>
      <End title="Nothing missing. Ready to start." sub="Your firm still makes the checks and signs off." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.3);
    d.scene("form", 2.6);
    d.camera("form", 2.7, 8);
    d.focus("form", 3.2, ".f-phone", 1.22);
    d.type(".fd-0", 3.8, 0.8);
    d.type(".fd-1", 4.6, 0.5);
    d.type(".fd-2", 5.2, 0.6);
    d.grow(".bu", 5.9, 0, 1, 0.9);
    d.press(".ok", 6.6);
    d.to(".ok", { backgroundColor: "#c7f36b", color: "#111", duration: 0.2 }, 7.6);
    d.focus("form", 7.6);
    d.tick(".ob", 8.2, 0.5);
    d.scene("letter", 10.6);
    d.camera("letter", 10.7, 4, 16);
    d.press(".yes", 12);
    d.from(".f-stamp", { scale: 2.2, autoAlpha: 0, rotate: -16 }, { scale: 1, autoAlpha: 1, rotate: -7, duration: 0.4, ease: "power4.in" }, 13);
    d.end(14.6);
  },
};

/* 6. Enquiry follow-up */

const enquiries: Film = {
  id: "enquiries",
  tab: "Lead follow-up",
  text: "Every enquiry answered, booked and tracked.",
  alt: "An enquiry arrives from search, ads or the website. It is qualified, gets a reply, books a call, and the source of each new client is tracked.",
  poster: 10.6,
  Art: () => (
    <>
      <Title tone="lime">Every enquiry answered. Day or night.</Title>
      <Scene name="lead">
        <div className="f-route">
          <div className="f-srcs"><span className="f-chip ink src"><Search />Google search</span><span className="f-chip ink src"><Megaphone />Paid ads</span><span className="f-chip ink src"><Globe />Website</span></div>
          <i className="f-wire w1" />
          <div className="f-card lead">
            <span>New enquiry, 21:42</span>
            <b className="f-h">We&apos;re six staff and need payroll and year end.</b>
            <div className="f-btns"><span className="f-chip line fit">Limited company</span><span className="f-chip line fit">Payroll</span><span className="f-chip lime fit">Good fit</span></div>
          </div>
        </div>
      </Scene>
      <Scene name="chat" tone="ink">
        <div className="f-two">
          <div className="f-phone f-chat">
            <p className="f-msg me">We&apos;re six staff and need payroll and year end.</p>
            <p className="f-msg a1">Thanks Jo, we can help with both. When suits you for a call?</p>
            <div className="f-slots"><span className="f-btn ghost">Tue 10:00</span><span className="f-btn ghost pick">Wed 14:30<Pointer /></span></div>
            <p className="f-msg yes booked"><Check strokeWidth={3.4} />Booked for Wednesday, 14:30</p>
          </div>
          <div className="f-stack">
            {["Replied", "Call booked", "Reminder set"].map((t) => <div key={t} className="f-card step"><div className="f-inline"><Tick /><b className="f-h">{t}</b></div></div>)}
          </div>
        </div>
      </Scene>
      <Scene name="won">
        <div className="f-card wide f-won">
          <div className="f-row"><b className="f-h">Where new clients came from</b><ArrowUpRight /></div>
          {[["Google search", 9, "lime"], ["Referrals", 6, ""], ["Paid ads", 4, ""]].map(([name, n, tone], i) => (
            <div key={name} className="f-hbar"><b>{name}</b><div><i className={`hb ${tone}`} style={{ width: `${Number(n) * 10}%` }} /><b className={`hn hn-${i}`}>{n}</b></div></div>
          ))}
        </div>
      </Scene>
      <End title="See which enquiries become clients." sub="Then put the budget where it works." />
    </>
  ),
  cut(d) {
    d.words(".sc-title", 0.2);
    d.wordsOut(".sc-title", 2.4);
    d.scene("lead", 2.7);
    d.camera("lead", 2.8, 4.4);
    d.pop(".src", 3.2, 0.16);
    d.grow(".w1", 3.9, 0, 1, 0.6);
    d.rise(".lead", 4.3);
    d.pop(".fit", 5.3, 0.25);
    d.scene("chat", 7.2);
    d.camera("chat", 7.3, 5, 14);
    d.rise(".me", 7.7);
    d.rise(".a1", 8.5);
    d.rise(".f-slots", 9);
    d.focus("chat", 8, ".f-chat", 1.3);
    d.focus("chat", 10.9);
    d.tick(".step:nth-child(1)", 8.8);
    d.press(".pick", 9.5);
    d.to(".pick", { backgroundColor: "#111", color: "#fff", duration: 0.2 }, 10.4);
    d.rise(".booked", 10.7);
    d.tick(".step:nth-child(2)", 11.4);
    d.tick(".step:nth-child(3)", 11.8);
    d.scene("won", 12.6);
    d.camera("won", 12.7, 3.6);
    d.grow(".hb", 13.3, 0, 1, 1, 0.2);
    d.pop(".hn", 14, 0.2);
    d.end(16.2);
  },
};

export const films = { documents, mtd, email, books, onboarding, enquiries };
export type FilmId = keyof typeof films;
