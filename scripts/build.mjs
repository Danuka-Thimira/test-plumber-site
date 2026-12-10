import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const rootDir = process.cwd();
const baseUrl = "https://socplumbers.example";
const businessName = "SOC Plumbers";
const areaServed = "Nevada";

const read = (file) => readFileSync(join(rootDir, file), "utf8");
const write = (file, content) => {
  mkdirSync(dirname(join(rootDir, file)), { recursive: true });
  writeFileSync(join(rootDir, file), content);
};

const layout = read("src/layout.html");
const header = read("src/partials/header.html");
const footer = read("src/partials/footer.html");

const credits = JSON.parse(read("assets/img/credits.json")).photos;
const creditItem = (photo) =>
  `<li><a href="${photo.page}" rel="noopener">${photo.alt}</a> by ${photo.by}, ${photo.licence}, via ${photo.source}.</li>`;
const creditsList = credits.map(creditItem).join("\n      ");

const services = [
  {
    slug: "emergency-plumbing",
    name: "Emergency plumbing",
    nameHtml: "Emergency plumbing",
    h1: "Emergency plumbing in Nevada",
    lead: "Urgent plumbing help in Nevada.",
    overview: [
      "We handle burst pipes, overflowing toilets, and shut-off valves that won't close. First we help you stop the water. Then we find the cause and fix it. If it can wait until morning, we'll tell you."
    ],
    when: "Call now. If water is running, shut it off first if you can. For a gas smell, leave the building and call 911 or your gas utility.",
    title: "Emergency Plumber in Nevada | SOC Plumbers",
    description: "Request emergency plumbing service in Nevada from SOC Plumbers for urgent leaks, burst pipes, and blocked drains.",
    photo: "photo-f198938023.webp",
    photoSrcset: "assets/img/photo-f198938023-500.webp 500w, assets/img/photo-f198938023-960.webp 960w, assets/img/photo-f198938023.webp 1280w",
    photoWidth: 1280,
    photoHeight: 1910,
    photoAlt: "Brass shutoff valves and supply pipes in a utility room",
    photoSubject: "plumbing valves",
    overviewPhoto: "photo-f8267150.webp",
    overviewSrcset: "assets/img/photo-f8267150-500.webp 500w, assets/img/photo-f8267150-960.webp 960w, assets/img/photo-f8267150.webp 1280w",
    overviewWidth: 1280,
    overviewHeight: 962,
    overviewAlt: "A drain cleaning machine beside an open floor drain",
    overviewSubject: "drain cleaning equipment"
  },
  {
    slug: "leak-detection-repair",
    name: "Leak detection & repair",
    nameHtml: "Leak detection &amp; repair",
    h1: "Leak detection and repair in Nevada",
    lead: "Find and fix leaks before they cause more damage.",
    overview: [
      "We find where the water is coming from, even behind a wall or under a slab. Then we repair the pipe and check for other leaks.",
      "You get the cause, the fix, and a price before we open anything up."
    ],
    when: "When you see a stain, hear water running, or get a bill that jumped. Small leaks don't fix themselves.",
    title: "Leak Detection & Repair in Nevada | SOC Plumbers",
    description: "SOC Plumbers provides leak detection and repair in Nevada for leaking pipes, fixtures, and hidden water damage.",
    photo: "photo-f160020488.webp",
    photoSrcset: "assets/img/photo-f160020488-500.webp 500w, assets/img/photo-f160020488-960.webp 960w, assets/img/photo-f160020488.webp 1280w",
    photoWidth: 1280,
    photoHeight: 859,
    photoAlt: "PVC drain pipes connected beneath a sink",
    photoSubject: "under-sink plumbing",
    overviewPhoto: "photo-f198938023.webp",
    overviewSrcset: "assets/img/photo-f198938023-500.webp 500w, assets/img/photo-f198938023-960.webp 960w, assets/img/photo-f198938023.webp 1280w",
    overviewWidth: 1280,
    overviewHeight: 1910,
    overviewAlt: "Brass shutoff valves and supply pipes in a utility room",
    overviewSubject: "plumbing valves"
  },
  {
    slug: "drain-cleaning",
    name: "Drain cleaning",
    nameHtml: "Drain cleaning",
    h1: "Drain cleaning in Nevada",
    lead: "Clear slow and blocked drains in homes and businesses.",
    overview: [
      "We clear blockages in sinks, tubs, toilets, and main lines. A camera shows us what's going on when the cause isn't obvious.",
      "Then we tell you what caused it and how to keep it from coming back."
    ],
    when: "When a drain is slow, gurgles, or backs up more than once. Skip the chemical cleaners. They can damage the pipe.",
    title: "Drain Cleaning in Nevada | SOC Plumbers",
    description: "Book drain cleaning in Nevada with SOC Plumbers for slow sinks, blocked showers, and backed-up floor drains.",
    photo: "photo-f8267150.webp",
    photoSrcset: "assets/img/photo-f8267150-500.webp 500w, assets/img/photo-f8267150-960.webp 960w, assets/img/photo-f8267150.webp 1280w",
    photoWidth: 1280,
    photoHeight: 962,
    photoAlt: "A drain cleaning machine beside an open floor drain",
    photoSubject: "drain cleaning equipment",
    overviewPhoto: "photo-f160020488.webp",
    overviewSrcset: "assets/img/photo-f160020488-500.webp 500w, assets/img/photo-f160020488-960.webp 960w, assets/img/photo-f160020488.webp 1280w",
    overviewWidth: 1280,
    overviewHeight: 859,
    overviewAlt: "PVC drain pipes connected beneath a sink",
    overviewSubject: "under-sink plumbing"
  },
  {
    slug: "water-heater-repair-installation",
    name: "Water heater repair & installation",
    nameHtml: "Water heater repair &amp; installation",
    h1: "Water heater service in Nevada",
    lead: "Repair and installation for home water heaters.",
    overview: [
      "We repair and replace tank and tankless heaters. We check the pressure, connections, and venting.",
      "If it's time for a new one, we explain the options and install it to code."
    ],
    when: "When you run out of hot water, hear rumbling, or see water near the tank. If it's leaking, shut off the water and the power or gas if you can do it safely.",
    title: "Water Heater Repair & Installation in Nevada | SOC Plumbers",
    description: "SOC Plumbers repairs and installs water heaters in Nevada. Request service for no hot water, leaks, or a new unit.",
    photo: "photo-f197019690.webp",
    photoSrcset: "assets/img/photo-f197019690-500.webp 500w, assets/img/photo-f197019690-960.webp 960w, assets/img/photo-f197019690.webp 1280w",
    photoWidth: 1280,
    photoHeight: 1910,
    photoAlt: "A technician repairing the wiring on a water heater",
    photoSubject: "water heater repair",
    overviewPhoto: "photo-f194443098.webp",
    overviewSrcset: "assets/img/photo-f194443098-500.webp 500w, assets/img/photo-f194443098-960.webp 960w, assets/img/photo-f194443098-1280.webp 1280w, assets/img/photo-f194443098.webp 1920w",
    overviewWidth: 1920,
    overviewHeight: 2866,
    overviewAlt: "Hands tightening the supply line on a tank water heater",
    overviewSubject: "water heater service"
  },
  {
    slug: "bathroom-kitchen-plumbing",
    name: "Bathroom & kitchen plumbing",
    nameHtml: "Bathroom &amp; kitchen plumbing",
    h1: "Bathroom and kitchen plumbing in Nevada",
    lead: "Fixture repair, replacement, and plumbing for remodels.",
    overview: [
      "We fix faucets, toilets, sinks, disposals, and supply lines. We also swap fixtures and handle small remodel work.",
      "We protect the surfaces and clean up when we're done."
    ],
    when: "When a faucet drips, a toilet runs, or a fixture won't shut off. Also before a small remodel, so the plumbing is ready.",
    title: "Bathroom & Kitchen Plumbing in Nevada | SOC Plumbers",
    description: "SOC Plumbers handles bathroom and kitchen plumbing in Nevada, including fixtures, sinks, taps, and remodel work.",
    photo: "photo-f128510150.webp",
    photoSrcset: "assets/img/photo-f128510150-500.webp 500w, assets/img/photo-f128510150-960.webp 960w, assets/img/photo-f128510150.webp 1280w",
    photoWidth: 1280,
    photoHeight: 962,
    photoAlt: "A newly tiled bathroom wall behind a bath and shower fitting",
    photoSubject: "bathroom plumbing",
    overviewPhoto: "photo-f128081579-960.webp",
    overviewSrcset: "assets/img/photo-f128081579-500.webp 500w, assets/img/photo-f128081579-960.webp 960w",
    overviewWidth: 960,
    overviewHeight: 1280,
    overviewAlt: "A small renovated bathroom with a new sink and tiled walls",
    overviewSubject: "bathroom renovation"
  },
  {
    slug: "pipe-repair-repiping",
    name: "Pipe repair & repiping",
    nameHtml: "Pipe repair &amp; repiping",
    h1: "Pipe repair and repiping in Nevada",
    lead: "Repair damaged pipes or replace old pipework.",
    overview: [
      "We repair damaged sections and repipe when patching stops making sense. You'll know the route, the materials, and the downtime before we start.",
      "Then we pressure-test the system."
    ],
    when: "When you see corrosion, low pressure, or more than one leak. Get it checked before a wall or floor gets wet.",
    title: "Pipe Repair & Repiping in Nevada | SOC Plumbers",
    description: "SOC Plumbers provides pipe repair and repiping in Nevada for damaged, leaking, or aging water lines.",
    photo: "photo-f198938023.webp",
    photoSrcset: "assets/img/photo-f198938023-500.webp 500w, assets/img/photo-f198938023-960.webp 960w, assets/img/photo-f198938023.webp 1280w",
    photoWidth: 1280,
    photoHeight: 1910,
    photoAlt: "Brass shutoff valves and supply pipes in a utility room",
    photoSubject: "pipework",
    overviewPhoto: "photo-f160020488.webp",
    overviewSrcset: "assets/img/photo-f160020488-500.webp 500w, assets/img/photo-f160020488-960.webp 960w, assets/img/photo-f160020488.webp 1280w",
    overviewWidth: 1280,
    overviewHeight: 859,
    overviewAlt: "PVC drain pipes connected beneath a sink",
    overviewSubject: "pipe repair"
  }
];

