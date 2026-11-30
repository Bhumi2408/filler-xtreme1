"use client";

import { useState } from "react";
import { company, waLink } from "@/data/site";
import { WhatsAppIcon } from "./Icons";

function compose(data) {
  return [
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    `Country: ${data.country}`,
    `Tel / WhatsApp: ${data.phone}`,
    data.product ? `Product: ${data.product}` : null,
    "",
    data.message,
  ].filter((l) => l !== null).join("\n");
}

export default function InquiryForm({ product = "", dark = false, compact = false }) {
  const [sent, setSent] = useState(false);

  const read = (form) => Object.fromEntries(new FormData(form).entries());

  const onSubmit = (e) => {
    e.preventDefault();
    const data = read(e.currentTarget);
    const subject = `Inquiry: ${data.product || "Xtreme Machines"} – ${data.name}`;
    window.location.href = `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(compose(data))}`;
    setSent(true);
  };

  const onWhatsApp = (e) => {
    const form = e.currentTarget.form;
    if (!form.reportValidity()) return;
    window.open(waLink(compose(read(form))), "_blank", "noopener");
    setSent(true);
  };

  return (
    <form className={`inquiry-form ${dark ? "is-dark" : ""} ${compact ? "is-compact" : ""}`} onSubmit={onSubmit}>
      <div className="form-grid">
        <label><span>Name *</span><input name="name" required autoComplete="name" placeholder="Your name" /></label>
        <label><span>Email *</span><input name="email" type="email" required autoComplete="email" placeholder="you@company.com" /></label>
        <label><span>Country</span><input name="country" autoComplete="country-name" placeholder="Country" /></label>
        <label><span>Tel / WhatsApp *</span><input name="phone" type="tel" required autoComplete="tel" placeholder="+91 ..." /></label>
        <label className="full"><span>Product of Interest</span>
          <select name="product" defaultValue={product || "Filler Masterbatch Machine"}>
            <option>Filler Masterbatch Machine</option>
            <option>PVC Compounding Line</option>
            <option>Bio-Polymer Filler Compounding Machine</option>
            <option>EVA Filler Compounding Line</option>
            <option>TPR Filler Compounding Line</option>
            <option>PE Filler Compounding Line</option>
            <option>ZHFR Cable Filler Machine</option>
            <option>Dispersion Kneader (Hydraulic / Pneumatic)</option>
            <option>Single Shaft Shredder</option>
            <option>Die Face Cutter (Air / Water)</option>
            <option>Other / Not sure</option>
          </select>
        </label>
        <label className="full"><span>Message *</span>
          <textarea name="message" required rows={compact ? 3 : 4} placeholder="Polymer carrier, filler type & %, target output (kg/hr), end application..." />
        </label>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn btn-red">Send Inquiry</button>
        <button type="button" className="btn btn-wa" onClick={onWhatsApp}><WhatsAppIcon width={18} height={18} /> <span className="hide-sm">Send via&nbsp;</span>WhatsApp</button>
      </div>
      {sent && <p className="form-note" role="status">Thank you! Your email or WhatsApp app has been opened with your inquiry. Please press send there and our team will reply shortly.</p>}
    </form>
  );
}
