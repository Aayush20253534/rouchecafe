import Link from "next/link";
import { ArrowRight, ArrowUpRight, Bean, CalendarDays, Clock3, Coffee, MapPin, MessageCircle, Phone, Sun, Users } from "lucide-react";
import type { ReactNode } from "react";
import { CAFE, money, waLink } from "@/lib/site";
import { ButtonLink, Photo } from "@/components/ui/CafePrimitives";
import { SEO_IMAGES } from "@/lib/seo-images";
import type { ContentRoute } from "@/lib/content-routes";
import { VISITOR_FAQS } from "@/lib/visitor-faqs";

const FAQ_GROUPS = [
  { id: "visit", title: "Finding us & visiting", icon: MapPin },
  { id: "booking", title: "Tables & gatherings", icon: CalendarDays },
  { id: "food", title: "Menu & facilities", icon: Coffee },
] as const;

type Experience = Extract<ContentRoute, {kind: "experience"}>;

function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className="seo-text-link">{children}<ArrowRight size={17} aria-hidden="true"/></Link>;
}

function ImageFrame({ src, alt, caption, priority = false, sizes = "(max-width: 760px) 94vw, 48vw" }: {src: string; alt: string; caption?: string; priority?: boolean; sizes?: string}) {
  return <figure className="seo-image-frame"><Photo src={src} alt={alt} loading={priority ? "eager" : "lazy"} sizes={sizes}/>{caption && <figcaption>{caption}</figcaption>}</figure>;
}

function VisitPanel() {
  return <section className="seo-visit-panel" aria-labelledby="seo-visit-heading">
    <div className="seo-visit-main">
      <span className="seo-kicker">Your next coffee break</span>
      <h2 id="seo-visit-heading">Find us in Prayagraj</h2>
      <p>Come for a coffee, stay for the atmosphere. Plan your visit to The Rouché Café.</p>
      <div className="seo-visit-actions"><ButtonLink href="/reservation">REQUEST A TABLE</ButtonLink><Link className="seo-visit-contact" href="/contact">Contact & directions <ArrowRight size={16} aria-hidden="true"/></Link></div>
    </div>
    <div className="seo-visit-details">
      <div><MapPin aria-hidden="true"/><div><strong>Our location</strong><p>{CAFE.addressLine}<br/>{CAFE.location}</p><a href={CAFE.mapUrl} target="_blank" rel="noopener noreferrer">Open in Google Maps <ArrowUpRight size={14} aria-hidden="true"/></a></div></div>
      <div><Clock3 aria-hidden="true"/><div><strong>Planning your time</strong><p>Confirm today's opening hours with our team.</p><a href={"tel:+" + CAFE.whatsapp}>{CAFE.displayPhone}</a></div></div>
    </div>
  </section>;
}

function OutdoorPage({ route }: {route: Experience}) {
  const occasions = [
    { icon: Coffee, title: "Coffee for two", text: "Make time for a relaxed conversation and ask about seating for your preferred time." },
    { icon: Users, title: "With friends or family", text: "Share a moment together. Contact the team about party size and your seating needs." },
    { icon: Sun, title: "An unhurried evening", text: "Enjoy the outdoor atmosphere and check conditions with us before you set out." },
  ];
  return <>
    <header className="seo-outdoor-hero">
      <div className="seo-outdoor-copy">
        <span className="seo-kicker">The open-air experience · Prayagraj</span>
        <h1>Open-Air Café in Prayagraj <em>Outdoor Seating</em></h1>
        <p>{route.description}</p>
        <div className="seo-content-actions"><ButtonLink href="/reservation">REQUEST A TABLE</ButtonLink><TextLink href="/gallery">Explore the gallery</TextLink></div>
      </div>
      <ImageFrame src={route.image} alt={route.imageAlt} priority caption="The Rouché Café · Prayag Chaupati"/>
    </header>
    <div className="seo-outdoor-facts"><span><Sun aria-hidden="true"/> Open-air seating</span><span><Coffee aria-hidden="true"/> Coffee & casual dining</span><span><MapPin aria-hidden="true"/> Sarojini Naidu Marg</span></div>
    <section className="seo-editorial-split">
      <ImageFrame src={SEO_IMAGES.entrance.src} alt={SEO_IMAGES.entrance.alt} caption="Find the café at Prayag Chaupati"/>
      <div className="seo-editorial-copy"><span className="seo-kicker">A little closer to nature</span><h2>Enjoy coffee outdoors at Prayag Chaupati</h2><p>The Rouché Café is an open-air café on Sarojini Naidu Marg in Prayagraj. Greenery, warm evening lighting and outdoor seating make the setting part of the experience.</p><p>Take a look at our café photographs before planning a visit. Outdoor seating can be affected by weather, so contact the café if you need a particular seating arrangement. If you are visiting Prayagraj for the day, use our map pin to plan your journey rather than relying on an estimated travel time.</p><TextLink href="/gallery">Discover our atmosphere</TextLink></div>
    </section>
    <section className="seo-occasion-section" aria-labelledby="seo-occasion-heading">
      <div className="seo-section-intro"><span className="seo-kicker">Moments to share</span><h2 id="seo-occasion-heading">Plan a coffee date or a relaxed get-together</h2><p>Choose a time that works for your group and check seating or specific requirements with the café.</p></div>
      <div className="seo-occasion-grid">{occasions.map(({icon: Icon, title, text}) => <div className="seo-occasion-card" key={title}><Icon size={26} aria-hidden="true"/><h3>{title}</h3><p>{text}</p></div>)}</div>
      <div className="seo-center"><TextLink href="/reservation">Plan a table request</TextLink></div>
    </section>
    <section className="seo-discover-band"><div><span className="seo-kicker">Continue exploring</span><h2>Good coffee, brighter days</h2><p>Discover the coffee experience or find answers to common visitor questions.</p></div><div><TextLink href="/coffee-shop-prayagraj">Explore coffee</TextLink><TextLink href="/faq">Visitor questions</TextLink></div></section>
  </>;
}

