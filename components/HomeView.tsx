import Link from "next/link";
import { FaqList, faqJsonLd } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { VehicleFigure } from "@/components/VehicleFigure";
import { InstallationPhoto } from "@/components/InstallationPhoto";
import { ProcessVideo } from "@/components/ProcessVideo";
import { featuredSeries, ppfSeries } from "@/lib/catalog";
import { homeFaqs } from "@/lib/faq";
import { homepageInstallationTiles, homepageProcessClip, installationsPath } from "@/lib/installations";
import { getPosts } from "@/lib/posts";
import { absoluteUrl, site } from "@/lib/site";
import { shots } from "@/lib/vehicles";

const pillars = [
  {
    title: "Paint protection film (PPF)",
    body: "Clear, matte, color, and TPU lines for full-vehicle or partial protection. Open the series map, selection notes, and wholesale inquiry path.",
    href: "/products/ppf/",
    cta: "Open the PPF pillar",
    shot: "su7Coast" as const,
    links: ppfSeries.map((item) => ({ href: item.href, label: item.name.replace(" PPF", "").replace(" paint protection film", "") })),
  },
  {
    title: "Automotive window tint",
    body: "Nano-ceramic and photochromic window film, matched to the VLT range and heat rejection a shop stocks.",
    href: "/products/window-tint/",
    cta: "Open the tint pillar",
    shot: "cabinDay" as const,
    links: [
      { href: "/products/window-tint/nano-ceramic/", label: "Nano-ceramic" },
      { href: "/products/window-tint/photochromic/", label: "Photochromic" },
    ],
  },
  {
    title: "Wholesale and dealer partnership",
    body: "MOQ tiers, evaluation samples, shipping lanes, and dealer onboarding explained in one place—confirmed in writing per brand and territory.",
    href: "/wholesale/",
    cta: "Read the wholesale policy",
    shot: "n70" as const,
    links: [
      { href: "/dealers/apply/", label: "Dealer application" },
      { href: "/contact/", label: "Inquire now" },
    ],
  },
];

const trust = [
  {
    title: "Multi-brand authorized assortment",
    body: "PanPan Auto distributes film brands including ISF, NKODA, and NANOLINK, with territory and series scope confirmed per written authorization.",
  },
  {
    title: "ISF as the featured PPF line",
    body: "A dedicated paint-protection channel so shops can quote PPF with a named brand rather than an anonymous roll.",
  },
  {
    title: "Wholesale first",
    body: "Built for installation shops and regional distributors—structured B2B quoting with no retail cart clutter.",
  },
  {
    title: "Clear brand & product paths",
    body: "PPF, window tint, brand dealer pages, and wholesale terms live in separate pillars so buyers can evaluate fast.",
  },
  {
    title: "Direct human follow-up",
    body: `Share your company details and target series for a tailored reply. Phone / WhatsApp ${site.phoneDisplay}. Email ${site.email}.`,
  },
  {
    title: "Evaluation sample path",
    body: "Trade buyers can request film samples before bulk orders. Sample terms, freight, and credit options are confirmed in your quote reply.",
  },
];

const authorizedBrandLinks = [
  { href: "/brands/isf/", name: "ISF PPF", note: "Featured paint protection film line" },
  { href: "/brands/nkoda/", name: "NKODA", note: "Automotive PPF & film assortment" },
  { href: "/brands/nanolink/", name: "NANOLINK", note: "Authorized PPF dealer & wholesale supply" },
];

