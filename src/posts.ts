import { getCollection, type CollectionEntry } from "astro:content";

export type Post = CollectionEntry<"blog">;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection("blog")).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The post's description, or the first sentences of its body as plain text. */
export function excerpt(post: Post, maxLength = 220): string {
  if (post.data.description) return post.data.description;

  const text = (post.body ?? "")
    .replace(/```[\s\S]*?```/g, " ")
    .split(/\n\s*\n/)
    .map((block) => block.trim())
    .filter((block) => block && !/^(#|>|[-*+] |\d+\. |\|)/.test(block))
    .join(" ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength);
  const sentenceEnd = cut.lastIndexOf(". ");
  if (sentenceEnd > maxLength / 2) return cut.slice(0, sentenceEnd + 1);
  return `${cut.slice(0, cut.lastIndexOf(" "))}…`;
}
