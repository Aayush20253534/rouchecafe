import type { SiteRoute } from "@/lib/content-routes";
import { PAGE_TITLES } from "@/lib/routes";
import { CAFE } from "@/lib/site";
import { canonicalFor, descriptionFor, shouldIndex } from "@/lib/seo";
import { VISITOR_FAQS } from "@/lib/visitor-faqs";

export function pageStructuredData(route: SiteRoute, base: URL | null) {
 if (!base || (route.kind==="legacy" && !shouldIndex(route.key,base))) return null;
 const url = route.kind==="legacy" ? canonicalFor(route.key,base) : new URL(route.path,base).toString();
 if(!url) return null;
 const title=route.kind==="legacy" ? PAGE_TITLES[route.key] : route.title;
 const description=route.kind==="legacy" ? descriptionFor(route.key) : route.description;
 const cafeId=new URL("/#cafe",base).toString();
 const siteId=new URL("/#website",base).toString();
 const isFaq=route.kind==="experience" && route.key==="faq";
 const home=base.toString();
 const items=[{name:"Home",item:home}];
 if(route.kind==="article") items.push({name:"Journal",item:new URL("/blog",base).toString()});
 if(route.kind==="menu-category") items.push({name:"Menu",item:new URL("/menu",base).toString()});
 if(url!==home) items.push({name:title,item:url});
 const graph: Record<string,unknown>[]=[
  {"@type":"WebSite","@id":siteId,url:home,name:CAFE.name,inLanguage:"en-IN",publisher:{"@id":cafeId}},
  {"@type":isFaq?"FAQPage":"WebPage","@id":url+"#webpage",url,name:title,description,inLanguage:"en-IN",isPartOf:{"@id":siteId},about:{"@id":cafeId},
   ...(url!==home?{breadcrumb:{"@id":url+"#breadcrumb"}}:{}),
   ...(isFaq?{mainEntity:VISITOR_FAQS.map(f=>({"@type":"Question",name:f.question,...(f.lang?{inLanguage:f.lang}:{}),acceptedAnswer:{"@type":"Answer",text:f.answer+(f.link?" "+f.link.label+".":"")}}))}:{})},
 ];
 if(url!==home) graph.push({"@type":"BreadcrumbList","@id":url+"#breadcrumb",itemListElement:items.map((item,i)=>({"@type":"ListItem",position:i+1,...item}))});
 if(route.kind==="article") graph.push({"@type":"BlogPosting","@id":url+"#article",headline:title,description,datePublished:route.post.datePublished,image:new URL(route.image,base).toString(),mainEntityOfPage:{"@id":url+"#webpage"},publisher:{"@id":cafeId},inLanguage:"en-IN"});
 return {"@context":"https://schema.org","@graph":graph};
}
