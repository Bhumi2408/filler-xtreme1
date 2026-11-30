import Image from "next/image";
import Link from "next/link";
import { CheckList, PageBanner, ProductCard } from "@/components/Blocks";
import { WhatsAppIcon } from "@/components/Icons";
import { categories, company, flagship, products, waLink } from "@/data/site";

export const metadata = {
  title: "Products: Filler Masterbatch Machines, Compounding Lines, Kneaders & Shredders",
  description: "Explore Xtreme Machines' product range: filler masterbatch machine, PVC/EVA/TPR/PE/ZHFR/bio-polymer compounding lines, dispersion kneaders, single shaft shredders and die face cutters.",
};

export default function ProductsPage() {
  return (
    <>
      <PageBanner title="Our Products" text="Compounding, pelletizing, kneading and shredding machinery for the rubber & plastic industry." crumbs={[{ label: "Products" }]} image="/filler10.webp" />

      <section className="section">
        <div className="wrap shop">
          <aside className="sidebar">
            <div className="sidebar-box">
              <h3>Product Category</h3>
              {categories.map((c) => (
                <div key={c.id} className="sidebar-group">
                  <a href={`#${c.id}`} className="sidebar-cat">{c.name}</a>
                  <ul>
                    {products.filter((p) => p.category === c.id).map((p) => (
                      <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="sidebar-box sidebar-contact">
              <h3>Need Help Choosing?</h3>
              <p>Talk to our engineers about your material and output.</p>
              <a href={`tel:${company.phones[0].tel}`} className="sidebar-phone">{company.phones[0].label}</a>
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block"><WhatsAppIcon width={18} height={18} /> WhatsApp Us</a>
            </div>
          </aside>

          <div className="shop-main">
            {/* Flagship feature */}
            <article className="feature-product">
              <Link href={`/products/${flagship.slug}`} className="feature-product-img">
                <span className="badge badge-lg">Flagship Product</span>
                <Image src="/filler1.webp" alt={flagship.name} fill sizes="(max-width: 900px) 100vw, 45vw" priority />
              </Link>
              <div className="feature-product-body">
                <p className="eyebrow">{flagship.tagline}</p>
                <h2><Link href={`/products/${flagship.slug}`}>{flagship.name}</Link></h2>
                <p>{flagship.short}</p>
                <CheckList items={flagship.highlights.slice(0, 4)} />
                <div className="btn-row">
                  <Link href={`/products/${flagship.slug}`} className="btn btn-red">View Details</Link>
                  <button className="btn btn-outline" data-inquire={flagship.name}>Inquire Now</button>
                </div>
              </div>
            </article>

            <div id="masterbatch" className="shop-group">
              <h2 className="shop-group-title">{categories[0].name}</h2>
              <div className="product-grid cols-2-3">
                {products.filter((p) => p.category === "masterbatch" && !p.flagship).map((p) => <ProductCard key={p.slug} product={p} />)}
              </div>
            </div>

            <div className="shop-group">
              <h2 className="shop-group-title">Kneaders, Shredders &amp; Pelletizing Equipment</h2>
              <div className="product-grid cols-2-3">
                {categories.slice(1).map((c) => (
                  <div key={c.id} id={c.id} className="grid-cell">
                    {products.filter((p) => p.category === c.id).map((p) => <ProductCard key={p.slug} product={p} />)}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
