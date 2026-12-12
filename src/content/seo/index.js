import { landingPages } from './landingPages.js';
import { blogPosts } from './blogPosts.js';

export { landingPages, findLandingPage, landingByPath } from './landingPages.js';
export { blogPosts, findPost } from './blogPosts.js';
export * from './site.js';

const otherPages = {
  '/products': { title: 'Our Products: Zaylo, Skolza and HALA', summary: 'Apps built and run by Unified Hive.' },
  '/global-help-desk': { title: 'Global Remote IT Help Desk', summary: 'Tier 1 and Tier 2 remote support for Microsoft 365, identity and devices.' },
};

// Title and one-line summary for any internal path we link to as "related".
export function linkCard(path) {
  const page = landingPages.find((p) => p.path === path);
  if (page) return { path, title: page.navTitle, summary: page.metaDescription, kind: page.section === 'industries' ? 'Industry' : 'Service' };
  const post = blogPosts.find((p) => p.path === path);
  if (post) return { path, title: post.title, summary: post.excerpt, kind: 'Guide' };
  if (otherPages[path]) return { path, ...otherPages[path], kind: 'Page' };
  return null;
}
