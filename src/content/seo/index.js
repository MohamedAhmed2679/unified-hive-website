// For the Node build scripts. The React app imports ./app.js, which loads articles on demand.
import { landingPages } from './landingPages.js';
import { blogPosts } from './blogPosts.js';
import { makeLinkCard } from './linkCard.js';

export { landingPages, findLandingPage, landingByPath } from './landingPages.js';
export { blogPosts, findPost } from './blogPosts.js';
export * from './site.js';

export const linkCard = makeLinkCard(blogPosts);