export function HomeView() {
  const buyerGuides = getPosts();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "PanPan Auto film pillars",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Paint protection film", url: absoluteUrl("/products/ppf/") },
      { "@type": "ListItem", position: 2, name: "Window tint", url: absoluteUrl("/products/window-tint/") },
      { "@type": "ListItem", position: 3, name: "Wholesale", url: absoluteUrl("/wholesale/") },
    ],
  };

  return (
    <>
      <JsonLd data={itemList} />
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(homeFaqs) }} />

      <section className="relative overflow-hidden bg-navy-950 text-paper">
        <div className="grid xl:min-h-[40rem]">
          <div className="col-start-1 row-start-1 w-full overflow-hidden" style={{ aspectRatio: "16 / 9" }}>
            <img
              src={shots.su7Coast.src}
              alt={shots.su7Coast.alt}
              width={shots.su7Coast.width}
              height={shots.su7Coast.height}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="block h-full w-full object-cover"
            />
          </div>
          <div
            aria-hidden="true"
            className="pointer-events-none col-start-1 row-start-1 hidden bg-gradient-to-r from-navy-950 via-navy-950/85 to-navy-950/10 xl:block"
          />
          <div className="col-start-1 row-start-2 xl:row-start-1 xl:self-end">
            <div className="mx-auto flex max-w-page flex-col justify-end px-4 py-10 sm:px-6 xl:py-14">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brass-bright">
                <Link href="/brands/isf/" className="hover:underline">ISF</Link>
                {" · "}
                <Link href="/brands/nkoda/" className="hover:underline">NKODA</Link>
                {" · "}
                <Link href="/brands/nanolink/" className="hover:underline">NANOLINK</Link>
              </p>
              <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight md:text-6xl">
                PanPan Auto — wholesale ISF paint protection film and auto film
              </h1>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-paper/90">
                For tint shops, restyling studios, and regional distributors. <strong>PanPan Auto</strong> is an
                authorized multi-brand dealer supplying <strong>ISF paint protection film</strong> alongside{" "}
                <strong>NKODA and NANOLINK</strong> auto film—so PPF, window tint, and shop programs fit one wholesale
                relationship.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-6 text-paper/75">
                Operated by PanPanTech (panpanauto.com). We are an authorized dealer and distributor, not the brand
                factory website. Official technical data sheets, wholesale tiers, MOQ, and lead times are confirmed in
                writing per quote.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href="/contact/" className="rounded-full bg-brass-bright px-5 py-3 text-sm font-semibold text-navy-950">
                  Get a wholesale quote
                </Link>
                <Link href="/products/ppf/" className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold">
                  Browse PPF
                </Link>
                <Link href="/dealers/apply/" className="px-2 py-3 text-sm font-semibold underline decoration-brass-bright underline-offset-4">
                  Apply for a dealership
                </Link>
              </div>
              <p className="mt-8 max-w-xl text-xs leading-5 text-paper/70">
                Vehicle reference photo (Xiaomi EV) — not a PanPan Auto installation.{" "}
                <Link className="underline" href="/products/window-tint/">Window tint</Link>
                {" · "}
                <Link className="underline" href="/wholesale/">Wholesale</Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white" aria-labelledby="trust-heading">
        <div className="mx-auto max-w-page px-4 py-14 sm:px-6">
          <h2 id="trust-heading" className="text-2xl font-semibold tracking-tight text-navy-950 md:text-3xl">
            Why shops use this channel
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {trust.map((item) => (
              <li key={item.title} className="rounded-2xl border border-line bg-paper p-5">
                <h3 className="font-semibold text-navy-950">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{item.body}</p>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {authorizedBrandLinks.map((brand) => (
              <Link
                key={brand.href}
                href={brand.href}
                className="rounded-2xl border border-line bg-white px-5 py-4 transition-colors hover:border-brass"
              >
                <span className="block text-sm font-semibold text-navy-950">{brand.name} dealer page →</span>
                <span className="mt-1 block text-xs text-ink/70">{brand.note}</span>
              </Link>
            ))}
          </div>
          <p className="mt-6 text-sm">
            <Link href="/about/" className="font-semibold text-navy-900 underline decoration-brass underline-offset-4">
              Read the authorization and partnership outline
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 py-16 sm:px-6" aria-labelledby="pillars-heading">
        <h2 id="pillars-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
          Three assortment pillars
        </h2>
        <p className="prose-measure mt-3 text-base leading-7 text-ink/75">
          Enter a product or trade pillar, select the series that matches your bay, and send one consolidated wholesale
          inquiry.
        </p>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {pillars.map((pillar) => (
            <article key={pillar.href} className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white">
              <VehicleFigure id={pillar.shot} caption={false} className="bg-navy-900" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-xl font-semibold text-navy-950">{pillar.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-ink/75">{pillar.body}</p>
                <ul className="mt-3 flex flex-wrap gap-x-3 gap-y-1 text-sm">
                  {pillar.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className="underline decoration-line underline-offset-4 hover:decoration-brass">
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={pillar.href} className="mt-4 text-sm font-semibold text-navy-900">
                  {pillar.cta} →
                </Link>
                <p className="mt-3 text-xs text-navy-800/70">Reference vehicle photo — not a PanPan installation.</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-sand/70" aria-labelledby="series-heading">
        <div className="mx-auto max-w-page px-4 py-16 sm:px-6">
          <h2 id="series-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
            Flagship series at a glance
          </h2>
          <p className="prose-measure mt-3 leading-7 text-ink/75">
            Open any series below for application scope, specification confirmation details, and sample inquiry links.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredSeries.map((series) => (
              <li key={series.href} className="overflow-hidden rounded-2xl bg-white shadow-sm">
                <VehicleFigure id={series.shot} caption={false} />
                <div className="p-4">
                  <h3 className="text-lg font-semibold">
                    <Link href={series.href}>{series.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/75">{series.blurb}</p>
                  <p className="mt-2 text-xs text-navy-800/70">Reference vehicle photo — not a PanPan installation.</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/products/" className="underline decoration-brass underline-offset-4">
              Full product index
            </Link>
            <Link href="/contact/" className="underline decoration-brass underline-offset-4">
              Inquire about these series
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-page items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2" aria-labelledby="why-heading">
        <div>
          <h2 id="why-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
            Why PanPan Auto
          </h2>
          <p className="mt-4 leading-8 text-ink/80">
            A tint shop or restyling studio buys for steady supply, verifiable specifications, and accountable trade
            support. <strong>PanPan Auto</strong> puts our <strong>multi-brand authorized dealer role</strong> in the
            open — featuring <strong>ISF</strong> paint protection film alongside <strong>NKODA and NANOLINK</strong>{" "}
            — paired with a straightforward <strong>wholesale inquiry path</strong>.
          </p>
          <h3 className="mt-6 text-lg font-semibold">The boundary we keep</h3>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-ink/80">
            <li>We are a multi-brand authorized dealer and distributor for auto film (ISF, NKODA, NANOLINK, and related lines), with territory and series scope confirmed per written authorization.</li>
            <li>We handle wholesale quotes, evaluation samples, and regional dealer talks. Public phone / WhatsApp: {site.phoneDisplay}. Email: {site.email}.</li>
            <li>We are not the ISF, NKODA, or NANOLINK factory website, and we never impersonate a source factory or claim ungranted exclusivity.</li>
            <li>We do not publish unverified rankings or invented warranty, MOQ, or lead-time figures—every technical and trade term is confirmed in writing on your quote.</li>
          </ul>
          <div className="mt-6 flex flex-wrap gap-4 text-sm font-semibold">
            <Link href="/about/" className="rounded-full bg-navy-900 px-4 py-2 text-white">Read about us</Link>
            <Link href="/wholesale/" className="rounded-full border border-navy-900 px-4 py-2">Wholesale partnership</Link>
          </div>
        </div>
        <VehicleFigure id="yu7Showroom" className="overflow-hidden rounded-3xl" />
      </section>

      <section className="bg-navy-950 text-paper" aria-labelledby="solutions-heading">
        <div className="mx-auto max-w-page px-4 py-16 sm:px-6">
          <h2 id="solutions-heading" className="text-3xl font-semibold tracking-tight">
            Supply programs for tint and restyling shops
          </h2>
          <p className="mt-3 max-w-2xl text-paper/75">
            Group the assortment around real shop jobs so your shelf stays balanced. Exact starter SKUs and roll
            volumes are configured with your quote.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl bg-white/5 p-5">
              <h3 className="text-lg font-semibold">Starter set</h3>
              <p className="mt-2 text-sm leading-6 text-paper/75">
                A core PPF roll, primary nano-ceramic window-tint VLT options, and install-supply guidance tailored for
                shops onboarding the assortment.
              </p>
              <p className="mt-4 text-sm">
                <Link className="underline" href="/solutions/">Program page</Link>
                {" · "}
                <Link className="underline" href="/contact/?intent=starter">Inquire</Link>
              </p>
            </article>
            <article className="rounded-2xl bg-white/5 p-5">
              <h3 className="text-lg font-semibold">Full-vehicle PPF project</h3>
              <p className="mt-2 text-sm leading-6 text-paper/75">
                Material and series matching for full-body wraps, front clips, or high-wear panels, with roll usage
                scoped per vehicle mix.
              </p>
              <p className="mt-4 text-sm">
                <Link className="underline" href="/contact/?intent=full-body">Ask about a full vehicle</Link>
                {" · "}
                <Link className="underline" href="/products/ppf/">PPF series</Link>
              </p>
            </article>
            <article className="rounded-2xl bg-white/5 p-5">
              <h3 className="text-lg font-semibold">Tint and PPF together</h3>
              <p className="mt-2 text-sm leading-6 text-paper/75">
                Combine paint protection and cabin heat rejection under one wholesale channel to raise average job value
                and simplify repeat reorders.
              </p>
              <p className="mt-4 text-sm">
                <Link className="underline" href="/products/window-tint/">Window tint</Link>
                {" · "}
                <Link className="underline" href="/wholesale/">Wholesale policy</Link>
              </p>
            </article>
          </div>
          <VehicleFigure id="n90" caption={false} className="mt-8 overflow-hidden rounded-2xl" />
        </div>
      </section>

      <section className="mx-auto max-w-page px-4 py-16 sm:px-6" aria-labelledby="proof-heading">
        <h2 id="proof-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
          Shop installations
        </h2>
        <p className="prose-measure mt-3 leading-7 text-ink/75">
          Finished vehicles photographed at a partner installation shop, plus a short process clip from the bay. This is
          partner-shop work, not PanPan Auto’s own retail store. Film series and SKUs are not labeled.
        </p>
        <div className="mt-8 grid items-start gap-6 xl:grid-cols-[16rem_minmax(0,1fr)]">
          <figure className="mx-auto w-full max-w-sm xl:max-w-none">
            <ProcessVideo
              video={homepageProcessClip}
              loop
              className="rounded-2xl"
            />
            <figcaption className="mt-2 text-sm leading-6 text-ink/75">
              <Link href={`${installationsPath}#bay-heading`} className="font-semibold text-navy-950 hover:text-brass">
                From the bay
              </Link>
              <span className="mt-1 block">{homepageProcessClip.description}</span>
            </figcaption>
          </figure>
          <div className="grid items-start gap-4 md:grid-cols-3">
            {homepageInstallationTiles.map((tile) => (
              <article key={tile.file} className="overflow-hidden rounded-2xl border border-line bg-white">
                <InstallationPhoto
                  photo={tile}
                  caption={false}
                  sizes="(min-width: 768px) 240px, 100vw"
                />
                <div className="p-4">
                  <h3 className="font-semibold">
                    <Link href={`${installationsPath}#${tile.caseId}`} className="hover:text-brass">
                      {tile.vehicle}
                    </Link>
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-ink/70">{tile.setting}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
        <p className="mt-6 text-sm font-semibold">
          <Link href={installationsPath} className="underline decoration-brass underline-offset-4">
            View shop installations
          </Link>
          {" · "}
          <Link href="/contact/" className="underline decoration-brass underline-offset-4">
            Start with an inquiry
          </Link>
        </p>
      </section>

      <section className="border-y border-line bg-white" aria-labelledby="blog-heading">
        <div className="mx-auto max-w-page px-4 py-16 sm:px-6">
          <h2 id="blog-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
            Selection and installation notes
          </h2>
          <p className="mt-3 max-w-2xl text-ink/75">
            Practical buyer guides, comparison checklists, and specification notes for tint shops and wholesale buyers.
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <article className="rounded-2xl border border-line p-5">
              <h3 className="text-lg font-semibold">
                <Link href="/blog/what-is-tpu-ppf/" className="hover:text-brass">
                  What is TPU paint protection film?
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                How TPU PPF differs from PVC, TPH, and ceramic coating, and what to verify on a TDS.
              </p>
            </article>
            <article className="rounded-2xl border border-line p-5">
              <h3 className="text-lg font-semibold">
                <Link href="/blog/ppf-vs-vinyl-wrap/" className="hover:text-brass">
                  Color PPF vs. vinyl wrap
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                How shops separate protective color TPU film from traditional PVC color-change wraps.
              </p>
            </article>
            {buyerGuides.map((post) => (
              <article key={post.slug} className="rounded-2xl border border-line p-5">
                <h3 className="text-lg font-semibold">
                  <Link href={post.path} className="hover:text-brass">
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{post.description}</p>
              </article>
            ))}
          </div>
          <Link href="/blog/" className="mt-6 inline-block text-sm font-semibold underline decoration-brass underline-offset-4">
            Open the guide index
          </Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-page gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]" aria-labelledby="geo-heading">
        <div>
          <h2 id="geo-heading" className="text-3xl font-semibold tracking-tight text-navy-950">
            What is paint protection film (PPF)?
          </h2>
          <p className="mt-4 rounded-2xl bg-sand p-5 text-base leading-8">
            Paint protection film (PPF) is a clear or colored film applied to automotive paint to reduce the effect of
            stone chips, scratches, and daily wear on the factory finish. PanPan Auto, a multi-brand authorized dealer,
            wholesales ISF paint protection film and related NKODA / NANOLINK film to tint shops and distributors. It
            is not a ceramic coating, and it does not replace proper driving or maintenance.
          </p>
          <p className="mt-4 text-sm">
            <Link className="underline" href="/products/ppf/">Full pillar</Link>
            {" · "}
            <Link className="underline" href="/products/ppf/tpu/">TPU material notes</Link>
            {" · "}
            <Link className="underline" href="/blog/what-is-tpu-ppf/">Guide</Link>
          </p>
        </div>
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-navy-950">Common questions</h2>
          <div className="mt-4">
            <FaqList items={homeFaqs} />
          </div>
          <Link href="/contact/" className="mt-4 inline-block text-sm font-semibold underline decoration-brass underline-offset-4">
            Still a question? Send an inquiry
          </Link>
        </div>
      </section>

      <section className="bg-brass text-navy-950" aria-labelledby="final-cta">
        <div className="mx-auto flex max-w-page flex-col gap-6 px-4 py-14 sm:px-6 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 id="final-cta" className="text-3xl font-semibold tracking-tight">
              Ready to stock, or to talk about a territory?
            </h2>
            <p className="mt-3 max-w-2xl leading-7">
              Share your shop type, destination market, and target series. Our wholesale team replies with official data
              sheets, sample terms, and pricing next steps. You can also call or message on WhatsApp at{" "}
              <a className="font-semibold underline" href={`tel:${site.phoneTel}`}>{site.phoneDisplay}</a> or email{" "}
              <a className="font-semibold underline" href={`mailto:${site.email}`}>{site.email}</a>.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/contact/" className="rounded-full bg-navy-950 px-5 py-3 text-sm font-semibold text-white">
              Submit an inquiry
            </Link>
            <Link href="/wholesale/" className="rounded-full border border-navy-950 px-5 py-3 text-sm font-semibold">
              Wholesale and dealers
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
