import type { CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export function sortPosts(posts: Post[]) {
  return [...posts].sort((a, b) => {
    const dateDiff = b.data.date.valueOf() - a.data.date.valueOf();
    return dateDiff || a.id.localeCompare(b.id);
  });
}

export function postSlug(post: Post) {
  return post.id.split('/').pop() ?? post.id;
}

export function formatDate(value: Date) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short', day: '2-digit', year: 'numeric', timeZone: 'UTC',
  }).format(value);
}

export function assetPath(value: string) {
  const base = (import.meta.env.BASE_URL || '/').replace(/\/?$/, '/');
  return `${base}${value.replace(/^\/+/, '')}`;
}
