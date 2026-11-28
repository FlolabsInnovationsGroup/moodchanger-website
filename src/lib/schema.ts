import { footerNav } from "./nav";
import { site } from "./site";

/** Absolute URL for a route path, matching the canonical and sitemap form. */
export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

const ORG_ID = absoluteUrl("/#organization");
const WEBSITE_ID = absoluteUrl("/#website");

/** Organization + WebSite entities, rendered once from the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name: site.name,
        url: absoluteUrl("/"),
        logo: {
          "@type": "ImageObject",
          url: absoluteUrl("/apple-icon"),
          width: 180,
          height: 180,
        },
        description: site.description,
        slogan: site.tagline,
        email: site.email,
        contactPoint: {
          "@type": "ContactPoint",
          email: site.email,
          contactType: "sales",
        },
        // the social profiles are FloLabs-branded, so they describe the parent
        parentOrganization: {
          "@type": "Organization",
          name: site.parent,
          url: site.parentUrl,
          sameAs: Object.values(site.social),
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: absoluteUrl("/"),
        name: site.name,
        description: site.description,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-US",
      },
    ],
  };
}

/**
 * WebPage (plus a BreadcrumbList off the home page, and an optional ItemList of
 * the products a showcase page presents) for one route. Takes the same
 * title/description strings as the route's metadata so the two cannot drift.
 */
export function pageGraph({
  title,
  description,
  path,
  items,
}: {
  title: string;
  description: string;
  path: string;
  items?: { id: string; name: string }[];
}) {
  const url = absoluteUrl(path);
  const pageId = `${url}#webpage`;
  const label = footerNav.find((n) => n.href === path)?.label ?? title;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebPage",
      "@id": pageId,
      url,
      name: title,
      description,
      inLanguage: "en-US",
      isPartOf: { "@id": WEBSITE_ID },
      about: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      ...(path !== "/" && { breadcrumb: { "@id": `${url}#breadcrumb` } }),
    },
  ];

  if (path !== "/") {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: label, item: url },
      ],
    });
  }

  if (items?.length) {
    graph.push({
      "@type": "ItemList",
      "@id": `${url}#items`,
      name: label,
      numberOfItems: items.length,
      itemListElement: items.map((item, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: item.name,
        url: `${url}#${item.id}`,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": graph };
}
