import fs from "node:fs";
const origin = (process.env.SITE_URL || "").replace(/\/$/, "");
const base = process.env.DEPLOY_BASE || "/";
const pages = {
  "": "Exceptional Catering. Extraordinary Experiences.",
  about: "About Us",
  services: "Our Catering Services",
  menus: "Menu Inspiration",
  packages: "Catering Packages",
  gallery: "Inspiration Gallery",
  quote: "Request a Quote",
  contact: "Contact Us",
  privacy: "Privacy Notice",
};
const descriptions = {
  "": "Exceptional food, elegant presentation and professional catering for your next occasion.",
  about:
    "Discover the mission, values and catering philosophy of EC Event Catering.",
  services:
    "Explore wedding, corporate, buffet, private party, special occasion and outdoor catering.",
  menus:
    "Explore illustrative menu ideas and discuss a personalised catering menu.",
  packages:
    "Discuss tailored catering proposals for intimate occasions, celebrations and corporate events.",
  gallery:
    "Explore stock inspiration for beautiful food, elegant tables and memorable occasions.",
  quote: "Share your event details and prepare a catering quotation enquiry.",
  contact:
    "Start a conversation with EC Event Catering about your next occasion.",
  privacy:
    "Understand how enquiry information and external services are used on this website.",
};
const template = fs.readFileSync("dist/index.html", "utf8");
for (const [path, title] of Object.entries(pages)) {
  let html = template
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${title} | EC Event Catering</title>`,
    )
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/,
      `<meta name="description" content="${descriptions[path]}"/>`,
    );
  const url = origin ? origin + base + path : "";
  const meta = `<meta property="og:type" content="website"/><meta property="og:site_name" content="EC Event Catering"/><meta property="og:title" content="${title} | EC Event Catering"/><meta property="og:description" content="${descriptions[path]}"/><meta property="og:image" content="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&amp;fit=crop&amp;w=1200&amp;q=85"/><meta name="twitter:card" content="summary_large_image"/>${url ? `<link rel="canonical" href="${url}"/><meta property="og:url" content="${url}"/>` : '<meta name="robots" content="noindex,follow"/>'}<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", name: "EC Event Catering", ...(origin ? { url: origin + base } : {}) })}</script>`;
  html = html
    .replace("</head>", meta + "</head>")
    .replace('href="/favicon.svg"', `href="${base}favicon.svg"`)
    .replace(
      'href="/manifest.webmanifest"',
      `href="${base}manifest.webmanifest"`,
    );
  const dir = path ? `dist/${path}` : "dist";
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(`${dir}/index.html`, html);
}
fs.copyFileSync("dist/index.html", "dist/404.html");
fs.writeFileSync(
  "dist/robots.txt",
  origin
    ? `User-agent: *\nAllow: /\nSitemap: ${origin}${base}sitemap.xml\n`
    : "User-agent: *\nDisallow: /\n",
);
fs.writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${
    origin
      ? Object.keys(pages)
          .map((p) => `<url><loc>${origin}${base}${p}</loc></url>`)
          .join("")
      : ""
  }</urlset>`,
);
console.log("Generated per-route metadata, sitemap, robots and 404 fallback.");
