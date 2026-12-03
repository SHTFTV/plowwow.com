import { useState } from "react";

const serviceStates = [
  {
    id: "waiting",
    label: "Awaiting dispatch",
    dot: "bg-red-600",
    active: "border-red-300 bg-red-50 text-red-950",
    timing: "Arrival estimate pending",
    update: "The crew is preparing the route.",
    showCrew: false,
    mapAlt: "Illustrated overhead view of an example building entrance, with no crew truck on the approach",
    mapCaption: "Example property · no crew on the approach",
  },
  {
    id: "on-the-way",
    label: "On our way",
    dot: "bg-amber-500",
    active: "border-amber-400 bg-amber-100 text-amber-950",
    timing: "Approx. 20 minutes",
    update: "The crew is on the approach road. The estimate can change with road conditions.",
    showCrew: true,
    mapAlt: "Illustration of a snowplow on an example approach road near a serviced property",
    mapCaption: "Example truck location · 6:45 a.m.",
  },
  {
    id: "complete",
    label: "Service complete",
    dot: "bg-emerald-600",
    active: "border-emerald-300 bg-emerald-50 text-emerald-950",
    timing: "Visit finished at 7:05 a.m.",
    update: "The front walkway, entrance and parkade approach were serviced.",
    showCrew: false,
    mapAlt: "Illustrated overhead view of an example building entrance after the visit, with no crew truck on the approach",
    mapCaption: "Example property · visit finished at 7:05 a.m.",
  },
] as const;

type ServiceState = (typeof serviceStates)[number];

const propertyViews = [
  { label: "Overhead view", description: "Illustrated overhead view of an example property", position: "left-0" },
  { label: "3D approach view", description: "Illustrated three-dimensional view of the same property", position: "right-0" },
];

export default function SnowIntelligencePreview() {
  const [status, setStatus] = useState<ServiceState>(serviceStates[1]);

  return (
    <section id="snow-intelligence-demo" data-nosnippet="" aria-labelledby="snow-intelligence-preview-title" className="scroll-mt-24 bg-slate-950 pb-16 pt-10 text-white sm:py-12">
      <div className="mx-auto max-w-[1232px] px-4">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="snow-intelligence-preview-title" className="font-heading text-3xl font-black tracking-tight sm:text-4xl">
              Snow Intelligence
            </h2>
            <p className="mt-2 max-w-2xl text-base text-slate-300">
              See how a building’s QR page can show what was cleared, where crews salted, and when a truck may arrive.
            </p>
          </div>
          <a
            href="/p/example"
            className="inline-flex min-h-11 items-center rounded-xl bg-amber-300 px-5 font-bold text-slate-950 hover:bg-amber-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Open the example page
          </a>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl border border-slate-700 bg-slate-700 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0 bg-slate-900 p-4 sm:p-6">
            <div className="mb-4">
              <p className="text-sm font-semibold text-amber-200">Example property · Demo data</p>
              <h3 className="mt-1 font-heading text-xl font-extrabold">123 Example Avenue</h3>
            </div>
            <div className="grid gap-4 sm:grid-cols-[1fr_8.5rem]">
              <div className="grid min-w-0 grid-cols-2 gap-2.5">
                {propertyViews.map((view) => (
                  <figure key={view.label} className="min-w-0 overflow-hidden rounded-xl border border-slate-600 bg-slate-950">
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        className={`absolute top-0 h-full w-[200%] max-w-none object-cover ${view.position}`}
                        alt={view.description}
                        src="/property-signs/home-demo-property.jpg"
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <figcaption className="px-2.5 py-2.5 text-sm font-bold text-slate-100">{view.label}</figcaption>
                  </figure>
                ))}
              </div>
              <a
                href="/p/example"
                aria-label="Open the property page shown on this example QR sign"
                className="group mx-auto flex w-36 flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300 sm:mx-0 sm:w-full"
              >
                <span className="w-full rounded-lg border-[3px] border-amber-300 bg-white px-2 pb-2 pt-1.5 text-slate-950 shadow-lg transition-transform group-hover:-translate-y-0.5 motion-reduce:transition-none">
                  <span className="block text-sm font-black">Your building</span>
                  <img
                    src="/property-signs/snow-intelligence/wow-mascot.png"
                    alt=""
                    width="72"
                    height="72"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-16 w-16 object-contain"
                  />
                  <img
                    src="/property-signs/home-demo-qr.png"
                    alt="QR code for the example property page"
                    width="80"
                    height="80"
                    loading="lazy"
                    decoding="async"
                    className="mx-auto h-[72px] w-[72px]"
                  />
                  <span className="mt-1 block text-[13px] font-black leading-tight tracking-tight">PlowWow.com</span>
                </span>
                <span aria-hidden="true" className="h-4 w-1.5 bg-slate-400" />
                <span className="text-xs font-semibold text-slate-300">Sample QR sign</span>
              </a>
            </div>

            <div className="mt-4 rounded-xl bg-slate-800/75 px-4 py-3">
              <h4 className="text-sm font-bold text-white">Example service record</h4>
              <ul className="mt-2 space-y-2 text-sm leading-snug text-slate-200">
                <li className="flex gap-2">
                  <span aria-hidden="true" className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
                  <span><strong>5:40 a.m.</strong> Front walkway and entrance salted.</span>
                </li>
                <li className="flex gap-2">
                  <span aria-hidden="true" className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-400" />
                  <span><strong>6:05 a.m.</strong> Parkade approach cleared.</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="min-w-0 bg-white p-4 text-slate-950 sm:p-6">
            <h3 className="font-heading text-xl font-extrabold">Service status</h3>
            <div aria-label="Try a sample service status" role="group" className="mb-4 mt-3 flex flex-wrap gap-2">
              {serviceStates.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={status.id === option.id}
                  onClick={() => setStatus(option)}
                  className={`inline-flex min-h-11 items-center gap-1.5 rounded-lg border px-2.5 text-sm font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 ${status.id === option.id ? option.active : "border-slate-200 text-slate-700 hover:bg-slate-100"}`}
                >
                  <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${option.dot}`} />
                  {option.label}
                </button>
              ))}
            </div>
            <figure>
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-900">
                <img
                  src="/property-signs/home-demo-truck.jpg"
                  alt={status.mapAlt}
                  loading="lazy"
                  decoding="async"
                  data-map-view={status.showCrew ? "approach" : "building"}
                  className={
                    status.showCrew
                      ? "h-full w-full object-cover"
                      // Frame the entrance. The example truck sits left of x=400 in the 1100px photo.
                      : "absolute top-0 left-[-57.14%] h-auto w-[157.14%] max-w-none"
                  }
                />
                {status.showCrew && (
                  <span data-testid="example-crew-pin" aria-hidden="true" className="absolute left-[20%] top-[48%] flex -translate-x-1/2 -translate-y-full items-center gap-1 rounded-full bg-slate-950 px-2 py-1 text-xs font-bold text-white">
                    <span className="h-2 w-2 rounded-full bg-amber-300" />
                    Crew
                  </span>
                )}
                <span aria-hidden="true" className="absolute left-[77%] top-[24%] -translate-x-1/2 -translate-y-full rounded-full bg-slate-950 px-2 py-1 text-xs font-bold text-white">
                  Building
                </span>
              </div>
              <figcaption className="mt-2 text-xs text-slate-600">{status.mapCaption}</figcaption>
            </figure>
            <div role="status" className={`mt-3 rounded-xl border px-3 py-2.5 ${status.active}`}>
              <p className="text-base font-extrabold">{status.timing}</p>
              <p className="mt-1 text-sm leading-snug">{status.update}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
