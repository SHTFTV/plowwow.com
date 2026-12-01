import { Link } from "react-router-dom";

type Company = { name: string; logo?: string; width?: number; height?: number; dark?: boolean; dwellCrop?: boolean; ascent?: boolean };

const managers: Company[] = [
  { name: "Ascent Real Estate Management", logo: "/partner-logos/ascent.png", width: 192, height: 125, ascent: true },
  { name: "Citybase Management Ltd.", logo: "/partner-logos/citybase.png", width: 506, height: 72 },
  { name: "Associa British Columbia, Inc.", logo: "/partner-logos/associa-bc.svg", width: 378.08, height: 97.4, dark: true },
  { name: "Macdonald Commercial Real Estate Services Ltd.", logo: "/partner-logos/macdonald-commercial.svg", width: 170, height: 69 },
  { name: "Dwell Property Management", logo: "/partner-logos/dwell-signature-original.png", width: 314, height: 140, dwellCrop: true },
];

const clients: Company[] = [
  { name: "OPTIONS Management Group", logo: "/partner-logos/options-official.png", width: 1186, height: 304, dark: true },
  { name: "Vancouver Biennale", logo: "/partner-logos/vancouver-biennale-official.svg", width: 1354.06, height: 79.487 },
  { name: "Dollar Tile Distributors Ltd." },
  { name: "Brinks Security", logo: "/partner-logos/brinks-canada-blue.png", width: 3113, height: 545 },
  { name: "New Chelsea Society", logo: "/partner-logos/new-chelsea-official.png", width: 605, height: 259 },
];

function CompanyCards({ companies, category }: { companies: Company[]; category: string }) {
  return <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" role="list" aria-label={category}>
    {companies.map(company => <div className="manager-banner-card" key={company.name} role="listitem" style={{ width: "100%", minWidth: 0, height: 220, flexDirection: "column", gap: 12, backgroundColor: company.dark ? "#071b35" : "#ffffff" }}>
      <div className="flex w-full items-center justify-center" style={{ height: 88, minHeight: 88 }}>
        {company.dwellCrop ? <div style={{ width: 133.26, height: 88, overflow: "hidden", background: "#ffffff" }}>
          <img src={company.logo} alt={company.name} width={314} height={140} loading="lazy" style={{ display: "block", width: 197.37, height: 88, maxWidth: "none", objectFit: "fill" }} />
        </div> : company.logo ? <img src={company.logo} alt={company.name} width={company.width} height={company.height} loading="lazy" style={{ width: "100%", height: "100%", maxWidth: company.ascent ? 150 : 310, objectFit: "contain" }} /> : <span className="text-center text-xl font-semibold leading-snug text-[#111b2a]">{company.name}</span>}
      </div>
      <p className="text-center text-sm leading-snug" style={{ color: company.dark ? "#e6edf5" : "#334155" }}><span className="font-semibold">{company.name}</span><br />{category}</p>
    </div>)}
  </div>;
}

export default function PropertyManagerBanner() {
  return <section id="property-management-partners" className="manager-banner" aria-labelledby="manager-banner-heading">
    <div className="container">
      <div className="manager-banner-heading"><p className="manager-banner-eyebrow">Part of your winter team</p><h2 id="manager-banner-heading">Property managers and winter-service clients we’ve worked with</h2></div>
      <h3 className="mb-4 text-xl font-bold text-[#111b2a]">Property management companies</h3>
      <CompanyCards companies={managers} category="Property management" />
      <h3 className="mb-4 mt-8 text-xl font-bold text-[#111b2a]">Other winter-service clients</h3>
      <CompanyCards companies={clients} category="Winter-service client" />
      <p className="manager-banner-note">Selected current and past work. Named relationships relate to specific properties and seasons. <Link to="/medical-strata-snow-removal-property-experience">Explore our property experience <span aria-hidden="true">→</span></Link></p>
      <p className="mt-4 text-sm text-[#111b2a]">Let’s plan your property’s winter. <a className="font-semibold underline underline-offset-4" href="/snow-removal-calculator">Add your property</a></p>
    </div>
  </section>;
}
