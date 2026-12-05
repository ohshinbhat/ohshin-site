import {
  getHomeContent,
  getProjectsSection,
  getReachOutSection,
  getSocialLinks,
  getWorkExperienceSection,
} from "./site-content.server";

export async function getHomePageContent() {
  const [
    home,
    projects,
    reachOut,
    socialLinks,
    workExperience,
  ] = await Promise.all([
    getHomeContent(),
    getProjectsSection(),
    getReachOutSection(),
    getSocialLinks(),
    getWorkExperienceSection(),
  ]);

  return {
    home,
    projects,
    reachOut,
    socialLinks,
    workExperience,
  };
}
