// Structured data (JSON-LD) builders for the n-uf home sites: the use-case pages, the blog and their index pages.
// The Organization node is the same one every n-uf site uses (id https://n-uf.com/#org); the app node is the
// SoftwareApplication on the home page (id #app). This file imports no Astro module and no site file: the site's own
// address comes in as an argument.

const ctx = "https://schema.org";

/** A reference to the shared n-uf Organization node. */
export const orgRef = { "@id": "https://n-uf.com/#org" };
/** The full Organization node; include it once on every page that refers to orgRef. */
export const orgNode = {
  "@context": ctx,
  "@type": "Organization",
  "@id": "https://n-uf.com/#org",
  name: "n-uf",
  url: "https://n-uf.com",
  sameAs: ["https://github.com/n-uf"],
};

const day = (/** @type {Date} */ d) => d.toISOString().slice(0, 10);

/**
 * @typedef {{ name: string, path: string }} Crumb
 * @typedef {{ path: string, name: string, description: string, type?: "WebPage" | "CollectionPage", published?: Date, updated?: Date }} PageInfo
 * @typedef {{ path: string, headline: string, description: string, published: Date, updated: Date, image?: string }} ArticleInfo
 */

/**
 * Binds a site's address to the builders.
 * @param {object} options
 * @param {string} options.site the site's origin, e.g. "https://cl-quick.n-uf.com" (no trailing slash)
 * @param {string} [options.shareImage] the path of the site's share image, the article fallback (default "/og.png")
 */
export function makeJsonLd({ site, shareImage = "/og.png" }) {
  /** A reference to the home page's SoftwareApplication node. */
  const appRef = { "@id": `${site}/#app` };

  /** "/use-cases/x/" -> "https://cl-quick.n-uf.com/use-cases/x/" */
  const abs = (/** @type {string} */ path) => new URL(path, site).href;

  /** @param {Crumb[]} items */
  function breadcrumbs(items) {
    return {
      "@context": ctx,
      "@type": "BreadcrumbList",
      itemListElement: items.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: abs(c.path) })),
    };
  }

  /** @param {{ q: string, a: string }[]} faq */
  function faqPage(faq) {
    return {
      "@context": ctx,
      "@type": "FAQPage",
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    };
  }

  /** @param {PageInfo} page */
  function webPage({ path, name, description, type = "WebPage", published, updated }) {
    return {
      "@context": ctx,
      "@type": type,
      "@id": `${abs(path)}#webpage`,
      url: abs(path),
      name,
      description,
      inLanguage: "en",
      ...(published && { datePublished: day(published) }),
      ...(updated && { dateModified: day(updated) }),
      about: appRef,
      author: orgRef,
      publisher: orgRef,
    };
  }

  /** @param {ArticleInfo} article */
  function article({ path, headline, description, published, updated, image }) {
    return {
      "@context": ctx,
      "@type": "Article",
      "@id": `${abs(path)}#article`,
      headline,
      description,
      // the article's first image, else the site's share image (Google prefers articles with an image)
      image: abs(image ?? shareImage),
      datePublished: day(published),
      dateModified: day(updated),
      inLanguage: "en",
      author: orgRef,
      publisher: orgRef,
      about: appRef,
      mainEntityOfPage: abs(path),
    };
  }

  return { appRef, abs, breadcrumbs, faqPage, webPage, article };
}
