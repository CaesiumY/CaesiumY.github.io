/**
 * @param {{ website: string, showProjects: boolean }} site
 * @returns {(page: string) => boolean}
 */
export function createProjectsSitemapFilter({ website, showProjects }) {
  const projectsUrl = `${website.replace(/\/+$/, "")}/projects`;
  return page => showProjects || page.replace(/\/+$/, "") !== projectsUrl;
}