const serviceBySlug = new Map(services.map((service) => [service.slug, service]));

const pages = [
  {
    out: "index.html",
    source: "src/pages/home.html",
    path: "/",
    root: "./",
    title: "SOC Plumbers | Plumbing Services in Nevada",
    description: "SOC Plumbers provides emergency plumbing, leak detection, drain cleaning, water heater service, bathroom and kitchen plumbing, and pipe repair in Nevada.",
    current: {},
    schema: "home",
    ogImage: "assets/img/photo-f194443098.webp",
    priority: "1.0"
  },
  {
    out: "services/index.html",
    source: "src/pages/services.html",
    path: "/services/",
    root: "../",
    title: "Plumbing Services in Nevada | SOC Plumbers",
    description: "View plumbing services from SOC Plumbers in Nevada: emergency plumbing, leaks, drains, water heaters, bathrooms, kitchens, and pipe repair.",
    current: { services: true },
    schema: "services",
    ogImage: "assets/img/photo-f198938023.webp",
    priority: "0.9"
  },
  ...services.map((service) => ({
    out: `services/${service.slug}/index.html`,
    source: "src/pages/service.html",
    path: `/services/${service.slug}/`,
    root: "../../",
    title: service.title,
    description: service.description,
    current: { services: true, emergency: service.slug === "emergency-plumbing" },
    schema: "service",
    service,
    ogImage: `assets/img/${service.photo}`,
    priority: "0.8"
  })),
  {
    out: "about/index.html",
    source: "src/pages/about.html",
    path: "/about/",
    root: "../",
    title: "About SOC Plumbers | Nevada Plumber",
    description: "Learn about SOC Plumbers, a plumbing service business serving Nevada.",
    current: { about: true },
    schema: "page",
    schemaType: "AboutPage",
    ogImage: "assets/img/photo-f128081579-960.webp",
    priority: "0.6"
  },
  {
    out: "contact/index.html",
    source: "src/pages/contact.html",
    path: "/contact/",
    root: "../",
    title: "Contact SOC Plumbers | Request Plumbing Service in Nevada",
    description: "Contact SOC Plumbers to request plumbing service in Nevada. Send a service request or email the business.",
    current: { contact: true },
    schema: "page",
    schemaType: "ContactPage",
    ogImage: "assets/img/photo-f112862792-500.webp",
    priority: "0.8"
  },
  {
    out: "thank-you/index.html",
    source: "src/pages/thank-you.html",
    path: "/thank-you/",
    root: "../",
    title: "Request Received | SOC Plumbers",
    description: "Your plumbing service request has been received by SOC Plumbers.",
    current: {},
    schema: "legal",
    robots: "noindex,follow",
    canonical: false,
    index: false
  },
  {
    out: "privacy/index.html",
    source: "src/pages/privacy.html",
    path: "/privacy/",
    root: "../",
    title: "Privacy Policy | SOC Plumbers",
    description: "Privacy policy for the SOC Plumbers website.",
    current: {},
    schema: "legal",
    priority: "0.3"
  },
  {
    out: "terms/index.html",
    source: "src/pages/terms.html",
    path: "/terms/",
    root: "../",
    title: "Terms | SOC Plumbers",
    description: "Website terms for SOC Plumbers.",
    current: {},
    schema: "legal",
    priority: "0.3"
  },
  {
    out: "credits/index.html",
    source: "src/pages/credits.html",
    path: "/credits/",
    root: "../",
    title: "Photo Credits | SOC Plumbers",
    description: "Photograph credits for the SOC Plumbers website.",
    current: {},
    schema: "legal",
    priority: "0.2"
  },
  {
    out: "404.html",
    source: "src/pages/404.html",
    path: "/404.html",
    root: "./",
    title: "Page Not Found | SOC Plumbers",
    description: "The page you are looking for could not be found.",
    current: {},
    schema: "legal",
    robots: "noindex,follow",
    canonical: false,
    index: false
  }
];

