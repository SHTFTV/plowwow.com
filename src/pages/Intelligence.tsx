import { useEffect } from "react";
import TopBar from "@/components/TopBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BetaOverview from "@/components/intelligence/BetaOverview";

const TITLE = "PlowWow™ Snow Intelligence | First-Year Beta";
const DESCRIPTION =
  "A first-year snow-operations beta shaped by 15 snow seasons. Explore the public estimator, planned capabilities and how to help PlowWow test the next steps.";
const BASE = "https://www.plowwow.com";
const PATH = "/intelligence";
const URL_ABS = `${BASE}${PATH}`;
const OG_IMAGE = `${BASE}/og/snow-intelligence-beta.jpg`;
const GOOGLE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJjZPHvkHOiGoR_5kblJU9T-4";

const setMeta = (name: string, content: string) => {
  let el = document.querySelector(`meta[name="${name}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.name = name;
    document.head.appendChild(el);
  }
  el.content = content;
};

const setProp = (property: string, content: string) => {
  let el = document.querySelector(`meta[property="${property}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute("property", property);
    document.head.appendChild(el);
  }
  el.content = content;
};

const setCanonical = (href: string) => {
  let el = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
};

const Intelligence = () => {
  useEffect(() => {
    document.title = TITLE;
    setMeta("description", DESCRIPTION);
    setProp("og:title", TITLE);
    setProp("og:description", DESCRIPTION);
    setProp("og:url", URL_ABS);
    setProp("og:type", "website");
    setProp("og:image", OG_IMAGE);
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", TITLE);
    setMeta("twitter:description", DESCRIPTION);
    setMeta("twitter:image", OG_IMAGE);
    setCanonical(URL_ABS);

    const ldId = "intelligence-jsonld";
    document.getElementById(ldId)?.remove();
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = ldId;
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "PlowWow Snow Removal Intelligence",
      provider: {
        "@type": "LocalBusiness",
        name: "PlowWow Snow Removal & De-Ice Management",
        telephone: "+1-604-761-1518",
        address: {
          "@type": "PostalAddress",
          streetAddress: "19906 32nd Ave",
          addressLocality: "Langley",
          addressRegion: "BC",
          postalCode: "V3A 4T1",
          addressCountry: "CA",
        },
      },
      areaServed: "Greater Vancouver, BC",
      description: DESCRIPTION,
    });
    document.head.appendChild(script);

    // WebPage JSON-LD — url MUST equal canonical for parity tests.
    const wpId = "intelligence-webpage-jsonld";
    document.getElementById(wpId)?.remove();
    const wp = document.createElement("script");
    wp.type = "application/ld+json";
    wp.id = wpId;
    wp.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: TITLE,
      description: DESCRIPTION,
      url: URL_ABS,
    });
    document.head.appendChild(wp);
    return () => {
      document.getElementById(ldId)?.remove();
      document.getElementById(wpId)?.remove();
    };
  }, []);

  return (
    <div className="min-h-screen">
      <TopBar />
      <div className="sticky top-0 z-50">
        <Navbar />
        <aside aria-label="Share feedback about PlowWow" className="bg-amber-300 text-slate-950">
          <div className="container flex flex-wrap items-center justify-center gap-x-4 gap-y-1 py-2">
            <strong>Your feedback matters to us.</strong>
            <a
              className="rounded-md bg-slate-950 px-3 py-1.5 font-bold text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
              href={GOOGLE_REVIEW_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Leave PlowWow a Google review
            </a>
          </div>
        </aside>
      </div>
      <main id="main-content" tabIndex={-1}>
        <section className="border-b bg-slate-50" aria-label="Example building page">
          <div className="container flex flex-wrap items-center justify-between gap-3 py-4">
            <p>See what residents see when they scan a PlowWow sign.</p>
            <a className="font-bold text-slate-950 underline underline-offset-4" href="/p/example">
              View an example building page
            </a>
          </div>
        </section>
        <BetaOverview />
      </main>
      <Footer />
    </div>
  );
};

export default Intelligence;
