import Link from "next/link";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/ProductGallery";
import Tabs from "@/components/Tabs";
import { CheckList, PageBanner, ProductCard, SpecTable } from "@/components/Blocks";
import { PhoneIcon, WhatsAppIcon } from "@/components/Icons";
import { categories, company, fillerMaterials, fillerProcess, getProduct, products, waLink } from "@/data/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return {};
  return {
    title: p.flagship ? "Filler Masterbatch Machine: 25 to 1,200 kg/hr Compounding Line" : p.name,
    description: p.short,
  };
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = categories.find((c) => c.id === product.category);
  const related = products.filter((p) => p.slug !== product.slug && (p.flagship || p.category !== product.category)).slice(0, 3);
  const isFillerFamily = product.category === "masterbatch";

  const tabs = [
    {
      label: "Overview",
      content: (
        <div className="tab-overview">
          <p>{product.intro}</p>
          {product.advantages && (
            <div className="adv-grid">
              {product.advantages.map((a) => (
                <div key={a.title} className="adv-card"><h4>{a.title}</h4><p>{a.text}</p></div>
              ))}
            </div>
          )}
          {isFillerFamily && (
            <>
              <h3>Materials Processed</h3>
              <div className="materials">{fillerMaterials.map((m) => <em key={m}>{m}</em>)}</div>
            </>
          )}
        </div>
      ),
    },
  ];

  if (isFillerFamily) {
    tabs.push({
      label: "Line Components",
      content: (
        <ol className="process-steps is-compact">
          {fillerProcess.map((s, n) => (
            <li key={s.step}><span className="process-num">{String(n + 1).padStart(2, "0")}</span><h4>{s.step}</h4><p>{s.text}</p></li>
          ))}
        </ol>
      ),
    });
  }

  if (product.specs) {
    tabs.push({
      label: "Specification",
      content: (
        <>
          <SpecTable specs={product.specs} />
          <p className="table-note">Specifications are indicative and may change with formulation and customer requirements. Contact us for a configuration matched to your process.</p>
        </>
      ),
    });
  }

  tabs.push({
    label: "Applications",
    content: <CheckList items={product.applications} columns={3} />,
  });

  tabs.push({
    label: "Customer Service",
    content: (
      <CheckList columns={2} items={[
        "Pre-sales consultation and line sizing for your formulation",
        "Installation, commissioning and operator training",
        "Genuine spare parts: screws, barrels, rotors, cutter blades",
        "Custom export packaging; shipment by sea, air or road",
        "Phone and WhatsApp technical support after installation",
      ]} />
    ),
  });

  return (
    <>
      <PageBanner
        title={product.name}
        image={product.flagship ? "/filler10.webp" : product.image}
        crumbs={[{ label: "Products", href: "/products" }, { label: category.name, href: `/products#${category.id}` }, { label: product.name }]}
      />

      <section className="section">
        <div className="wrap pdp">
          <ProductGallery images={product.gallery} name={product.name} />
          <div className="pdp-info">
            {product.flagship && <span className="badge">Flagship Product</span>}
            <h2>{product.name}</h2>
            <p className="pdp-cat">Category: <Link href={`/products#${category.id}`}>{category.name}</Link></p>
            <div className="pdp-capacity"><span>Capacity</span><strong>{product.capacity}</strong></div>
            <CheckList items={product.highlights} />
            <div className="btn-row">
              <button className="btn btn-red" data-inquire={product.name}>Inquire Now</button>
              <a href={waLink(`Hello, I am interested in your ${product.name}.`)} target="_blank" rel="noopener noreferrer" className="btn btn-wa"><WhatsAppIcon width={18} height={18} /> WhatsApp</a>
            </div>
            <a href={`tel:${company.phones[0].tel}`} className="pdp-call"><PhoneIcon /> Call sales: {company.phones[0].label}</a>
          </div>
        </div>
      </section>

      <section className="section muted" id="specs">
        <div className="wrap">
          <Tabs tabs={tabs} />
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <h2 className="related-title">Related Products</h2>
          <div className="product-grid">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      </section>

    </>
  );
}