const businessSchema = {
  "@type": "Plumber",
  "@id": `${baseUrl}/#business`,
  name: businessName,
  url: `${baseUrl}/`,
  description: "Plumbing services in Nevada.",
  areaServed: { "@type": "State", name: areaServed }
};

const websiteSchema = {
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  url: `${baseUrl}/`,
  name: businessName,
  publisher: { "@id": `${baseUrl}/#business` }
};

function breadcrumbSchema(items) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${baseUrl}${item.path}`
    }))
  };
}

function schemaFor(page) {
  const graph = [];

  if (page.schema === "home") {
    graph.push(businessSchema, websiteSchema);
  } else if (page.schema === "service") {
    graph.push(businessSchema);
    graph.push({
      "@type": "Service",
      name: page.service.name,
      serviceType: page.service.name,
      url: `${baseUrl}${page.path}`,
      provider: { "@id": `${baseUrl}/#business` },
      areaServed: { "@type": "State", name: areaServed }
    });
    graph.push(
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" },
        { name: page.service.name, path: page.path }
      ])
    );
  } else if (page.schema === "services") {
    graph.push(businessSchema);
    graph.push({
      "@type": "CollectionPage",
      name: "Plumbing services in Nevada",
      url: `${baseUrl}${page.path}`,
      about: { "@id": `${baseUrl}/#business` }
    });
    graph.push(
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: "Services", path: "/services/" }
      ])
    );
  } else if (page.schema === "page") {
    graph.push(businessSchema);
    graph.push({
      "@type": page.schemaType,
      name: page.title,
      url: `${baseUrl}${page.path}`,
      about: { "@id": `${baseUrl}/#business` }
    });
    graph.push(
      breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: page.title.split(" | ")[0], path: page.path }
      ])
    );
  } else {
    graph.push({
      "@type": "WebPage",
      name: page.title,
      url: `${baseUrl}${page.path}`
    });
    if (page.path !== "/404.html") {
      graph.push(
        breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: page.title.split(" | ")[0], path: page.path }
        ])
      );
    }
  }

  return `<script type="application/ld+json">\n${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2)}\n</script>`;
}

