import Link from "next/link";
import { ArrowUpRight, Clock3, MapPin, MessageCircle, Phone, Instagram, Facebook, Youtube, Linkedin } from "lucide-react";
import { VERIFIED_SOCIAL_PROFILES } from "@/lib/social";
import { CAFE, waLink } from "@/lib/site";
import { publishedBlogPosts } from "@/data/blog";
import { MAIN_NAVIGATION } from "@/lib/navigation";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { OpenWhatsApp } from "@/components/ui/CafePrimitives";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-width footer-main">
        <div className="footer-brand">
          <BrandLogo footer />
          <em>{CAFE.tagline}</em>
          <div className="social-links">
            <a
              href={waLink("Hello The Rouché Café.")}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <MessageCircle size={17} aria-hidden="true" />
            </a>
            <a
              href={CAFE.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Find the café on Google Maps"
            >
              <MapPin size={17} aria-hidden="true" />
            </a>
            {VERIFIED_SOCIAL_PROFILES.map(({ network, url }) => {
              const Icon = {
                instagram: Instagram, facebook: Facebook, youtube: Youtube, linkedin: Linkedin,
              }[network];
              return (
                <a href={url} key={network} aria-label={"Official café " + network}
                  target="_blank" rel="noopener noreferrer">
                  <Icon size={17} aria-hidden="true"/>
                </a>
              );
            })}
          </div>
        </div>
        <div>
          <h3><ArrowUpRight size={16} aria-hidden="true"/> QUICK LINKS</h3>
          <nav aria-label="Footer navigation">
            {MAIN_NAVIGATION.filter(({ href }) => href !== "/blog" || publishedBlogPosts().length > 0).map(({ href, label }) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <Link href="/open-air-cafe-prayagraj">Open-air experience</Link>
            <Link href="/coffee-shop-prayagraj">Coffee experience</Link>
            <Link href="/faq">Visitor FAQ</Link>
            <Link href="/cafe-gatherings-prayagraj">Dates & gatherings</Link>
            <Link href="/prayag-chaupati-cafe-visit">Plan your visit</Link>
          </nav>
        </div>
        <div>
          <h3><Clock3 size={16} aria-hidden="true"/> VISITING HOURS</h3>
          <p>Please check with the café for today’s opening hours.</p>
          <OpenWhatsApp
            message="Hello The Rouché Café, could you confirm your opening hours?"
            className="footer-chat"
          >
            Confirm hours via WhatsApp
          </OpenWhatsApp>
        </div>
        <div>
          <h3><MapPin size={16} aria-hidden="true"/> CONTACT US</h3>
          <p><MapPin size={17} aria-hidden="true" /> <a href={CAFE.mapUrl} target="_blank" rel="noopener noreferrer">{CAFE.addressLine}, {CAFE.location}</a></p>
          <p>
            <Phone size={17} aria-hidden="true" />
            <a href={`tel:+${CAFE.whatsapp}`}>{CAFE.displayPhone}</a>
          </p>
          <p>
            <MessageCircle size={17} aria-hidden="true" />
            <a href={waLink("Hello The Rouché Café.")} target="_blank" rel="noopener noreferrer">
              Chat on WhatsApp
            </a>
          </p>
        </div>
      </div>
      <div className="footer-bottom page-width">
        <small>© {new Date().getFullYear()} The Rouché Café. All rights reserved.</small>
        <span>
          <Link href="/contact">Privacy enquiries</Link>
          <span className="footer-line">|</span>
          <Link href="/contact">Terms enquiries</Link>
        </span>
      </div>
    </footer>
  );
}
