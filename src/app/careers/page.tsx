import type { Metadata } from "next";
import "@/styles/careers.css";
import JsonLd from "@/components/site/JsonLd";
import { applyUrl, getCareerRoles, HUB_INTERNSHIPS_URL } from "@/lib/careers";
import { pageMetadata } from "@/lib/metadata";
import { pageGraph } from "@/lib/schema";
import { site } from "@/lib/site";

const seo = {
  title: `Careers — ${site.name}`,
  description:
    "Remote internships at MoodChanger.ai in neuroscience, biomedical engineering, animal science, sport science, design and product. Apply through FloLabs.",
  path: "/careers",
} as const;

export const metadata: Metadata = pageMetadata({
  ...seo,
  socialDescription:
    "Help build AI wellbeing insights from wearables and smart devices. Remote internships at MoodChanger.ai.",
});

// the internship list is re-fetched from the CMS at most once an hour
export const revalidate = 3600;

export default async function CareersPage() {
  const roles = await getCareerRoles();

  return (
    <>
      <JsonLd data={pageGraph(seo)} />
      <main>
        {/* ---------------------------------------------------------- HERO */}
        <section className="hero careers-hero">
          <div className="hero-media" data-parallax="0.16">
            {/* eslint-disable-next-line @next/next/no-img-element -- full-bleed decorative backdrop */}
            <img className="hero-video" src="/assets/home-hero.webp" alt="" />
          </div>

          <div className="hero-inner">
            <h1 className="reveal" data-delay="80">
              Careers at <span className="accent">MoodChanger.ai</span>
            </h1>
            <p className="lede reveal" data-delay="200">
              Help turn signals from wearables and smart devices into insights that improve mood,
              focus and recovery for people, athletes and pets. All roles are remote internships
              with {site.parent}.
            </p>
            <a className="hero-cta reveal" data-delay="280" href="#open-roles">
              View open roles
            </a>
          </div>
        </section>

        {/* ------------------------------------------------------- ROLES */}
        <section className="band paper" id="open-roles">
          <div className="wrap">
            <div className="section-head">
              <h2 className="reveal" data-delay="60">
                Open Internships
              </h2>
              <p className="sub reveal" data-delay="120">
                Roles across brain science, health hardware, animal wellbeing, sport science and the
                product itself. Each one opens on FloLabs International, where you can read the full
                description and apply.
              </p>
            </div>

            {roles.length > 0 ? (
              <ul className="careers-grid">
                {roles.map((role) => (
                  <li className="career-card" key={role.slug}>
                    <h3>{role.title}</h3>
                    <p className="career-summary">{role.summary}</p>
                    <ul className="career-meta" aria-label="Role details">
                      <li>{role.location}</li>
                      {role.duration && <li>{role.duration}</li>}
                    </ul>
                    <a
                      className="career-apply"
                      href={applyUrl(role.slug)}
                      aria-label={`View and apply: ${role.title}`}
                    >
                      View &amp; apply
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="careers-empty">
                There are no MoodChanger.ai roles open right now. Browse every FloLabs internship
                below.
              </p>
            )}

            <p className="careers-all">
              <a href={HUB_INTERNSHIPS_URL}>See all FloLabs internships</a>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