function relatedCards(service, rootPrefix) {
  return services
    .filter((item) => item.slug !== service.slug)
    .slice(0, 3)
    .map(
      (item) => `<article class="card card--open span-4 service-card">
        <h3><a href="${rootPrefix}services/${item.slug}/">${item.nameHtml}</a></h3>
        <a class="card__link" href="${rootPrefix}services/${item.slug}/">View service <svg viewBox="0 0 12 12" aria-hidden="true"><path d="M1 6h8M4.5 2.5 8 6l-3.5 3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></a>
      </article>`
    )
    .join("\n");
}

function render(page, list = creditsList) {
  const content = read(page.source)
    .replaceAll("{{ROOT}}", page.root)
    .replaceAll("{{SERVICE_NAME}}", page.service?.nameHtml ?? "")
    .replaceAll("{{SERVICE_NAME_LOWER}}", page.service?.name.toLowerCase() ?? "")
    .replaceAll("{{SERVICE_H1}}", page.service?.h1 ?? "")
    .replaceAll("{{SERVICE_LEAD}}", page.service?.lead ?? "")
    .replaceAll("{{SERVICE_OVERVIEW}}", (page.service?.overview ?? []).map((para) => `<p>${para}</p>`).join("\n          "))
    .replaceAll("{{SERVICE_WHEN}}", page.service?.when ? `<p>${page.service.when}</p>` : "")
    .replaceAll("{{SERVICE_PHOTO}}", page.service?.photo ?? "")
    .replaceAll("{{SERVICE_SRCSET}}", (page.service?.photoSrcset ?? "").replaceAll("assets/img/", `${page.root}assets/img/`))
    .replaceAll("{{SERVICE_WIDTH}}", String(page.service?.photoWidth ?? ""))
    .replaceAll("{{SERVICE_HEIGHT}}", String(page.service?.photoHeight ?? ""))
    .replaceAll("{{SERVICE_ALT}}", page.service?.photoAlt ?? "")
    .replaceAll("{{SERVICE_SUBJECT}}", page.service?.photoSubject ?? "")
    .replaceAll("{{OVERVIEW_PHOTO}}", page.service?.overviewPhoto ?? "")
    .replaceAll("{{OVERVIEW_SRCSET}}", (page.service?.overviewSrcset ?? "").replaceAll("assets/img/", `${page.root}assets/img/`))
    .replaceAll("{{OVERVIEW_WIDTH}}", String(page.service?.overviewWidth ?? ""))
    .replaceAll("{{OVERVIEW_HEIGHT}}", String(page.service?.overviewHeight ?? ""))
    .replaceAll("{{OVERVIEW_ALT}}", page.service?.overviewAlt ?? "")
    .replaceAll("{{OVERVIEW_SUBJECT}}", page.service?.overviewSubject ?? "")
    .replaceAll("{{RELATED_CARDS}}", page.service ? relatedCards(page.service, page.root) : "")
    .replaceAll("{{CREDITS_LIST}}", list);

  const nav = header
    .replaceAll("{{ROOT}}", page.root)
    .replaceAll("{{CURRENT_SERVICES}}", page.current.services ? 'aria-current="page"' : "")
    .replaceAll("{{CURRENT_EMERGENCY}}", page.current.emergency ? 'aria-current="page"' : "")
    .replaceAll("{{CURRENT_ABOUT}}", page.current.about ? 'aria-current="page"' : "")
    .replaceAll("{{CURRENT_CONTACT}}", page.current.contact ? 'aria-current="page"' : "");

  const foot = footer.replaceAll("{{ROOT}}", page.root);
  const canonical = page.canonical === false ? "" : `<link rel="canonical" href="${baseUrl}${page.path}">`;
  const ogImage = `${baseUrl}/${page.ogImage ?? "assets/img/photo-f194443098.webp"}`;
  const robots = page.robots ?? "index,follow";

  const titleHtml = page.title.replaceAll("&", "&amp;");
  const descriptionHtml = page.description.replaceAll("&", "&amp;");

  return layout
    .replaceAll("{{TITLE}}", titleHtml)
    .replaceAll("{{DESCRIPTION}}", descriptionHtml)
    .replaceAll("{{ROBOTS}}", robots)
    .replaceAll("{{CANONICAL_TAG}}", canonical)
    .replaceAll("{{OG_URL}}", `${baseUrl}${page.path}`)
    .replaceAll("{{OG_IMAGE}}", ogImage)
    .replaceAll("{{SCHEMA}}", schemaFor(page))
    .replaceAll("{{HEADER}}", nav)
    .replaceAll("{{CONTENT}}", content)
    .replaceAll("{{FOOTER}}", foot)
    .replaceAll("{{ROOT}}", page.root);
}

const built = new Map(pages.map((page) => [page.out, render(page)]));

const usedPhotoIds = new Set();
for (const html of built.values()) {
  for (const match of html.matchAll(/photo-(f\d+)/g)) usedPhotoIds.add(match[1]);
}
const usedCreditsList = credits.filter((photo) => usedPhotoIds.has(photo.id)).map(creditItem).join("\n      ");

const creditsPage = pages.find((page) => page.out === "credits/index.html");
if (creditsPage) built.set(creditsPage.out, render(creditsPage, usedCreditsList));

for (const [file, html] of built) {
  write(file, html);
}

const sitemapPages = pages.filter((page) => page.index !== false);
const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapPages
  .map(
    (page) => `  <url>
    <loc>${baseUrl}${page.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${page.priority ?? "0.5"}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

const robots = `User-agent: *
Allow: /
Disallow: /thank-you/

Sitemap: ${baseUrl}/sitemap.xml
`;

write("sitemap.xml", sitemap);
write("robots.txt", robots);

console.log(`Built ${pages.length} pages, sitemap.xml, and robots.txt.`);
