// One source for initial HTML and runtime head state on priority service routes.
export const priorityPageSeo = {
 home: {path:"/", title:"Snow Removal & Plowing | Vancouver & Lower Mainland | PlowWow", description:"Snow plowing, sidewalk clearing and salting for homes, stratas and businesses in Vancouver, Surrey, Langley and the Fraser Valley. Get a quote for your address.", ogImage:"https://www.plowwow.com/og-default.jpg"},
 vancouver: {path:"/vancouver", title:"Snow Removal Vancouver, BC | Plowing & Salting | PlowWow", description:"Book Vancouver snow removal and salting for strata, homes and businesses. Get a free quote for sidewalk clearing, driveways, parkade ramps and parking lots.", ogImage:"https://www.plowwow.com/og-vancouver.jpg"}
} as const;
export function vancouverServiceSchema() {return {
 "@context":"https://schema.org", "@type":"Service", "@id":"https://www.plowwow.com/vancouver#service",
 name:"Vancouver snow removal and ice control", url:"https://www.plowwow.com/vancouver", serviceType:"Snow removal, sidewalk clearing, salting and de-icing",
 areaServed:{"@type":"City",name:"Vancouver, British Columbia"}, provider:{"@type":"Organization","@id":"https://www.plowwow.com/#organization",name:"PlowWow",url:"https://www.plowwow.com/",telephone:"+1-604-761-1518"}
};}

/** City pages describe the service area of one provider. */
export function areaServiceSchema(city: {name: string; province: string; slug: string; ogImage: string}) {
  const url = "https://www.plowwow.com/" + city.slug;
  return {
    "@context": "https://schema.org", "@type": "Service", "@id": url + "#service",
    name: city.name + " snow removal and ice control", image: city.ogImage, url,
    serviceType: "Snow removal, sidewalk clearing, salting and de-icing",
    areaServed: { "@type": "City", name: city.name + ", " + city.province },
    provider: { "@type": "Organization", "@id": "https://www.plowwow.com/#organization", name: "PlowWow", url: "https://www.plowwow.com/" },
    hasOfferCatalog: {
      "@type": "OfferCatalog", name: city.name + " snow and ice services",
      itemListElement: ["Commercial snow plowing", "Strata snow removal", "De-icing and salting", "Residential driveway clearing"]
        .map(name => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } }))
    }
  };
}
