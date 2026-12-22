import type { StaticImageData } from "next/image";
import galleryCase1BeforeImg from "@/assets/images/gallery-case-1-before.jpg";
import galleryCase1AfterImg from "@/assets/images/gallery-case-1-after.jpg";
import galleryCase2BeforeImg from "@/assets/images/gallery-case-2-before.jpg";
import galleryCase2AfterImg from "@/assets/images/gallery-case-2-after.jpg";
import galleryCase3BeforeImg from "@/assets/images/gallery-case-3-before.jpg";
import galleryCase3AfterImg from "@/assets/images/gallery-case-3-after.jpg";
import aboutHeroImg from "@/assets/images/about-hero-dentist-exam.jpg";
import aboutTechnologyImg from "@/assets/images/about-technology-dental-microscope.jpg";
import galleryHeroImg from "@/assets/images/gallery-hero-smile-mirror.jpg";
import reviewsHeroImg from "@/assets/images/reviews-hero-happy-patient.jpg";
import specialsHeroImg from "@/assets/images/specials-hero-family-visit.jpg";
import doctorPortraitImg from "@/assets/images/dr-keyur-dudhat-portrait.jpg";
import homeBannerImg from "@/assets/images/home-hero-family-banner.jpg";
import homeBannerMobileImg from "@/assets/images/home-hero-family-banner-mobile.jpg";
import homeCareImg from "@/assets/images/home-welcome-team.jpg";
import homeHeroImg from "@/assets/images/home-hero-dental-consultation.jpg";
import homeTechnologyImg from "@/assets/images/home-technology-cbct-patient.jpg";
import blogVeneersCoverImg from "@/assets/images/blog-porcelain-veneers-last-cover.jpg";
import blogImplantCostCoverImg from "@/assets/images/blog-dental-implant-cost-cover.jpg";
import blogEmergenciesCoverImg from "@/assets/images/blog-dental-emergencies-cover.jpg";
import blogNoInsuranceCoverImg from "@/assets/images/blog-no-dental-insurance-cover.jpg";
import blogVisitFrequencyCoverImg from "@/assets/images/blog-dental-visit-frequency-cover.jpg";
import blogXrayIntervalsChartImg from "@/assets/images/blog-dental-xray-intervals-chart.jpg";
import blogGumDiseaseCoverImg from "@/assets/images/blog-signs-of-gum-disease-cover.jpg";
import blogGumDiseaseStagesImg from "@/assets/images/blog-gum-disease-stages-infographic.jpg";
import blogToothReplacementCoverImg from "@/assets/images/blog-implants-dentures-bridges-cover.jpg";
import blogToothReplacementFlowImg from "@/assets/images/blog-tooth-replacement-decision-flow.jpg";
import blogBabyTeethSpaceImg from "@/assets/images/blog-baby-teeth-space-diagram.jpg";
import blogChildVisitCoverImg from "@/assets/images/blog-childs-first-visit-cover.jpg";
import blogCrownCoverImg from "@/assets/images/blog-filling-vs-crown-cover.jpg";
import blogCrownScaleImg from "@/assets/images/blog-filling-or-crown-infographic.jpg";

/**
 * Image registry. Every photo on the site is listed here with its source and licence,
 * so the record survives after the person who downloaded it moves on.
 *
 * Sourcing rules (agreed 2 Oct 2026): no AI-generated images. Generic photos come from
 * free stock (Unsplash/Pexels licence); key dental photos come from Magnific/Freepik
 * stock, downloaded only after the client approves each batch and its credit cost.
 *
 * Masters live in src/assets/images (cropped to their slot, max 2880px wide);
 * next/image serves resized AVIF/WebP from them.
 * `src: null` means a photo is chosen but not downloaded yet; the page then shows
 * a labelled placeholder in that slot.
 */

