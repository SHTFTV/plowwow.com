import reviewedPublicPosts from "../data/reviewed-public-posts.json";
export interface PublicPost {
  title: string;
  slug: string;
  excerpt: string | null;
  body_md: string;
  faq: { q: string; a: string }[] | null;
  sources: { title: string; url: string }[] | null;
  image_url: string;
  image_alt: string | null;
  meta_description: string | null;
  published_at: string;
}

const endpoint = "https://ppdnkogmsfwhhknayolb.supabase.co/rest/v1/posts";
const anonKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBwZG5rb2dtc2Z3aGhrbmF5b2xiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODc2MjQ5NTMsImV4cCI6MjEwMzIwMDk1M30.ms-jCItS0WZ25Zts53KyAa5X9a5MdQONHytTtILIJJQ";
const summaryFields = "title,slug,excerpt,image_url,image_alt,published_at";

export type PostSummary = Pick<PublicPost, "title" | "slug" | "excerpt" | "image_url" | "image_alt" | "published_at">;
export const validPostSlug = (slug: string) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug);

export function fetchPublicPosts(slug: string, signal?: AbortSignal): Promise<PublicPost[]>;
export function fetchPublicPosts(slug?: undefined, signal?: AbortSignal): Promise<PostSummary[]>;
export async function fetchPublicPosts(slug?: string, signal?: AbortSignal) {
  const reviewed = reviewedPublicPosts as PublicPost[];
  if (slug) { const exact = reviewed.find((post) => post.slug === slug); if (exact) return [exact]; }
  const url = new URL(endpoint);
  url.searchParams.set("site", "eq.plowwow.com");
  url.searchParams.set("select", slug ? summaryFields + ",body_md,faq,sources,meta_description" : summaryFields);
  url.searchParams.set("order", "published_at.desc,slug.asc");
  if (slug) url.searchParams.set("slug", `eq.${slug}`);

  const posts: PostSummary[] = [];
  const pageSize = 100;
  for (let offset = 0; ; offset += pageSize) {
    url.searchParams.set("offset", String(offset));
    url.searchParams.set("limit", String(pageSize));
    const response = await fetch(url, { headers: { apikey: anonKey }, signal });
    if (!response.ok) throw new Error(`Public posts API returned ${response.status}`);
    const page = await response.json() as PostSummary[];
    posts.push(...page.filter((post) => validPostSlug(post.slug)));
    if (slug || page.length < pageSize) return posts.map((post) => {
      const selected = reviewed.find((entry) => entry.slug === post.slug) ?? post;
      if (selected.slug === "prepare-driveway-before-first-snow") {
        return {
          ...selected,
          image_url: "https://www.plowwow.com/blog-images/prepare-driveway-before-first-snow-branded-wow-v2.jpg",
          image_alt: "Original AI-generated illustration of Wow with visible PlowWow.com lettering on his orange vest beside driveway marker stakes and a curb drain.",
        };
      }
      if (selected.slug === "when-should-businesses-book-snow-clearing") {
        return {
          ...selected,
          image_url: "https://www.plowwow.com/blog-images/when-should-businesses-book-snow-clearing.jpg",
          image_alt: "Wow in his orange PlowWow.com safety vest alongside a crew clearing snow outside a business.",
        };
      }
      if (selected.slug === "what-is-trigger-depth-snow-removal-contract") {
        return {
          ...selected,
          image_url: "https://www.plowwow.com/blog-images/what-is-trigger-depth-snow-removal-contract.jpg",
          image_alt: "Illustration of Wow in his orange PlowWow.com safety vest beside a snowplow on a snowy driveway.",
        };
      }
      if (selected.slug !== "keep-steps-ramps-ice-free-seniors") return selected;

      return {
        ...selected,
        image_url: "https://www.plowwow.com/blog-images/keep-steps-ramps-ice-free-seniors.jpg",
      };
    });
  }
}
