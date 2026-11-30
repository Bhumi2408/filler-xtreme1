import Image from "next/image";
import Link from "next/link";
import HeroSlider from "@/components/HeroSlider";
import Counter from "@/components/Counter";
import { CheckList, ContactSection, ProductCard, SectionTitle, SpecTable } from "@/components/Blocks";
import { ArrowIcon, GearIcon } from "@/components/Icons";
import { clientLogos, exportMarkets, fillerApplications, fillerMaterials, fillerProcess, flagship, products, stats } from "@/data/site";

export const metadata = {
  title: { absolute: "Filler Masterbatch Machine Manufacturer in India | Xtreme Machines" },
};

const capacities = ["25", "50", "100", "150", "200", "350", "700", "1200"];

const categoryBlocks = [
  {
    title: "Filler Masterbatch & Compounding Lines",
    text: "Kneader-based compounding and pelletizing lines for filler masterbatch, PVC, EVA, TPR, PE, ZHFR cable and bio-polymer compounds.",
    image: "/filler10.webp",
    href: "/products#masterbatch",
    links: products.filter((p) => p.category === "masterbatch").slice(0, 5),
    thumbs: ["/filler6.webp", "/filler7.webp", "/filler3.webp", "/filler12.webp"],
  },
  {
    title: "Dispersion Kneader",
    text: "Hydraulic or pneumatic tilting kneaders, 5 to 200 litres, for rubber, EVA, PVC and engineering plastics. Two counter-rotating rotors handle high-torque, continuous duty.",
    image: "/img/products/disperdion-kneader_image.webp",
    href: "/products/dispersion-kneader",
    links: [],
    bullets: ["Hydraulic tilting 120°–140°", "Automatic temperature control", "10 models, XMDK-5 to XMDK-200"],
    thumbs: ["/img/gallery/kneader1.webp", "/img/gallery/kneader2.webp", "/img/gallery/kneader3.webp", "/img/gallery/kneader4.webp"],
  },
  {
    title: "Single Shaft Shredder",
    text: "Heavy-duty shredders for purging lumps and rigid plastics, 100 to 2,000 kg/hr, with high-grade D2 alloy-steel blades and hydraulic ram feed.",
    image: "/img/products/single_shift_img.webp",
    href: "/products/single-shaft-shredder",
    links: [],
    bullets: ["Feed openings 600 to 1,800 mm", "15 to 110 kW drives", "ABB / CG / Siemens motors"],
    thumbs: ["/img/gallery/shredder1.webp", "/img/gallery/shredder2.webp", "/img/gallery/shredder3.webp", "/img/gallery/shredder4.webp"],
  },
];

