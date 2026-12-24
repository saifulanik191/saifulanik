"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Portfolio", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-md">
      {/* Main Navbar */}
      <div className="mx-auto flex h-20 container items-center justify-between px-5 sm:px-8 lg:px-5">
        {/* Brand */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group flex shrink-0 items-center gap-3"
          aria-label="Saiful Anik - Home"
        >
          {/* Brand Logo */}
          <span className="grid size-10 place-items-center rounded-full border border-border bg-primary text-white font-serif text-base italic text-primary transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-white">
            SA
          </span>

          {/* Brand Name */}
          <span className="flex flex-col leading-none">
            <span className="text-xs font-bold tracking-[1.8px] text-foreground uppercase">
              Saiful Anik
            </span>

            <span className="mt-1.5 flex items-center gap-1.5 text-[9px] font-bold tracking-[1.5px] text-muted-foreground uppercase">
              <span className="size-1 rounded-full bg-primary" />
              WordPress Developer
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 lg:flex xl:gap-10"
        >
          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="group relative py-2 text-[11px] font-bold tracking-[1.5px] text-foreground uppercase transition-colors duration-300 hover:text-primary"
            >
              {link.label}

              {/* Hover Underline */}
              <span className="absolute -bottom-0.5 left-0 h-0.5 w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* CTA */}
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center bg-primary px-6 py-3 text-[11px] font-bold tracking-[1.3px] text-primary-foreground uppercase transition-all duration-300 hover:bg-primary/90"
          >
            Let&apos;s Talk
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="grid size-10 place-items-center border border-border text-foreground transition-colors duration-300 hover:border-primary hover:text-primary lg:hidden"
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        id="mobile-nav"
        aria-hidden={!open}
        className={`grid overflow-hidden border-t border-border bg-background transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden ${
          open
            ? "grid-rows-[1fr] opacity-100"
            : "pointer-events-none grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-5 py-4 sm:px-8"
          >
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                tabIndex={open ? 0 : -1}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between border-b border-border py-4 text-[11px] font-bold tracking-[1.5px] text-foreground uppercase transition-colors duration-300 hover:text-primary"
              >
                {link.label}

                <span className="text-primary">↗</span>
              </Link>
            ))}

            {/* Mobile CTA */}
            <Link
              href="/#contact"
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
              className="mt-5 flex items-center justify-center bg-primary px-5 py-3.5 text-[11px] font-bold tracking-[1.3px] text-primary-foreground uppercase transition-colors duration-300 hover:bg-primary/90"
            >
              Let&apos;s Talk
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
