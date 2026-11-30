"use client";

import { useEffect, useRef, useState } from "react";
import { waLink } from "@/data/site";
import InquiryForm from "./InquiryForm";
import { CloseIcon, UpIcon, WhatsAppIcon } from "./Icons";

export default function Floating() {
  const dialogRef = useRef(null);
  const [product, setProduct] = useState("");
  const [formKey, setFormKey] = useState(0);
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onClick = (e) => {
      const trigger = e.target.closest("[data-inquire]");
      if (!trigger) return;
      e.preventDefault();
      setProduct(trigger.getAttribute("data-inquire") || "");
      setFormKey((k) => k + 1);
      dialogRef.current?.showModal();
    };
    const onScroll = () => setShowTop(window.scrollY > 600);
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const close = () => dialogRef.current?.close();

  return (
    <>
      <dialog ref={dialogRef} className="inquiry-dialog" onClick={(e) => e.target === dialogRef.current && close()} aria-labelledby="dialog-title">
        <div className="dialog-body">
          <button className="dialog-close" onClick={close} aria-label="Close"><CloseIcon /></button>
          <p className="eyebrow">Get In Touch</p>
          <h2 id="dialog-title">Request a Quote</h2>
          <p className="dialog-sub">Tell us about your material and target output. Our engineers will recommend the right line.</p>
          <InquiryForm key={formKey} product={product} compact />
        </div>
      </dialog>

      <a className="float-wa" href={waLink()} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
        <WhatsAppIcon width={28} height={28} />
      </a>
      <button className={`float-top ${showTop ? "is-visible" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Scroll to top">
        <UpIcon />
      </button>
    </>
  );
}
