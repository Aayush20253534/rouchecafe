export type SocialNetwork = "instagram" | "facebook" | "youtube" | "linkedin";
export type SocialProfile = { network: SocialNetwork; url: string };

/**
 * Only publish customer-confirmed social profiles.
 * Instagram handle supplied in the café marketing brief; other profiles require confirmation.
 * Do not turn mockup logos into made-up live links.
 */
export const VERIFIED_SOCIAL_PROFILES: readonly SocialProfile[] = [{ network: "instagram", url: "https://www.instagram.com/therouchecafe/" }];
