import { useEffect } from "react";
import { applyPriorityPageMeta } from "@/lib/priorityPageMeta";
import { priorityPageSeo, vancouverServiceSchema } from "@/data/priorityPageSeo";
import CityPricingGuides from "@/components/city/CityPricingGuides";
import { useParams, Link } from "react-router-dom";
import NotFound from "./NotFound";
import { Phone, ShieldCheck, Truck, Clock, MapPin, Snowflake } from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import CityMap from "@/components/CityMap";
import { buildCityCopy } from "@/data/cityContent";
import skidSteerImg from "@/assets/plowwow-skid-steer.webp";
import f350Img from "@/assets/plowwow-f350-salter.webp";
import crewImg from "@/assets/plowwow-crew.png";
import dozerImg from "@/assets/plowwow-dozer.png";
import walkBehindImg from "@/assets/plowwow-walk-behind-salter.png";
import { Button } from "@/components/ui/button";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { getCityBySlug, cities } from "@/data/cities";
import { truncateForMeta } from "@/lib/seo";
import { postsForCity } from "@/lib/internalLinks";
import { getLocationDeep } from "@/data/locations";
import CityDeepDive from "@/components/CityDeepDive";
import CityDevBadge from "@/components/dev/CityDevBadge";
import DirectionsCard from "@/components/city/DirectionsCard";
import RelatedCities from "@/components/city/RelatedCities";
import WowStrataCallout from "@/components/WowStrataCallout";
import CitySnowVideo from "@/components/CitySnowVideo";
import PriorityCityCluster from "@/components/city/PriorityCityCluster";

