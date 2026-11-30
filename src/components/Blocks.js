import Image from "next/image";
import Link from "next/link";
import { company, waLink } from "@/data/site";
import InquiryForm from "./InquiryForm";
import { ArrowIcon, CheckIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "./Icons";

export function SectionTitle({ eyebrow, title, text, light = false, align = "center" }) {
  return (
    <div className={`section-title align-${align} ${light ? "is-light" : ""}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2>{title}</h2>
      {text && <p className="section-text">{text}</p>}
    </div>
  );
}

export function PageBanner({ title, crumbs = [], image = "/filler1.webp", text }) {
  return (
    <section className="page-banner">
      <Image src={image} alt="" fill priority sizes="100vw" className="page-banner-bg" />
      <div className="page-banner-overlay" />
      <div className="wrap page-banner-inner">
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        <nav aria-label="Breadcrumb" className="breadcrumb">
          <Link href="/">Home</Link>
          {crumbs.map((c) => (
            <span key={c.label}>
              <i aria-hidden="true">/</i>
              {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
            </span>
          ))}
        </nav>
      </div>
    </section>
  );
}

export function ProductCard({ product }) {
  return (
    <article className={`product-card ${product.flagship ? "is-flagship" : ""}`}>
      <Link href={`/products/${product.slug}`} className="product-card-img">
        {product.flagship && <span className="badge">Flagship</span>}
        <Image src={product.image} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw" />
      </Link>
      <div className="product-card-body">
        <p className="product-card-tag">{product.tagline}</p>
        <h3><Link href={`/products/${product.slug}`}>{product.name}</Link></h3>
        <p>{product.short}</p>
        <div className="product-card-foot">
          <Link href={`/products/${product.slug}`} className="link-more">View Details <ArrowIcon width={16} height={16} /></Link>
          <button className="link-inquire" data-inquire={product.name}>Inquire</button>
        </div>
      </div>
    </article>
  );
}

export function CheckList({ items, columns = 1 }) {
  return (
    <ul className={`check-list cols-${columns}`}>
      {items.map((t) => (<li key={t}><CheckIcon width={16} height={16} /><span>{t}</span></li>))}
    </ul>
  );
}

export function SpecTable({ specs, highlightFirst = true }) {
  return (
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Technical specifications">
      <table className="spec-table">
        <thead><tr>{specs.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
        <tbody>
          {specs.rows.map((r) => (
            <tr key={r[0]}>{r.map((c, n) => (n === 0 && highlightFirst ? <th key={n} scope="row">{c}</th> : <td key={n}>{c}</td>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ContactSection({ product = "" }) {
  return (
    <section className="quote" id="inquiry">
      <div className="wrap">
        <div className="quote-card">
          <aside className="quote-info">
            <Image src="/filler10.webp" alt="" fill sizes="(max-width: 980px) 100vw, 40vw" className="quote-info-bg" />
            <div className="quote-info-inner">
              <p className="eyebrow">Request A Quote</p>
              <h2>Let&apos;s Build Your Filler Masterbatch Line</h2>
              <p className="quote-lead">Share your polymer carrier, filler type and %, target output and end application. Our engineers will recommend the right configuration.</p>
              <ul className="quote-benefits">
                {["Free line sizing & quotation", "Product catalogue & spec sheets", "Machine details & layout drawing", "Worry-free installation support"].map((b) => (
                  <li key={b}><CheckIcon width={15} height={15} /> {b}</li>
                ))}
              </ul>
              <div className="quote-contacts">
                <a href={`tel:${company.phones[0].tel}`}><span><PhoneIcon width={17} height={17} /></span><div><small>Call Us</small>{company.phones[0].label}</div></a>
                <a href={`mailto:${company.email}`}><span><MailIcon width={17} height={17} /></span><div><small>Email</small>{company.email}</div></a>
                <a href={waLink()} target="_blank" rel="noopener noreferrer"><span><WhatsAppIcon width={17} height={17} /></span><div><small>WhatsApp</small>Chat with sales</div></a>
              </div>
            </div>
          </aside>
          <div className="quote-form">
            <h3>Send Us Your Requirement</h3>
            <p>Fields marked * are required.</p>
            <InquiryForm product={product} />
          </div>
        </div>
      </div>
    </section>
  );
}
