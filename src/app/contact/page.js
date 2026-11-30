import { PageBanner } from "@/components/Blocks";
import InquiryForm from "@/components/InquiryForm";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/Icons";
import { company, waLink } from "@/data/site";

export const metadata = {
  title: "Contact Us",
  description: "Contact Xtreme Machines, Mundka, New Delhi: +91 98103 22070, info@xtrememachines.in. Request a quote for a filler masterbatch machine, kneader or shredder.",
};

export default function ContactPage() {
  return (
    <>
      <PageBanner title="Contact Us" text="Talk to our engineers about your compounding project." crumbs={[{ label: "Contact Us" }]} image="/filler6.webp" />

      <section className="section">
        <div className="wrap contact-cards">
          <div className="contact-card"><PinIcon width={26} height={26} /><h3>Visit Our Works</h3><p>{company.address.map((l) => <span key={l}>{l}<br /></span>)}</p></div>
          <div className="contact-card"><PhoneIcon width={26} height={26} /><h3>Call Us</h3><p>{company.phones.map((p) => <a key={p.tel} href={`tel:${p.tel}`}>{p.label}<br /></a>)}</p></div>
          <div className="contact-card"><MailIcon width={26} height={26} /><h3>Email Us</h3><p><a href={`mailto:${company.email}`}>{company.email}</a></p></div>
          <div className="contact-card"><WhatsAppIcon width={26} height={26} /><h3>WhatsApp</h3><p><a href={waLink()} target="_blank" rel="noopener noreferrer">Chat with sales<br />{company.phones[0].label}</a></p></div>
        </div>

        <div className="wrap contact-main">
          <div className="contact-form-box">
            <p className="eyebrow">Send An Inquiry</p>
            <h2>Request a Quote</h2>
            <p>To size the right line, please include your polymer carrier, filler type and percentage, target output (kg/hr) and end application.</p>
            <InquiryForm />
          </div>
          <div className="map-box">
            <iframe
              title="Xtreme Machines location map"
              src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=15&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
