import Link from "next/link";
import { InteriorPage, docMetadata } from "@/components/InteriorPage";
import { docs } from "@/lib/docs";

const page = docs.products;
export const metadata = docMetadata(page);

const sentryRadarHref = "/products/auto-accessories/dash-cam-sentry-radar-parking-monitor/";

export default function ProductsIndexPage() {
  return (
    <InteriorPage page={page}>
      <section className="mt-12" aria-labelledby="auto-accessories-heading">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brass">Auto accessories</p>
        <h2 id="auto-accessories-heading" className="mt-2 text-2xl font-semibold text-navy-950">
          Dash cam accessories
        </h2>
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          <li className="overflow-hidden rounded-2xl border border-line bg-white">
            <Link href={sentryRadarHref} className="block bg-[#f5f6f8]">
              <img
                src="/products/sentry-radar/sentry-radar-retail-box-real-photo.jpg"
                alt="Sentry Radar retail box, real product photo"
                width={1250}
                height={1006}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
            </Link>
            <div className="p-4">
              <h3 className="text-lg font-semibold">
                <Link href={sentryRadarHref} className="hover:text-brass">
                  Sentry Radar dash cam parking monitor
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink/75">
                OBD-II powered radar module that wakes a dash cam when it detects motion. Wholesale inquiry only.
              </p>
              <p className="mt-2 text-xs text-navy-800/70">Real product photo of the retail box.</p>
            </div>
          </li>
        </ul>
      </section>
    </InteriorPage>
  );
}