const CityPage = () => {
  const { citySlug } = useParams<{ citySlug: string }>();
  // Normalize: strip any trailing slashes from the route param before lookup
  const normalizedSlug = citySlug?.replace(/\/+$/, "");
  const city = normalizedSlug ? getCityBySlug(normalizedSlug) : undefined;
  const locationDeep = normalizedSlug ? getLocationDeep(normalizedSlug) : undefined;

  useEffect(() => {
    if (normalizedSlug === "vancouver") applyPriorityPageMeta("vancouver");
  }, [normalizedSlug]);

  if (!city) return <NotFound />;
  const mergedFaqs = locationDeep
    ? [...locationDeep.faq, ...city.faqs]
    : city.faqs;

  const pageTitle = city.slug === "vancouver" ? priorityPageSeo.vancouver.title : `${city.tagline} | PlowWow`;
  // Base description is the city intro; when we have deep-dive data,
  // enrich the OG/Twitter description with unique local specifics
  // (snowfall, freeze-thaw cycles, season window) so social previews
  // reflect each city page's unique copy rather than a generic blurb.
  const pageDescription = city.slug === "vancouver" ? priorityPageSeo.vancouver.description : truncateForMeta(city.intro);
  const socialDescription = city.slug === "vancouver" ? pageDescription : locationDeep
    ? truncateForMeta(
        `${city.intro} — ${locationDeep.avg_annual_snowfall_cm} cm avg snowfall, ${locationDeep.freeze_thaw_cycles} freeze-thaw cycles, season runs ${locationDeep.snow_season_start}–${locationDeep.snow_season_end}.`,
      )
    : pageDescription;
  const socialTitle = pageTitle;
  const origin = "https://www.plowwow.com";
  // Canonical URL has no trailing slash for consistency
  const url = `${origin}/${city.slug}`;
  const ogImage = city.ogImage;
  const ogImageWidth = city.ogImageWidth ?? 1200;
  const ogImageHeight = city.ogImageHeight ?? 630;

  // Update document head (lightweight; no react-helmet needed)
  if (typeof document !== "undefined") {
    document.title = pageTitle;
    const setMeta = (name: string, content: string) => {
      let el = document.querySelector(`meta[name="${name}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("name", name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    const setProperty = (property: string, content: string) => {
      let el = document.querySelector(`meta[property="${property}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute("property", property);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };
    setMeta("description", pageDescription);
    setProperty("og:title", socialTitle);
    setProperty("og:description", socialDescription);
    setProperty("og:url", url);
    setProperty("og:image", ogImage);
    setProperty("og:image:width", String(ogImageWidth));
    setProperty("og:image:height", String(ogImageHeight));
    setProperty("og:image:alt", `${city.name} snow removal — ${city.tagline}`);
    setProperty("og:site_name", "PlowWow");
    setProperty("og:locale", "en_CA");
    setProperty("og:type", "website");
    setProperty("twitter:card", "summary_large_image");
    setProperty("twitter:title", socialTitle);
    setProperty("twitter:description", socialDescription);
    setProperty("twitter:image", ogImage);
    setProperty("twitter:image:width", String(ogImageWidth));
    setProperty("twitter:image:height", String(ogImageHeight));
    setProperty("twitter:image:alt", `${city.name} snow removal — ${city.tagline}`);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", url);
  }

  const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${url}#localbusiness`,
    name: `PlowWow Snow Removal — ${city.name}`,
    image: ogImage,
    logo: "https://www.plowwow.com/icon-192.png",
    url,
    telephone: "+1-604-761-1518",
    priceRange: "$$",
    areaServed: { "@type": "City", name: `${city.name}, ${city.province}` },
    address: { "@type": "PostalAddress", addressLocality: city.name, addressRegion: city.province, addressCountry: "CA" },
    provider: { "@id": "https://www.plowwow.com/#organization" },
    serviceType: "Snow Removal, De-Icing & Salting",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${city.name} Snow & Ice Services`,
      itemListElement: [
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Commercial Snow Plowing" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Strata & HOA Snow Removal" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "De-Icing & Salting" } },
        { "@type": "Offer", itemOffered: { "@type": "Service", name: "Residential Driveway Clearing" } },
      ],
    },
  };


  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mergedFaqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://www.plowwow.com/" },
      { "@type": "ListItem", position: 2, name: "Service Areas", item: "https://www.plowwow.com/locations" },
      { "@type": "ListItem", position: 3, name: city.name, item: url },
    ],
  };

  const videoSchema = {
    "@context": "https://schema.org", "@type": "VideoObject", "@id": `${url}#snow-video`,
    name: city.slug === "vancouver" ? "PlowWow winter-service brand film" : `Snow Removal in ${city.name} | PlowWow Field Operations`,
    description: city.slug === "vancouver" ? "An illustrative PlowWow promotional film. Not a record of work at a Vancouver property or a demonstration of app functionality." : `A short PlowWow field-operations video showing professional snow-removal readiness for strata, commercial and residential properties in ${city.name}, British Columbia.`,
    thumbnailUrl: [ogImage], uploadDate: "2026-08-30T00:00:00-07:00", duration: "PT10S",
    contentUrl: `${origin}/videos/plowwow-snow-removal-operations.mp4`, embedUrl: `${url}#snow-video`, inLanguage: "en-CA",
    publisher: { "@type": "Organization", name: "PlowWow", logo: { "@type": "ImageObject", url: `${origin}/icon-192.png` } },
    regionsAllowed: "CA",
  };

  const otherCities = cities.filter((c) => c.slug !== city.slug);
  const { sections: copySections } = buildCityCopy(city);
  const isVancouver = city.slug === "vancouver";

  return (
    <div className="min-h-screen">
      {locationDeep && (
        <>
          <meta name="geo.region" content="CA-BC" />
          <meta name="geo.placename" content={`${locationDeep.city}, British Columbia`} />
          <meta name="geo.position" content={`${locationDeep.lat};${locationDeep.lng}`} />
          <meta name="ICBM" content={`${locationDeep.lat}, ${locationDeep.lng}`} />
        </>
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(city.slug === "vancouver" ? vancouverServiceSchema() : localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />

      <TopBar />
      <Navbar />

      <main id="main-content" tabIndex={-1}>
        {/* Hero */}
        <section className="relative isolate overflow-hidden bg-[#0d2a4a] text-white">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(247,148,29,0.25),transparent_60%),radial-gradient(ellipse_at_bottom_left,rgba(56,114,191,0.45),transparent_55%)]"
          />
          <div className="container relative z-10 py-20 md:py-28">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 bg-secondary text-secondary-foreground font-heading font-bold px-4 py-1.5 rounded-full text-sm mb-5 shadow-lg">
                <Snowflake className="w-4 h-4" /> {city.slug === "vancouver" ? "Vancouver snow & ice service" : `Serving ${city.name} 24/7`}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black leading-tight mb-5">
                {city.tagline}
              </h1>
              <p className="text-lg md:text-xl mb-8 text-white/90 max-w-2xl">{city.intro}</p>
              <div className="flex flex-wrap gap-4 mb-10">
                <Button
                  asChild
                  size="lg"
                  className="bg-secondary hover:bg-secondary/90 text-secondary-foreground font-heading font-bold rounded-full text-lg px-8 shadow-xl"
                >
                  <Link to={`/${city.slug}/quote`}>Get a Free Quote</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-foreground font-heading font-bold rounded-full text-lg px-8"
                >
                  <a href="tel:6047611518" className="inline-flex items-center gap-2">
                    <Phone className="w-5 h-5" /> 604-761-1518
                  </a>
                </Button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3 max-w-2xl">
                {(city.slug === "vancouver" ? [
                  { icon: Clock, label: "Reviewed service windows" },
                  { icon: ShieldCheck, label: "Written property scope" },
                  { icon: Truck, label: "Route availability confirmed" },
                ] : [
                  { icon: Clock, label: "24/7 Monitoring" },
                  { icon: ShieldCheck, label: "WorkSafeBC Insured" },
                  { icon: Truck, label: "GPS-Tracked Fleet" },
                ]).map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 bg-white/10 backdrop-blur border border-white/20 rounded-full px-4 py-2 text-sm font-semibold"
                  >
                    <Icon className="w-4 h-4 text-secondary" />
                    {label}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {isVancouver && <nav aria-label="Vancouver page sections" className="container py-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"><a href="#vancouver-service-heading" className="underline">Services</a><a href="#vancouver-property-scope" className="underline">Property planning</a><a href="#vancouver-sidewalk-plan" className="underline">Sidewalk responsibilities</a><a href="#vancouver-quote-review" className="underline">Quote and booking</a><a href="#vancouver-faq" className="underline">Questions</a><Link to="/vancouver/quote" className="underline">Request a quote</Link></nav>}
        <WowStrataCallout cityName={city.name} quotePath={`/${city.slug}/quote`} />

        {isVancouver && (
          <section className="py-16 bg-background" aria-labelledby="vancouver-service-heading">
            <div className="container">
              <div className="max-w-3xl mb-10">
                <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Vancouver winter service</p>
                <h2 id="vancouver-service-heading" className="text-3xl md:text-4xl font-black text-foreground mb-4">
                  One plan for plowing, walkways and ice control
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Vancouver storms are often wet, fast-changing and followed by overnight refreezing. We build each route around the property’s real risk points—not just the driveway—so entrances, sidewalks, parkade ramps, loading areas and parking lanes stay usable.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Before the storm",
                    body: "Site review, priority-area mapping, equipment planning and optional pre-treatment for forecast ice or snow.",
                  },
                  {
                    title: "During accumulation",
                    body: "Route-based dispatch for contracted sites, with plowing and hand clearing matched to access needs and agreed triggers.",
                  },
                  {
                    title: "After clearing",
                    body: "De-icing, refreeze checks and service records for strata councils, property managers and commercial operators.",
                  },
                ].map((item) => (
                  <article key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-heading text-xl font-black text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild className="rounded-full font-bold">
                  <Link to="/vancouver/quote">Request a Vancouver Site Review</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full font-bold">
                  <a href="tel:6047611518">Call 604-761-1518</a>
                </Button>
              </div>
            </div>
          </section>
        )}

        {isVancouver && <section className="container pb-12" aria-labelledby="vancouver-past-work-heading">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 id="vancouver-past-work-heading" className="text-2xl font-black mb-3">Vancouver property experience</h2>
            <p className="text-muted-foreground leading-relaxed">PlowWow’s past strata work includes University Gate in Vancouver’s UBC area and an East Georgia strata property. Pedestrian work at those properties included front and rear routes and internal shared sidewalks. Each winter’s renewal is confirmed separately.</p>
            <Link className="inline-block mt-4 font-bold underline" to="/medical-strata-snow-removal-property-experience">Read our property experience →</Link>

            <article className="mt-6 grid items-center gap-6 border-t border-border pt-6 md:grid-cols-2 md:gap-8" aria-labelledby="cedar-cottage-work-heading">
              <div>
                <h3 id="cedar-cottage-work-heading" className="mb-3 text-xl font-black md:text-2xl">
                  Cedar Cottage Apartments on Kingsway
                </h3>
                <p className="leading-relaxed text-muted-foreground">
                  Cedar Cottage Apartments brought PlowWow back for snow removal and ice salting for the 2026–27 winter season.
                </p>
                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
                  <Link className="font-bold underline underline-offset-4" to="/kensington-cedar-cottage-vancouver-strata-commercial-snow-removal">
                    Read Arturo’s testimonial
                  </Link>
                  <Link className="font-bold underline underline-offset-4" to="/vancouver/quote">
                    Request a Vancouver snow removal quote
                  </Link>
                </div>
              </div>
              <figure className="min-w-0">
                <img
                  src="/images/cedar-cottage-kingsway-winter-illustration.jpg"
                  alt="Snow-covered Kingsway beside a cleared sidewalk and an apartment frontage"
                  width={1280}
                  height={720}
                  loading="lazy"
                  decoding="async"
                  className="h-auto w-full rounded-xl"
                />
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  AI-generated illustration of winter conditions on Kingsway in Vancouver.
                </figcaption>
              </figure>
            </article>
          </div>
        </section>}

        {isVancouver && <section className="container pb-12" aria-label="Vancouver snow removal pricing and sidewalk responsibilities"><div className="mt-10 rounded-2xl border border-primary/30 bg-card p-6 md:p-8">
                <h2 className="text-2xl font-black mb-3">What does snow removal in Vancouver cost?</h2>
                <p className="text-muted-foreground leading-relaxed">Start with your address and postal code in our online estimator. The area to clear, stairs, slopes, parkade ramps, access and treatment needs all affect the estimate. Choose seasonal service, booked visits or an on-call request to suit the property; route availability and the final scope are confirmed before booking.</p>
                <p className="mt-3 text-sm text-muted-foreground">Estimator prices are beta estimates for normal-condition snowfall events. Heavy or prolonged storms, accumulated snow, relocation and extra work need a separately confirmed scope. An estimate is not a confirmed dispatch or formal contract.</p>
                <Button asChild className="mt-5 rounded-full font-bold"><Link to="/quote?city=vancouver">Enter your address for an instant estimate</Link></Button><p className="mt-4"><a href="/snow-removal-calculator" className="font-bold underline">Use the Vancouver snow removal cost calculator ↗</a> — enter measured walkways and clearing areas, compare a winter visit scenario, and download the itemized result.</p>
              </div>
              <div className="mt-8 rounded-2xl border border-border p-6">
                <h2 className="text-2xl font-black mb-3">Who clears the sidewalk outside your property?</h2>
                <p className="text-muted-foreground leading-relaxed">Vancouver owners and occupants are responsible for clearing snow and ice from the full width of the adjacent sidewalk, including the side of a corner lot, by 10 a.m. each day when snow or freezing conditions are present. Include the frontage in your service plan and confirm the agreed clearing window.</p>
                <a className="inline-block mt-3 underline underline-offset-4" href="https://vancouver.ca/streets-transportation/snow-removal-from-city-streets.aspx" target="_blank" rel="noopener noreferrer">City of Vancouver: current sidewalk snow and ice guidance ↗</a>
              </div></section>}

        {city.slug === "richmond" && (
          <section className="container pb-12" aria-labelledby="richmond-estimate-heading">
            <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
              <h2 id="richmond-estimate-heading" className="text-2xl font-black mb-3">Richmond snow removal: get a starting estimate</h2>
              <p className="text-muted-foreground leading-relaxed">Enter your Richmond address to see a standard residential starting estimate for a driveway, adjacent sidewalk, walkway and front steps. No measurements or signup needed. Strata sites, commercial lots and one-off visits need a reviewed quote; route availability is confirmed separately.</p>
              <div className="mt-5 flex flex-wrap items-center gap-4">
                <Button asChild className="rounded-full font-bold"><a href="/snow-removal-calculator">Calculate your Richmond estimate</a></Button>
                <Link className="font-bold underline underline-offset-4" to="/richmond-snow-removal-cost-estimate-2026-2027/">Read the Richmond snow removal cost guide</Link>
              </div>
            </div>
          </section>
        )}

        <PriorityCityCluster citySlug={city.slug} />
        {city.slug === "vancouver" && <CityPricingGuides citySlug="vancouver" />}

        <CitySnowVideo cityName={city.name} poster={ogImage} promotional={isVancouver} />

        {/* City Map */}
        <section className="py-16" id="map">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {city.name} at a Glance
              </h2>
              <p className="text-muted-foreground">
                City Hall pinned for orientation, plus a quick link to live {city.name} weather.
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              <CityMap cityName={city.name} province={city.province} cityHall={city.cityHall} />
              <DirectionsCard cityName={city.name} province={city.province} cityHall={city.cityHall} />
            </div>
          </div>
        </section>

        {/* Snowfall + Neighborhoods */}
        <section className="py-20" id="climate">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {isVancouver ? "Plan around the property" : `${city.name}'s Winter, by the Numbers`}
              </h2>
              <p className="text-muted-foreground">
                {isVancouver ? "Use the actual address, access and accepted scope when planning winter service." : "Typical monthly snowfall and the neighborhoods we dispatch first."}
              </p>
            </div>
            <div className="grid lg:grid-cols-2 gap-8">
              {isVancouver ? <div className="bg-card border border-border rounded-2xl p-6 shadow-sm"><h3 className="font-heading font-bold text-xl mb-3">What to send for a Vancouver quote</h3><ul className="list-disc pl-5 space-y-3 text-muted-foreground"><li>Address, postal code and the areas that need clearing.</li><li>Entrances, stairs, ramps and equipment-access constraints.</li><li>A site contact, requested service window and preferred next step.</li><li>Photographs or a current plan, with approximate dimensions identified.</li></ul><Link to="/vancouver/quote" className="inline-block mt-5 font-bold underline">Prepare your property estimate →</Link></div> : (<div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading font-bold text-xl mb-1">Monthly Snowfall (cm)</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Average accumulation across {city.name}.
                </p>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={city.snowfall}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                    <Tooltip
                      contentStyle={{
                        background: "hsl(var(--popover))",
                        border: "1px solid hsl(var(--border))",
                        borderRadius: 8,
                        fontSize: 12,
                      }}
                    />
                    <Bar dataKey="cm" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>)}


              <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
                <h3 className="font-heading font-bold text-xl mb-1">{isVancouver ? "Vancouver enquiry areas" : "Priority Neighborhoods"}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {isVancouver ? "Identify the actual property; routes and availability are reviewed individually." : `Where ${city.name} crews dispatch first when a storm triggers.`}
                </p>
                <ul className="space-y-3">
                  {city.neighborhoods.map((n) => (
                    <li
                      key={n.name}
                      className="flex items-start gap-3 rounded-xl border border-border/60 bg-background/50 p-3"
                    >
                      <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                      <div>
                        <p className="font-semibold text-foreground">{n.name}</p>
                        <p className="text-sm text-muted-foreground">{n.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Fleet showcase — visual break */}
        <section className="py-16 bg-muted/30" id="fleet">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {isVancouver ? "Equipment planning for your site" : `The ${city.name} Fleet`}
              </h2>
              <p className="text-muted-foreground">
                {isVancouver ? "Illustrative PlowWow equipment artwork. The equipment and methods for your property are confirmed in the reviewed scope." : `Right-sized iron for every ${city.name} property — from highway-grade plow trucks to skid steers and walk-behind salters for tight courtyards.`}
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { src: f350Img, label: `F-350 plow + V-box salter dispatched across ${city.name}` },
                { src: skidSteerImg, label: `Branded skid steer for ${city.name} loading docks & lots` },
                { src: dozerImg, label: `Tracked dozer for heavy ${city.name} accumulations` },
              ].map((img) => (
                <figure
                  key={img.label}
                  className="rounded-2xl overflow-hidden border border-border bg-card shadow-sm"
                >
                  <img
                    src={img.src}
                    alt={isVancouver ? `Illustrative PlowWow equipment artwork: ${img.label.split(" ")[0]}` : img.label}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />
                  <figcaption className="p-4 text-sm text-muted-foreground">
                    {isVancouver ? "PlowWow equipment illustration; not a photograph of a Vancouver service visit." : img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Long-form SEO/AEO/GEO/LLM content — unique per city */}
        <section className="py-16 bg-background" id="deep-dive">
          <div className="container max-w-3xl">
            {copySections.map((s, idx) => (
              <div key={s.id}>
                <article id={s.id} className="mb-10">
                  <h2 className="text-2xl md:text-3xl font-black text-foreground mb-4">
                    {s.heading}
                  </h2>
                  {s.paragraphs.map((p, i) => (
                    <p key={i} className="text-muted-foreground mb-3 leading-relaxed">
                      {p}
                    </p>
                  ))}
                </article>
                {idx === Math.floor(copySections.length / 3) && (
                  <figure className="my-10 rounded-2xl overflow-hidden border border-border">
                    <img
                      src={crewImg}
                      alt={isVancouver ? "PlowWow crew branding image" : `PlowWow crew on a ${city.name} site after an overnight push`}
                      loading="lazy"
                      className="w-full h-64 md:h-80 object-cover"
                    />
                    <figcaption className="p-4 text-sm text-muted-foreground bg-card">
                      {isVancouver ? "PlowWow crew branding image, not a Vancouver project or dispatch record." : `The ${city.name} crew — same faces, every storm.`}
                    </figcaption>
                  </figure>
                )}
                {idx === Math.floor((copySections.length * 2) / 3) && (
                  <figure className="my-10 rounded-2xl overflow-hidden border border-border">
                    <img
                      src={walkBehindImg}
                      alt={isVancouver ? "Illustrative PlowWow walk-behind salter artwork" : `Walk-behind salter treating a ${city.name} walkway`}
                      loading="lazy"
                      className="w-full h-56 md:h-72 object-cover"
                    />
                    <figcaption className="p-4 text-sm text-muted-foreground bg-card">
                      {isVancouver ? "Illustrative equipment branding; walkway methods depend on the accepted property scope." : "Walk-behind salters finish what the trucks cannot reach."}
                    </figcaption>
                  </figure>
                )}
              </div>
            ))}
          </div>
        </section>

        {locationDeep && <CityDeepDive data={locationDeep} />}

        {city.slug === "vancouver" && (
          <section className="py-14 border-y border-border bg-card" aria-labelledby="vancouver-winter-guide-heading">
            <div className="container max-w-4xl">
              <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">
                Vancouver planning guide
              </p>
              <h2 id="vancouver-winter-guide-heading" className="text-2xl md:text-3xl font-black text-foreground mb-4">
                Plan sidewalks, entrances and refreeze checks before the storm
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-5">
                Our Vancouver snow and ice guide explains service timing, sidewalk priorities, catch-basin access, overnight refreeze checks and visit documentation for strata and commercial properties.
              </p>
              <Link
                to="/vancouver-sidewalk-snow-clearing-plan"
                className="inline-flex items-center font-bold text-primary hover:underline"
              >
                Read the Vancouver sidewalk snow-clearing plan →
              </Link>
            </div>
          </section>
        )}

        {/* FAQ */}
        <section className="py-20 bg-muted/30" id={isVancouver ? "vancouver-faq" : undefined}>
          <div className="container max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {city.name} Snow Removal FAQ
              </h2>
              <p className="text-muted-foreground">Answers to the questions we hear most.</p>
            </div>
            <Accordion type="single" collapsible className="space-y-3">
              {mergedFaqs.map((f, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card border border-border rounded-xl px-5"
                >
                  <AccordionTrigger className="text-left font-semibold">{f.q}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>

        {/* Neighborhood guides for this city */}
        {(() => {
          const posts = city ? postsForCity(city.slug).slice(0, 9) : [];
          if (posts.length === 0) return null;
          return (
            <section className="py-14 bg-muted/30 border-t border-border">
              <div className="container">
                <div className="flex flex-wrap items-baseline justify-between gap-3 mb-6">
                  <h2 className="text-2xl md:text-3xl font-black text-foreground">
                    {city.name} neighborhood snow removal guides
                  </h2>
                  <Link to="/locations" className="text-sm font-semibold text-primary hover:underline">
                    All service areas →
                  </Link>
                </div>
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {posts.map((p) => (
                    <li key={p.slug}>
                      <Link
                        to={`/${p.slug}`}
                        className="block h-full rounded-xl border border-border bg-card p-4 hover:border-primary hover:shadow-sm transition-all"
                      >
                        <span className="text-xs uppercase tracking-wider font-bold text-primary">
                          {city.name}
                        </span>
                        <p className="mt-1 text-sm font-semibold text-foreground leading-snug">
                          {p.title}
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          );
        })()}

        {/* Nearby cities — distance-ranked */}
        <RelatedCities citySlug={city.slug} cityName={city.name} count={4} />

        {/* Full service-area list */}
        <section className="py-10 border-t border-border">
          <div className="container">
            <h2 className="text-xl font-black text-foreground mb-1">
              Every city we plow
            </h2>
            <p className="text-muted-foreground mb-4 text-sm">
              From Vancouver to Abbotsford — same crews, same response standards.
            </p>
            <div className="flex flex-wrap gap-2">
              <Link
                to="/burnaby"
                className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
              >
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Burnaby
              </Link>
              {otherCities.map((c) => (
                <Link
                  key={c.slug}
                  to={`/${c.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-card border border-border px-3.5 py-1.5 text-sm font-medium text-foreground hover:bg-muted transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5 text-primary" />
                  {c.name}
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <div id={`${city.slug}-quote`}>
          <ContactForm />
        </div>
      </main>
      <Footer />
      <CityDevBadge cityName={city.name} />
    </div>
  );
};

export default CityPage;
