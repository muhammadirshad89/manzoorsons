"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [["/admin", "Dashboard"], ["/admin/inquiries", "Inquiries"], ["/admin/gallery", "Gallery"], ["/admin/account", "Account"]];

export default function Nav() {
  const path = usePathname();
  return <nav aria-label="Admin">{links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={(href === "/admin" ? path === href : path.startsWith(href)) ? "page" : undefined}>{label}</Link>
  ))}</nav>;
}
