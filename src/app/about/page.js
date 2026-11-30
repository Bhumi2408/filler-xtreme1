import Image from "next/image";
import { PageBanner, SectionTitle } from "@/components/Blocks";
import Counter from "@/components/Counter";
import { certificates, clientLogos, exportMarkets, factsheet, stats, usps } from "@/data/site";

export const metadata = {
  title: "About Us: Rubber & Plastic Machinery Manufacturer Since 1982",
  description: "Xtreme Machines (formerly Kneader House, est. 1982) is an ISO 9001:2000 certified manufacturer and exporter of filler masterbatch machines, kneaders and shredders in New Delhi.",
};

const infra = ["/filler1.webp", "/filler10.webp", "/img/products/warehouse_companyAlbum.webp", "/filler6.webp", "/img/products/infrastructure_companyAlbum.webp", "/filler13.webp"];

export default function AboutPage() {
  return (
    <>
      <PageBanner title="About Xtreme Machines" text="Rubber & plastic processing machinery, engineered in New Delhi since 1982." crumbs={[{ label: "About Us" }]} image="/filler5.webp" />

      <section className="section" id="profile">
        <div className="wrap about-grid">
          <div className="about-img">
            <Image src="/filler1.webp" alt="Xtreme Machines manufacturing facility in Mundka, New Delhi" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div>
            <p className="eyebrow">Company Profile</p>
            <h2>From Kneader House to Xtreme Machines</h2>
            <p>Our journey began in 1982 as <strong>Kneader House</strong> in Swarn Park, Mundka, New Delhi, building dispersion kneaders for the rubber and plastic industry. Today, as <strong>Xtreme Machines</strong>, we manufacture and export complete compounding and pelletizing lines. Filler masterbatch machines are at the heart of our range.</p>
            <p>Our product line covers filler masterbatch and compounding lines, dispersion kneaders, die face cutters and single shaft shredders. We also offer contract manufacturing and supply under the buyer&apos;s label. Our R&amp;D team studies the market regularly, so our machines keep pace with new materials such as PBAT, PLA and corn-starch bio-compounds.</p>
            <blockquote className="mission">
              <span>Our Mission</span>
              To lead globally in the rubber and plastic industry with top-notch production and services.
            </blockquote>
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="wrap stats stats-flat">
          {stats.map((s) => (
            <div key={s.label} className="stat"><strong><Counter value={s.value} suffix={s.suffix} /></strong><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionTitle eyebrow="Why Choose Us" title="What Sets Xtreme Machines Apart" />
          <div className="usp-grid">
            {usps.map((u, n) => (
              <div key={u.title} className="usp-card"><span>{String(n + 1).padStart(2, "0")}</span><h3>{u.title}</h3><p>{u.text}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section muted">
        <div className="wrap about-grid">
          <div>
            <p className="eyebrow">Factsheet</p>
            <h2>Company at a Glance</h2>
            <table className="fact-table">
              <tbody>{factsheet.map(([k, v]) => (<tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>))}</tbody>
            </table>
          </div>
          <div>
            <p className="eyebrow">Quality Assurance</p>
            <h2>Quality at Every Stage</h2>
            <p>As an ISO 9001:2000 certified company, we run quality control at every stage of manufacture: incoming material and supplier QA, machining and fabrication checks, and final assembly. Customer feedback feeds a continuous-improvement loop, and we comply with the regulatory requirements of the markets we serve.</p>
            <p className="eyebrow" style={{ marginTop: 28 }}>Export Network</p>
            <div className="markets markets-light">{exportMarkets.map((m) => <span key={m}>{m}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="section" id="infrastructure">
        <div className="wrap">
          <SectionTitle eyebrow="Infrastructure" title="Our Works & Warehouse" text="In-house fabrication, machining, assembly and trial facilities at Mundka, New Delhi." />
          <div className="photo-grid">
            {infra.map((src, n) => (<div key={src} className={n === 0 ? "is-wide" : ""}><Image src={src} alt="Xtreme Machines infrastructure" fill sizes="(max-width: 700px) 100vw, 33vw" /></div>))}
          </div>
        </div>
      </section>

      <section className="section muted" id="certificates">
        <div className="wrap">
          <SectionTitle eyebrow="Recognition" title="Certificates & Awards" />
          <div className="cert-grid">
            {certificates.map((src, n) => (<div key={src} className="cert"><Image src={src} alt={`Certificate ${n + 1}`} fill sizes="(max-width: 700px) 50vw, 20vw" /></div>))}
          </div>
        </div>
      </section>

      <section className="section" id="clients">
        <div className="wrap">
          <SectionTitle eyebrow="Clients & Partners" title="We Create for Clients Who Value Quality" text="Projects can start from a simple sketch. Here are some of the processors who run Xtreme equipment." />
          <div className="client-grid">
            {clientLogos.map((src, n) => (<div key={src} className="logo-cell"><Image src={src} alt={`Client logo ${n + 1}`} width={140} height={90} /></div>))}
          </div>
        </div>
      </section>

    </>
  );
}
