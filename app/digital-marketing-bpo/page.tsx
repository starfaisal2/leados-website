import type { Metadata } from "next";

const URL = "https://www.myleados.ai/digital-marketing-bpo";
const WA = (msg: string) => `https://wa.me/971568350424?text=${encodeURIComponent(msg)}`;
const CTA_URL = WA("Hi LeadOS, I'd like a free growth audit for digital marketing / call centre services");

export const metadata: Metadata = {
  title: "Digital Marketing, Web Development & Call Centre Services",
  description:
    "Meta ads, Google ads, SEO, social media management, website development and a managed call centre team, all connected to an AI CRM that answers every lead. Serving businesses worldwide. Get a free growth audit.",
  alternates: { canonical: URL },
  openGraph: {
    title: "Digital Marketing, Web Development & Call Centre Services | LeadOS",
    description:
      "We run the ads, build the website, answer every lead with AI and follow up with a real team. One partner, one report.",
    url: URL,
    siteName: "LeadOS",
    type: "website",
  },
};

const SERVICES = [
  { tag: "Paid media", title: "Meta ads (Facebook & Instagram)", desc: "Lead-generation and click-to-WhatsApp campaigns built around your offer, with creative testing and weekly optimisation. Every lead lands straight in your CRM." },
  { tag: "Paid media", title: "Google ads & search", desc: "Search, Performance Max and call-tracking campaigns for people already looking for what you sell, with conversion tracking set up properly from day one." },
  { tag: "Organic", title: "SEO & content", desc: "Technical fixes, keyword research and a steady stream of useful articles published on your own domain, powered by our Auto SEO engine." },
  { tag: "Organic", title: "Social media management", desc: "Content calendar, posts, reels, stories and community replies across Instagram, Facebook, TikTok and LinkedIn, in your brand voice." },
  { tag: "Build", title: "Web development", desc: "Fast, mobile-first business websites and landing pages built to convert, wired to your forms, WhatsApp and booking calendar." },
  { tag: "Build", title: "Branding & creative", desc: "Logo refresh, social templates, ad creatives and short-form video so every channel looks like one company." },
  { tag: "Automation", title: "AI CRM, WhatsApp & Voice AI", desc: "LeadOS answers WhatsApp, Instagram, Messenger, web chat and phone calls instantly, qualifies the lead and books the appointment." },
  { tag: "People", title: "Call centre & BPO", desc: "A managed human team for inbound calls, outbound follow-up, appointment setting, customer support and back-office work." },
];

const BPO = [
  ["Inbound call handling", "Answer, route and log every call during your opening hours or around the clock."],
  ["Lead qualification & follow-up", "Call every new lead quickly, ask the right questions and pass on only the serious ones."],
  ["Appointment setting", "Book and confirm visits, consultations and demos, and chase no-shows."],
  ["Customer support", "Order, booking and account queries by phone, WhatsApp, email and chat."],
  ["Reactivation campaigns", "Call old enquiries and past customers with a clear offer and track what comes back."],
  ["Back-office support", "Data entry, CRM clean-up, reporting and admin that keeps your team free to sell."],
];

const COMPARE = [
  ["Ads run by one agency, leads handled by someone else", "Ads, website, AI replies and call team under one roof"],
  ["Leads wait hours for a first reply", "AI replies in seconds, a person follows up by phone"],
  ["Reports show clicks and impressions", "Reports follow each lead from ad to booking in the CRM"],
  ["You pay an agency and also a separate call centre", "One partner, one plan, one point of contact"],
];

const STEPS = [
  ["Free growth audit", "We review your website, ads, social profiles and how fast leads are answered today, then show you where enquiries are leaking."],
  ["Plan & setup", "We agree goals, build or fix the website, set up tracking, connect LeadOS and brief your team and ours."],
  ["Launch & answer", "Campaigns go live. Every lead gets an instant AI reply, then a call or message from your team or ours."],
  ["Report & improve", "You get a simple monthly report on leads, bookings and cost per booking, and we keep improving what works."],
];