function CoffeePage({route}: {route: Experience}) {
  const styles = [
    { title: "Espresso", text: "A small, concentrated coffee with a bold flavour.", icon: Bean },
    { title: "Americano", text: "Espresso diluted with water for a longer black coffee.", icon: Coffee },
    { title: "Cappuccino", text: "Espresso with steamed milk and a layer of foam.", icon: Coffee },
    { title: "Latte", text: "Espresso with a greater proportion of steamed milk.", icon: Coffee },
  ];
  return <>
    <header className="seo-coffee-hero">
      <ImageFrame src={route.image} alt={route.imageAlt} priority caption="A moment for coffee"/>
      <div className="seo-coffee-copy"><span className="seo-kicker">Coffee at The Rouché Café</span><h1>Coffee Shop in Prayagraj</h1><p className="seo-coffee-tagline">Good coffee, brighter days.</p><p>{route.description}</p><div className="seo-content-actions"><ButtonLink href="/menu">EXPLORE MENU</ButtonLink><TextLink href="/reservation">Request a table</TextLink></div></div>
    </header>
    <section className="seo-editorial-split seo-coffee-story"><div className="seo-editorial-copy"><span className="seo-kicker">Pause & enjoy</span><h2>A coffee break in Prayagraj</h2><p>Find The Rouché Café at {CAFE.addressLine}. Take a moment for coffee in the open-air setting, whether you are catching up with someone or planning a short stop during a visit to the city. If you prefer milk-based drinks, compare latte and cappuccino below; for a black coffee, consider the difference between espresso and americano. Confirm the current selection with the café before making a special trip.</p><TextLink href="/open-air-cafe-prayagraj">See our outdoor experience</TextLink></div><ImageFrame src={SEO_IMAGES.refreshments.src} alt={SEO_IMAGES.refreshments.alt} caption="A glimpse of café refreshments"/></section>
    <section className="seo-coffee-guide" aria-labelledby="seo-coffee-guide-heading"><div className="seo-section-intro"><span className="seo-kicker">A guide to coffee</span><h2 id="seo-coffee-guide-heading">Choose a drink for your taste</h2><p>Learn the differences between familiar coffee styles. These descriptions are general guidance, not a guarantee of current availability at the café.</p></div><div className="seo-drink-grid">{styles.map(({title,text,icon:Icon},i)=><div className="seo-drink-card" key={title}><div className="seo-drink-top"><Icon size={25} aria-hidden="true"/><span>0{i+1}</span></div><h3>{title}</h3><p>{text}</p></div>)}</div></section>
    <section className="seo-menu-note"><div><span className="seo-kicker">From the menu</span><h2>Find your next favourite</h2><p>{CAFE.demoMenu ? "Our online menu is a preview. Please contact the café for confirmed drinks and prices." : "Explore the current menu and ask our team about availability."}</p></div><div className="seo-content-actions"><ButtonLink href="/menu">BROWSE MENU</ButtonLink><TextLink href="/contact">Ask our team</TextLink></div></section>
  </>;
}

