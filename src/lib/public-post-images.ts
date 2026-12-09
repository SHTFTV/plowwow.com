import imageManifest from "../data/public-post-images.json";

/** Featured-image fields shared by public feed summaries and full articles. */
export interface PublicPostImageInput {
  slug: string;
  image_url: string;
  image_alt?: string | null;
}

export interface PublicPostImagePresentation {
  width: number;
  height: number;
  fit: "contain" | "cover";
  caption: string | null;
  status: "reviewed" | "legacy" | "fallback";
}

interface ReviewedImage {
  url: string;
  alt: string;
  width: number;
  height: number;
  fit: "contain" | "cover";
  caption: string | null;
  file: string;
  sha256: string;
  review: string;
}

interface ImageManifest {
  fallback: ReviewedImage;
  reviewed: Record<string, ReviewedImage>;
  grandfathered: Record<string, string>;
}

const manifest = imageManifest as ImageManifest;
const hasOwn = (record: object, key: string) => Object.prototype.hasOwnProperty.call(record, key);

function selectedImage(post: PublicPostImageInput): {
  image: ReviewedImage | null;
  status: PublicPostImagePresentation["status"];
} {
  // A reviewed local replacement remains authoritative even when an upstream
  // generator changes its image. The output bytes are protected by build checks.
  if (hasOwn(manifest.reviewed, post.slug)) {
    return { image: manifest.reviewed[post.slug], status: "reviewed" };
  }

  // This is a preservation snapshot, not a claim that old images were reviewed.
  // Do not use published_at: a backdated new article is still a new article.
  if (hasOwn(manifest.grandfathered, post.slug)
    && manifest.grandfathered[post.slug] === post.image_url) {
    return { image: null, status: "legacy" };
  }

  return { image: manifest.fallback, status: "fallback" };
}

/**
 * Apply the same bounded image policy before rendering either a summary or a
 * full article. Keeps article content, publication dates, and identity intact.
 * Unknown/changed images get the canonical branded artwork, not automatic
 * visual approval. Calling this more than once is safe.
 */
export function applyPublicPostImage<T extends PublicPostImageInput>(post: T): T {
  const { image } = selectedImage(post);
  if (!image || (post.image_url === image.url && post.image_alt === image.alt)) return post;
  return { ...post, image_url: image.url, image_alt: image.alt };
}

/** Presentation accompanies the chosen image in article, feed, and home cards. */
export function getPublicPostImagePresentation(post: PublicPostImageInput): PublicPostImagePresentation {
  const { image, status } = selectedImage(post);
  if (!image) {
    // Preserve the existing presentation for grandfathered dynamic images.
    return { width: 1536, height: 1024, fit: "cover", caption: null, status };
  }
  return {
    width: image.width,
    height: image.height,
    fit: image.fit,
    caption: image.caption,
    status,
  };
}
