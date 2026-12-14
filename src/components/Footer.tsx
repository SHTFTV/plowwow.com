import { Phone, Mail, MapPin, Rss } from "lucide-react";
import { Link } from "react-router-dom";
import logoMascot from "@/assets/wow-mascot.webp";
import NewsletterSignup from "@/components/NewsletterSignup";

const propertyTypes = [
  { label: "Strata Complexes", href: "/strata-complexes" },
  { label: "Snow Blowers For Sidewalks", href: "/snow-blowers-for-sidewalks" },
  { label: "Commercial Lots", href: "/commercial" },
  { label: "Apartment Complexes", href: "/apartment-complexes" },
  { label: "Strip Malls", href: "/strip-malls" },
  { label: "Residential Houses", href: "/residential-snow-removal" },
];

const whyPlowwow = [
  { label: "Skilled & Courteous Team", href: "/skilled-courteous-team" },
  { label: "Satisfaction Guaranteed", href: "/satisfaction-guaranteed" },
  { label: "Advanced Technology", href: "/advanced-technology" },
  { label: "24/7 Service", href: "/24-7-service" },
  { label: "Strata Experts", href: "/strata-experts" },
  { label: "Snow Relocation", href: "/snow-relocation" },
];

import WowCrew from "./WowCrew";

const Footer = () => (
  <>
  <WowCrew />
  <footer id="site-footer" className="bg-footer text-footer-foreground py-16">
    <div className="container">
      <aside aria-label="Seasonal unlimited service clarification" className="mb-10 rounded-xl border border-footer-foreground/30 p-5 text-sm leading-relaxed">
        <p><strong>Seasonal Unlimited: no visit cap within your agreed scope.</strong> Service follows agreed triggers, dates and safe route operations. A 40% surcharge on the agreed per-event baseline applies to continuous snowfall of 12 hours or more, or an event of 20 cm or more. Your agreement defines the baseline and event measurement.</p>
        <Link to="/unlimited-clarification-policy" className="mt-2 inline-block underline font-bold">What unlimited means — read the policy</Link>
      </aside>
      <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-10">
        <div className="lg:col-span-1">
          <figure className="mb-4">
            <img src={logoMascot} alt="PlowWow™ snow removal company logo and mascot" width={80} height={80} />
            <figcaption className="sr-only">PlowWow™ — Professional snow removal serving Vancouver and Greater British Columbia</figcaption>
          </figure>
          <p className="text-sm opacity-80">
            We Put The Wow in Plow. Professional snow removal across Vancouver & Greater British Columbia.
          </p>
        </div>

        <nav aria-label="Property types">
          <h4 className="font-heading font-bold text-lg mb-4">Property Types</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {propertyTypes.map((p) => (
              <li key={p.href}>
                <Link to={p.href} className="hover:text-primary transition-colors">{p.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Why PlowWow™">
          <h4 className="font-heading font-bold text-lg mb-4">Why PlowWow™</h4>
          <ul className="space-y-2 text-sm opacity-80">
            {whyPlowwow.map((w) => (
              <li key={w.href}>
                <Link to={w.href} className="hover:text-primary transition-colors">{w.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h4 className="font-heading font-bold text-lg mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm opacity-80">
            <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
            <li><a href="/#about" className="hover:text-primary transition-colors">About</a></li>
            <li><a href="/#services" className="hover:text-primary transition-colors">Services</a></li>
            <li><a href="/#service-areas" className="hover:text-primary transition-colors">Service Areas</a></li>
            <li><a href="/contractor-apply" className="hover:text-primary transition-colors">Apply as a winter contractor</a></li>
            <li><Link to="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
            <li>
              <a
                href="/rss.xml"
                className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                aria-label="Subscribe to the PlowWow™ blog RSS feed"
              >
                <Rss className="w-3.5 h-3.5" aria-hidden="true" />
                Subscribe (RSS)
              </a>
            </li>
            <li><Link to="/author/plowwow-team" className="hover:text-primary transition-colors">Authors</Link></li>
            <li><Link to="/intelligence" className="hover:text-primary transition-colors">Snow Intelligence</Link></li>
            <li><Link to="/advanced-technology" className="hover:text-primary transition-colors">PlowWow™ App — Features & Pricing</Link></li>
            <li><Link to="/unlimited-clarification-policy" className="hover:text-primary transition-colors">Unlimited Clarification Policy</Link></li>
            <li><Link to="/guest-post" className="hover:text-primary transition-colors">Guest Post With Us</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-heading font-bold text-lg mb-4">Contact</h4>
          <ul className="space-y-3 text-sm opacity-80">
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:604-761-1518">604-761-1518</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary" />
              <a href="mailto:Wow@plowwow.com">Wow@plowwow.com</a>
            </li>
            <li className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              Vancouver, BC
            </li>
          </ul>
          <div className="flex gap-3 mt-4">
          </div>
        </div>
      </div>

      <div className="mt-10 pt-8 border-t border-footer-foreground/20 grid gap-6 md:grid-cols-2 items-start">
        <NewsletterSignup source="footer" />
        <div className="text-sm opacity-80 md:text-right">
          Prefer a feed reader?{" "}
          <a
            href="/rss.xml"
            className="underline hover:text-primary"
            aria-label="Subscribe to the PlowWow™ blog via RSS"
          >
            Subscribe via RSS
          </a>
          .
        </div>
      </div>

      <div className="mt-8 pt-6 border-t border-footer-foreground/20 text-center text-sm opacity-60">
        <div>© {new Date().getFullYear()} PlowWow™ — All rights reserved.</div>
        <div className="mt-1"><a href="https://www.industryarmymarketing.com/" rel="nofollow" className="underline">Powered by Industry Army Marketing</a></div>
      </div>
    </div>
  </footer>
  </>
);

export default Footer;
