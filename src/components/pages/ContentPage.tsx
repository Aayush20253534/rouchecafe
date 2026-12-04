import Link from "next/link";
import { CAFE, PHOTOS, money } from "@/lib/site";
import { ButtonLink, Photo } from "@/components/ui/CafePrimitives";
import type { ContentRoute } from "@/lib/content-routes";

const FAQs = [
  { question: "Where is The Rouché Café located?", answer: <>Visit {CAFE.addressLine}, {CAFE.location}. <a href={CAFE.mapUrl} target="_blank" rel="noopener noreferrer">Open the café's map pin</a> for directions.</> },
  { question: "Is Rouché Café an open-air café?", answer: <>Yes. The café has open-air seating and greenery. <Link href="/open-air-cafe-prayagraj">Explore the outdoor experience</Link> and see the <Link href="/gallery">gallery</Link> before visiting.</> },
  { question: "How do I reserve a table?", answer: <>Use the <Link href="/reservation">reservation form</Link> to send your preferred date, time and party size via WhatsApp. The café must confirm your request before a booking is final.</> },
  { question: "What are the opening hours?", answer: <>Please call <a href={"tel:+" + CAFE.whatsapp}>{CAFE.displayPhone}</a> to confirm the hours for your chosen day.</> },
  { question: "Where can I find the menu and prices?", answer: <>Browse the <Link href="/menu">menu</Link>. {CAFE.demoMenu ? "It is a preview; contact the café for the current dishes, prices and availability." : "Contact the café to confirm current availability."}</> },
  { question: "Can I visit with friends, family or for a coffee date?", answer: <>You can enquire about seating for your group through the <Link href="/reservation">reservation page</Link>. Please check with the café about group size and any special arrangements before visiting.</> },
  { question: "Is parking, takeaway or a celebration package available?", answer: <>These details need confirmation for your visit. <Link href="/contact">Contact the café</Link> to ask about parking, accessibility, takeaway or celebration requirements.</> },
];

export function ContentPage({ route }: { route: ContentRoute }) {
  const heading = route.kind === "experience" && route.key === "faq" ? "Frequently Asked Questions" : route.title;
  return (
    <article className="section page-width seo-content-page">
      <nav aria-label="Breadcrumb" className="seo-breadcrumb">
        <Link href="/">Home</Link><span aria-hidden="true"> / </span>
        {route.kind === "article" && <><Link href="/blog">Journal</Link><span aria-hidden="true"> / </span></>}
        {route.kind === "menu-category" && <><Link href="/menu">Menu</Link><span aria-hidden="true"> / </span></>}
        <span aria-current="page">{heading}</span>
      </nav>
      <header className="seo-content-hero">
        <div>
          <span className="overline">THE ROUCHÉ CAFÉ · PRAYAGRAJ</span>
          <h1>{heading}</h1>
          <p>{route.description}</p>
          {route.kind === "article" && <time dateTime={route.post.datePublished}>{route.post.datePublished}</time>}
          <div className="seo-content-actions"><ButtonLink href="/reservation">REQUEST A TABLE</ButtonLink><ButtonLink href="/contact" light>PLAN YOUR VISIT</ButtonLink></div>
        </div>
        <Photo src={route.image} alt={route.imageAlt} loading="eager" sizes="(max-width: 720px) 95vw, 50vw" />
      </header>
      {route.kind === "experience" && route.key === "open-air" && <>
        <section className="seo-content-section"><h2>Enjoy coffee outdoors at Prayag Chaupati</h2><p>The Rouché Café is an open-air café on Sarojini Naidu Marg in Prayagraj. Greenery, warm evening lighting and outdoor seating make the setting part of the experience. Browse our <Link href="/gallery">café photographs</Link> to get a sense of the space.</p>
          <Photo src={PHOTOS.team} alt="The café team behind the service counter" sizes="(max-width: 720px) 95vw, 640px" />
        </section>
        <section className="seo-content-section"><h2>Plan a coffee date or a relaxed get-together</h2><p>Whether you are meeting a friend, visiting with family or taking a break in the city, ask our team about seating for your group and your preferred time. Outdoor conditions can vary with the weather; contact us before visiting if you have specific needs.</p><p>Discover our <Link href="/coffee-shop-prayagraj">coffee experience</Link> or <Link href="/reservation">request a table</Link>.</p></section>
      </>}
      {route.kind === "experience" && route.key === "coffee" && <>
        <section className="seo-content-section"><h2>A coffee break in Prayagraj</h2><p>Find The Rouché Café at {CAFE.addressLine}. Take a moment for coffee in the open-air setting, whether you are catching up with someone or planning a short stop during a visit to the city.</p><Photo src={PHOTOS.shake} alt="A shake being poured into a chocolate-lined glass" sizes="(max-width: 720px) 95vw, 640px" /></section>
        <section className="seo-content-section"><h2>Choose a drink for your taste</h2><p>Espresso is a concentrated coffee; an Americano is espresso diluted with water, while cappuccino and latte combine espresso with milk in different proportions. These are general coffee styles, not a guarantee of current availability.</p><p>{CAFE.demoMenu ? "Our online menu is a preview. Please contact the café for confirmed drinks and prices." : "See our menu for current choices, and ask about availability."} <Link href="/menu">Browse the menu</Link> or <Link href="/contact">contact the team</Link>.</p></section>
      </>}
      {route.kind === "experience" && route.key === "faq" && <section className="seo-content-section" aria-label="Frequently asked questions">{FAQs.map(({ question, answer }) => <div key={question} className="seo-question"><h2>{question}</h2><p>{answer}</p></div>)}</section>}
      {route.kind === "article" && <section className="seo-content-section">{route.post.content.map((paragraph, index) => <p key={index}>{paragraph}</p>)}<Link href="/blog">Back to the café journal</Link></section>}
      {route.kind === "menu-category" && <section className="seo-content-section"><h2>Explore the selection</h2><div className="seo-category-grid">{route.items.map(item => <article key={item.id}><Photo src={item.image} alt={item.name}/><h3>{item.name}</h3><p>{item.description}</p><strong>{money(item.price)}</strong></article>)}</div><p><Link href="/menu">View the full menu and ordering options</Link></p></section>}
      <section className="seo-content-section seo-content-visit"><h2>Find us in Prayagraj</h2><p>{CAFE.addressLine}, {CAFE.location}</p><p><a href={CAFE.mapUrl} target="_blank" rel="noopener noreferrer">Get directions</a> · <a href={"tel:+" + CAFE.whatsapp}>{CAFE.displayPhone}</a></p><p><Link href="/gallery">Café gallery</Link> · <Link href="/faq">Visitor questions</Link></p></section>
    </article>
  );
}
