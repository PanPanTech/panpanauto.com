import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs, breadcrumbJsonLd } from "@/components/Breadcrumbs";
import { FaqList, faqJsonLd, type FaqItem } from "@/components/FaqList";
import { JsonLd } from "@/components/JsonLd";
import { site } from "@/lib/site";

const path = "/products/auto-accessories/dash-cam-sentry-radar-parking-monitor/";
const title = "Sentry Radar Dash Cam Parking Monitor Module — Wholesale";
const description =
  "Wholesale inquiry for the Sentry Radar dash cam parking monitor module: OBD-II powered, radar motion detection wakes the dash cam, 5V and 12V outputs, LED voltage display. Samples, MOQ, and packaging confirmed in writing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: path },
  openGraph: {
    title,
    description,
    url: path,
    images: [
      {
        url: "/products/sentry-radar/sentry-radar-retail-box-real-photo.jpg",
        width: 1250,
        height: 1006,
        alt: "Sentry Radar retail box, real product photo",
      },
    ],
  },
};

const crumbs = [
  { href: "/", label: "Home" },
  { href: "/products/", label: "Product index" },
  { label: "Sentry Radar dash cam parking monitor" },
];

const features = [
  {
    title: "OBD-II plug and play",
    text: "Power comes from the vehicle's OBD-II port, so there is no fuse-box splicing.",
  },
  {
    title: "10 m detection, 1-second wake-up",
    text: "The radar detects approaching people or vehicles up to 10 meters away and wakes the dash cam in about 1 second.",
  },
  {
    title: "10-level sensitivity",
    text: "Sensitivity is adjusted across 10 levels with the physical side buttons. No smartphone app is required.",
  },
  {
    title: "5V and 12V outputs",
    text: "A Type-C 5V output suits standard 5V dash cams, and a Micro USB 12V output suits 12V dash cams.",
  },
  {
    title: "LED voltage display",
    text: "The red LED display shows the vehicle battery voltage.",
  },
  {
    title: "Low-voltage cutoff",
    text: "The low-voltage cutoff can be set to 11.8V, 12.0V, or 12.2V to cut power when battery voltage drops to the selected level.",
  },
];

const specs: readonly (readonly [string, string])[] = [
  ["Product type", "Radar parking-monitor module with power management for dash cams"],
  ["Power input", "12V from the vehicle OBD-II port, via the Type-C IN port"],
  ["Vehicle system", "12V vehicles"],
  ["Top ports", "Type-C IN (12V OBD power) · Micro USB OUT (12V) · Type-C OUT (5V)"],
  ["Radar detection range", "Up to 10 m"],
  ["Wake-up time", "About 1 second"],
  ["Sensitivity", "10 levels, set with the side buttons"],
  ["Low-voltage cutoff", "Selectable 11.8V / 12.0V / 12.2V"],
  ["Display", "Red LED battery voltage display"],
  ["Overall height", "75 mm"],
  ["Body width", "45 mm"],
  ["Body height", "49 mm"],
  ["Thickness", "16 mm"],
  ["Top module width", "52 mm"],
  ["Top module height", "16 mm"],
  ["Top module depth (side view)", "30 mm"],
];

const steps = [
  {
    title: "Plug into the OBD-II port",
    text: "Connect the power cable to the 12V vehicle's OBD-II port, usually under the steering wheel.",
  },
  {
    title: "Route the cable along the A-pillar",
    text: "Tuck the cable along the weatherstrip and headliner up to the windshield.",
  },
  {
    title: "Connect the dash cam",
    text: "Plug the dash cam into the matching 5V or 12V output on the Sentry Radar module.",
  },
];

