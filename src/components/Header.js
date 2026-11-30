"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, flagship, products, waLink } from "@/data/site";
import { ArrowIcon, ChevronIcon, CloseIcon, FacebookIcon, MailIcon, MenuIcon, PhoneIcon, WhatsAppIcon, YoutubeIcon } from "./Icons";

const aboutLinks = [
  { href: "/about#profile", label: "Company Profile" },
  { href: "/about#infrastructure", label: "Infrastructure" },
  { href: "/about#certificates", label: "Certificates" },
  { href: "/about#clients", label: "Clients & Partners" },
];

const lines = products.filter((p) => p.category === "masterbatch" && !p.flagship);
const machines = products.filter((p) => p.category !== "masterbatch");

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);          // mobile drawer
  const [drop, setDrop] = useState(null);           // "about" | "products" | null
  const [scrolled, setScrolled] = useState(false);
  const closeTimer = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onKey = (e) => { if (e.key === "Escape") { setDrop(null); setOpen(false); } };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);

  // close everything whenever the route changes (reset-on-prop-change pattern, no effect needed)
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) { setLastPath(pathname); setDrop(null); setOpen(false); }

  useEffect(() => { document.body.style.overflow = open ? "hidden" : ""; }, [open]);

  const isDesktop = () => window.matchMedia("(min-width: 981px)").matches;
  const enter = (name) => { if (!isDesktop()) return; clearTimeout(closeTimer.current); setDrop(name); };
  const leave = () => { if (!isDesktop()) return; closeTimer.current = setTimeout(() => setDrop(null), 120); };
  const toggle = (name) => setDrop((d) => (d === name ? null : name));
  // any link click inside the menu: close the menu and drop focus so nothing stays open
  const go = () => { setDrop(null); setOpen(false); document.activeElement?.blur?.(); };
  // keep keyboard users working: close when focus leaves the dropdown
  const blurOut = (e) => { if (!e.currentTarget.contains(e.relatedTarget)) setDrop(null); };

  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  const dropItem = (name, label, href, panel) => (
    <li className={`has-drop ${name === "products" ? "has-mega" : ""} ${drop === name ? "is-open" : ""}`} onMouseEnter={() => enter(name)} onMouseLeave={leave} onBlur={blurOut}>
      <div className="nav-row">
        <Link href={href} className={isActive(href) ? "active" : ""} onClick={go} onFocus={() => enter(name)}>{label}</Link>
        <button className="drop-toggle" aria-expanded={drop === name} aria-label={`Show ${label} menu`} onClick={() => toggle(name)}><ChevronIcon /></button>
      </div>
      {panel}
    </li>
  );

  return (
    <>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="topbar-left">
            <a href={`mailto:${company.email}`}><MailIcon width={15} height={15} /> <span>{company.email}</span></a>
            <a href={waLink()} target="_blank" rel="noopener noreferrer"><WhatsAppIcon width={15} height={15} /> <span>{company.phones[0].label}</span></a>
          </div>
          <div className="topbar-right">
            <span className="topbar-note">Since 1982 · Manufacturer &amp; Exporter</span>
            <a href={company.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook"><FacebookIcon /></a>
            <a href={company.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube"><YoutubeIcon /></a>
          </div>
        </div>
      </div>

      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap header-inner">
          <Link href="/" className="brand" aria-label="Xtreme Machines home" onClick={go}>
            <Image src="/logo.webp" width={200} height={64} alt="Xtreme Machines" priority />
          </Link>

          <nav className={`nav ${open ? "is-open" : ""}`} aria-label="Main navigation">
            <div className="nav-head">
              <Image src="/logo.webp" width={150} height={48} alt="" />
              <button className="nav-close" onClick={() => setOpen(false)} aria-label="Close menu"><CloseIcon /></button>
            </div>
            <ul>
              <li><Link href="/" className={isActive("/") ? "active" : ""} onClick={go}>Home</Link></li>

              {dropItem("about", "About Us", "/about", (
                <ul className="drop">
                  {aboutLinks.map((l) => (<li key={l.href}><Link href={l.href} onClick={go}>{l.label}</Link></li>))}
                </ul>
              ))}

              {dropItem("products", "Products", "/products", (
                <div className="mega">
                  <Link href={`/products/${flagship.slug}`} className="mega-feature" onClick={go}>
                    <div className="mega-feature-img">
                      <Image src="/filler10.webp" alt="" fill sizes="300px" />
                      <span className="mega-badge">Flagship</span>
                    </div>
                    <strong>{flagship.name}</strong>
                    <span>Complete line · {flagship.capacity}</span>
                    <em>View machine <ArrowIcon width={14} height={14} /></em>
                  </Link>

                  <div className="mega-col">
                    <h4>Compounding Lines</h4>
                    <ul>
                      {lines.map((p) => (<li key={p.slug}><Link href={`/products/${p.slug}`} onClick={go}>{p.name}</Link></li>))}
                    </ul>
                  </div>

                  <div className="mega-col">
                    <h4>Other Machines</h4>
                    <ul className="mega-machines">
                      {machines.map((p) => (
                        <li key={p.slug}>
                          <Link href={`/products/${p.slug}`} onClick={go}>
                            <span className="mega-thumb"><Image src={p.image} alt="" fill sizes="56px" /></span>
                            <span><strong>{p.name}</strong><small>{p.capacity}</small></span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mega-foot">
                    <Link href="/products" onClick={go}>View all products <ArrowIcon width={14} height={14} /></Link>
                    <a href={`tel:${company.phones[0].tel}`}><PhoneIcon width={15} height={15} /> Need help choosing? {company.phones[0].label}</a>
                  </div>
                </div>
              ))}

              <li><Link href="/applications" className={isActive("/applications") ? "active" : ""} onClick={go}>Applications</Link></li>
              <li><Link href="/contact" className={isActive("/contact") ? "active" : ""} onClick={go}>Contact Us</Link></li>
            </ul>
            <div className="nav-mobile-foot">
              <button className="btn btn-red btn-block" data-inquire="" onClick={() => setOpen(false)}>Inquire Now</button>
              <a href={`tel:${company.phones[0].tel}`} className="nav-mobile-call"><PhoneIcon width={16} height={16} /> {company.phones[0].label}</a>
            </div>
          </nav>

          <div className="header-actions">
            <button className="btn btn-red header-cta" data-inquire="">Inquire Now</button>
            <button className="nav-toggle" onClick={() => setOpen(true)} aria-label="Open menu" aria-expanded={open}><MenuIcon /></button>
          </div>
        </div>
        {/* inside <header> so it shares the drawer's stacking context and sits beneath it */}
        {open && <div className="nav-backdrop" onClick={() => setOpen(false)} />}
      </header>
    </>
  );
}
