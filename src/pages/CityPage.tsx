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
  const plan = localQuotePlans[city.slug];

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
      {!isVancouver && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(videoSchema) }} />}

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
                <Snowflake className="w-4 h-4" /> {city.slug === "vancouver" ? "Strata · Commercial · Residential" : `Serving ${city.name} 24/7`}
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
                  <Link to={`/${city.slug}/quote`}>{isVancouver ? "Get a Vancouver Quote" : "Get a Free Quote"}</Link>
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
                  { icon: Clock, label: "Seasonal plans" },
                  { icon: ShieldCheck, label: "Sidewalk clearing" },
                  { icon: Truck, label: "Parking lot plowing" },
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

        {plan && (
          <section aria-labelledby="local-quote-plan" className="container py-10">
            <div className="rounded-2xl border border-primary/30 bg-card p-6 md:p-8">
              <h2 id="local-quote-plan" className="text-2xl font-black mb-3">{plan.heading}</h2>
              <p className="max-w-3xl leading-relaxed">{plan.info}</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4 font-semibold">
                <a className="rounded-full bg-primary text-primary-foreground px-5 py-3" href={`/${city.slug}/quote`}>Get a {city.name} quote</a>
                {plan.links.map(([href, label]) => <a key={href} href={href} className="underline underline-offset-4">{label}</a>)}
              </div>
            </div>
          </section>
        )}
        {isVancouver && <nav aria-label="Vancouver page sections" className="container py-6 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold"><a href="#vancouver-service-heading" className="underline">Services</a><a href="#vancouver-property-scope" className="underline">Planning checklist</a><a href="#vancouver-sidewalk-deadline" className="underline">Sidewalk responsibilities</a><a href="#vancouver-prices" className="underline">Pricing</a><a href="#vancouver-faq" className="underline">Questions</a><Link to="/vancouver/quote" className="underline">Request a quote</Link></nav>}
        {!isVancouver && <WowStrataCallout cityName={city.name} quotePath={`/${city.slug}/quote`} />}

        {isVancouver && (
          <section className="pt-6 pb-10 bg-background" aria-labelledby="vancouver-service-heading">
            <div className="container">
              <div className="max-w-3xl mb-10">
                <p className="text-sm font-bold uppercase tracking-widest text-primary mb-3">Choose your service</p>
                <h2 id="vancouver-service-heading" className="text-3xl md:text-4xl font-black text-foreground mb-4">
                  What needs clearing at your property?
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Tell us which entrance needs to open first and when. We’ll check access, quote the work and confirm route availability for your address.
                </p>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    title: "Strata and apartments",
                    body: "Connect the lobby, accessible stalls and rear exits with cleared paths. Add salting for exposed steps and parkade ramps.",
                  },
                  {
                    title: "Shops and commercial sites",
                    body: "Plan plowing around opening hours and deliveries. Include customer parking, storefront sidewalks and loading bays.",
                  },
                  {
                    title: "Homes and rental properties",
                    body: "Book sidewalk and walkway clearing. Add a driveway, front steps or a path to a basement suite to your quote.",
                  },
                ].map((item) => (
                  <article key={item.title} className="rounded-2xl border border-border bg-card p-6 shadow-sm">
                    <h3 className="font-heading text-xl font-black text-foreground mb-3">{item.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{item.body}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {isVancouver && <section className="container pb-12" aria-labelledby="vancouver-past-work-heading">
          <div className="rounded-2xl border border-border bg-card p-6 md:p-8">
            <h2 id="vancouver-past-work-heading" className="text-2xl font-black mb-3">Vancouver property experience</h2>
            <p className="text-muted-foreground leading-relaxed">At University Gate near UBC and a strata property on East Georgia, PlowWow cleared front and rear access routes and shared sidewalks.</p>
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
              <figure className="min-w-0 border-l-4 border-secondary bg-muted/40 px-5 py-4">
                <blockquote className="text-lg leading-relaxed font-medium">“The crew is always on time, does a thorough job, and keeps our snow removal costs consistent, which is very important for budgeting.”</blockquote>
                <figcaption className="mt-3 text-sm text-muted-foreground">Arturo Neyra, Manager, Cedar Cottage Apartments · December 2025</figcaption>
              </figure>
            </article>
            <p className="mt-6 border-t border-border pt-5 text-sm text-muted-foreground">
              Has PlowWow serviced your property?{" "}
              <a className="font-semibold text-primary underline underline-offset-4" href="https://g.page/r/Cf-ZG5SVPU_uECE/review" target="_blank" rel="noopener noreferrer">
                Share your experience on Google
              </a>
            </p>
          </div>
        </section>}

        {isVancouver && <section id="vancouver-prices" className="container pb-12" aria-label="Vancouver snow removal pricing and sidewalk responsibilities"><div className="rounded-2xl border border-primary/30 bg-card p-6 md:p-8">
                <h2 className="text-2xl font-black mb-3">What does snow removal in Vancouver cost?</h2>
                <p className="text-muted-foreground leading-relaxed">For a straightforward residential sidewalk or walkway, five booked visits start at <strong>$125 per visit</strong>. A single on-call visit starts at <strong>$175</strong>, subject to route availability. Driveways, steps, slopes and difficult access cost extra. We quote strata and commercial sites individually.</p>
                <p className="mt-3 text-sm text-muted-foreground">The online estimator gives a preliminary price for normal snowfall. We confirm the work, price and route before booking. Heavy snow, prolonged storms and hauling may cost extra.</p>
                <Button asChild className="mt-5 rounded-full font-bold"><Link to="/vancouver/quote">Get a free quote</Link></Button>
                <p className="mt-4"><Link to="/snow-removal-calculator" className="font-bold underline">Calculate costs from your measurements</Link> or <Link className="font-bold underline" to="/snow-removal-vancouver-bc-reliable-residential-commercial-service-plow-wow">compare booking options and sample prices</Link>.</p>
              </div>
              <div id="vancouver-sidewalk-deadline" className="mt-8 rounded-2xl border border-border p-6">
                <h2 className="text-2xl font-black mb-3">Who clears the sidewalk outside your property?</h2>
                <p className="text-muted-foreground leading-relaxed">Vancouver owners and occupants must clear snow and ice from the full width of the sidewalk beside their property by <strong>10 a.m. every day</strong> in snow or freezing conditions. On a corner lot, include both street frontages. Tell us if the public sidewalk is part of the work you need.</p>
                <a className="inline-block mt-3 underline underline-offset-4" href="https://vancouver.ca/streets-transportation/snow-removal-from-city-streets.aspx" target="_blank" rel="noopener noreferrer">Read the City of Vancouver sidewalk rules ↗</a>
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

        {!isVancouver && <PriorityCityCluster citySlug={city.slug} />}

        {!isVancouver && <CitySnowVideo cityName={city.name} poster={ogImage} promotional={isVancouver} />}

        {/* City Map */}
        {!isVancouver && (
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
        )}

        {/* Snowfall + Neighborhoods */}
        <section className="py-20" id="climate">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-12">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {isVancouver ? "Vancouver service areas" : `${city.name}'s Winter, by the Numbers`}
              </h2>
              <p className="text-muted-foreground">
                {isVancouver ? "Send your postal code and photos so we can check the route and price the work." : "Typical monthly snowfall and the neighborhoods we dispatch first."}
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
                <h3 className="font-heading font-bold text-xl mb-1">{isVancouver ? "Neighbourhoods and property types" : "Priority Neighborhoods"}</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {isVancouver ? "Include the nearest cross street if your entrance faces a lane." : `Where ${city.name} crews dispatch first when a storm triggers.`}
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
        {!isVancouver && (
          <section className="py-16 bg-muted/30" id="fleet">
          <div className="container">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <h2 className="text-3xl md:text-4xl font-black text-foreground mb-3">
                {`The ${city.name} Fleet`}
              </h2>
              <p className="text-muted-foreground">
                {`Right-sized iron for every ${city.name} property — from highway-grade plow trucks to skid steers and walk-behind salters for tight courtyards.`}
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
                    alt={img.label}
                    loading="lazy"
                    className="w-full h-56 object-cover"
                  />
                  <figcaption className="p-4 text-sm text-muted-foreground">
                    {img.label}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
          </section>
        )}

        {/* Long-form SEO/AEO/GEO/LLM content — unique per city */}
        <section className="py-16 bg-background" id="deep-dive">
          <div className="container max-w-3xl">
            {isVancouver ? (
              <>
                <h2 className="text-3xl font-black mb-6">Plan your snow service</h2>
                {copySections.map((s) => (
                  <details className="border-t border-border py-4 scroll-mt-24" id={s.id} key={s.id}>
                    <summary className="cursor-pointer text-lg font-bold">{s.heading}</summary>
                    {s.paragraphs.map((p, i) => (
                      <p key={i} className="text-muted-foreground mt-4 leading-relaxed">{p}</p>
                    ))}
                  </details>
                ))}
              </>
            ) : copySections.map((s, idx) => (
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
                {!isVancouver && idx === Math.floor(copySections.length / 3) && (
                  <figure className="my-10 rounded-2xl overflow-hidden border border-border">
                    <img
                      src={crewImg}
                      alt={`PlowWow crew on a ${city.name} site after an overnight push`}
                      loading="lazy"
                      className="w-full h-64 md:h-80 object-cover"
                    />
                    <figcaption className="p-4 text-sm text-muted-foreground bg-card">
                      {`The ${city.name} crew — same faces, every storm.`}
                    </figcaption>
                  </figure>
                )}
                {!isVancouver && idx === Math.floor((copySections.length * 2) / 3) && (
                  <figure className="my-10 rounded-2xl overflow-hidden border border-border">
                    <img
                      src={walkBehindImg}
                      alt={`Walk-behind salter treating a ${city.name} walkway`}
                      loading="lazy"
                      className="w-full h-56 md:h-72 object-cover"
                    />
                    <figcaption className="p-4 text-sm text-muted-foreground bg-card">
                      {"Walk-behind salters finish what the trucks cannot reach."}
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
        {isVancouver && <CityPricingGuides citySlug="vancouver" />}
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

const localQuotePlans: Record<string, { heading: string; info: string; links: [string, string][] }> = {
  "abbotsford": {
    "heading": "Which Abbotsford entrance needs to open first?",
    "info": "For a warehouse near Mt. Lehman, send the first delivery time and mark the turning space a trailer needs. For a downtown storefront, show the path from the curb to the door and where snow can be stored. We can quote the truck work and hand clearing separately.",
    "links": [
      [
        "/abbotsford-snow-removal-pricing-five-hour-routes",
        "Abbotsford pricing and route timing"
      ],
      [
        "/blog/snow-removal-multi-day-storm-what-to-expect",
        "Return visits during a long storm"
      ]
    ]
  },
  "surrey": {
    "heading": "How much of your Surrey site needs plowing?",
    "info": "A Newton warehouse may need a loading lane before the employee lot. A Guildford strata may need a walkway from visitor parking to the lobby before the ramp is cleared. Send a marked photo and your first arrival time so the quote covers the right areas.",
    "links": [
      [
        "/blog/residential-snow-removal-cost-langley-surrey",
        "Surrey driveway and walkway costs"
      ],
      [
        "/blog/what-is-trigger-depth-snow-removal-contract",
        "When a plowing visit starts"
      ]
    ]
  },
  "langley": {
    "heading": "What does snow removal cost in Langley?",
    "info": "For a home, compare the cost of clearing just the steps and walkway with a full driveway visit. For a strata or business, include the ramp, shared paths and parking stalls. Tell us whether the address is in Langley City or the Township so we can plan around the right sidewalk deadline.",
    "links": [
      [
        "/blog/residential-snow-removal-cost-langley-surrey",
        "See example prices for homes"
      ],
      [
        "/blog/sidewalk-snow-clearing-deadlines-fines-metro-vancouver-langley",
        "Compare City and Township deadlines"
      ]
    ]
  }
};