const faqs: readonly FaqItem[] = [
  {
    question: "Can I order a sample?",
    answer: "Sample availability and sample terms are confirmed in writing when you send an inquiry.",
  },
  {
    question: "What is the minimum order quantity?",
    answer: "MOQ and wholesale pricing are confirmed in writing per inquiry, based on quantity and destination.",
  },
  {
    question: "What certifications does the module have?",
    answer: "Certification status and available documents are confirmed in writing on inquiry.",
  },
  {
    question: "How is it packaged?",
    answer: "Retail packaging is shown in the product photo. Outer carton details and carton quantities are confirmed in writing on inquiry.",
  },
  {
    question: "Which dash cams does it work with?",
    answer:
      "The dash cam must support auto power-on / auto-record, and the vehicle must use a 12V electrical system. Tell us the dash cam models you sell so we can confirm compatibility in writing.",
  },
];

const inquiryHref = "/contact/?intent=parking-radar";

export default function SentryRadarPage() {
  const schemaGraph = [breadcrumbJsonLd(crumbs), faqJsonLd(faqs)];

  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@graph": schemaGraph }} />
      <article className="mx-auto max-w-page px-4 py-10 sm:px-6 md:py-14">
        <Breadcrumbs items={crumbs} />

        <div className="mt-6 grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Auto accessories</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-navy-950 md:text-5xl">{title}</h1>
            <p className="prose-measure mt-4 text-lg leading-8 text-ink/80">
              Sentry Radar is a radar module that adds parking monitoring to a dash cam. It draws power from the
              vehicle&apos;s OBD-II port, and when the radar detects motion it wakes the dash cam so the event can be
              recorded.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={inquiryHref}
                className="rounded-full bg-navy-900 px-5 py-3 text-sm font-semibold text-white"
              >
                Request a wholesale quote
              </Link>
              <a
                href={`mailto:${site.email}?subject=${encodeURIComponent("Sentry Radar dash cam parking monitor — wholesale inquiry")}`}
                className="rounded-full border border-navy-900 px-5 py-3 text-sm font-semibold text-navy-950"
              >
                Email {site.email}
              </a>
            </div>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-white">
            <img
              src="/products/sentry-radar/sentry-radar-retail-box-real-photo.jpg"
              alt="Sentry Radar retail box showing the radar module with its red LED voltage display"
              width={1250}
              height={1006}
              fetchPriority="high"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-2 text-xs leading-relaxed text-navy-800/80">
              Real photo of the Sentry Radar retail box.
            </figcaption>
          </figure>
        </div>

        <div className="mt-10 max-w-3xl space-y-4 text-base leading-8 text-ink/85">
          <p>
            Many dash cams offer a parking mode only in higher-priced models. Sentry Radar is a compact windshield
            module that combines an OBD-II power hub, a microwave motion sensor, and an LED battery voltmeter, so shops
            and distributors can offer parking monitoring alongside ordinary dash cams.
          </p>
          <p>
            PanPan Auto supplies Sentry Radar for wholesale inquiry only. This accessory is listed separately from our
            paint protection film and window tint lines. Pricing, samples, MOQ, packaging, and lead times are confirmed
            in writing for each inquiry.
          </p>
        </div>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-navy-950">Key features</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.title} className="rounded-2xl border border-line bg-white p-5">
                <h3 className="text-lg font-semibold text-navy-950">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{feature.text}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-navy-950">Ports and power</h2>
            <div className="mt-4 space-y-4 text-base leading-8 text-ink/85">
              <p>The top hub has three ports:</p>
              <ul className="list-disc space-y-2 pl-6">
                <li>
                  <strong>Type-C IN</strong> — 12V input from the OBD-II power cable.
                </li>
                <li>
                  <strong>Micro USB OUT</strong> — 12V output for 12V dash cams.
                </li>
                <li>
                  <strong>Type-C OUT</strong> — 5V output for standard 5V Type-C dash cams.
                </li>
              </ul>
            </div>
            <h3 className="mt-8 text-xl font-semibold text-navy-950">Compatibility</h3>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-8 text-ink/85">
              <li>Designed for 12V vehicles with an OBD-II port.</li>
              <li>
                The dash cam must support <strong>auto power-on / auto-record</strong> so it starts recording when the
                module wakes it.
              </li>
              <li>Match the dash cam to the 5V Type-C or 12V Micro USB output.</li>
            </ul>
          </div>
          <figure className="overflow-hidden rounded-2xl border border-line bg-white">
            <img
              src="/products/sentry-radar/sentry-radar-ports-type-c-micro-usb.jpg"
              alt="Sentry Radar top hub ports: Type-C IN for 12V OBD power, Micro USB OUT 12V, and Type-C OUT 5V"
              width={1024}
              height={754}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-2 text-xs leading-relaxed text-navy-800/80">
              Top hub: Type-C IN (12V OBD power), Micro USB OUT (12V), Type-C OUT (5V).
            </figcaption>
          </figure>
        </section>

        <section className="mt-12 grid items-start gap-8 lg:grid-cols-2">
          <figure className="overflow-hidden rounded-2xl border border-line bg-white">
            <img
              src="/products/sentry-radar/sentry-radar-dimensions-front-side.jpg"
              alt="Sentry Radar dimensions, front and side view: 75 mm overall height, 45 mm body width, 16 mm thickness"
              width={1024}
              height={1024}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-2 text-xs leading-relaxed text-navy-800/80">
              Front and side view with dimensions.
            </figcaption>
          </figure>
          <div>
            <h2 className="text-2xl font-semibold text-navy-950">Specifications</h2>
            <p className="mt-2 text-sm leading-6 text-ink/75">
              Summary from the supplier&apos;s product information and dimension drawing. Final specifications are
              confirmed in writing with each quote.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-sm leading-6">
                <caption className="sr-only">Sentry Radar dash cam parking monitor specifications</caption>
                <tbody>
                  {specs.map(([item, value]) => (
                    <tr key={item} className="border-b border-line align-top">
                      <th scope="row" className="py-2.5 pr-4 text-left font-medium text-navy-950">
                        {item}
                      </th>
                      <td className="py-2.5 text-ink/80">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-navy-950">Installation in three steps</h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-line bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Step {index + 1}</p>
                <h3 className="mt-2 text-lg font-semibold text-navy-950">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/75">{step.text}</p>
              </li>
            ))}
          </ol>
          <figure className="mt-6 overflow-hidden rounded-2xl border border-line bg-white">
            <img
              src="/products/sentry-radar/sentry-radar-three-step-obd-installation.jpg"
              alt="Illustration of the three installation steps: plug into the OBD-II port, hide the cable along the A-pillar, connect and power the dash cam"
              width={984}
              height={628}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
            <figcaption className="px-4 py-2 text-xs leading-relaxed text-navy-800/80">
              Supplier illustration of the three-step setup.
            </figcaption>
          </figure>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="radar-faq-heading">
          <h2 id="radar-faq-heading" className="text-2xl font-semibold text-navy-950">
            Wholesale questions
          </h2>
          <div className="mt-4">
            <FaqList items={faqs} />
          </div>
        </section>

        <div className="mt-10">
          <h2 className="text-xl font-semibold text-navy-950">Related pages</h2>
          <ul className="mt-3 flex flex-wrap gap-3 text-sm">
            {[
              ["/products/", "Product index"],
              ["/products/ppf/", "PPF pillar"],
              ["/products/window-tint/", "Window tint pillar"],
              ["/wholesale/", "Wholesale policy"],
            ].map(([href, label]) => (
              <li key={href}>
                <Link href={href} className="rounded-full border border-line bg-white px-3 py-2 hover:border-brass">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-navy-900 px-5 py-6 text-paper">
          <div>
            <h2 className="text-xl font-semibold">Ask about Sentry Radar wholesale</h2>
            <p className="mt-1 text-sm text-paper/75">
              Send your company, destination, and quantity. Or email{" "}
              <a className="font-semibold text-brass-bright" href={`mailto:${site.email}`}>
                {site.email}
              </a>
              . Call {site.phoneDisplay}.
            </p>
          </div>
          <Link href={inquiryHref} className="rounded-full bg-brass-bright px-4 py-2 text-sm font-semibold text-navy-950">
            Submit an inquiry
          </Link>
        </div>
      </article>
    </>
  );
}
