/**
 * Careers data for /careers.
 *
 * Internships live in the shared FloLabs Strapi. The CMS sends no CORS
 * headers, so the list is fetched on the server (revalidated hourly), filtered
 * to the roles relevant to MoodChanger, and falls back to the bundled snapshot
 * below if the request fails, so the page never renders empty.
 *
 * Applying happens on the FloLabs hub detail page, which owns the application
 * flow; this site only links to it.
 */

const STRAPI_URL =
  "https://strapi-production-7ecb.up.railway.app/api/internships?pagination[pageSize]=100";

export const HUB_INTERNSHIPS_URL = "https://www.flolabs.international/internships";

export const applyUrl = (slug: string) => `${HUB_INTERNSHIPS_URL}/${slug}`;

export type CareerRole = {
  slug: string;
  title: string;
  summary: string;
  location: string;
  duration?: string;
};

/**
 * The roles this site shows, in display order, with a bundled snapshot used as
 * the fallback and as the source of each card's short summary.
 */
const roles: CareerRole[] = [
  {
    slug: "neuroscience-intern",
    title: "Neuroscience Intern",
    summary:
      "Analyze and interpret EEG data, help build neurofeedback protocols and run studies that validate our EEG headband.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "biomedical-engineering-intern",
    title: "Biomedical Engineering Intern",
    summary:
      "Improve EEG sensor signal acquisition, noise reduction and electrode design for our next-generation headband.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "animal-science-and-veterinary-research-intern",
    title: "Animal Science and Veterinary Research Intern",
    summary:
      "Combine veterinary research, animal behavior studies and AI-powered wearables to improve animal health and wellbeing.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "sport-science-intern",
    title: "Sport Science Intern",
    summary:
      "Analyze physiological and biomechanical data from wearable sensors to support performance, recovery and injury prevention.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "ui-ux-design-intern",
    title: "UI/UX Design Intern",
    summary:
      "Design intuitive interfaces through user research, wireframes, prototypes and usability testing.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "front-end-developer-intern",
    title: "Front-end Developer Intern",
    summary:
      "Build responsive, interactive UI components and keep our web experiences fast and consistent across browsers.",
    location: "Remote",
    duration: "3-6 months",
  },
  {
    slug: "product-development-intern",
    title: "Product Development Intern (AI & Robotics)",
    summary:
      "Turn market insight and user needs into product features for AI-driven solutions, working between developers and customers.",
    location: "Remote",
    duration: "3-6 months",
  },
];

type StrapiInternship = {
  slug?: string | null;
  title?: string | null;
  location?: string | null;
  duration?: string | null;
  internship_status?: string | null;
};

/** The MoodChanger roles, live from Strapi when reachable, else the snapshot. */
export async function getCareerRoles(): Promise<CareerRole[]> {
  try {
    const res = await fetch(STRAPI_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Strapi responded ${res.status}`);
    const json = (await res.json()) as { data?: StrapiInternship[] };
    if (!Array.isArray(json.data)) throw new Error("Unexpected Strapi response");

    const bySlug = new Map(
      json.data.filter((i) => i.slug).map((i) => [i.slug as string, i]),
    );

    return roles.flatMap((role) => {
      const live = bySlug.get(role.slug);
      // dropped from the CMS, or no longer taking applications
      if (!live) return [];
      if (live.internship_status && live.internship_status.toLowerCase() !== "open") return [];
      return [
        {
          ...role,
          title: live.title?.trim() || role.title,
          location: live.location?.trim() || role.location,
          duration: live.duration?.trim() || role.duration,
        },
      ];
    });
  } catch {
    return roles;
  }
}
