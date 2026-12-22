import type { BlogPostContent } from "@/content/blog-post";
import { images, type SiteImage } from "@/content/images";
import { getRoute } from "@/content/routes";
import { childsFirstDentalVisit } from "./childs-first-dental-visit";
import { dentalEmergenciesFirst } from "./dental-emergencies-what-to-do-first";
import { dentalImplantCost } from "./dental-implant-cost-bensalem";
import { porcelainVeneersLast } from "./how-long-do-porcelain-veneers-last";
import { dentalVisitFrequency } from "./how-often-should-you-see-a-dentist";
import { implantsVsDenturesVsBridges } from "./implants-vs-dentures-vs-bridges";
import { noDentalInsurance } from "./no-dental-insurance-bensalem";
import { signsOfGumDisease } from "./signs-of-gum-disease";
import { whenDoYouNeedADentalCrown } from "./when-do-you-need-a-dental-crown";

/**
 * Every blog post, newest first (dated 28, 21, 14, 7 and 2 Dec, then 18, 16, 11 and 9 Nov 2026;
 * the 28 Dec post stays hidden in production until its route is published).
 * A new post: convert its doc into a post file, import it here and add its route in routes.ts.
 */
const all: BlogPostContent[] = [
  whenDoYouNeedADentalCrown,
  childsFirstDentalVisit,
  implantsVsDenturesVsBridges,
  signsOfGumDisease,
  dentalVisitFrequency,
  porcelainVeneersLast,
  dentalImplantCost,
  dentalEmergenciesFirst,
  noDentalInsurance,
];

/** Posts whose route is published (all of them in development, for previewing drafts) */
export const posts = all.filter((post) => getRoute(post.meta.path)?.published || process.env.NODE_ENV !== "production");

/** Cover photos supplied in the post documents; a post without one shows its code-drawn art */
export const postCovers: Partial<Record<string, SiteImage>> = {
  "when-do-you-need-a-dental-crown": images.blogCrownCover,
  "childs-first-dental-visit": images.blogChildVisitCover,
  "implants-vs-dentures-vs-bridges": images.blogToothReplacementCover,
  "signs-of-gum-disease": images.blogGumDiseaseCover,
  "how-often-should-you-see-a-dentist": images.blogVisitFrequencyCover,
  "how-long-do-porcelain-veneers-last": images.blogVeneersCover,
  "dental-implant-cost-bensalem": images.blogImplantCostCover,
  "dental-emergencies-what-to-do-first": images.blogEmergenciesCover,
  "no-dental-insurance-bensalem": images.blogNoInsuranceCover,
};

export const postsBySlug: Record<string, BlogPostContent> = Object.fromEntries(posts.map((post) => [post.slug, post]));