function FAQPage({route}: {route: Experience}) {
  return <>
    <header className="seo-faq-hero"><div><span className="seo-kicker">Before you visit</span><h1>Frequently Asked Questions</h1><p>{route.description}</p><div className="seo-content-actions"><ButtonLink href="/contact">CONTACT THE CAFÉ</ButtonLink><TextLink href="/reservation">Request a table</TextLink></div></div><ImageFrame src={route.image} alt={route.imageAlt} priority/></header>
    <div className="seo-faq-layout">
      <aside className="seo-faq-aside"><nav aria-label="Question categories"><span className="seo-kicker">Explore answers</span>{FAQ_GROUPS.map(({id,title,icon:Icon})=><a key={id} href={"#faq-"+id}><Icon size={18} aria-hidden="true"/>{title}<ArrowRight size={15} aria-hidden="true"/></a>)}</nav><div className="seo-help-card"><MessageCircle size={28} aria-hidden="true"/><h2>Still have a question?</h2><p>Talk directly with our team to confirm details for your visit.</p><a className="btn btn-green" href={waLink("Hello The Rouché Café, I have a question about my visit.")} target="_blank" rel="noopener noreferrer">CHAT ON WHATSAPP</a><a className="seo-help-phone" href={"tel:+"+CAFE.whatsapp}><Phone size={16} aria-hidden="true"/>{CAFE.displayPhone}</a></div></aside>
      <div className="seo-faq-groups">{FAQ_GROUPS.map(({id,title,icon:Icon})=><section key={id} id={"faq-"+id} className="seo-faq-group" aria-labelledby={"faq-title-"+id}><h2 id={"faq-title-"+id}><Icon size={24} aria-hidden="true"/>{title}</h2>{VISITOR_FAQS.filter(f=>f.group===id).map(({id:questionId,question,answer,link})=><div key={questionId} className="seo-question"><h3>{question}</h3><p>{answer}{link && <> <Link href={link.href}>{link.label}</Link>.</>}</p></div>)}</section>)}</div>
    </div>
  </>;
}

function EditorialPage({route}: {route: Extract<ContentRoute, {kind: "article"}>}) {
  return <><header className="seo-article-hero"><span className="seo-kicker">The café journal · {route.post.category}</span><h1>{route.title}</h1><p>{route.description}</p><time dateTime={route.post.datePublished}>{route.post.datePublished}</time><ImageFrame src={route.image} alt={route.imageAlt} priority sizes="(max-width: 760px) 94vw, 900px"/></header><section className="seo-article-body">{route.post.content.map((paragraph,index)=><p key={index}>{paragraph}</p>)}<TextLink href="/blog">Back to the café journal</TextLink></section></>;
}

function CategoryPage({route}: {route: Extract<ContentRoute, {kind: "menu-category"}>}) {
  return <><header className="seo-content-hero"><div><span className="seo-kicker">Explore our menu</span><h1>{route.title}</h1><p>{route.description}</p><ButtonLink href="/menu">VIEW FULL MENU</ButtonLink></div><ImageFrame src={route.image} alt={route.imageAlt} priority/></header><section className="seo-category-section"><div className="seo-section-intro"><h2>Explore the selection</h2><p>Confirm today's availability with the café.</p></div><div className="seo-category-grid">{route.items.map(item=><article key={item.id}><Photo src={item.image} alt={item.name}/><div className="seo-category-card-copy"><h3>{item.name}</h3><p>{item.description}</p><strong>{money(item.price)}</strong></div></article>)}</div><div className="seo-center"><TextLink href="/menu">View the full menu and ordering options</TextLink></div></section></>;
}

export function ContentPage({route}: {route: ContentRoute}) {
  const variant = route.kind === "experience" ? route.key : route.kind;
  const heading = variant === "faq" ? "Frequently Asked Questions" : route.title;
  return <article className={"section page-width seo-content-page seo-page-"+variant}>
    <nav aria-label="Breadcrumb" className="seo-breadcrumb"><Link href="/">Home</Link><span aria-hidden="true"> / </span>{route.kind==="article" && <><Link href="/blog">Journal</Link><span aria-hidden="true"> / </span></>}{route.kind==="menu-category" && <><Link href="/menu">Menu</Link><span aria-hidden="true"> / </span></>}<span aria-current="page">{heading}</span></nav>
    {route.kind==="experience" ? route.key==="open-air" ? <OutdoorPage route={route}/> : route.key==="coffee" ? <CoffeePage route={route}/> : <FAQPage route={route}/> : route.kind==="article" ? <EditorialPage route={route}/> : <CategoryPage route={route}/>}
    <VisitPanel/>
  </article>;
}
