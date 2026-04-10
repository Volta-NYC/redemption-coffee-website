"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/siteData";

export default function SiteHeader() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`topbar home-blend ${isScrolled ? "scrolled" : ""}`.trim()}>
      <div className="container nav-shell">
        <nav className="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${pathname === item.href ? "active" : ""}`.trim()}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link href="/" className="brand" aria-label="Redemption Coffee home">
          <span className="brand-mark">RC</span>
          <span className="brand-name">REDEMPTION COFFEE</span>
        </Link>

        <a className="order-btn" href={SITE.orderUrl} target="_blank" rel="noopener noreferrer">
          ORDER NOW
        </a>
      </div>
    </header>
  );
}
