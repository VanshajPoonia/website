import Link from "next/link";
import { automation, builds, carePlans, careRows, training, type Plan } from "@/lib/pricing";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import Icon from "./Icon";

const colorOf = (n: number) => services.find((s) => s.chapter === n)?.color ?? "blue";

function PlanTable({ plans, detailed, caption }: { plans: Plan[]; detailed?: boolean; caption: string }) {
  return (
    <table className="prices__table">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">Plan</th>
          <th scope="col">For</th>
          {detailed ? <th scope="col">Includes</th> : null}
          <th scope="col" className="prices__num">
            From
          </th>
        </tr>
      </thead>
      <tbody>
        {plans.map((t) => (
          <tr key={t.name} data-color={colorOf(t.chapter)}>
            <th scope="row">
              <span className="marker" aria-hidden="true" />
              {t.name}
            </th>
            <td>{t.for}</td>
            {detailed ? (
              <td>
                <ul className="ticks">
                  {t.includes.map((i) => (
                    <li key={i}>
                      <Icon name="check" size={16} />
                      {i}
                    </li>
                  ))}
                </ul>
              </td>
            ) : null}
            <td className="prices__num mono">
              {t.from}
              {t.unit ?? ""}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Home page summary: the builds, then one line each for the rest. */
export function PriceList() {
  const extras = [
    { name: "Automation", price: `from ${automation[0].from}`, body: "Single workflows and full automation packages." },
    { name: "Care plans", price: `from ${carePlans[0].price}/month`, body: "Hosting, updates and monthly changes by the team that built it." },
    { name: "Training", price: `from ${training[1].from}`, body: "Admin walkthrough included. AI development training by the session." },
  ];
  return (
    <div className="prices">
      <PlanTable plans={builds} caption="Starting prices for builds" />
      <ul className="addons">
        {extras.map((a) => (
          <li key={a.name}>
            <span className="addons__name">{a.name}</span>
            <span className="addons__price mono">{a.price}</span>
            <span className="addons__body">{a.body}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BuildPrices() {
  return <PlanTable plans={builds} detailed caption="Website, store and platform builds" />;
}

export function AutomationPrices() {
  return <PlanTable plans={automation} detailed caption="Automation" />;
}

/** Care plans as a comparison sheet, one column per plan. */
export function CarePrices() {
  const cell = (v: boolean | string) =>
    v === true ? (
      <Icon name="check" size={18} label="Included" />
    ) : v === false ? (
      <span className="care__no" aria-label="Not included">
        –
      </span>
    ) : (
      v
    );
  return (
    <div className="care">
      <table className="care__table">
        <caption className="sr-only">Monthly care plans</caption>
        <thead>
          <tr>
            <td />
            {carePlans.map((p) => (
              <th key={p.name} scope="col" data-featured={p.featured || undefined}>
                <span className="care__name">{p.name}</span>
                <span className="care__price">
                  <span className="mono">{p.price}</span>
                  <small>/month</small>
                </span>
                <span className="care__for">{p.for}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {careRows.map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              {r.values.map((v, i) => (
                <td key={i} data-featured={carePlans[i].featured || undefined}>
                  {cell(v)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Faq({ items, id }: { items: { q: string; a: string }[]; id?: string }) {
  return (
    <div className="faq" id={id}>
      {items.map((f) => (
        <details key={f.q} className="faq__item">
          <summary>
            <h3 className="faq__q">{f.q}</h3>
            <Icon name="plus" size={18} className="faq__icon" />
          </summary>
          <p>{f.a}</p>
        </details>
      ))}
    </div>
  );
}

/** The free demo offer. Never say what the demo covers, how long it takes or what it costs. */
export function DemoLine({ className }: { className?: string }) {
  return (
    <p className={className}>
      Call us today for a <strong>free demo</strong>, or <Link href="/contact?demo">request one online</Link>.
    </p>
  );
}

/** The online estimate, offered beside Start a project. */
export function StartOnline({ className }: { className?: string }) {
  return (
    <p className={className}>
      Prefer to type? <a href={site.estimate}>Start online</a> and see a price range from our plans.
    </p>
  );
}

/** The 30 minute call booking. The recording note stays beside the link (Illinois needs every party's consent). */
export function BookCall({ className }: { className?: string }) {
  return (
    <p className={className}>
      Rather talk it through?{" "}
      <a href={site.booking} target="_blank" rel="noopener noreferrer">
        Book a 30 minute call<span className="sr-only"> (opens in a new tab)</span>
      </a>
      . We record the call for our notes.
    </p>
  );
}

/** An action replaces Start a project and the demo line. */
export function CtaPanel({
  title = "Tell us what eats your week.",
  body = "Tell us which jobs you would rather not do by hand. You get questions back, then a fixed-scope proposal.",
  action,
}: {
  title?: string;
  body?: string;
  action?: { href: string; label: string };
}) {
  return (
    <section className="cta" aria-labelledby="cta-h">
      <div className="frame cta__inner">
        <h2 id="cta-h" className="cta__h">
          {title}
        </h2>
        <div className="cta__side">
          <p>{body}</p>
          <div className="cta__actions">
            {action ? (
              <a href={action.href} className="btn btn--ink">
                {action.label} <Icon name="arrow" size={18} />
              </a>
            ) : (
              <Link href="/contact" className="btn btn--ink">
                Start a project <Icon name="arrow" size={18} />
              </Link>
            )}
            <a href={site.phone.href} className="btn btn--line">
              <Icon name="phone" size={18} /> {site.phone.display}
            </a>
          </div>
          {action ? null : (
            <>
              <DemoLine className="cta__demo" />
              <StartOnline className="cta__demo" />
              <BookCall className="cta__demo" />
            </>
          )}
        </div>
      </div>
    </section>
  );
}

const DOC_SECTIONS = [
  ["1", "System overview", "What it does, what it runs on, who to call"],
  ["2", "Setup", "Running it on a new machine, step by step"],
  ["3", "Data", "Database tables, backups and where files live"],
  ["4", "Deployment", "How a change goes live, and how to roll it back"],
  ["5", "Admin guide", "Products, prices, orders, users and content"],
  ["6", "Integrations", "Payments, CRM, email and booking, with keys listed by name"],
  ["7", "Working with AI agents", "Context files and rules for Claude, Codex and others"],
];

/** A sample handover document, labelled as a sample. */
export function HandoverDoc() {
  return (
    <figure className="doc">
      <div className="doc__page">
        <div className="doc__top mono">
          <span>System guide</span>
          <span>Rev. 1.0</span>
        </div>
        <p className="doc__title">Your business platform</p>
        <p className="doc__sub">Handover documentation</p>
        <ol className="doc__toc">
          {DOC_SECTIONS.map(([n, t, d]) => (
            <li key={n}>
              <span className="doc__n mono">{n}</span>
              <span className="doc__t">{t}</span>
              <span className="doc__leader" aria-hidden="true" />
              <span className="doc__d">{d}</span>
            </li>
          ))}
        </ol>
      </div>
      <figcaption className="doc__cap mono">Sample contents. Every build ships with its own.</figcaption>
    </figure>
  );
}
