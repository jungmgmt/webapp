/*
THESIS: A CEO can see what Lux Pro is, how a referral counts, and what it costs, without reading the repo.
OWN-WORLD: Cream canvas, ink type, magenta actions, Newsreader headlines, white cards, one dark ink stats band.
STORY: The visitor understands the beautician sidecar, believes the register stays independent, and sees what is still open.
FIRST VIEWPORT: Headline and one-paragraph lock on the left; current beautician home mock on the right; loop and cost actions under the copy.
FORM: SaaS landing composition from the user reference, dressed in the admin and app palette.
*/

import { StakeholderFlow, SystemDiagram } from "@/components/brief-diagrams";
import { LogoTile, type BrandName } from "@/components/brand-logo";
import { CountUp } from "@/components/count-up";
import { PhoneStage } from "@/components/phone-stage";
import { SiteHeader } from "@/components/site-header";

const stack: {
  tech: string;
  name: string;
  line: string;
  brand: BrandName;
}[] = [
  { tech: "Expo", name: "Beautician app", line: "Saves the phone", brand: "expo" },
  { tech: "Next.js", name: "Admin", line: "Adds partners, checks sales", brand: "nextjs" },
  { tech: "Supabase", name: "Database", line: "Holds the count", brand: "supabase" },
  { tech: "Lightsail", name: "Worker", line: "Copies both feeds", brand: "lightsail" },
  { tech: "Lightspeed", name: "Register", line: "Owns the sale", brand: "lightspeed" },
  { tech: "TapMango", name: "Shopper points", line: "Stays in place", brand: "tapmango" },
];

const costs = [
  { name: "Supabase Pro", amount: "$25" },
  { name: "Lightsail Micro", amount: "$7" },
  { name: "Nightly dump", amount: "few $" },
  { name: "Twilio Verify", amount: "usage" },
  { name: "Vercel", amount: "confirm" },
  { name: "PITR", amount: "later" },
];

const done = [
  "Phone-only save",
  "Count matcher",
  "Admin + import",
  "Sale line items",
  "No Lux discount",
];

const open = [
  "Worker skip code",
  "Lightsail deploy",
  "Block second pending",
  "Home / Account copy",
  "First partner phones",
];

const system = [
  {
    title: "Apps talk to Supabase",
    body: "Beautician app and admin read and write there.",
  },
  {
    title: "Worker copies the feeds",
    body: "Lightspeed sales and TapMango phones land in Supabase.",
  },
  {
    title: "Register stays independent",
    body: "If Lux is down, Decatur still sells.",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to brief
      </a>
      <SiteHeader />
      <main id="main">
        <section className="hero" id="top">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="kicker">What we built</p>
              <h1>Save the phone. Count the checkout.</h1>
              <p className="lede">
                Beautician app for Decatur. A saved phone counts when that
                client pays.
              </p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#loop">
                  The loop
                </a>
                <a className="btn btn-secondary" href="#costs">
                  Costs
                </a>
              </div>
            </div>
            <PhoneStage />
          </div>
        </section>

        <section className="band" aria-label="Staging scale">
          <div className="wrap">
            <div className="band-grid">
              <div className="band-stat">
                <strong>
                  <CountUp value={196493} />
                </strong>
                <span>Customers imported</span>
              </div>
              <div className="band-stat">
                <strong>
                  <CountUp value={6} />
                </strong>
                <span>Stores in staging</span>
              </div>
              <div className="band-stat">
                <strong>
                  <CountUp value={20.1} decimals={1} suffix="M" />
                </strong>
                <span>Opening points</span>
              </div>
              <div className="band-stat">
                <strong>
                  <CountUp value={1} />
                </strong>
                <span>Live store: Decatur</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="loop">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>How a referral counts</h2>
              <p>Each person does one job. Staff cross-check both phones. A void puts the phone back to pending.</p>
            </div>
            <StakeholderFlow />
          </div>
        </section>

        <section className="section" id="system">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>What talks to what</h2>
            </div>
            <SystemDiagram />
            <div className="system-row reveal-stagger">
              {system.map((item) => (
                <article className="system-node" key={item.title}>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="stack">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>Tech stack</h2>
            </div>
            <div className="stack-grid reveal-stagger">
              {stack.map((item) => (
                <article className="stack-item" key={item.name}>
                  <LogoTile name={item.brand} />
                  <p className="kicker">{item.tech}</p>
                  <h3>{item.name}</h3>
                  <p>{item.line}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="costs">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>Monthly cost</h2>
              <p>Planning estimates, not invoices.</p>
            </div>
            <div className="cost-layout reveal">
              <aside className="cost-total">
                <p className="kicker">Core floor</p>
                <p className="amount">~$32</p>
                <p>Supabase + Lightsail. Twilio is off.</p>
              </aside>
              <div className="cost-list">
                {costs.map((row) => (
                  <div className="cost-row" key={row.name}>
                    <strong>{row.name}</strong>
                    <b>{row.amount}</b>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="scope">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>This ship, and later</h2>
            </div>
            <div className="scope reveal-stagger">
              <article className="scope-col now">
                <h3>This ship</h3>
                <ul>
                  <li>Beauticians only</li>
                  <li>Decatur</li>
                  <li>Phone only</li>
                  <li>Count, not credit</li>
                  <li>TapMango keeps points</li>
                  <li>Fake OTP for now</li>
                </ul>
              </article>
              <article className="scope-col">
                <h3>Later</h3>
                <ul>
                  <li>Customer app</li>
                  <li>Live earn</li>
                  <li>TapMango cutover</li>
                  <li>Other stores</li>
                  <li>Tablets</li>
                  <li>Dashboard rebuild</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section className="section" id="status">
          <div className="wrap">
            <div className="section-head reveal">
              <h2>Where the build stands</h2>
            </div>
            <div className="status-board reveal-stagger">
              <div className="status-col">
                <h3>Done</h3>
                {done.map((item) => (
                  <article className="status-item" key={item}>
                    <strong>
                      {item}
                      <span className="tag tag-done">Done</span>
                    </strong>
                  </article>
                ))}
              </div>
              <div className="status-col">
                <h3>Open</h3>
                {open.map((item) => (
                  <article className="status-item" key={item}>
                    <strong>
                      {item}
                      <span className="tag tag-open">Open</span>
                    </strong>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="wrap">Internal brief · demo numbers</div>
      </footer>
    </>
  );
}