const INDUSTRIES = ["Aesthetic & medical clinics", "Dental clinics", "Real estate", "Law & professional services", "Restaurants & hospitality", "Home services", "E-commerce", "Education & training"];

const FAQ = [
  { q: "What digital marketing services do you offer?", a: "Meta (Facebook and Instagram) ads, Google ads, SEO and content, social media management, website and landing page development, and branding and creative. Everything connects to LeadOS so leads are answered and tracked." },
  { q: "Do you offer call centre and BPO services?", a: "Yes. We provide managed teams for inbound calls, outbound lead follow-up, appointment setting, customer support and back-office tasks. We scope the team around your hours, languages and volumes." },
  { q: "How is this different from a normal marketing agency?", a: "Most agencies stop at the click. We also answer the lead with AI in seconds and follow up with a real person, so the money you spend on ads turns into bookings instead of unanswered messages." },
  { q: "Do I need to use LeadOS CRM?", a: "It is included with our managed plans because it is how we measure results. If you already use another system, tell us during the audit and we will discuss options." },
  { q: "How much does it cost?", a: "It depends on the services, ad budget and team size you need. We give a fixed quote after the free audit. Ad spend is paid directly to Meta and Google, never marked up." },
  { q: "Do you work with businesses outside the UAE?", a: "We are headquartered in the UAE and work remotely with businesses in any country and time zone, including the Gulf, Europe, the UK, North America and Australia. Campaigns, reporting and calls are run in English, with Arabic and other languages available on request." },
  { q: "How quickly can we start?", a: "After the audit and sign-off we can usually begin setup within days. The timeline depends on whether you need a new website, new ad creative or both." },
];

const schema = [
  {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "LeadOS Digital Marketing & BPO",
    url: URL,
    description: "Digital marketing, web development and managed call centre services connected to an AI CRM.",
    areaServed: "Worldwide",
    provider: { "@type": "Organization", name: "LeadOS", url: "https://www.myleados.ai" },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.desc } })),
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  },
  {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.myleados.ai" },
      { "@type": "ListItem", position: 2, name: "Digital Marketing & BPO", item: URL },
    ],
  },
];

