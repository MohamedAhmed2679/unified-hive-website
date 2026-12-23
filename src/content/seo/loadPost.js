// Loads one article at a time. Kept apart from the lists so the main script stays small.
import { postLoaders } from 'virtual:post-loaders';

const cache = new Map();
export const cachedPost = (slug) => cache.get(slug);
export const hasPost = (slug) => Object.hasOwn(postLoaders, slug);
export async function loadPost(slug) {
  if (!cache.has(slug) && hasPost(slug)) cache.set(slug, (await postLoaders[slug]()).default);
  return cache.get(slug);
}
