const links = {
 outdoor:{href:"/open-air-cafe-prayagraj",label:"Explore our open-air seating"},
 coffee:{href:"/coffee-shop-prayagraj",label:"Discover the coffee experience"},
 gallery:{href:"/gallery",label:"See café photographs"},
 faq:{href:"/faq",label:"Read visitor questions"},
 contact:{href:"/contact",label:"Find the café and get directions"},
 reservation:{href:"/reservation",label:"Request a table"},
 about:{href:"/about",label:"Learn about The Rouché Café"},
 gatherings:{href:"/cafe-gatherings-prayagraj",label:"Plan a coffee date or gathering"},
 visitGuide:{href:"/prayag-chaupati-cafe-visit",label:"Plan a visit to Prayag Chaupati"},
} as const;
type LinkKey=keyof typeof links;
const related:Readonly<Record<string,readonly LinkKey[]>>={
 "/":["outdoor","coffee","gatherings","visitGuide"],
 "/open-air-cafe-prayagraj":["gatherings","visitGuide","coffee"],
 "/cafe-gatherings-prayagraj":["reservation","gallery","faq"],
 "/prayag-chaupati-cafe-visit":["contact","outdoor","faq"],
 "/faq":["gatherings","visitGuide","reservation"],
 "/about":["outdoor","coffee","gallery"],
 "/reservation":["faq","contact","outdoor"],
 "/gallery":["outdoor","coffee","reservation"],
 "/contact":["faq","reservation","gallery"],
 "/coffee-shop-prayagraj":["faq","gallery","reservation"],
 "/menu":["coffee","faq","contact"],
 "/blog":["coffee","outdoor","faq"],
};
export function relatedLinks(path:string){
 const keys=related[path] ?? (path.startsWith("/blog/")?["coffee","outdoor","contact"] as const: path.startsWith("/menu/")?["coffee","faq","contact"] as const:[]);
 return keys.map(key=>links[key]).filter(link=>link.href!==path);
}