export default function Home() {
  return (
    <>
      <HeroSlider />

      {/* Intro */}
      <section className="section intro">
        <div className="wrap">
          <SectionTitle
            eyebrow="High Dispersion, Maximising Productivity"
            title={<>Filler Masterbatch Machines &amp; <span className="red">Compounding Solutions</span></>}
            text="Xtreme Machines builds complete kneader-based pelletizing lines for uniform compounding of polymers and filler masterbatches. Suitable for calcium, talc and sodium-based fillers in PP, PE, LLDPE, PVC, TPR, EVA and bio-polymers (PBAT, PLA, PBS)."
          />
          <div className="intro-banner">
            <Image src="/fillermain-machine.webp" alt="Xtreme Filler Masterbatch Machine: dispersion kneader, tilting conveyor, extruder, die face cutter and cyclone silos, with coloured masterbatch granules" width={1983} height={793} sizes="(max-width: 1240px) 100vw, 1200px" />
          </div>
        </div>
      </section>

      {/* Flagship: Filler Masterbatch Machine */}
      <section className="section flagship" id="filler-masterbatch">
        <div className="wrap">
          <div className="flagship-grid">
            <div className="flagship-media">
              <span className="badge badge-lg">Our Flagship Machine</span>
              <div className="flagship-main"><Image src="/filler10.webp" alt="Xtreme Filler Masterbatch Machine: complete compounding and pelletizing line" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
              <div className="flagship-thumbs">
                {["/filler1.webp", "/filler6.webp", "/filler7.webp"].map((s) => (
                  <div key={s}><Image src={s} alt="" fill sizes="16vw" /></div>
                ))}
              </div>
            </div>
            <div className="flagship-copy">
              <p className="eyebrow">Filler Masterbatch Machine</p>
              <h2>A Complete Line, From Kneader to Granule</h2>
              <p>{flagship.intro}</p>
              <CheckList items={flagship.highlights.slice(0, 5)} />
              <div className="capacity">
                <span className="capacity-label">Available capacities (kg/hr)</span>
                <div className="capacity-chips">{capacities.map((c) => <span key={c}>{c}</span>)}</div>
              </div>
              <div className="btn-row">
                <Link href="/products/filler-masterbatch-machine" className="btn btn-red">View Details</Link>
                <button className="btn btn-dark" data-inquire="Filler Masterbatch Machine">Get A Quote</button>
              </div>
            </div>
          </div>

          {/* Process flow */}
          <div className="process">
            <h3 className="process-title">How the Filler Masterbatch Line Works</h3>
            <ol className="process-steps">
              {fillerProcess.map((s, n) => (
                <li key={s.step}>
                  <span className="process-num">{String(n + 1).padStart(2, "0")}</span>
                  <h4>{s.step}</h4>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* Spec preview */}
          <div className="spec-preview">
            <div className="spec-preview-head">
              <div>
                <p className="eyebrow">Technical Specification</p>
                <h3>XMPL Series: 10 Models, 25 to 1,200 kg/hr</h3>
              </div>
              <Link href="/products/filler-masterbatch-machine#specs" className="link-more">Full specification <ArrowIcon width={16} height={16} /></Link>
            </div>
            <SpecTable specs={{ columns: ["Model", "Kneader", "Screw Dia.", "Main Motor", "Die Face Cutter", "Total HP", "Output (kg/hr)"], rows: flagship.specs.rows.map((r) => [r[0], r[1], r[2], r[4], r[6], r[8], r[10]]) }} />
          </div>

          <div className="materials">
            <span>Materials processed:</span>
            {fillerMaterials.map((m) => <em key={m}>{m}</em>)}
          </div>
        </div>
      </section>

      {/* Product categories */}
      <section className="section">
        <div className="wrap">
          <SectionTitle eyebrow="Our Products" title="Machinery for Rubber & Plastic Processing" text="Alongside our flagship filler masterbatch line, we build the core machines of a modern compounding and recycling plant." />
          <div className="category-list">
            {categoryBlocks.map((c, n) => (
              <article key={c.title} className={`category-block ${n % 2 ? "is-reverse" : ""}`}>
                <Link href={c.href} className="category-img"><Image src={c.image} alt={c.title} fill sizes="(max-width: 900px) 100vw, 50vw" /></Link>
                <div className="category-copy">
                  <span className="category-index">0{n + 1}</span>
                  <h3><Link href={c.href}>{c.title}</Link></h3>
                  <p>{c.text}</p>
                  {c.links.length > 0 ? (
                    <ul className="category-links">
                      {c.links.map((p) => (<li key={p.slug}><Link href={`/products/${p.slug}`}><ArrowIcon width={14} height={14} /> {p.name}</Link></li>))}
                    </ul>
                  ) : (
                    <ul className="category-links">{c.bullets.map((b) => (<li key={b}><span><ArrowIcon width={14} height={14} /> {b}</span></li>))}</ul>
                  )}
                  <div className="category-thumbs">
                    {c.thumbs.map((t) => (<Link key={t} href={c.href}><Image src={t} alt="" fill sizes="120px" /></Link>))}
                  </div>
                  <Link href={c.href} className="btn btn-outline">View More</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* About + counters */}
      <section className="section about-home">
        <div className="wrap about-home-grid">
          <div className="about-home-media">
            <Image src="/filler5.webp" alt="Xtreme Machines factory floor with dispersion kneader and compounding line" fill sizes="(max-width: 900px) 100vw, 50vw" />
            <div className="about-home-since"><strong>1982</strong><span>Roots in<br />Kneader House</span></div>
          </div>
          <div>
            <p className="eyebrow">About Xtreme Machines</p>
            <h2>Rubber &amp; Plastic Machinery Built in New Delhi</h2>
            <p>Xtreme Machines grew out of Kneader House, founded in 1982 in Mundka, New Delhi. Over four decades we have built dispersion kneaders, compounding and pelletizing lines, die face cutters and shredders for processors in India and abroad.</p>
            <p>We are an ISO 9001:2000 certified manufacturer and exporter. Our in-house R&amp;D team, quality control at every stage and customised engineering make us a dependable partner for filler masterbatch and compounding projects.</p>
            <Link href="/about" className="btn btn-red">View More</Link>
          </div>
        </div>
        <div className="wrap stats">
          {stats.map((s) => (
            <div key={s.label} className="stat">
              <strong><Counter value={s.value} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="section">
        <div className="wrap">
          <SectionTitle eyebrow="Applications" title="Where Our Filler Masterbatch Goes" text="Granules from Xtreme lines go into a wide range of plastic products across packaging, construction, cables and footwear." />
          <div className="app-grid">
            {fillerApplications.map((a) => (
              <div key={a} className="app-item"><GearIcon width={22} height={22} /> {a}</div>
            ))}
          </div>
          <div className="center"><Link href="/applications" className="btn btn-outline">All Applications</Link></div>
        </div>
      </section>

      {/* Customised solutions */}
      <section className="solutions">
        <Image src="/filler13.webp" alt="" fill sizes="100vw" className="solutions-bg" />
        <div className="solutions-overlay" />
        <div className="wrap solutions-inner">
          <div>
            <p className="eyebrow">Provide Customised Solutions</p>
            <h2>Engineered Around Your Formulation</h2>
            <p>From a 25 kg/hr trial line to a 1,200 kg/hr production plant, every Xtreme line is configured for your carrier resin, filler loading, floor space and automation needs. We supply processors across India and export to:</p>
            <div className="markets">{exportMarkets.map((m) => <span key={m}>{m}</span>)}</div>
          </div>
          <div className="solutions-cta">
            <strong>Not sure which model fits?</strong>
            <p>Tell us your target output and material. Our engineers will size the line for you.</p>
            <button className="btn btn-red" data-inquire="Filler Masterbatch Machine">Get Free Consultation</button>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="section clients">
        <div className="wrap">
          <SectionTitle eyebrow="Our Clients" title="Trusted by Leading Processors" />
          <div className="logo-marquee">
            <div className="logo-track">
              {[...clientLogos, ...clientLogos].map((src, n) => (
                <div key={n} className="logo-cell"><Image src={src} alt={n < clientLogos.length ? `Client logo ${n + 1}` : ""} width={140} height={90} /></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More products */}
      <section className="section muted">
        <div className="wrap">
          <SectionTitle eyebrow="Product Range" title="Explore All Machines" />
          <div className="product-grid">
            {products.slice(0, 6).map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
          <div className="center"><Link href="/products" className="btn btn-red">View All Products</Link></div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
