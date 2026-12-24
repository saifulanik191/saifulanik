import Link from "next/link";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { TechIcon } from "@/components/home/TechIcons";
import { siteConfig } from "@/lib/site";
import {
  socialIconPaths,
  socialLinks,
  whatsappIconPath,
} from "@/lib/social";

const footerLinks = [
  { label: "Home", href: "/" },
  { label: "About Me", href: "/about" },
  { label: "Portfolio", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

/**
 * Static copyright year — `new Date()` is not allowed while prerendering under
 * `cacheComponents`. Bump this when the year changes.
 */
const COPYRIGHT_YEAR = 2026;

const phoneDisplay = "+880 1793-085564";
const whatsappUrl = `https://wa.me/${siteConfig.phone.replace(/\D/g, "")}`;

/**
 * Site-wide footer, mounted in `layout.tsx` on every page.
 *
 * Carries the `#contact` anchor used by the Navbar ("Contact" and "Let's
 * talk"), so those links scroll straight to the email / phone / WhatsApp /
 * social block. Forest surface; red-light labels and icons, green link hovers.
 */
export default function Footer() {
  return (
    <footer
      id="site-footer"
      className="site-footer"
      aria-labelledby="footer-heading"
    >
      <div className="container mx-auto px-5 site-footer-inner sm:px-8 lg:px-5">
        <h2 id="footer-heading" className="sr-only">
          Contact and site links
        </h2>

        {/* Brand, contact, navigation and socials */}
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            <Link href="/" className="site-footer-logo">
              <span className="site-footer-mark" aria-hidden="true">
                SA
              </span>
              <span className="site-footer-logo-text">
                <span className="site-footer-name">{siteConfig.name}</span>
                <span className="site-footer-role">
                  WordPress Website Designer &amp; Developer
                </span>
              </span>
            </Link>

            <p className="site-footer-blurb">
              Clear, responsive WordPress websites built in Dhaka, Bangladesh —
              business sites, WooCommerce stores and modern web applications.
            </p>
          </div>

          <div className="site-footer-col ml-20">
            <h3 className="site-footer-col-title">Get in touch</h3>
            <ul className="site-footer-contact">
              <li>
                <a href={`mailto:${siteConfig.email}`}>
                  <Mail className="size-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
              </li>
              <li>
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                    className="size-4"
                  >
                    <path d={whatsappIconPath} />
                  </svg>
                  WhatsApp
                </a>
              </li>
              <li>
                <a href={`tel:${siteConfig.phone}`}>
                  <Phone className="size-4" aria-hidden="true" />
                  {phoneDisplay}
                </a>
              </li>

              <li>
                <span>
                  <MapPin className="size-4" aria-hidden="true" />
                  {siteConfig.location.city}, {siteConfig.location.country}
                </span>
              </li>
            </ul>
          </div>

          <nav className="site-footer-col ml-20" aria-label="Footer navigation">
            <h3 className="site-footer-col-title">Explore</h3>
            <ul className="site-footer-nav">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="site-footer-col ml-[-25px]">
            <h3 className="site-footer-col-title">Follow</h3>

            <ul className="site-footer-socials">
              {socialLinks.map((social) => {
                const isExternal = social.href.startsWith("http");

                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      aria-label={social.label}
                      title={social.label}
                      {...(isExternal
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {social.icon === "github" ? (
                        <TechIcon name="github" className="size-4" />
                      ) : (
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          focusable="false"
                          className="size-4"
                        >
                          <path d={socialIconPaths[social.icon]} />
                        </svg>
                      )}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="site-footer-bottom">
          <p>
            © {COPYRIGHT_YEAR} {siteConfig.name}. All rights reserved.
          </p>
          <p className="site-footer-bottom-note">
            {siteConfig.location.city}, {siteConfig.location.country} · Built
            with Next.js
          </p>
          <a className="site-footer-top" href="#top">
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
