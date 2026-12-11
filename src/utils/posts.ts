import { getCollection, getEntry } from "astro:content";
import type { CollectionEntry } from "astro:content";
import slugify from "slugify";

export type Post = CollectionEntry<"posts">;

export interface PostData {
  title: string;
  slug: string;
  status: Post["data"]["status"];
  description: string;
  author?: string;
  tags: string[];
  pubDate: Date;
  updatedDate?: Date;
  coverImage?: Post["data"]["coverImage"];
}

export interface TagArchive {
  name: string;
  slug: string;
  posts: Post[];
}

export function isPublishedPost(post: Post) {
  return post.data.status === "Publicado";
}

function slugifyValue(value: string) {
  return slugify(value, {
    lower: true,
    strict: true,
    trim: true,
    locale: "pt",
  });
}

export function getPostSlug(post: Post) {
  return post.id;
}

export function getPostData(post: Post): PostData {
  return {
    title: post.data.title,
    slug: getPostSlug(post),
    status: post.data.status,
    description: post.data.description,
    author: post.data.author?.id,
    tags: post.data.tags.map((tag) => tag.id),
    pubDate: post.data.pubDate,
    updatedDate: post.data.updatedDate,
    coverImage: post.data.coverImage,
  };
}

export function sortPostsByDate(posts: Post[]) {
  return [...posts].sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

// O Astro só registra referências inválidas no log; aqui elas interrompem o build.
// Os rascunhos também são conferidos, porque o CMS só oferece nomes cadastrados.
async function assertReferences(posts: Post[]) {
  for (const post of posts) {
    for (const reference of [post.data.author, ...post.data.tags]) {
      if (reference && !(await getEntry(reference))) {
        const file = reference.collection === "tags" ? "tags.json" : "authors.json";
        throw new Error(
          `O post "${post.id}" usa "${reference.id}", que não está cadastrado em src/content/${file}.`,
        );
      }
    }
  }
}

async function loadPublishedPosts() {
  const posts = await getCollection("posts");
  await assertReferences(posts);

  return sortPostsByDate(posts.filter(isPublishedPost));
}

// Várias rotas pedem os posts; no build, a leitura e a conferência rodam uma vez.
// No dev, cada pedido relê o conteúdo para refletir as edições.
let publishedPosts: Promise<Post[]> | undefined;

export function getPublishedPosts() {
  if (import.meta.env.DEV) return loadPublishedPosts();

  publishedPosts ??= loadPublishedPosts();
  return publishedPosts;
}

export function getTagSlug(tag: string) {
  return slugifyValue(tag);
}

export function getTagPath(tag: string) {
  return `/posts/tags/${getTagSlug(tag)}/`;
}

export function getTagArchives(posts: Post[]) {
  const tags = new Map<string, TagArchive>();

  for (const post of posts) {
    for (const tag of new Set(getPostData(post).tags)) {
      const slug = getTagSlug(tag);
      const existing = tags.get(slug);

      if (existing) {
        existing.posts.push(post);
        continue;
      }

      tags.set(slug, {
        name: tag,
        slug,
        posts: [post],
      });
    }
  }

  return [...tags.values()].sort((a, b) =>
    a.name.localeCompare(b.name, "pt-BR", { sensitivity: "base" }),
  );
}
