import Image from "next/image";
import Link from "next/link";
import { company, products, waLink } from "@/data/site";
import { FacebookIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon, YoutubeIcon } from "./Icons";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div className="footer-brand">
          <div className="footer-logo"><Image src="/logo.webp" alt="Xtreme Machines" width={190} height={60} /></div>
          <p>Manufacturer and exporter of filler masterbatch machines, compounding lines, dispersion kneaders and single shaft shredders, with roots in Kneader House since 1982.</p>
          <div className="footer-social">
            <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={company.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp"><WhatsAppIcon width={16} height={16} /></a>
          </div>
        </div>

        <div>
          <h4>Useful Links</h4>
          <ul>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/about">About Us</Link></li>
            <li><Link href="/products">Products</Link></li>
            <li><Link href="/applications">Applications</Link></li>
            <li><Link href="/about#clients">Our Clients</Link></li>
            <li><Link href="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div>
          <h4>Products &amp; Service</h4>
          <ul>
            {products.slice(0, 1).concat(products.slice(7)).map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
            <li><Link href="/products#masterbatch">Compounding Lines</Link></li>
          </ul>
        </div>

        <div>
          <h4>Get In Touch</h4>
          <ul className="footer-contact">
            <li><PinIcon /><span>{company.address.join(", ")}</span></li>
            <li><PhoneIcon /><span>{company.phones.map((p, i) => (<a key={p.tel} href={`tel:${p.tel}`}>{p.label}{i === 0 ? <br /> : null}</a>))}</span></li>
            <li><MailIcon /><a href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="wrap footer-bottom-inner">
          <span>Copyright © Xtreme Machines. All Rights Reserved.</span>
          <span>GST: {company.gst}</span>
        </div>
      </div>
    </footer>
  );
}
