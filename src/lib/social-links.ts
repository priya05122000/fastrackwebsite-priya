export type SocialNetwork = "facebook" | "instagram" | "linkedin" | "youtube";

export interface SocialLink {
  network: SocialNetwork;
  label: string;
  href: string;
}

// From the old site's footer. Its LinkedIn and YouTube links were malformed
// (linkedin.com/fasttrackmi/, youtubecom/fasttrackmi); these are the likely
// intended URLs and should be confirmed with the client.
export const SOCIAL_LINKS: SocialLink[] = [
  { network: "facebook", label: "Facebook", href: "https://www.facebook.com/fasttrackmi" },
  { network: "instagram", label: "Instagram", href: "https://www.instagram.com/fasttrackmi/" },
  { network: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/fasttrackmi/" },
  { network: "youtube", label: "YouTube", href: "https://www.youtube.com/@fasttrackmi" },
];