const css = `
.dmb{--bg:#060b18;--panel:#0d1526;--line:rgba(255,255,255,.08);--tx:#f1f5f9;--mut:#94a3b8;--acc:#6366f1;--acc2:#22d3ee;background:var(--bg);color:var(--tx);font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.6}
.dmb *{box-sizing:border-box}
.dmb a{color:inherit}
.dmb-w{max-width:1160px;margin:0 auto;padding:0 24px}
.dmb-sec{padding:84px 0}
.dmb-eyebrow{display:inline-block;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--acc2);margin-bottom:14px}
.dmb h1{font-size:clamp(38px,5.4vw,66px);line-height:1.04;letter-spacing:-.03em;font-weight:900;margin:0 0 22px;text-wrap:balance}
.dmb h2{font-size:clamp(28px,3.6vw,42px);line-height:1.12;letter-spacing:-.02em;font-weight:800;margin:0 0 14px;text-wrap:balance}
.dmb h3{font-size:18px;margin:0 0 8px;font-weight:700}
.dmb p{margin:0}
.dmb-lead{font-size:clamp(17px,2vw,20px);color:var(--mut);max-width:620px}
.dmb-grad{background:linear-gradient(90deg,#818cf8,#22d3ee);-webkit-background-clip:text;background-clip:text;color:transparent}
.dmb-btns{display:flex;gap:12px;flex-wrap:wrap;margin:32px 0 14px}
.dmb-btn{display:inline-flex;align-items:center;gap:8px;font-weight:700;font-size:16px;padding:15px 28px;border-radius:10px;text-decoration:none;transition:transform .15s}
.dmb-btn:hover{transform:translateY(-1px)}
.dmb-btn:focus-visible,.dmb-faq summary:focus-visible{outline:2px solid var(--acc2);outline-offset:3px}
.dmb-b1{background:linear-gradient(135deg,#4f46e5,#6366f1);color:#fff;box-shadow:0 8px 28px rgba(99,102,241,.35)}
.dmb-b2{background:rgba(255,255,255,.06);border:1px solid var(--line);color:var(--tx)}
.dmb-note{font-size:13px;color:#64748b}
.dmb-hero{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,.85fr);gap:56px;align-items:center}
.dmb-flow{background:var(--panel);border:1px solid var(--line);border-radius:18px;padding:26px;display:grid;gap:12px}
.dmb-flow-row{display:flex;gap:14px;align-items:center;background:rgba(255,255,255,.03);border:1px solid var(--line);border-radius:12px;padding:14px 16px}
.dmb-flow-n{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;font-weight:800;font-size:14px;background:rgba(99,102,241,.2);color:#a5b4fc}
.dmb-flow-row b{display:block;font-size:15px}
.dmb-flow-row span{font-size:13px;color:var(--mut)}
.dmb-strip{border-block:1px solid var(--line);padding:18px 0}
.dmb-strip ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:10px 28px;justify-content:center;color:var(--mut);font-size:14px;font-weight:600}
.dmb-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:40px}
.dmb-card{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:22px}
.dmb-card p{color:var(--mut);font-size:14.5px}
.dmb-tag{display:inline-block;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#a5b4fc;margin-bottom:10px}
.dmb-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:start}
.dmb-cmp{margin-top:36px;border:1px solid var(--line);border-radius:14px;overflow:hidden;background:var(--panel)}
.dmb-cmp-h,.dmb-cmp-r{display:grid;grid-template-columns:1fr 1fr}
.dmb-cmp-h div{padding:14px 20px;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
.dmb-cmp-h div:first-child{color:#64748b}
.dmb-cmp-h div:last-child{color:var(--acc2);background:rgba(34,211,238,.06)}
.dmb-cmp-r div{padding:16px 20px;border-top:1px solid var(--line);font-size:15px}
.dmb-cmp-r div:first-child{color:var(--mut)}
.dmb-cmp-r div:last-child{background:rgba(34,211,238,.04)}
.dmb-list{list-style:none;margin:28px 0 0;padding:0;display:grid;gap:14px}
.dmb-list li{display:grid;grid-template-columns:22px 1fr;gap:12px}
.dmb-list svg{margin-top:3px;color:var(--acc2)}
.dmb-list b{display:block;font-size:16px}
.dmb-list span{color:var(--mut);font-size:14.5px}
.dmb-steps{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px;margin-top:40px;counter-reset:s}
.dmb-step{border-top:2px solid var(--acc);padding-top:18px}
.dmb-step:before{counter-increment:s;content:"Step " counter(s);display:block;font-size:12px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#a5b4fc;margin-bottom:8px}
.dmb-step p{color:var(--mut);font-size:14.5px}
.dmb-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:28px}
.dmb-chip{padding:9px 16px;border:1px solid var(--line);border-radius:999px;font-size:14px;color:var(--mut);background:var(--panel)}
.dmb-faq{margin-top:32px;display:grid;gap:10px;max-width:820px}
.dmb-faq details{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:0 20px}
.dmb-faq summary{cursor:pointer;padding:18px 0;font-weight:700;font-size:16px;list-style:none;display:flex;justify-content:space-between;gap:16px}
.dmb-faq summary::-webkit-details-marker{display:none}
.dmb-faq summary:after{content:"+";color:var(--acc2);font-size:22px;line-height:1}
.dmb-faq details[open] summary:after{content:"\\2212"}
.dmb-faq details p{padding:0 0 18px;color:var(--mut);font-size:15px}
.dmb-cta{background:linear-gradient(135deg,rgba(79,70,229,.25),rgba(34,211,238,.12));border:1px solid var(--line);border-radius:22px;padding:clamp(32px,6vw,64px);text-align:center}
.dmb-cta .dmb-lead{margin:0 auto}
.dmb-cta .dmb-btns{justify-content:center}
@media(max-width:980px){.dmb-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.dmb-steps{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px){.dmb-sec{padding:56px 0}.dmb-w{padding:0 18px}.dmb-hero,.dmb-two{grid-template-columns:1fr;gap:36px}.dmb-grid,.dmb-steps{grid-template-columns:1fr}.dmb-cmp-h,.dmb-cmp-r{grid-template-columns:1fr}.dmb-cmp-h div:first-child{display:none}.dmb-btn{width:100%;justify-content:center}}
@media(prefers-reduced-motion:reduce){.dmb-btn{transition:none}}
`;

