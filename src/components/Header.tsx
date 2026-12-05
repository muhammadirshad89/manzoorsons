"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

const links = [["/", "Home"], ["/about", "About"], ["/services", "Services"], ["/portfolio", "Portfolio"], ["/contact", "Contact"]];

export default function Header() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  return (
    <header className="header">
      <div className="wrap bar">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <Image src="/brand/logo.jpg" alt="Manzoor Sons logo" width={62} height={62} priority />
          <span>Manzoor Sons<small>Caterers · Decorators · Tents</small></span>
        </Link>
        <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
        <nav id="nav" className={open ? "open" : ""} aria-label="Main">
          {links.map(([href, label]) => (
            <Link key={href} href={href} aria-current={path === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
          ))}
          <Link href="/request-quote" className="btn" onClick={() => setOpen(false)}>Request a Quote</Link>
        </nav>
      </div>
    </header>
  );
}
