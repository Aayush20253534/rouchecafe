import Link from "next/link";
import { ArrowRight, Bean, Heart, Leaf, UtensilsCrossed } from "lucide-react";
import { CAFE, PHOTOS, menu, money } from "@/lib/site";
import { FeatureStrip, Hero, Photo, SectionHeading, ButtonLink } from "@/components/ui/CafePrimitives";
import { BotanicalSprig, CoffeeBeanRule } from "@/components/ui/CafeDecorations";
import { QuickTableRequest } from "@/components/pages/QuickTableRequest";

const signatureItems = menu.filter((item) => ["flat-white", "paneer-tikka-sandwich", "pink-sauce-pasta", "royal-thali", "sizzler-brownie"].includes(item.id));

export function HomePage() {
  return (
    <div className="trc-home">
      <div className="trc-home-hero-wrap">
        <BotanicalSprig className="trc-botanical trc-home-hero-sprig" />
        <Hero
          eyebrow="Good Coffee, Brighter Days"
          title="THE ROUCHÉ CAFÉ"
          description="Enjoy coffee, food and open-air seating at The Rouché Café on Sarojini Naidu Marg, Prayagraj."
          image="/images/rouche-cafe-hero.png"
          center
        >
          <ButtonLink href="/menu">EXPLORE MENU <ArrowRight size={17} aria-hidden="true"/></ButtonLink>
          <ButtonLink href="/about" light>OUR STORY</ButtonLink>
        </Hero>
      </div>

      <FeatureStrip features={[
        { icon: <Bean />, title: "ARTISAN COFFEE", desc: "Take a moment for coffee" },
        { icon: <UtensilsCrossed />, title: "DELICIOUS FOOD", desc: "Curated bites for every craving" },
        { icon: <Leaf />, title: "COZY AMBIENCE", desc: "Open-air seating and warm evening lighting" },
        { icon: <Heart />, title: "MADE WITH LOVE", desc: "A place to slow down and connect" },
      ]}/>

      <section className="section page-width trc-signature" aria-label="Signature menu preview">
        <SectionHeading eyebrow="OUR SIGNATURE MENU" title="Crafted to Perfection" />
        <Link href="/menu" className="trc-section-action">
          VIEW FULL MENU <ArrowRight size={17} aria-hidden="true" />
        </Link>
        {CAFE.demoMenu && <p className="demo-note">Sample dishes. Check with the café for the current menu and prices.</p>}
        <div className="trc-signature-grid">
          {signatureItems.map((item) => (
            <article className="trc-signature-card" key={item.id}>
              <Link href="/menu" aria-label={"Explore " + item.name + " on the menu"}>
                <div className="trc-signature-photo"><Photo src={item.image} alt={item.name}/></div>
                <div className="trc-signature-copy">
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  {!CAFE.demoMenu && <strong>{money(item.price)}</strong>}
                </div>
              </Link>
            </article>
          ))}
        </div>


        <div className="trc-home-feature-grid">
          <article className="trc-chef-card">
            <Photo src={PHOTOS.special} alt="Illustrative plated café dish" className="trc-chef-photo"/>
            <div className="trc-chef-content">
              <span className="script">Chef&apos;s Special</span>
              <small>Illustrative image</small>
              <h3>MADE FOR EVERY CRAVING</h3>
              <p>Explore the menu preview for ideas, and ask our team about current dishes and prices.</p>
              <Link className="trc-chef-link" href="/menu">
                DISCOVER MORE <ArrowRight size={17} aria-hidden="true"/>
              </Link>
            </div>
          </article>
          <blockquote className="trc-home-quote">
            <span className="trc-quote-mark" aria-hidden="true">“</span>
            <p>The Rouché Café is a welcoming place for good coffee, delicious food and moments worth slowing down for.</p>
            <footer>THE ROUCHÉ CAFÉ</footer>
            <BotanicalSprig className="trc-botanical trc-quote-sprig"/>
          </blockquote>
        </div>
      </section>

      <section className="section page-width trc-home-gallery" aria-labelledby="trc-gallery-heading">
        <div className="trc-gallery-head">
          <h2 id="trc-gallery-heading">A FEAST FOR THE SENSES</h2>
          <Link href="/gallery">VIEW GALLERY <ArrowRight size={17} aria-hidden="true"/></Link>
        </div>
        <CoffeeBeanRule/>
        <div className="trc-gallery-strip">
          {[{src: PHOTOS.hero, alt: "Illuminated café exterior and seating"}, {src: PHOTOS.coffee, alt: "Heart-shaped latte art in a white cup"}, {src: PHOTOS.team, alt: "Café team at the service counter"}, {src: PHOTOS.shake, alt: "Shake poured into a chocolate-lined glass"}].map(({src, alt}, index) => (
            <Link href="/gallery" key={src + index} aria-label={"View café gallery photograph " + (index + 1)}>
              <Photo src={src} alt={alt} />
            </Link>
          ))}
        </div>
      </section>

      <section className="trc-home-booking" aria-labelledby="trc-home-booking-title">
        <div className="trc-home-booking-photo" aria-hidden="true">
          <Photo src={PHOTOS.hero} alt="" />
        </div>
        <div className="page-width trc-home-booking-inner">
          <div className="trc-home-booking-copy">
            <span className="trc-gold-eyebrow">RESERVE YOUR TABLE</span>
            <h2 id="trc-home-booking-title">Book a Seat for You</h2>
            <p>Planning a coffee date or meeting friends? Send your preferred time and group size. Ask us about any special arrangements before visiting.</p>
          </div>
          <QuickTableRequest/>
        </div>
      </section>

      <section className="section page-width trc-visit" aria-labelledby="trc-visit-title">
        <div>
          <span className="overline">PLAN YOUR VISIT</span>
          <h2 id="trc-visit-title">Visiting The Rouché Café</h2>
          <nav className="seo-discovery-links" aria-label="Explore the café"><Link href="/open-air-cafe-prayagraj">Open-air café experience</Link><Link href="/coffee-shop-prayagraj">Coffee in Prayagraj</Link><Link href="/faq">Visitor questions</Link></nav>
          <a className="trc-visit-directions" href={CAFE.mapUrl} target="_blank" rel="noopener noreferrer">
            Get directions <ArrowRight size={17} aria-hidden="true"/>
          </a>
        </div>
        <div className="trc-visit-answers">
          <details open>
            <summary>Where is The Rouché Café?</summary>
            <p>Find us at {CAFE.addressLine}, {CAFE.location}. Use the directions link for the Maps pin.</p>
          </details>
          <details>
            <summary>What is the café like?</summary>
            <p>Expect open-air seating, greenery, coffee and casual dining. See the <Link href="/gallery">café gallery</Link> before you visit.</p>
          </details>
          <details>
            <summary>What are the opening hours?</summary>
            <p>Call <a href={"tel:+" + CAFE.whatsapp}>{CAFE.displayPhone}</a> to confirm today&apos;s hours before you visit.</p>
          </details>
          <details>
            <summary>Where can I find the current menu?</summary>
            <p><Link href="/menu">Browse the menu preview</Link>, then contact the café for current dishes, prices and availability.</p>
          </details>
          <details>
            <summary>Can I reserve a table?</summary>
            <p><Link href="/reservation">Request a table</Link> through WhatsApp. Your booking is confirmed only after the café responds.</p>
          </details>
        </div>
      </section>
    </div>
  );
}
