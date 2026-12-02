import { site } from "@/config/site.config";

/**
 * Link-preview image (Open Graph / Twitter). Uses the profile photo from the
 * config. Pages that set their own openGraph must include it again, because
 * Next.js replaces the whole openGraph object rather than merging it.
 */
export const shareImage = {
  url: site.photo.src,
  width: site.photo.width,
  height: site.photo.height,
  alt: site.photo.alt,
};