const Check = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
);

export default function DigitalMarketingBpoPage() {
  return (
    <div className="dmb">
      <style dangerouslySetInnerHTML={{ __html: css }} />
      {schema.map((s, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(s) }} />
      ))}

      {/* HERO */}
      <section className="dmb-sec" style={{ paddingTop: 128 }}>
        <div className="dmb-w dmb-hero">
          <div>
            <span className="dmb-eyebrow">Digital marketing · Web · Call centre</span>
            <h1>
              Digital marketing, websites and a call centre team, <span className="dmb-grad">all in one place.</span>
            </h1>
            <p className="dmb-lead">
              <strong style={{ color: "#f1f5f9" }}>We bring you the leads. Then we make sure they get answered.</strong> Meta ads, Google ads, SEO, social media and web development, with a managed call team and the LeadOS AI CRM following up every enquiry.
            </p>
            <div className="dmb-btns">
              <a className="dmb-btn dmb-b1" href={CTA_URL} target="_blank" rel="noopener noreferrer">Get a free growth audit →</a>
              <a className="dmb-btn dmb-b2" href="#services">See our services</a>
            </div>
            <p className="dmb-note">Free audit · No contract to start · Serving clients worldwide</p>
          </div>

          <div className="dmb-flow" aria-label="How a lead moves through our system">
            {[
              ["Ad or search click", "Meta, Google or your website"],
              ["Instant AI reply", "WhatsApp, chat or phone, in your language"],
              ["Human follow-up", "Our call team or yours calls the lead"],
              ["Booked and tracked", "Appointment in your calendar, source in the CRM"],
            ].map(([t, d], i) => (
              <div className="dmb-flow-row" key={t}>
                <div className="dmb-flow-n">{i + 1}</div>
                <div><b>{t}</b><span>{d}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="dmb-strip">
        <div className="dmb-w">
          <ul>
            {["Strategy", "Meta & Google ads", "SEO", "Social media", "Web development", "AI CRM", "Call centre"].map((x) => <li key={x}>{x}</li>)}
          </ul>
        </div>
      </div>

      {/* SERVICES */}
      <section className="dmb-sec" id="services">
        <div className="dmb-w">
          <span className="dmb-eyebrow">What we do</span>
          <h2>Everything you need to get found, get leads and close them</h2>
          <p className="dmb-lead">Pick one service or let us run the whole funnel. Everything reports into one dashboard.</p>
          <div className="dmb-grid">
            {SERVICES.map((s) => (
              <article className="dmb-card" key={s.title}>
                <span className="dmb-tag">{s.tag}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* DIFFERENCE */}
      <section className="dmb-sec" style={{ background: "rgba(255,255,255,.02)" }}>
        <div className="dmb-w">
          <span className="dmb-eyebrow">Why LeadOS</span>
          <h2>Most agencies stop at the click. We don&apos;t.</h2>
          <p className="dmb-lead">Ad spend is wasted when leads wait for a reply. We built the CRM and the call team so nothing falls through.</p>
          <div className="dmb-cmp" role="table" aria-label="Typical agency compared with LeadOS">
            <div className="dmb-cmp-h" role="row"><div role="columnheader">Typical agency</div><div role="columnheader">LeadOS</div></div>
            {COMPARE.map(([a, b]) => (
              <div className="dmb-cmp-r" role="row" key={a}><div role="cell">{a}</div><div role="cell">{b}</div></div>
            ))}
          </div>
        </div>
      </section>

      {/* BPO */}
      <section className="dmb-sec" id="call-centre">
        <div className="dmb-w dmb-two">
          <div>
            <span className="dmb-eyebrow">Call centre & BPO</span>
            <h2>A trained team that picks up the phone for you</h2>
            <p className="dmb-lead">Calling every lead within minutes is the single biggest lift most businesses can make. We give you the people to do it, supported by AI that handles the first reply and the notes.</p>
            <div className="dmb-btns">
              <a className="dmb-btn dmb-b1" href={WA("Hi LeadOS, I'd like to discuss call centre / BPO services")} target="_blank" rel="noopener noreferrer">Discuss a call team →</a>
            </div>
          </div>
          <ul className="dmb-list">
            {BPO.map(([t, d]) => (
              <li key={t}><Check /><div><b>{t}</b><span>{d}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      {/* PROCESS */}
      <section className="dmb-sec" style={{ background: "rgba(255,255,255,.02)" }}>
        <div className="dmb-w">
          <span className="dmb-eyebrow">How it works</span>
          <h2>From audit to bookings in four steps</h2>
          <div className="dmb-steps">
            {STEPS.map(([t, d]) => (
              <div className="dmb-step" key={t}><h3>{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      {/* GLOBAL */}
      <section className="dmb-sec" style={{ background: "rgba(255,255,255,.02)" }}>
        <div className="dmb-w dmb-two">
          <div>
            <span className="dmb-eyebrow">Working with overseas clients</span>
            <h2>Run from the UAE, built for any market</h2>
            <p className="dmb-lead">You do not need an office next door. We plan, launch and report remotely, and meet you on the channels you already use.</p>
          </div>
          <ul className="dmb-list" style={{ marginTop: 0 }}>
            {[
              ["Local-market campaigns", "Ads, landing pages and messaging written for your country, your currency and your customers."],
              ["Your time zone", "Weekly check-ins and reporting scheduled around your working day."],
              ["Calls and chats covered", "Our call team and AI answer leads while you sleep, so enquiries from any time zone are handled."],
              ["Simple onboarding", "Everything starts online: a video call, a shared audit, and access to your ad accounts. No travel needed."],
            ].map(([t, d]) => (
              <li key={t}><Check /><div><b>{t}</b><span>{d}</span></div></li>
            ))}
          </ul>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="dmb-sec">
        <div className="dmb-w">
          <span className="dmb-eyebrow">Who we help</span>
          <h2>Built for businesses that live on enquiries</h2>
          <div className="dmb-chips">
            {INDUSTRIES.map((i) => <span className="dmb-chip" key={i}>{i}</span>)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="dmb-sec" style={{ paddingTop: 0 }}>
        <div className="dmb-w">
          <span className="dmb-eyebrow">FAQ</span>
          <h2>Questions we hear often</h2>
          <div className="dmb-faq">
            {FAQ.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="dmb-sec" style={{ paddingTop: 0 }}>
        <div className="dmb-w">
          <div className="dmb-cta">
            <h2>Find out where your leads are leaking</h2>
            <p className="dmb-lead">Send us your website and we will show you what to fix first, free and with no obligation.</p>
            <div className="dmb-btns">
              <a className="dmb-btn dmb-b1" href={CTA_URL} target="_blank" rel="noopener noreferrer">Get a free growth audit →</a>
              <a className="dmb-btn dmb-b2" href="/contact">Contact us</a>
            </div>
            <p className="dmb-note">WhatsApp +971 56 835 0424</p>
          </div>
        </div>
      </section>
    </div>
  );
}
