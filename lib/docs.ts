import { ppfSeries, tintSeries, featuredSeries } from "@/lib/catalog";
import type { Doc } from "@/components/InteriorPage";
import { site } from "@/lib/site";

const home = { href: "/", label: "Home" };

export const docs = {
  products: {
    path: "/products/",
    eyebrow: "Index",
    title: "Film series index",
    description:
      "Wholesale auto film catalog from PanPan Auto: ISF, NKODA, and NANOLINK PPF and window tint series for installation shops and regional dealers.",
    lede: "Explore our core PPF and window-tint series, then request technical data sheets and wholesale tiers through one inquiry form.",
    shot: "yu7Mountain",
    crumbs: [home, { label: "Film series index" }],
    paragraphs: [
      "PanPan Auto distributes paint protection film and automotive window tint as an authorized multi-brand dealer. ISF is our featured PPF brand, alongside NKODA and NANOLINK within our authorized portfolio. Official data sheets and current roll availability are confirmed in writing with every wholesale quote.",
    ],
    series: featuredSeries,
    links: [
      { href: "/products/ppf/", label: "PPF pillar" },
      { href: "/products/window-tint/", label: "Window tint pillar" },
      { href: "/brands/isf/", label: "ISF dealer" },
      { href: "/brands/nkoda/", label: "NKODA dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/contact/", label: "Inquiry" },
    ],
  },
  ppf: {
    path: "/products/ppf/",
    eyebrow: "PPF",
    title: "Paint protection film (PPF)",
    description:
      "Wholesale paint protection film from PanPan Auto: clear, matte, color, and TPU series for shops. Authorized multi-brand dealer, not the factory.",
    lede: "Clear, matte, color, and TPU paint protection film lines for full-vehicle or partial coverage. Choose a finish below and request a wholesale quote.",
    shot: "su7Coast",
    crumbs: [home, { href: "/products/", label: "Film" }, { label: "Paint protection film" }],
    paragraphs: [
      "Paint protection film (PPF, also called invisible paint film) is a clear or colored layer applied over automotive paint to absorb stone chips, light scratches, and road abrasion. It is not a ceramic coating and does not replace proper maintenance.",
      "PanPan Auto supplies ISF, NKODA, and NANOLINK film as an authorized multi-brand dealer and distributor. Exact thickness, top-coat behavior, and warranty terms depend on the selected brand and SKU, and are shared from official brand documentation upon quote.",
    ],
    series: ppfSeries,
    links: [
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/blog/what-is-tpu-ppf/", label: "What is TPU PPF" },
      { href: "/blog/wholesale-ppf-quote-checklist/", label: "Wholesale quote checklist" },
      { href: "/wholesale/", label: "Wholesale policy" },
      { href: "/contact/", label: "Request a quote" },
    ],
  },
  clear: {
    path: "/products/ppf/clear/",
    eyebrow: "Clear gloss PPF",
    title: "Clear Gloss TPU PPF Wholesale for Auto Shops",
    description:
      "Wholesale clear gloss transparent TPU paint protection film for tint and detailing shops. Authorized ISF, NKODA, and NANOLINK dealer — request samples.",
    lede: "Clear gloss transparent TPU paint protection film is the core shelf line for tint and detailing shops: high-clarity stone-chip protection without altering factory paint.",
    shot: "su7Coast",
    crumbs: [home, { href: "/products/ppf/", label: "PPF" }, { label: "Clear gloss" }],
    paragraphs: [
      "Clear gloss PPF anchors most shop inventory across front-clip packages, high-wear panels, and full-body wraps. Buyers comparing wholesale transparent PPF lines should confirm true TPU base construction, top-coat stain resistance, optical clarity, and consistent adhesive tack before committing to bulk rolls.",
      "PanPan Auto supplies clear gloss PPF from ISF, NKODA, and NANOLINK as an authorized multi-brand dealer—not a factory site. Available series names, roll widths, and official technical data sheets are provided in writing with your wholesale quote.",
    ],
    showSpecs: true,
    faqs: [
      {
        question: "How do shops verify that a clear gloss PPF roll is true TPU?",
        answer:
          "Ask for the written technical data sheet naming thermoplastic polyurethane (TPU) as the base substrate, then run a hands-on bay sample test checking stretch recovery, clarity on dark paint, adhesive behavior, and edge tack before placing a bulk order.",
      },
      {
        question: "Which brands of clear gloss PPF does PanPan Auto wholesale?",
        answer:
          "PanPan Auto is an authorized multi-brand dealer supplying ISF (featured PPF brand), NKODA, and NANOLINK paint protection film within our written brand authorization. Exact stocked SKUs and roll widths are confirmed per inquiry.",
      },
      {
        question: "Can my shop order a clear gloss PPF sample roll before bulk replenishment?",
        answer:
          "Yes. Select Samples on our inquiry form and include your country, city, and preferred finish. We reply with sample availability, freight options, and wholesale MOQ tiers.",
      },
    ],
    links: [
      { href: "/blog/clear-gloss-tpu-ppf-wholesale-buying-guide/", label: "Clear gloss TPU sourcing guide" },
      { href: "/products/ppf/tpu/", label: "TPU material notes" },
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/blog/clear-gloss-vs-matte-ppf/", label: "Clear gloss vs matte guide" },
      { href: "/contact/?intent=sample", label: "Ask for a sample" },
    ],
  },
  matte: {
    path: "/products/ppf/matte/",
    eyebrow: "Matte / satin PPF",
    title: "Matte / satin PPF",
    description:
      "Wholesale matte and satin paint protection film for shops needing a low-gloss finish. Official specs and samples confirmed via PanPan Auto.",
    lede: "Matte and satin PPF combine stone-chip protection with a low-gloss finish for both factory matte paint and gloss-to-satin conversions.",
    shot: "yu7Silhouette",
    crumbs: [home, { href: "/products/ppf/", label: "PPF" }, { label: "Matte / satin" }],
    paragraphs: [
      "Evaluate matte PPF as a distinct product line with its own care guidance and top-coat profile rather than a finish variant of clear gloss. Authorized matte SKUs, roll sizes, and maintenance notes are confirmed in writing with your quote.",
    ],
    showSpecs: true,
    links: [
      { href: "/products/ppf/clear/", label: "Clear gloss" },
      { href: "/products/ppf/color/", label: "Color PPF" },
      { href: "/blog/clear-gloss-vs-matte-ppf/", label: "Clear gloss vs matte guide" },
      { href: "/contact/", label: "Inquiry" },
    ],
  },
  color: {
    path: "/products/ppf/color/",
    eyebrow: "Color PPF",
    title: "Color PPF",
    description:
      "Wholesale colored TPU paint protection film for automotive restyling shops. Confirm authorized color series, samples, and TDS via PanPan Auto.",
    lede: "Color PPF pairs paint-protection film construction with solid, metallic, or specialty finishes for shops offering protective color-change jobs.",
    shot: "yu7Showroom",
    crumbs: [home, { href: "/products/ppf/", label: "PPF" }, { label: "Color PPF" }],
    paragraphs: [
      "Always verify the exact SKU, color swatch, batch availability, and written brand warranty before quoting a color PPF job to a vehicle owner. Send your desired finish family and roll volume to receive our current authorized color options and sample terms.",
    ],
    showSpecs: true,
    links: [
      { href: "/blog/ppf-vs-vinyl-wrap/", label: "Color PPF vs vinyl wrap" },
      { href: "/products/ppf/tpu/", label: "TPU PPF" },
      { href: "/contact/?intent=sample", label: "Sample request" },
    ],
  },
  tpu: {
    path: "/products/ppf/tpu/",
    eyebrow: "TPU PPF",
    title: "TPU Paint Protection Film Wholesale Dealer",
    description:
      "Source wholesale TPU paint protection film rolls from an authorized ISF, NKODA, and NANOLINK dealer. Request official TDS, sample rolls, and MOQ tiers.",
    lede: "Thermoplastic polyurethane (TPU) is the elastic base material behind professional paint protection film. Source authorized TPU PPF rolls with written TDS verification.",
    shot: "yu7Aurora",
    crumbs: [home, { href: "/products/ppf/", label: "PPF" }, { label: "TPU PPF" }],
    paragraphs: [
      "TPU film delivers stronger impact absorption, curve conformability, and outdoor yellowing resistance than PVC or TPH alternatives. Before stocking any TPU line, shops and distributors should confirm the written base polymer, total thickness test method, top-coat behavior, and warranty terms directly from the brand's data sheet.",
      "PanPan Auto distributes authorized ISF, NKODA, and NANOLINK TPU paint protection film lines to installation shops and regional dealers worldwide. We operate as an authorized multi-brand dealer rather than the factory, and provide verified product sheets with every quote.",
    ],
    showSpecs: true,
    faqs: [
      {
        question: "Why do professional shops choose TPU PPF over TPH or PVC?",
        answer:
          "TPU is genuinely elastic polyurethane that conforms cleanly around tight bumper curves and resists premature hardening and yellowing outdoors, whereas PVC and PVC-based TPH hybrids are stiffer and age faster.",
      },
      {
        question: "Can I compare TPU PPF options across ISF, NKODA, and NANOLINK?",
        answer:
          "Yes. Share your target finish (clear gloss, matte, or color), roll dimensions, estimated monthly volume, and destination city so we can match authorized SKUs and provide official data sheets.",
      },
      {
        question: "What information speeds up a wholesale TPU PPF quote?",
        answer:
          "Include your company name, buyer role, destination country and city, desired finish and roll size, first-order quantity, and whether you want bay evaluation samples first.",
      },
    ],
    links: [
      { href: "/blog/what-is-tpu-ppf/", label: "What is TPU PPF?" },
      { href: "/blog/clear-gloss-tpu-ppf-wholesale-buying-guide/", label: "Clear gloss TPU sourcing guide" },
      { href: "/blog/ppf-sample-evaluation/", label: "How to evaluate a PPF sample" },
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/products/ppf/clear/", label: "Clear gloss PPF" },
      { href: "/contact/?intent=wholesale", label: "Request a quote" },
    ],
  },
  tint: {
    path: "/products/window-tint/",
    eyebrow: "Window tint",
    title: "Automotive window tint",
    description:
      "Wholesale automotive window tint from PanPan Auto: nano-ceramic and photochromic series for tint shops. Official VLT, TSER, and IRR on quote.",
    lede: "Nano-ceramic and photochromic automotive glass films matched to the VLT range and heat-rejection tiers your shop stocks.",
    shot: "cabinYu7",
    crumbs: [home, { href: "/products/", label: "Film" }, { label: "Window tint" }],
    paragraphs: [
      "Automotive window tint is supplied wholesale to installation shops and distributors for cabin heat control, UV reduction, and glare management. Many shops consolidate window tint and PPF into one replenishment workflow.",
      "Exact VLT, TSER, IRR wavebands, glass test substrates, and warranty coverage are taken directly from the brand's current data sheet upon inquiry so you never rely on unverified percentages.",
    ],
    series: tintSeries,
    links: [
      { href: "/blog/window-tint-vlt-tser-irr/", label: "Compare VLT, TSER & IRR" },
      { href: "/products/ppf/", label: "PPF pillar" },
      { href: "/solutions/", label: "Shop programs" },
      { href: "/contact/", label: "Inquiry" },
    ],
  },
  nano: {
    path: "/products/window-tint/nano-ceramic/",
    eyebrow: "Nano-ceramic",
    title: "Nano-ceramic window tint",
    description:
      "Wholesale nano-ceramic automotive window tint for installation shops. Request VLT steps, TDS, and samples from authorized dealer PanPan Auto.",
    lede: "Nano-ceramic window film is a core high-margin glass line for shops targeting infrared heat rejection without signal interference.",
    shot: "cabinDay",
    crumbs: [home, { href: "/products/window-tint/", label: "Window tint" }, { label: "Nano-ceramic" }],
    paragraphs: [
      "Tell us the VLT steps your local regulations and customers require, along with your preferred roll width and estimated roll count. We reply with current authorized SKUs, official optical test data (including test wavebands), and wholesale pricing.",
    ],
    showSpecs: true,
    links: [
      { href: "/blog/window-tint-vlt-tser-irr/", label: "VLT, TSER & IRR guide" },
      { href: "/products/window-tint/photochromic/", label: "Photochromic" },
      { href: "/contact/?intent=sample", label: "Sample request" },
    ],
  },
  photochromic: {
    path: "/products/window-tint/photochromic/",
    eyebrow: "Photochromic",
    title: "Photochromic Window & Sunroof Tint Wholesale",
    description:
      "Wholesale photochromic car roof, panoramic sunroof, and cabin window tint for automotive shops. Request official UV transition data, TDS, and samples.",
    lede: "Photochromic automotive window and panoramic sunroof tint adapts its shade under UV sunlight—giving shops a high-value specialty glass option for EV glass roofs and cabin windows.",
    shot: "yu7Dusk",
    crumbs: [home, { href: "/products/window-tint/", label: "Window tint" }, { label: "Photochromic" }],
    paragraphs: [
      "Demand for photochromic car roof and sunroof tint has grown rapidly alongside large panoramic glass roofs on EVs and SUVs. Under UV exposure, the film shifts from a lighter interior-friendly shade to a darker glare-reducing tint, then lightens again in low-UV or nighttime conditions.",
      "Because photochromic film behavior depends heavily on glass construction, factory UV coatings, and regional climate, trade buyers should confirm recommended glass positions (panoramic sunroof, side glass, or windshield), official light/dark VLT range, TSER/IRR test conditions, and service-life warranty directly from the brand's data sheet.",
      "PanPan Auto supplies specialty photochromic tint within our authorized multi-brand trade assortment. Submit your destination market, target glass applications, and sample or roll volume to receive current availability and official specifications.",
    ],
    table: {
      heading: "Photochromic tint vs. nano-ceramic tint for sunroof & cabin glass",
      intro: "Qualitative positioning for automotive tint shops. Confirm exact VLT range, IRR waveband, glass thermal suitability, and warranty in writing on the official TDS.",
      headers: ["Evaluation factor", "Photochromic window / sunroof tint", "Fixed-VLT nano-ceramic tint"],
      rows: [
        ["Shade behavior", "Dynamically darkens in UV sunlight and lightens at night or indoors", "Fixed VLT shade regardless of outdoor UV intensity"],
        ["Common shop application", "Panoramic glass roofs, sunroofs, and specialty daylight-to-night upgrades", "Full-vehicle side, rear, and windshield heat-rejection packages"],
        ["Key technical check", "Light-to-dark VLT range, activation speed, glass UV compatibility, service life", "VLT steps, TSER, IRR waveband, and clarity / low haze"],
        ["Inventory strategy", "Specialty upsell stocked alongside core ceramic lines or ordered by project", "Core daily-moving shelf stock across multiple VLT levels"],
      ],
    },
    showSpecs: true,
    faqs: [
      {
        question: "Can photochromic tint be installed on panoramic sunroofs and car roof glass?",
        answer:
          "Panoramic roofs and sunroofs are one of the most common applications for photochromic automotive film. However, installers should verify the specific SKU's glass-compatibility and thermal-absorption guidance on the brand TDS—especially for factory-tinted or laminated EV roof glass.",
      },
      {
        question: "Does factory UV-blocking glass affect how photochromic film darkens?",
        answer:
          "Yes. Because photochromic film responds primarily to UV wavelengths, glass with heavy factory UV filtering can limit activation if installed on the interior side. Always test a sample on the target vehicle glass before quoting.",
      },
      {
        question: "What specs should distributors request before ordering photochromic tint wholesale?",
        answer:
          "Ask for the official light-state and dark-state VLT range, TSER and IRR figures with test wavebands, recommended glass positions, roll width and length, and written service-life or warranty terms.",
      },
      {
        question: "How can I request a photochromic sunroof tint sample or wholesale quote?",
        answer:
          "Submit your company name, country, target glass applications (sunroof or cabin windows), and estimated roll count via our inquiry form. We reply with current authorized availability, sample terms, and shipping options.",
      },
    ],
    links: [
      { href: "/blog/photochromic-sunroof-window-tint-wholesale-guide/", label: "Photochromic sunroof wholesale guide" },
      { href: "/products/window-tint/nano-ceramic/", label: "Nano-ceramic tint" },
      { href: "/blog/window-tint-vlt-tser-irr/", label: "VLT, TSER & IRR guide" },
      { href: "/contact/?intent=sample", label: "Sample request" },
    ],
  },
  wholesale: {
    path: "/wholesale/",
    eyebrow: "Wholesale",
    title: "Wholesale and dealer partnership",
    description:
      "Wholesale policy outline for PanPan Auto: how shops and distributors request quotes, samples, MOQ tiers, and shipping lanes for PPF and tint.",
    lede: "One structured B2B channel for tint shops, restyling studios, and regional distributors. Share your series, volume, and destination for written terms.",
    shot: "n70",
    crumbs: [home, { label: "Wholesale" }],
    paragraphs: [
      "PanPan Auto operates strictly as a B2B wholesale supplier for installation shops and regional distributors—not a retail checkout. Quotes are prepared around your company profile, target film series, roll dimensions, and delivery destination.",
      "Minimum order quantities, sample charges and freight credits, Incoterms, and lead times depend on the ordered brand and destination lane and are confirmed in writing with your quote. Installer training, cut-film software access, and territory terms follow brand authorization and partnership tier.",
      "If you are exploring regional distribution rather than shop replenishment, review the dealer application outline and submit your company details through the same inquiry form.",
    ],
    showSpecs: true,
    links: [
      { href: "/dealers/apply/", label: "Dealer application" },
      { href: "/blog/wholesale-ppf-quote-checklist/", label: "Wholesale quote checklist" },
      { href: "/blog/ppf-wholesale-landed-cost/", label: "Landed cost comparison guide" },
      { href: "/contact/?intent=wholesale", label: "Wholesale inquiry" },
      { href: "/about/", label: "Authorization identity" },
    ],
  },
  about: {
    path: "/about/",
    eyebrow: "About",
    title: "About PanPan Auto",
    description:
      "PanPan Auto is an authorized multi-brand dealer and distributor for ISF, NKODA, and NANOLINK auto film, operated by PanPanTech. Not the factory.",
    lede: "PanPan Auto (panpanauto.com) is the B2B automotive film channel operated by PanPanTech for authorized multi-brand wholesale distribution.",
    shot: "n90",
    crumbs: [home, { label: "About" }],
    paragraphs: [
      "We operate as an authorized multi-brand dealer and distributor representing ISF, NKODA, and NANOLINK auto film, with ISF as our featured paint-protection line. Exact territory scope and authorized SKU lists follow written brand documentation.",
      `Our team handles wholesale quotes, sample coordination, and regional dealer discussions for overseas shops and distributors. Direct phone and WhatsApp: ${site.phoneDisplay}. Sales email: ${site.email}.`,
      "We are transparent about our channel role: PanPan Auto is not the ISF, NKODA, or NANOLINK factory website. We do not fabricate rankings, thickness numbers, warranty years, or delivery promises—every technical specification and commercial term is confirmed in writing on your quote.",
    ],
    links: [
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nkoda/", label: "NKODA film dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/wholesale/", label: "Wholesale policy" },
      { href: "/contact/", label: "Contact" },
    ],
  },
  dealers: {
    path: "/dealers/apply/",
    eyebrow: "Dealers",
    title: "Dealer application",
    description:
      "Regional dealer and distributor onboarding outline for PanPan Auto. Apply to distribute ISF, NKODA, or NANOLINK auto film in your market.",
    lede: "Regional distributors can review our qualification scope below and start the conversation with company and territory details on the inquiry form.",
    shot: "yu7Street",
    crumbs: [home, { href: "/wholesale/", label: "Wholesale" }, { label: "Dealer application" }],
    paragraphs: [
      "To evaluate a regional dealership efficiently, include your legal company name, the market or territory you currently serve, your target film categories (PPF, window tint, or both), and how you support local installation shops.",
      "Territory scope, exclusivity eligibility, installer training, and cut-film software options depend on brand authorization and cooperation level. All commercial terms and official payment accounts are confirmed in writing after samples and scope are aligned.",
    ],
    links: [
      { href: "/contact/?intent=dealer", label: "Start a dealer inquiry" },
      { href: "/brands/isf/", label: "ISF dealer info" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer info" },
      { href: "/wholesale/", label: "Wholesale policy" },
      { href: "/about/", label: "Who we are" },
    ],
  },
  solutions: {
    path: "/solutions/",
    eyebrow: "Solutions",
    title: "Supply programs for tint and restyling shops",
    description:
      "Starter stock, full-vehicle PPF, and tint-plus-PPF wholesale supply programs for automotive shops. Configured per order by PanPan Auto.",
    lede: "Structure your wholesale purchase around real bay jobs instead of one-off roll orders. We configure SKU combinations around your shop profile.",
    shot: "n90",
    crumbs: [home, { label: "Shop programs" }],
    paragraphs: [
      "Starter assortment: combine a core clear gloss PPF roll, a primary nano-ceramic window-tint VLT line, and essential install supply guidance—tailored to new or expanding bays testing the assortment.",
      "Full-vehicle PPF projects: match clear, matte, or color PPF roll quantities to full-body, front-clip, or high-impact panel demand, with roll consumption reviewed per vehicle mix.",
      "Tint plus PPF bundling: pair paint protection and cabin heat rejection under one supply channel so shops can grow average ticket size and simplify repeat replenishment.",
    ],
    links: [
      { href: "/contact/?intent=starter", label: "Starter inquiry" },
      { href: "/contact/?intent=full-body", label: "Full-vehicle inquiry" },
      { href: "/products/ppf/", label: "PPF series" },
      { href: "/products/window-tint/", label: "Window tint" },
      { href: "/installations/", label: "Shop installations" },
    ],
  },
  blog: {
    path: "/blog/",
    eyebrow: "Guides",
    title: "Selection and installation notes",
    description:
      "PanPan Auto buyer guides for PPF and window tint: wholesale quotes, landed cost, sample evaluation, VLT/TSER/IRR, and TPU PPF basics.",
    lede: "Practical B2B guides for installation shops and distributors buying paint protection film and automotive window tint wholesale.",
    shot: "yu7Mountain",
    crumbs: [home, { label: "Guides" }],
    paragraphs: [
      "Every guide below is written for working tint shops, detailing studios, and regional buyers: how to request and compare wholesale PPF quotes, evaluate samples in the bay, read window-tint optical reports, and separate TPU PPF from vinyl wrap.",
    ],
    links: [
      { href: "/blog/what-is-tpu-ppf/", label: "What is TPU PPF" },
      { href: "/blog/ppf-vs-vinyl-wrap/", label: "Color PPF vs vinyl wrap" },
      { href: "/products/ppf/", label: "PPF pillar" },
      { href: "/products/window-tint/", label: "Window tint pillar" },
    ],
  },
  tpuGuide: {
    path: "/blog/what-is-tpu-ppf/",
    eyebrow: "Guide",
    title: "What Is TPU PPF? Film Comparison & Shop Buyer Guide",
    description:
      "TPU PPF is thermoplastic polyurethane paint protection film. Compare TPU vs TPH, PVC, and ceramic coating, plus the wholesale TDS checklist for shops.",
    lede: "TPU PPF is paint protection film made from thermoplastic polyurethane: an elastic, clear or colored layer bonded over automotive paint to absorb stone chips, light scratches, and road abrasion. Because TPU stretches around curves and recovers its shape, professional detailing shops stock it instead of stiff PVC or TPH films.",
    shot: "su7Coast",
    crumbs: [home, { href: "/blog/", label: "Guides" }, { label: "What is TPU PPF" }],
    paragraphs: [
      "Quick answer for shops and buyers: TPU refers to the base film polymer, not a brand name or liquid coating. A standard TPU PPF roll combines three functional layers—a pressure-sensitive adhesive, an elastic TPU core, and a protective surface top coat. The top coat controls gloss or matte appearance, stain resistance, and heat-activated swirl recovery (often marketed as self-healing). Always verify self-healing claims on the official data sheet for the exact SKU.",
      "Why the base polymer matters in the bay: PVC paint films cost less per roll but are stiffer, harder to stretch over complex bumpers, and prone to yellowing and cracking outdoors. TPH is a modified PVC hybrid positioned in the middle; it still lacks true polyurethane elasticity and long-term recovery. Ceramic coating is a separate category altogether—a thin liquid layer for gloss and wash ease that cannot absorb highway gravel impacts.",
      "What to ask a wholesale supplier before stocking TPU PPF: confirm the base polymer in writing (true TPU, not TPH), request total thickness and measurement method, verify top-coat type and finish, check roll width and length, and review written warranty exclusions for your climate. Official data sheets and warranty terms for the ISF, NKODA, and NANOLINK lines PanPan Auto supplies are provided per quote.",
      "PanPan Auto wholesales TPU paint protection film to installation shops and regional distributors as an authorized multi-brand dealer, not as the factory. Share your target finish, roll size, quantity, and delivery city to request samples or a comparable quote.",
    ],
    table: {
      heading: "TPU PPF vs. TPH, PVC, and ceramic coating",
      intro: "Qualitative material comparison for shop proposals and supplier screening. Exact thickness, top-coat performance, and warranty years must be verified on each product's written TDS.",
      headers: ["Comparison factor", "TPU PPF", "TPH film (PVC hybrid)", "PVC film", "Ceramic coating"],
      rows: [
        ["Base chemistry", "Thermoplastic polyurethane (elastic polymer)", "Modified PVC hybrid", "Polyvinyl chloride", "Liquid SiO2 / polymer coating"],
        ["Stone-chip protection", "High — engineered to absorb gravel & road impact", "Moderate to low depending on formulation", "Low — rigid surface chips or cracks easily", "None — thin chemical layer only"],
        ["Stretch & conformability", "High elasticity with clean recovery on curves", "Lower stretch and weaker recovery than TPU", "Stiff; prone to lifting on tight recesses", "Not a film; liquid application"],
        ["Outdoor aging & yellowing", "Strongest UV and weather stability among film tiers", "Faster yellowing and hardening than true TPU", "Highest risk of yellowing and brittle removal", "Chemical wear over time; no film yellowing"],
        ["Typical shop positioning", "Core professional paint-protection line", "Budget short-term entry alternative", "Economy coverage or graphic/vinyl roles", "Gloss & wash-ease add-on (often over PPF)"],
      ],
    },
    faqs: [
      {
        question: "What does TPU stand for in paint protection film?",
        answer:
          "TPU stands for thermoplastic polyurethane—an elastic, impact-absorbing polymer used as the base layer of modern automotive paint protection film to defend factory paint against stone chips, scratches, and road debris.",
      },
      {
        question: "How can a shop tell the difference between true TPU PPF and TPH?",
        answer:
          "Start by requiring the supplier to state TPU (not TPH or PVC) on the written technical data sheet, then test a physical sample in the bay for smooth elongation, elastic snap-back recovery, optical clarity, and adhesive cleanliness during repositioning.",
      },
      {
        question: "Does TPU PPF replace ceramic coating?",
        answer:
          "No, they serve different roles. TPU PPF provides physical impact protection against stone chips and abrasion, while ceramic coating adds chemical stain resistance and easier washing. Many shops install TPU PPF on high-impact areas and apply ceramic coating on top or across remaining panels.",
      },
      {
        question: "What specs should I check before ordering TPU PPF wholesale?",
        answer:
          "Confirm the base substrate (TPU), total thickness and test standard, top-coat finish (gloss, matte, or color), roll width and length, batch consistency, installation guidance, and the brand's written warranty terms for your market.",
      },
    ],
    links: [
      { href: "/products/ppf/tpu/", label: "TPU PPF series" },
      { href: "/blog/clear-gloss-tpu-ppf-wholesale-buying-guide/", label: "Clear gloss TPU sourcing guide" },
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/blog/wholesale-ppf-quote-checklist/", label: "Wholesale quote checklist" },
      { href: "/contact/?intent=wholesale", label: "Request a quote" },
    ],
  },
  vinylGuide: {
    path: "/blog/ppf-vs-vinyl-wrap/",
    eyebrow: "Guide",
    title: "Color PPF vs. Vinyl Wrap: Shop Buyer Guide",
    description:
      "Compare color TPU PPF and vinyl color-change wrap by base material, paint protection, finish options, and quoting workflow for automotive restyling shops.",
    lede: "Color PPF is a polyurethane paint protection film designed to absorb stone chips and road abrasion while changing vehicle color. Vinyl wrap is a thinner PVC color-change film focused on styling variety and lower material cost rather than impact protection. Shops should quote them as distinct product tiers.",
    shot: "yu7Street",
    crumbs: [home, { href: "/blog/", label: "Guides" }, { label: "Color PPF vs vinyl wrap" }],
    paragraphs: [
      "When a customer asks for a color change, separating vinyl wrap from color PPF protects both your bay schedule and your warranty exposure. Vinyl wrap is built primarily for visual transformation across wide color and texture libraries. Color PPF uses a TPU protective structure so customers who want a color change do not have to give up stone-chip resistance.",
      "How shops position both lines: offer vinyl wrap when the brief is short-to-medium-term styling, commercial graphics, or specialty textures where rock-chip protection is not required. Recommend color PPF when the owner drives highway miles, owns a high-value finish, or explicitly asks for protective thickness plus color in one installation.",
      "What to verify before quoting color PPF wholesale: confirm in writing that the base layer is TPU (not PVC or TPH), check roll dimensions and batch-to-batch color consistency, ask for sample swatches to inspect under bay lighting, and review the brand's written warranty exclusions. Never carry over warranty years or care claims from a vinyl catalog onto a color PPF quote.",
      "PanPan Auto supplies authorized color PPF lines alongside clear and matte PPF as a multi-brand wholesale dealer (ISF, NKODA, NANOLINK). Share your target finishes and roll volume to confirm current authorized SKUs and sample availability.",
    ],
    table: {
      heading: "Color PPF vs. vinyl wrap at a glance",
      intro: "Qualitative comparison for shop proposals. Always confirm exact thickness, installation method, and warranty years on each brand's written data sheet.",
      headers: ["Comparison factor", "Color PPF (TPU-based)", "Vinyl color-change wrap (PVC-based)"],
      rows: [
        ["Primary purpose", "Impact & scratch protection plus color change", "Visual restyling, color variety, and graphics"],
        ["Typical base material", "Thermoplastic polyurethane (TPU) with protective top coat", "Cast or calendered polyvinyl chloride (PVC)"],
        ["Stone-chip resistance", "Designed for highway stone-chip and abrasion defense", "Minimal impact defense; mainly light surface coverage"],
        ["Color & texture range", "Focused gloss, satin, metallic, and specialty paint-like tones", "Broadest catalog including chrome, textured, and custom prints"],
        ["Installation workflow", "Usually wet-apply or specialized PPF workflow depending on SKU", "Dry-apply with air-release channels"],
        ["Best-fit customer job", "Owners wanting long-term paint defense with a color upgrade", "Style-focused restyling, leased cars, or budget color changes"],
      ],
    },
    faqs: [
      {
        question: "Can color PPF replace both clear PPF and vinyl wrap in one installation?",
        answer:
          "Yes, when a customer wants stone-chip protection and a color change simultaneously, color PPF serves both roles in a single layer—provided the shop confirms the SKU is true TPU PPF and verifies the color swatch before ordering.",
      },
      {
        question: "Should a detailing shop stock color PPF rolls or order per vehicle?",
        answer:
          "Most shops keep fast-moving clear gloss or matte PPF rolls in regular stock while ordering specialty color PPF rolls per confirmed customer deposit, keeping sample books on hand to close the sale first.",
      },
      {
        question: "What documents should I ask a wholesale supplier for before quoting color PPF?",
        answer:
          "Request the written technical data sheet confirming TPU construction, roll width and length, installation guidance (wet vs. dry), batch matching notes, and the brand's official warranty terms for that SKU.",
      },
    ],
    links: [
      { href: "/products/ppf/color/", label: "Color PPF series" },
      { href: "/blog/what-is-tpu-ppf/", label: "What is TPU PPF" },
      { href: "/blog/clear-gloss-vs-matte-ppf/", label: "Clear gloss vs matte PPF" },
      { href: "/contact/?intent=sample", label: "Request color PPF samples" },
    ],
  },
  isf: {
    path: "/brands/isf/",
    eyebrow: "ISF Authorized Dealer",
    title: "ISF PPF Wholesale & Authorized Dealer",
    description:
      "PanPan Auto is an authorized dealer for ISF paint protection film. Wholesale clear, matte, color, and TPU PPF rolls and samples for shops and distributors.",
    lede: "PanPan Auto is an authorized multi-brand dealer with ISF as our featured paint protection film line. Installation shops and regional distributors can source ISF PPF wholesale, request evaluation samples, and discuss dealer supply directly through our trade team.",
    shot: "su7Coast",
    crumbs: [home, { href: "/products/", label: "Film" }, { label: "ISF PPF" }],
    paragraphs: [
      "Who this page is for: automotive tint shops, detailing studios, and regional film distributors looking for a verified wholesale channel for ISF paint protection film. PanPan Auto operates as an authorized B2B dealer and distributor—we are not the ISF factory website and do not run retail installation bays.",
      "What ISF categories you can inquire about: clear gloss PPF, matte / satin PPF, color PPF, and TPU paint protection film series covered by our current written authorization. Exact series names, thickness specifications, roll sizes, and warranty documents are shared directly from official brand documentation upon quote.",
      "How to start an ISF wholesale order: submit your company name, country, city, preferred PPF finishes, estimated first-order or monthly roll volume, and whether you want evaluation samples first. We reply with available SKUs, MOQ tiers, and shipping lane options.",
    ],
    faqs: [
      {
        question: "Is PanPan Auto the official ISF factory?",
        answer:
          "No. PanPan Auto (operated by PanPanTech) is an authorized multi-brand dealer and distributor representing ISF alongside NKODA and NANOLINK. We handle B2B wholesale quotes, samples, and trade fulfillment rather than factory manufacturing.",
      },
      {
        question: "Can overseas tint and detailing shops order ISF PPF samples before a bulk order?",
        answer:
          "Yes. Trade buyers can request evaluation samples through our inquiry form. Sample availability, fees, freight terms, and whether sample charges credit toward a bulk order are confirmed in our quote reply.",
      },
      {
        question: "How do I get official ISF PPF specifications, MOQ, and warranty terms?",
        answer:
          "Send your company details, destination market, and target film finishes (clear, matte, or color TPU PPF) via the wholesale inquiry form. We share the current authorized series sheet, official TDS, MOQ tiers, and shipping options in writing.",
      },
    ],
    links: [
      { href: "/contact/?intent=wholesale", label: "Request an ISF quote" },
      { href: "/contact/?intent=sample", label: "Request ISF samples" },
      { href: "/products/ppf/", label: "PPF series overview" },
      { href: "/brands/nkoda/", label: "NKODA film dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/dealers/apply/", label: "Dealer application" },
    ],
  },
  nkoda: {
    path: "/brands/nkoda/",
    eyebrow: "NKODA Authorized Dealer",
    title: "NKODA Auto Film & PPF Wholesale Dealer",
    description:
      "PanPan Auto is an authorized dealer for NKODA auto film. Request wholesale quotes, samples, and distributor terms for tint shops and regional dealers.",
    lede: "PanPan Auto distributes NKODA automotive film as an authorized multi-brand dealer. Shops and regional buyers can inquire about wholesale NKODA PPF and window-film supply, samples, and consolidated multi-brand orders.",
    shot: "yu7Aurora",
    crumbs: [home, { href: "/products/", label: "Film" }, { label: "NKODA" }],
    paragraphs: [
      "Who this page is for: installation shops, restyling studios, and regional automotive film traders evaluating NKODA alongside ISF and NANOLINK under one wholesale partner. PanPan Auto is an authorized dealer and distributor, not the NKODA factory.",
      "Why shops source through a multi-brand dealer: combining NKODA film with our broader PPF and window-tint assortment lets shops compare finishes, test samples before committing, and streamline international freight and replenishment.",
      "How to request NKODA pricing and data sheets: send your company name, destination country, film category (PPF or window tint), roll width needs, and estimated volume. Available NKODA series, technical data sheets, MOQ, and lead times are confirmed in writing per quote.",
    ],
    faqs: [
      {
        question: "Is PanPan Auto the NKODA manufacturer?",
        answer:
          "No. PanPan Auto is an authorized multi-brand dealer and distributor operated by PanPanTech. We supply NKODA alongside ISF and NANOLINK to B2B shops and regional dealers.",
      },
      {
        question: "Can I combine NKODA film with ISF or NANOLINK in one wholesale inquiry?",
        answer:
          "Yes. Because we operate as a multi-brand trade channel, you can request quotes or evaluation samples across NKODA, ISF, and NANOLINK in a single inquiry and compare options by landed cost and bay fit.",
      },
      {
        question: "What details are needed for an NKODA wholesale quote?",
        answer:
          "Include your company name, role, country and city, target product type (clear/matte/color PPF or window tint), roll count, and whether you need samples first.",
      },
    ],
    links: [
      { href: "/contact/?intent=wholesale", label: "Request an NKODA quote" },
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nanolink/", label: "NANOLINK dealer" },
      { href: "/products/window-tint/", label: "Window tint pillar" },
      { href: "/wholesale/", label: "Wholesale policy" },
    ],
  },
  nanolink: {
    path: "/brands/nanolink/",
    eyebrow: "NANOLINK Authorized Dealer",
    title: "NANOLINK PPF Dealer & Wholesale Supply",
    description:
      "Authorized NANOLINK auto film dealer for installation shops and distributors. Request wholesale NANOLINK PPF quotes, samples, and regional dealer info.",
    lede: "PanPan Auto is an authorized dealer and distributor of NANOLINK auto film. Installation shops and regional distributors can source NANOLINK paint protection film wholesale from us, request samples, and ask about carrying NANOLINK film in their local market.",
    shot: "yu7Street",
    crumbs: [home, { href: "/products/", label: "Film" }, { label: "NANOLINK" }],
    paragraphs: [
      "Who this page is for: tint and detailing shops looking for a NANOLINK PPF wholesale supplier, regional distributors comparing authorized NANOLINK dealers, and trade buyers sourcing NANOLINK film outside China. PanPan Auto sells B2B to businesses—we do not install film for vehicle owners and we are not the NANOLINK factory.",
      "Searching for a NANOLINK installer or dealer near you? PanPan Auto does not operate retail installation bays. Send your city via the contact form and we will let you know if we supply a trade partner in that area. Independent shops that want to stock and install NANOLINK film can apply through the same inquiry form.",
      "What we supply: NANOLINK paint protection film rolls within the series covered by our written authorization, alongside ISF and NKODA lines. Exact NANOLINK series names, finishes, roll dimensions, precut pattern or software support options, thickness data, and warranty terms are confirmed per quote from current brand documents.",
      "How to order: share your company name, country, delivery city, desired NANOLINK finish or category, roll size, and estimated quantity. Samples, MOQ tiers, lead time, and Incoterms are confirmed directly in our reply.",
    ],
    faqs: [
      {
        question: "Where can installation shops buy NANOLINK PPF wholesale?",
        answer:
          "Installation shops, restyling studios, and regional distributors can order NANOLINK paint protection film wholesale through PanPan Auto, an authorized multi-brand dealer operated by PanPanTech. Submit your company and city on our inquiry page to receive current series availability and quote terms.",
      },
      {
        question: "Does PanPan Auto offer NANOLINK precut PPF kits or bulk rolls?",
        answer:
          "Our primary supply is wholesale film rolls for professional shops and distributors. Whether precut PPF kits or cut-pattern software support are available for your market depends on the specific NANOLINK series and partnership level—mention precut needs in your inquiry so we can confirm current options.",
      },
      {
        question: "How can my shop become a NANOLINK dealer or authorized installer?",
        answer:
          "Use our wholesale inquiry form with the dealer intent and include your legal company name, city, shop or distribution profile, and expected volume. We review territory coverage and explain the available onboarding path.",
      },
      {
        question: "Can I test a NANOLINK PPF sample before placing a bulk order?",
        answer:
          "Yes. Trade buyers can request NANOLINK evaluation samples before committing to a bulk shipment. Sample pricing, shipping lanes, and any order credit terms are confirmed in writing when we reply.",
      },
    ],
    links: [
      { href: "/contact/?intent=wholesale", label: "Request a NANOLINK quote" },
      { href: "/contact/?intent=sample", label: "Request NANOLINK samples" },
      { href: "/dealers/apply/", label: "Dealer application" },
      { href: "/brands/isf/", label: "ISF PPF dealer" },
      { href: "/brands/nkoda/", label: "NKODA film dealer" },
      { href: "/products/ppf/", label: "PPF series" },
    ],
  },
} as const satisfies Record<string, Doc>;

export type DocKey = keyof typeof docs;
