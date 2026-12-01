import { Link } from "react-router-dom";

const managers = [
  { name: "Ascent Real Estate Management", logo: "/partner-logos/ascent.png", className: "manager-logo-ascent", width: 192, height: 125 },
  { name: "Citybase Management Ltd.", logo: "/partner-logos/citybase.png", className: "manager-logo-citybase", width: 506, height: 72 },
  { name: "Associa British Columbia, Inc.", logo: "/partner-logos/associa-bc.svg", className: "manager-logo-associa", width: 378.08, height: 97.4 },
  { name: "Macdonald Commercial Real Estate Services Ltd.", logo: "/partner-logos/macdonald-commercial.svg", className: "manager-logo-macdonald", width: 170, height: 69 },
];

export default function PropertyManagerBanner() {
  return (
    <section id="property-management-partners" className="manager-banner" aria-labelledby="manager-banner-heading">
      <div className="container">
        <div className="manager-banner-heading">
          <div>
            <p className="manager-banner-eyebrow">Part of your winter team</p>
            <h2 id="manager-banner-heading">Property management companies we’ve worked with</h2>
          </div>

        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" role="list" aria-label="Selected property management companies">
                {managers.map(manager => (
                  <div className="manager-banner-card" style={{ width: "100%", minWidth: 0, backgroundColor: manager.className === "manager-logo-associa" ? "#071b35" : "#ffffff" }} key={manager.name} role="listitem">
                    {manager.logo ? <img className={manager.className} src={manager.logo} alt={manager.name} width={manager.width} height={manager.height} loading="lazy" /> : <span className="text-center text-lg font-semibold leading-snug text-[#111b2a]">{manager.name}</span>}
                  </div>
                ))}
        </div>
        <p className="manager-banner-note">Strata and property service coordination across current and past seasons. <Link to="/medical-strata-snow-removal-property-experience">Explore our property experience <span aria-hidden="true">→</span></Link></p>
        <p className="mt-4 text-sm text-[#111b2a]">Let’s plan your property’s winter. <a className="font-semibold underline underline-offset-4" href="/snow-removal-calculator">Add your property</a></p>
      </div>
    </section>
  );
}