export type SiteImage = {
  src: StaticImageData | null;
  /** Optional art-directed crop for phones (portrait), served below 768px */
  srcMobile?: StaticImageData;
  alt: string;
  /** Placeholder label shown until the file exists */
  brief: string;
  /** CSS object-position for art-directed crops */
  position?: string;
  source: {
    /** "content-team": supplied inside the SEO team's content documents */
    provider: "magnific" | "unsplash" | "pexels" | "practice" | "content-team" | "chatgpt";
    id?: string;
    url?: string;
    author?: string;
    licence?: string;
    /** Credits listed on Magnific at download time */
    listedCredits?: number;
    /** Credits actually deducted (checked against the account balance) */
    creditsCharged?: number;
    downloaded?: string;
  };
};

export const images = {
  /*
   * Home hero background (client edits, 16 Oct 2026: "Put a picture of a family - no false
   * advertising of office"). The first family photo (Pexels 7551583) was rejected by the
   * client; on 5 Nov 2026 it was replaced with a ChatGPT-generated image at the user's request,
   * an exception to the no-AI rule above. The wide master is the full 1672×941 frame
   * (16:9, not upscaled) so `cover` crops safely at every hero height; the family sits on the
   * right and the plain wall on the left carries the headline. The phone master is a
   * 1024×1229 (5:6) crop of a matching portrait render.
   */
  homeBanner: {
    src: homeBannerImg,
    srcMobile: homeBannerMobileImg,
    alt: "Three generations of a smiling family sitting together by a bright window at home",
    brief: "Wide banner: smiling multi-generation family at home, clear light space on the left",
    position: "85% 35%",
    source: {
      provider: "chatgpt",
      licence: "AI-generated with ChatGPT at the user's request (exception to the no-AI rule)",
      downloaded: "2026-11-05",
    },
  },

  homeHero: {
    src: homeHeroImg,
    alt: "A dentist in blue scrubs talking with a patient in a bright, modern dental office",
    brief: "Consultation scene: dentist and patient talking, bright clinic",
    position: "50% 38%",
    source: {
      provider: "magnific",
      id: "396105675",
      url: "https://www.magnific.com/premium-photo/dental-consultation-with-patient-comfortable-clinic-room_396105675.htm",
      author: "dejansarec",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("Welcome image.png", 2080×2320); master is a centred 4:5 crop */
  homeCare: {
    src: homeCareImg,
    alt: "A smiling dental team talking together around a table in a bright, modern office",
    brief: "Friendly dental team meeting in a bright office",
    position: "50% 40%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("technolgoy.png", 1272×1292); bottom 1px row trimmed */
  homeTechnology: {
    src: homeTechnologyImg,
    alt: "A patient seated in a 3D cone beam CT scanner in a modern dental office",
    brief: "Patient positioned in a CBCT 3D scanner",
    position: "55% 45%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /*
   * Blog covers: the banners embedded in the SEO team's post documents (1536×1024, title and
   * logo built into the artwork). The docs' brief says covers are made in GPT, so these are
   * likely AI-generated; used at the user's request (6 Oct 2026) as the team supplied them.
   */
  blogVeneersCover: {
    src: blogVeneersCoverImg,
    alt: "Smiling woman with natural-looking white teeth beside the title How Long Do Porcelain Veneers Last?",
    brief: "Cover banner: How Long Do Porcelain Veneers Last?",
    position: "50% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/01 - How Long Do Porcelain Veneers Last.docx",
      downloaded: "2026-10-06",
    },
  },
  blogImplantCostCover: {
    src: blogImplantCostCoverImg,
    alt: "Model of a dental implant between natural teeth, beside the title How Much Do Dental Implants Cost in Bensalem, PA?",
    brief: "Cover banner: How Much Do Dental Implants Cost in Bensalem, PA?",
    position: "50% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/02 - Dental Implant Cost in Bensalem.docx",
      downloaded: "2026-10-06",
    },
  },
  blogEmergenciesCover: {
    src: blogEmergenciesCoverImg,
    alt: "Woman holding an ice pack to her cheek with her phone nearby, beside the title Dental Emergencies: What Counts and What to Do First",
    brief: "Cover banner: Dental Emergencies: What Counts and What to Do First",
    position: "50% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/03 - Dental Emergencies What to Do First.docx",
      downloaded: "2026-10-06",
    },
  },
  blogNoInsuranceCover: {
    src: blogNoInsuranceCoverImg,
    alt: "Smiling patient reading a plan with a dental team member, beside the title No Dental Insurance in Bensalem? How to Afford Care",
    brief: "Cover banner: No Dental Insurance in Bensalem? How to Afford Care",
    position: "50% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/04 - No Dental Insurance in Bensalem.docx",
      downloaded: "2026-10-06",
    },
  },
  /*
   * Posts 05 and 06 (7 Dec 2026): banners and one infographic from the SEO team's post packages
   * (HTML export, zips kept in docs/seo-content/08 Blog/01 Posts). Same basis as the covers
   * above: likely AI-generated, used as the team supplied them. PNGs saved as JPG; the
   * visit-frequency banner is 16:9, so it is anchored left to keep its title in 3:2 frames.
   */
  blogVisitFrequencyCover: {
    src: blogVisitFrequencyCoverImg,
    alt: "Model tooth beside a desk calendar with a checkup date marked, next to the title Is Twice a Year Enough? How to Work Out the Right Dental Schedule for You",
    brief: "Cover banner: Is Twice a Year Enough?",
    position: "0% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/05 - Is Twice a Year Enough.zip",
      downloaded: "2026-12-07",
    },
  },
  blogXrayIntervalsChart: {
    src: blogXrayIntervalsChartImg,
    alt: "Chart showing ADA and FDA recommended dental X-ray intervals for children, teenagers and adults by cavity risk",
    brief: "Infographic: recommended bitewing X-ray intervals by age and cavity risk",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/05 - Is Twice a Year Enough.zip",
      downloaded: "2026-12-07",
    },
  },
  blogGumDiseaseCover: {
    src: blogGumDiseaseCoverImg,
    alt: "Close-up of front teeth showing healthy gums, gingivitis and periodontitis, beside the title Signs of Gum Disease: Which Stage You're At, and What's Still Reversible",
    brief: "Cover banner: Signs of Gum Disease",
    position: "50% 20%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/06 - Signs of Gum Disease.zip",
      downloaded: "2026-12-07",
    },
  },
  /* One-letter fix in the supplied file: its panel 2 caption read "swolien"; the "l" beside it was copied over the "i" */
  blogGumDiseaseStages: {
    src: blogGumDiseaseStagesImg,
    alt: "Infographic showing the four stages of gum disease and which stages are still reversible",
    brief: "Infographic: the four stages of gum disease, reversible and not",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in docs/seo-content/08 Blog/01 Posts/06 - Signs of Gum Disease.zip",
      downloaded: "2026-12-07",
    },
  },
  blogToothReplacementCover: {
    src: blogToothReplacementCoverImg,
    alt: "A dental implant, a partial denture and a dental bridge side by side, beside the title Implants vs Dentures vs Bridges: Start With How Many Teeth You're Missing",
    brief: "Cover banner: Implants vs Dentures vs Bridges",
    position: "0% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the Implants vs Dentures vs Bridges post package (zip, not stored in the repo)",
      downloaded: "2026-12-16",
    },
  },
  blogToothReplacementFlow: {
    src: blogToothReplacementFlowImg,
    alt: "Flowchart showing which tooth replacement option suits one missing tooth, several in a row, scattered gaps or a full arch",
    brief: "Infographic: which tooth replacement option suits how many missing teeth",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the Implants vs Dentures vs Bridges post package (zip, not stored in the repo)",
      downloaded: "2026-12-16",
    },
  },
  /*
   * Child's first visit post. The cover shows a child in a dental chair, which the package's
   * PART 9/13 rule says not to use (no photo or AI-generated image of a child). It was first
   * held back; the site owner then approved using it on 22 Dec 2026.
   */
  blogChildVisitCover: {
    src: blogChildVisitCoverImg,
    alt: "A young child sitting on a parent's lap in a dental chair while a dentist shows the child a dental mirror, beside the title Your Child's First Dental Visit: What Actually Happens, and What Doesn't",
    brief: "Cover banner: Your Child's First Dental Visit",
    position: "0% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the Your Child's First Dental Visit post package (zip, not stored in the repo); use approved by the site owner on 22 Dec 2026",
      downloaded: "2026-12-21",
    },
  },
  blogBabyTeethSpace: {
    src: blogBabyTeethSpaceImg,
    alt: "Diagram showing how losing a baby tooth early lets neighboring teeth drift into the space",
    brief: "Diagram: why baby teeth hold space for the adult teeth",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the Your Child's First Dental Visit post package (zip, not stored in the repo)",
      downloaded: "2026-12-21",
    },
  },
  blogCrownCover: {
    src: blogCrownCoverImg,
    alt: "Three model molars showing a small filling, a large filling and a crown, beside the title When a Filling Is No Longer Enough: How Dentists Decide You Need a Crown",
    brief: "Cover banner: When a Filling Is No Longer Enough",
    position: "0% 50%",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the When a Filling Is No Longer Enough post package (zip, not stored in the repo)",
      downloaded: "2026-12-21",
    },
  },
  blogCrownScale: {
    src: blogCrownScaleImg,
    alt: "Scale showing when a filling may be enough, when an onlay is the middle ground, and when a tooth needs a crown",
    brief: "Infographic: filling or crown, by how much tooth is left",
    source: {
      provider: "content-team",
      licence: "Supplied by the SEO team in the When a Filling Is No Longer Enough post package (zip, not stored in the repo)",
      downloaded: "2026-12-21",
    },
  },
  /*
   * Smile gallery before/after cases from the current site's gallery, saved by the client from
   * the live site (500×260 each). Checked 16 Oct 2026: the files are served from PBHS's shared
   * asset folder (client-mu-plugins/rw-assets), not the practice's own media library, and case 1
   * changes lipstick between before and after, so they may be PBHS template photos rather than
   * Amazing Smiles patients. Source and permission to publish are still to be confirmed.
   */
  galleryCase1Before: {
    src: galleryCase1BeforeImg,
    alt: "Smile before treatment, case 1",
    brief: "Case 1 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-1-before_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase1After: {
    src: galleryCase1AfterImg,
    alt: "Smile after treatment, case 1",
    brief: "Case 1 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-1-after_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase2Before: {
    src: galleryCase2BeforeImg,
    alt: "Smile before treatment, case 2",
    brief: "Case 2 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-2-before_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase2After: {
    src: galleryCase2AfterImg,
    alt: "Smile after treatment, case 2",
    brief: "Case 2 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-2-after_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase3Before: {
    src: galleryCase3BeforeImg,
    alt: "Smile before treatment, case 3",
    brief: "Case 3 before photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-3-before_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  galleryCase3After: {
    src: galleryCase3AfterImg,
    alt: "Smile after treatment, case 3",
    brief: "Case 3 after photo",
    source: {
      provider: "practice",
      url: "https://www.pbhshosting.com/wp-content/client-mu-plugins/rw-assets/_public/media/case-3-after_w500_h260.jpg",
      licence: "Published on the practice's current PBHS site (500×260); ownership and consent unconfirmed",
      downloaded: "2026-10-02",
    },
  },
  /** Supplied by the client ("Smiling Dental Professional Portrait.png"), cropped to 4:5 */
  doctorPortrait: {
    src: doctorPortraitImg,
    alt: "Dr. Keyur Dudhat, DMD, smiling in an Amazing Smiles By Design shirt",
    brief: "Portrait of Dr. Keyur Dudhat",
    position: "50% 30%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-02",
    },
  },
  /**
   * About Us hero. Supplied by the client (downloaded file
   * "middle-eastern-male-dentist-examining-patient-dental-office.jpg", 6720×4480,
   * 16.5 MB); web master resized to 2400px wide (0.5 MB).
   */
  aboutHero: {
    src: aboutHeroImg,
    alt: "A dentist in blue scrubs examining a patient in a bright dental treatment room",
    brief: "Dentist examining a patient in a bright treatment room",
    position: "64% 45%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-05",
    },
  },
  /**
   * About Us "Technology We Use". Supplied by the client (downloaded file
   * "dentist-doctor-treating-root-canals-using-microscope-dentistry-office.jpg",
   * 2832×4256, 5.8 MB); web master resized to 1800px wide (0.7 MB).
   */
  aboutTechnology: {
    src: aboutTechnologyImg,
    alt: "A dentist looking through a dental microscope while treating a patient",
    brief: "Dentist using a dental microscope",
    position: "50% 35%",
    source: {
      provider: "practice",
      licence: "Supplied by the client",
      downloaded: "2026-10-05",
    },
  },
  /** Patient Reviews hero. Magnific premium stock; master resized from 5504×3072 to 2400px. */
  reviewsHero: {
    src: reviewsHeroImg,
    alt: "A smiling patient sitting in a bright dental treatment room",
    brief: "Happy patient smiling in a bright dental office",
    position: "62% 40%",
    source: {
      provider: "magnific",
      id: "428451913",
      url: "https://www.magnific.com/premium-photo/happy-young-hispanic-woman-green-sweater-smiling-dentist-office_428451913.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
  /** Smile Gallery hero. Magnific premium stock; master resized from 6720×4480 to 2400px. */
  galleryHero: {
    src: galleryHeroImg,
    alt: "A smiling patient checking her teeth in a hand mirror in the dental chair",
    brief: "Patient admiring her smile in a mirror",
    position: "58% 40%",
    source: {
      provider: "magnific",
      id: "357096913",
      url: "https://www.magnific.com/premium-photo/young-woman-smiling-while-looking-mirror-her-perfect-white-teeth-sitting-chair-dental_357096913.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
  /** Specials hero. Magnific premium stock; master resized from 5760×3840 to 2400px. */
  specialsHero: {
    src: specialsHeroImg,
    alt: "A smiling dentist with a young patient and his mother in a bright dental office",
    brief: "Dentist with a child patient and his mother",
    position: "50% 40%",
    source: {
      provider: "magnific",
      id: "7572292",
      url: "https://www.magnific.com/premium-photo/portrait-dentist-with-young-patient-his-mother_7572292.htm",
      licence: "Freepik Premium",
      listedCredits: 150,
      creditsCharged: 0,
      downloaded: "2026-10-05",
    },
  },
} satisfies Record<string, SiteImage>;

/** Before/after pairs shown in the smile gallery slider, in order */
/**
 * Before/after photos (the practice's own cases from its current website). Hidden on 6 Oct
 * until consent for the new site was confirmed; switched on 16 Oct 2026 because the client
 * asked for "filler pics for now" in the gallery. Still to confirm with the practice before
 * the real domain launch: that the patients' consent covers the new site. Set to false to
 * show the "photo pending" placeholders again.
 */
export const galleryConsentConfirmed = true;

const withConsent = (image: SiteImage): SiteImage => (galleryConsentConfirmed ? image : { ...image, src: null });

export const galleryCases = [
  { label: "Case 1", before: withConsent(images.galleryCase1Before), after: withConsent(images.galleryCase1After) },
  { label: "Case 2", before: withConsent(images.galleryCase2Before), after: withConsent(images.galleryCase2After) },
  { label: "Case 3", before: withConsent(images.galleryCase3Before), after: withConsent(images.galleryCase3After) },
];
