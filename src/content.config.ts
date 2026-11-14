import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const emptyToUndefined = (value: unknown) =>
  value === "" || value === null ? undefined : value;

const repoAssetPathToRelative = (value: unknown) => {
  const normalizedValue = emptyToUndefined(value);

  if (typeof normalizedValue !== "string") {
    return normalizedValue;
  }

  return normalizedValue.replace(/^\/?src\/assets\//, "../../assets/");
};

const posts = defineCollection({
  loader: glob({
    base: "./src/content/posts",
    pattern: "**/*.{md,mdx}",
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string().trim().min(1, "O título não pode ficar vazio.").max(100),
      description: z.string().trim().min(1, "A descrição não pode ficar vazia.").max(160),
      status: z.preprocess(
        emptyToUndefined,
        z.enum(["Publicado", "Rascunho"]).default("Publicado"),
      ),
      pubDate: z.coerce.date(),
      updatedDate: z.preprocess(emptyToUndefined, z.coerce.date().optional()),
      coverImage: z.preprocess(repoAssetPathToRelative, image().optional()),
      author: z.preprocess(emptyToUndefined, z.string().optional()),
      tags: z.preprocess(
        (value) => (Array.isArray(value) ? value : []),
        z.array(z.string()).default([]),
      ),
    }),
});

const optionalText = z.string().nullish().transform((value) => value ?? "");

const whatsapp = defineCollection({
  loader: glob({
    base: "./src/content",
    pattern: "whatsapp.json",
  }),
  schema: z.object({
    enabled: z.boolean(),
    phone: z.string().regex(/^[1-9]\d{7,14}$/),
    message: optionalText,
    tooltip: optionalText,
    position: z.enum(["left", "right"]),
    animateOnLoad: z.boolean(),
  }),
});

export const collections = {
  posts,
  whatsapp,
};
