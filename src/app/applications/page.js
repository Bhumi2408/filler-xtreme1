import Image from "next/image";
import Link from "next/link";
import { CheckList, PageBanner, SectionTitle } from "@/components/Blocks";
import { applicationGroups, fillerMaterials } from "@/data/site";

export const metadata = {
  title: "Applications: Filler Masterbatch, Plastics, Rubber & Recycling",
  description: "Industries and products served by Xtreme Machines: filler masterbatch for bags, film and pipes; PVC, EVA, TPR compounds; rubber processing; and plastic recycling.",
};

const links = ["/products/filler-masterbatch-machine", "/products#masterbatch", "/products/dispersion-kneader", "/products/single-shaft-shredder"];

export default function ApplicationsPage() {
  return (
    <>
      <PageBanner title="Applications" text="Where Xtreme machines create value, from carry bags to cable compounds." crumbs={[{ label: "Applications" }]} image="/filler7.webp" />

      <section className="section">
        <div className="wrap">
          <SectionTitle eyebrow="Industries Served" title="One Partner for Rubber & Plastic Processing" text="Our filler masterbatch lines, dispersion kneaders and shredders serve processors in packaging, cable, footwear, automotive, construction and recycling." />
          <div className="app-groups">
            {applicationGroups.map((g, n) => (
              <article key={g.title} className={`app-group ${n % 2 ? "is-reverse" : ""}`}>
                <div className="app-group-img"><Image src={g.image} alt={g.title} fill sizes="(max-width: 900px) 100vw, 40vw" /></div>
                <div className="app-group-body">
                  <span className="category-index">0{n + 1}</span>
                  <h3>{g.title}</h3>
                  <CheckList items={g.items} columns={2} />
                  <Link href={links[n]} className="btn btn-outline">Related Machines</Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section dark-band">
        <div className="wrap center-text">
          <p className="eyebrow">Filler Masterbatch Machine</p>
          <h2>Polymers &amp; Fillers We Process</h2>
          <div className="materials materials-center">{fillerMaterials.map((m) => <em key={m}>{m}</em>)}</div>
          <Link href="/products/filler-masterbatch-machine" className="btn btn-red">Explore the Filler Masterbatch Line</Link>
        </div>
      </section>

    </>
  );
}
