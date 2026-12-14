import { CtaPanel, Faq } from "@/components/Blocks";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import PageHead from "@/components/PageHead";
import { faqLd, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Reseller program: sell websites under your own brand",
  description:
    "Sell websites under your own brand. KreativVantage builds the sites. You sell them, keep the client and send the invoice. Your clients see your name and logo.",
  path: "/resellers",
});

const steps = [
  { title: "Apply", body: "A short form about your business. We read every application." },
  { title: "Your portal", body: "Add your clients and start a site for each one." },
  { title: "Watch it come together", body: "See each step of every site, from documents to launch." },
  {
    title: "Share it as yours",
    body: "Previews and your clients' portal sit on your own address, like portal.yourcompany.com.",
  },
];

const resellerFaq = [
  {
    q: "Will my clients see your name?",
    a: "No. The previews, the client portal and the invite links show your name and logo on your own address.",
  },
  {
    q: "Do I need my own domain?",
    a: "For your clients' portal and previews, yes. You add one or two DNS records, and we check them.",
  },
  {
    q: "Who talks to my clients?",
    a: "You do. We talk to your clients only when you ask us to.",
  },
];

export default function ResellersPage() {
  return (
    <>
      <PageHead
        title="Sell websites under your own brand."
        lede="We build the sites. You sell them, keep the client and send the invoice."
        trail={[{ name: "Resellers", path: "/resellers" }]}
      >
        <div className="pagehead__actions">
          <a href={site.apply} className="btn btn--ink">
            Apply to resell <Icon name="arrow" size={18} />
          </a>
        </div>
      </PageHead>

      <section className="band" aria-labelledby="how-h">
        <div className="frame">
          <div className="sechead">
            <p className="sechead__idx mono">01 / How it works</p>
            <h2 id="how-h">Apply once, then add each client you win.</h2>
            <p>After we approve you, you work from your own reseller portal.</p>
          </div>
          <ol className="numbered">
            {steps.map((s, i) => (
              <li key={s.title}>
                <span className="numbered__n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="band band--desk">
        <div className="frame cols">
          <div className="sechead">
            <p className="sechead__idx mono">02 / What your clients see</p>
            <h2>Your name and logo. Never ours.</h2>
            <p>Your clients get previews, a client portal and invite links on your own address.</p>
          </div>
          <div className="sechead">
            <p className="sechead__idx mono">03 / Pricing</p>
            <h2>Your price, agreed up front.</h2>
            <p>We agree prices with each reseller before the first site.</p>
          </div>
        </div>
      </section>

      <section className="band" aria-labelledby="rfaq-h">
        <div className="frame faqsec__grid">
          <h2 className="cols__h" id="rfaq-h">
            Questions resellers ask
          </h2>
          <Faq items={resellerFaq} />
        </div>
      </section>

      <CtaPanel
        title="Sell your first site under your own brand."
        body="Apply with a short form about your business, or call us first."
        action={{ href: site.apply, label: "Apply to resell" }}
      />
      <JsonLd data={faqLd(resellerFaq)} />
    </>
  );
}
