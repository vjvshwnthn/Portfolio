import { Target, Rocket, Megaphone, TrendingUp, Users, Compass } from "lucide-react";
import Nav from "./components/Nav";
import TimelineItem from "./components/TimelineItem";
import CompetencyCard from "./components/CompetencyCard";
import ProcessStepCard from "./components/ProcessStepCard";

const processSteps = [
  {
    icon: Target,
    step: 1,
    title: "Align",
    subtitle: "With your business",
    description:
      "We start with an in-depth working session on your business model, product, and goals — especially the technical parts a generalist marketer would gloss over. This grounds everything that follows in how your buyer actually evaluates you.",
  },
  {
    icon: Compass,
    step: 2,
    title: "Position",
    subtitle: "Your category narrative",
    description:
      "We turn complexity into a category — positioning, messaging, and ICP work that gives technical buyers language they can repeat internally when they champion you.",
  },
  {
    icon: Rocket,
    step: 3,
    title: "Execute",
    subtitle: "The go-to-market engine",
    description:
      "From there we build and run the engine — demand generation, brand, sales enablement — so the narrative turns into pipeline, not just applause.",
  },
];

const competencies = [
  {
    icon: Target,
    eyebrow: "Strategy & positioning",
    title: "We Turn Complexity Into a Category",
    detail:
      "Category creation, product positioning, and ICP-driven research for complex, technical B2B solutions.",
  },
  {
    icon: Rocket,
    eyebrow: "Go-to-market & demand gen",
    title: "We Build the Full-Funnel Engine",
    detail:
      "Launch planning, full-funnel pipeline programs — SEO, AEO, performance, ABM-style outbound — and sales enablement.",
  },
  {
    icon: Megaphone,
    eyebrow: "Brand & content",
    title: "We Earn the Trust That Sells",
    detail:
      "Brand identity ownership, thought-leadership platforms, PR, analyst and media relations, integrated campaigns.",
  },
  {
    icon: TrendingUp,
    eyebrow: "Growth & performance",
    title: "We Make the Pipeline Compound",
    detail:
      "Data-driven campaign management, pipeline contribution, agency management, continuous channel optimization.",
  },
  {
    icon: Users,
    eyebrow: "Team & stakeholder leadership",
    title: "We Build Functions, Not Just Campaigns",
    detail:
      "Building marketing functions from scratch, cross-functional alignment with Product, Sales, and Customer Success.",
  },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main id="top" className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-4xl px-6 pb-24 pt-20 text-center md:pt-28">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-text-muted">
            Head of Marketing — Quantum Technology
          </p>
          <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.2] text-text-primary md:text-5xl">
            I build the language markets use{" "}
            <em className="font-display italic text-accent">
              before they know they need it.
            </em>
          </h1>
          <p className="mx-auto mt-8 max-w-xl font-body text-base leading-relaxed text-text-muted md:text-lg">
            <span className="font-semibold text-text-primary">
              20+ years building brand, demand generation, and go-to-market
              engines
            </span>{" "}
            — from category leaders like HSBC and Airtel to disruptive,
            high-growth technology companies. Currently defining the category
            for quantum technology, for buyers who evaluate everything on ROI
            and very little on hype.
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#contact"
              className="rounded-lg bg-accent px-7 py-4 font-display text-sm font-bold text-white shadow-lg shadow-accent-soft transition-opacity hover:opacity-90"
            >
              Let&apos;s Talk About Your Category
            </a>
          </div>
        </section>

        {/* Now — BQP Tech */}
        <section id="now" className="border-t border-surface-line bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
              Now
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold text-text-primary md:text-4xl">
              Building a category that barely exists yet.
            </h2>
            <p className="mt-6 max-w-2xl font-body leading-relaxed text-text-muted">
              At BQP Tech, I own marketing strategy end-to-end for a
              deep-tech product — defining category positioning and narrative
              to establish Quantum Tech as a recognized category among
              technical and enterprise buyers. That means designing GTM plans
              for product releases, translating technical capability into
              commercial, buyer-ready messaging, and building scalable
              inbound and outbound demand engines using SEO, AEO
              (answer-engine optimization), performance marketing, and PR.
              Community seeding and thought leadership do the rest — earning
              trust with an audience that evaluates cutting-edge innovation
              for a living.
            </p>
          </div>
        </section>

        {/* Fractional CMO services */}
        <section id="work-with-me" className="mx-auto max-w-5xl px-6 py-24">
          <p className="text-center font-display text-xs font-bold uppercase tracking-widest text-accent">
            Fractional CMO Services
          </p>
          <h2 className="mx-auto mt-4 max-w-3xl text-center font-display text-4xl font-extrabold leading-tight text-text-primary md:text-5xl">
            How I Help You Build the Category
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-center font-body leading-relaxed text-text-muted">
            Early-stage and scale-up companies often have the product but not
            the language to sell it. Through Connect the Dots, I work as a
            fractional CMO for technical, B2B, and deep-tech teams —
            embedding just long enough to align the story, build the
            go-to-market engine, and hand off a marketing function that runs
            without me.
          </p>
          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {processSteps.map((s) => (
              <ProcessStepCard key={s.step} {...s} />
            ))}
          </div>
        </section>

        {/* Track record */}
        <section id="record" className="border-t border-surface-line mx-auto max-w-5xl px-6 py-20">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
            Track record
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold text-text-primary md:text-4xl">
            Two decades, four industries, one throughline.
          </h2>
          <p className="mt-6 max-w-2xl font-body leading-relaxed text-text-muted">
            Media, banking, telecom, deep-tech — different products, same
            job: take something complicated and give it a narrative a market
            can act on.
          </p>

          <div className="mt-12">
            <TimelineItem
              role="Brand Head"
              org="The Economic Times (Times Group)"
              dates="2012 – 2019"
              description="Owned brand strategy and P&L, driving advertising revenue through strategic positioning and thought-leadership platforms across ET sub-brands in print, OOH, and digital. Directed integrated campaigns and ran joint GTMs with media and PR agencies to generate MQLs/SQLs from B2B scale-up and startup advertisers — the full-funnel muscle now applied to enterprise demand generation."
            />
            <TimelineItem
              role="VP & Marketing Head, Commercial Banking"
              org="HSBC"
              dates="2007 – 2012"
              description="Brand and marketing custodian for the commercial banking business — sponsorships, ATL/PR media, direct campaigns, and brand-health research. Built thought-leadership platforms and led product launch, migration, and cross-sell campaigns across a large enterprise base, plus sales pipeline automation — an early version of the marketing-to-revenue alignment central to B2B growth today."
            />
            <TimelineItem
              role="Product Lead, SMB Category"
              org="Airtel Enterprise Services"
              dates="2004 – 2006"
              description="Built a channel partner ecosystem to serve the mid-market and small enterprise segment through solutioning, sales enablement, and incentive and training programs."
            />
            <TimelineItem
              role="Earlier roles"
              org="HCL · Samsung · Xerox · HFCL"
              dates="1996 – 2004"
              description="Assistant Manager (HCL Infosystems), Sr. Executive (Samsung Electronics), Deputy Manager (Xerox Ltd), Graduate Engineer Trainee (HFCL) — the operational and engineering foundation everything after was built on."
            />
          </div>
        </section>

        {/* Founder venture */}
        <section
          id="venture"
          className="border-t border-surface-line bg-surface"
        >
          <div className="mx-auto max-w-5xl px-6 py-20">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
              Founder, Connect the Dots
            </p>
            <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold text-text-primary md:text-4xl">
              Helping startups go from 0 to 1. Since 2019.
            </h2>
            <p className="mt-6 max-w-2xl font-body leading-relaxed text-text-muted">
              A venture working with startups and accelerator portfolio
              companies on positioning, branding, and go-to-market — the
              earliest, hardest stretch of a company&apos;s story, where the
              right narrative decides whether the rest of it gets a chance to
              work. Engagements have ranged from hands-on growth consulting
              for early-stage startups to a Director role at Samhita Social
              Ventures, seeding a returnable-grant product for
              bottom-of-pyramid wage workers into the CSR ecosystem — market
              development, alliances, and lead generation for a category of
              impact finance that needed the same category-building
              playbook as any other.
            </p>
          </div>
        </section>

        {/* Core competencies */}
        <section className="mx-auto max-w-5xl px-6 py-20">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
            What I bring
          </p>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-bold text-text-primary md:text-4xl">
            Core competencies
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {competencies.map((c) => (
              <CompetencyCard key={c.title} {...c} />
            ))}
          </div>
        </section>

        {/* Recognition & credentials */}
        <section className="border-t border-surface-line bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
              Recognition & credentials
            </p>
            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              <div>
                <p className="font-display text-lg font-bold text-text-primary">
                  Effie Award
                </p>
                <p className="font-body text-xs text-text-muted">
                  Marketing effectiveness
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-text-primary">
                  Google Ads · Google Display
                </p>
                <p className="font-body text-xs text-text-muted">Google</p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-text-primary">
                  Social Media Certification
                </p>
                <p className="font-body text-xs text-text-muted">
                  HubSpot Academy
                </p>
              </div>
              <div>
                <p className="font-display text-lg font-bold text-text-primary">
                  Advanced SEO
                </p>
                <p className="font-body text-xs text-text-muted">SEMrush</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mx-auto max-w-5xl px-6 py-24">
          <p className="font-display text-xs font-bold uppercase tracking-widest text-accent">
            Contact
          </p>
          <h2 className="mt-4 max-w-xl font-display text-3xl font-bold text-text-primary md:text-4xl">
            Building something that needs a category of its own?
          </h2>
          <div className="mt-8 flex flex-wrap gap-6 font-display text-sm font-semibold">
            <a
              href="mailto:vjvshwnthn@gmail.com"
              className="text-accent underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              vjvshwnthn@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/vijayvishwanathan/"
              target="_blank"
              rel="noreferrer"
              className="text-text-muted underline underline-offset-4 transition-colors hover:text-text-primary"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>
      <footer className="bg-nav px-6 py-8">
        <p className="mx-auto max-w-5xl font-body text-xs text-text-on-nav">
          Vijay Vishwanathan · Chennai, India · Always up for a conversation
          on marketing, marathons, or calisthenics.
        </p>
      </footer>
    </>
  );
}
