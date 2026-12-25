"use client";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { businessPhone, whatsappUrl } from "@/lib/config";

const links = [["/#book", "Book"], ["/#fleet", "Vehicles"], ["/#rates", "Rates"], ["/#booking", "How it works"], ["/#questions", "Questions"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const close = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", close); document.body.style.overflow = ""; };
  }, [open]);

  return (
    <header className="site-header">
      <div className="wrap site-bar">
        <a className="brand" href="/">chalo riders</a>
        <nav className="desktop-nav" aria-label="Main">{links.map(([href, text]) => <a key={href} href={href}>{text}</a>)}</nav>
        <div className="site-actions">
          <a className="btn btn-line" href={"tel:" + businessPhone} aria-label="Call us"><Phone size={18} aria-hidden="true" /><span>Call us</span></a>
          <a className="btn btn-dark" href={whatsappUrl("Hi Chalo Riders! I want to rent a vehicle.")} target="_blank" rel="noreferrer" aria-label="WhatsApp us"><MessageCircle size={18} aria-hidden="true" /><span>WhatsApp</span></a>
          <button className="menu-button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && <nav id="mobile-menu" className="mobile-menu" aria-label="Mobile">{links.map(([href, text]) => <a key={href} href={href} onClick={() => setOpen(false)}>{text}</a>)}</nav>}
    </header>
  );
}
