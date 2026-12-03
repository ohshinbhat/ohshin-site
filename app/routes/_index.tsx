import { json, type MetaFunction } from "@remix-run/node";
import { useLoaderData } from "@remix-run/react";
import { getHomePageContent } from "../content/loaders.server";
import BooksShelf from "../components/about/books-shelf";
import AboutSection from "../components/home/about-section";
import HeroSection from "../components/home/hero-section";
import ProjectsSection from "../components/projects/projects-section";
import SiteNav from "../components/site-nav";
import { getReachStats } from "../lib/reach.server";

export const meta: MetaFunction = () => [
  { title: "Ohshin Bhat" },
];

export async function loader() {
  const homePageContent = await getHomePageContent();

  return json(
    {
      ...homePageContent,
      reachStats: getReachStats(),
    },
    {
      headers: {
        "Cache-Control": "private, max-age=900",
      },
    },
  );
}

export default function Index() {
  const {
    home,
    projects,
    reachOut,
    reachStats,
    socialLinks,
    workExperience,
  } = useLoaderData<typeof loader>();

  return (
    <main className="bg-ink text-fog">
      <HeroSection
        title={home.hero.title}
        subtitle={home.hero.subtitle}
      />
      <ProjectsSection
        projects={projects}
        reachOut={reachOut}
        reachStats={reachStats}
        socialLinks={socialLinks}
        workExperience={workExperience}
      />
      <AboutSection
        paragraphs={home.about.paragraphs}
        playlists={home.spotifyPlaylists}
        booksContent={<BooksShelf books={home.books} />}
      />
      <SiteNav socialLinks={socialLinks} />
    </main>
  );
}
