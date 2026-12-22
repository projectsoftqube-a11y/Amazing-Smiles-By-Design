import type { BlogPostContent } from "@/content/blog-post";

/**
 * Verbatim from PART 12 (Final Page) of the "When a Filling Is No Longer Enough" post package
 * (Botfinity zip, received 21 Dec 2026; not stored in the repo). Meta title/description are the
 * package's "best" picks (PART 14); heading levels follow PART 4. Straight quotes; the doc's
 * snippet, visual-slot and CTA markers are dev notes, not copy.
 * - The two supplied images are the cover (V1) and the "when a tooth needs a crown" scale (V2),
 *   placed where the doc places it. V3 and V4 were not supplied.
 * - The doc's closing NAP block is folded into the final CTA, as on the other posts.
 * - Scheduled for 28 Dec 2026: its route stays unpublished until then (see routes.ts).
 */
export const whenDoYouNeedADentalCrown: BlogPostContent = {
  "slug": "when-do-you-need-a-dental-crown",
  "meta": {
    "path": "/blog/when-do-you-need-a-dental-crown/",
    "title": "Crown or Filling? How Dentists Decide | Bensalem PA",
    "description": "When a filling is no longer enough, what dentists actually look at, and what changes if you wait. Guidance from a Bensalem, PA dental practice."
  },
  "label": "When You Need a Crown",
  "topic": "repairing-and-replacing-teeth-title",
  "art": "implant",
  "title": {
    "lead": "When a Filling Is No Longer Enough:",
    "accent": "How Dentists Decide You Need a Crown"
  },
  "author": "Dr. Keyur Dudhat, DMD",
  "published": "2026-12-28",
  "updated": "2026-12-28",
  "quickAnswer": {
    "text": [
      "A crown is usually needed when there is not enough solid tooth left for a filling to hold. The ADA puts it simply: a crown strengthens a tooth with a large filling when not enough tooth remains to hold that filling. Cracks, a broken cusp, heavy wear and most root-canal-treated back teeth point the same way."
    ],
    "buttons": []
  },
  "takeaways": [
    "A crown is a structural decision, not a cosmetic one. What matters is how much solid tooth is left to carry the force of chewing.",
    "A filling fills a hole. A crown wraps what is left and holds it together. That difference decides which one your tooth needs.",
    "Pain is a late signal. A tooth can be running out of structure long before it aches.",
    "Waiting rarely makes a crown unnecessary. It more often changes what the fix has to be.",
    "Not every root-canal tooth needs a crown. The AAE says it depends on how much tooth is left — and that most back teeth do."
  ],
  "intro": [
    "Being told you need a crown is one of those moments where it is reasonable to want a second opinion before you commit.",
    "So here is the reasoning rather than the sales pitch. A crown is not about how bad the tooth looks. It is about how much solid tooth is left to carry the force of chewing. Once you can see the decision that way, you can check it yourself — and you can ask your dentist a better question than \"is this really necessary?\"",
    "There are also cases where waiting and reviewing is a sensible plan. Those are covered further down, honestly, because a page that treats every delay as a disaster is not worth trusting on the ones that matter."
  ],
  "sections": [
    {
      "id": "cant-we-just-do-a-filling-title",
      "title": "The question behind the question: can't we just do a filling?",
      "blocks": [
        {
          "kind": "p",
          "text": "It is the first thing most people think, and it is a fair question."
        },
        {
          "kind": "p",
          "text": "[A filling](/restorative-dentistry/dental-fillings/) replaces material that decay took away. It sits inside the tooth and relies on the walls around it to hold everything steady. That works well while those walls are thick enough to do their job."
        },
        {
          "kind": "p",
          "text": "[A dental crown](/restorative-dentistry/dental-crowns/) does something different. It goes over the outside and wraps what is left, so the covering carries the load instead of the remaining walls."
        },
        {
          "kind": "p",
          "text": "That is the whole distinction. A filling fills a hole. A crown holds a tooth together. Which one your tooth needs depends on whether the walls can still be trusted."
        }
      ]
    },
    {
      "id": "what-dentists-are-actually-looking-at-title",
      "title": "What dentists are actually looking at",
      "blocks": [
        {
          "kind": "p",
          "text": "The decision comes down to one thing: how much solid tooth is left to carry the force of chewing."
        },
        {
          "kind": "p",
          "text": "[The ADA](https://www.mouthhealthy.org/all-topics-a-z/crowns) describes it plainly — a crown helps strengthen a tooth with a large filling when there is not enough tooth remaining to hold that filling, and it protects a weak tooth from breaking or restores one that has already broken."
        },
        {
          "kind": "table",
          "head": [
            "What is left of the tooth",
            "What that usually points to",
            "Why"
          ],
          "rows": [
            [
              "Small cavity, all the walls sound",
              "A filling",
              "Plenty of tooth to bond to, and the tooth itself still carries the chewing load"
            ],
            [
              "Bigger cavity, walls thinner but intact",
              "A filling, or an inlay or onlay",
              "Depends how much of the chewing surface has gone"
            ],
            [
              "A cusp undermined, or already broken off",
              "An onlay or a crown",
              "Nothing is left above to resist the force that broke it in the first place"
            ],
            [
              "A crack running down into the tooth",
              "A crown",
              "Coverage holds the pieces together. A filling can act like a wedge between them."
            ],
            [
              "Heavily filled tooth where the filling keeps failing",
              "A crown",
              "Each replacement takes a little more tooth, and the cycle only goes one way"
            ],
            [
              "A back tooth after root canal treatment",
              "Usually cuspal coverage",
              "Coverage is typically recommended for back teeth, depending on how much tooth tissue remains"
            ],
            [
              "Worn flat from grinding",
              "A crown, plus dealing with the grinding",
              "Covering the tooth without protecting it means it wears again"
            ]
          ]
        },
        {
          "kind": "figure",
          "image": "blogCrownScale"
        },
        {
          "kind": "p",
          "text": "That table is a starting point, not a diagnosis. The same amount of damage on a front tooth and a molar can call for two different answers, because the forces are different."
        },
        {
          "kind": "h3",
          "title": "Why back teeth are judged differently",
          "blocks": [
            {
              "kind": "p",
              "text": "Molars take most of the work of chewing, and they take it straight down through the cusps. A front tooth mostly shears; a back tooth crushes."
            },
            {
              "kind": "p",
              "text": "That is why the same size of filling can be fine at the front and borderline at the back, and why most of the crowns a general dentist places are on back teeth."
            },
            {
              "kind": "p",
              "text": "Cracks are the clearest case. A crack splits a tooth into pieces that still look joined. Put a filling into the middle of that and every bite drives a wedge between them. Wrap the outside and the bite load is held instead of split."
            }
          ]
        }
      ]
    },
    {
      "id": "what-happens-if-you-wait-title",
      "title": "What happens if you wait?",
      "blocks": [
        {
          "kind": "p",
          "text": "Waiting rarely makes a crown unnecessary — it more often changes what the fix has to be."
        },
        {
          "kind": "p",
          "text": "That is not the same as saying every delay is a crisis. It depends entirely on what you are waiting with."
        },
        {
          "kind": "table",
          "head": [
            "What you are waiting with",
            "What tends to happen",
            "What that changes"
          ],
          "rows": [
            [
              "A cracked tooth",
              "The crack travels under normal chewing load",
              "A crown may become a crown plus root canal, or the tooth can split below the gum, where it may not be savable"
            ],
            [
              "A large old filling",
              "Decay works in at the edges, or the filling loosens",
              "More tooth has to come out, so the crown ends up covering less of your own tooth"
            ],
            [
              "A root-canal tooth under a temporary",
              "The temporary wears through or leaks",
              "Bacteria get back in, and the root canal itself may need redoing"
            ],
            [
              "A broken cusp",
              "The sharp edge catches and chips further",
              "What an onlay could have handled may need a full crown instead"
            ],
            [
              "No symptoms at all",
              "Often nothing, for a while",
              "Sometimes nothing changes. This is the one case where watching and reviewing at your next visit can be a reasonable plan."
            ]
          ]
        },
        {
          "kind": "p",
          "text": "That last row matters. If a tooth has a large filling, no crack, no symptoms and a stable bite, keeping an eye on it is a legitimate option — and a dentist who says so is being straight with you."
        },
        {
          "kind": "p",
          "text": "The rows above it are different. A crack does not heal, and a temporary is not built for months of chewing."
        },
        {
          "kind": "cta",
          "buttons": [
            {
              "label": "Book an Assessment",
              "href": "/patient-information/scheduling/"
            }
          ]
        }
      ]
    },
    {
      "id": "does-every-root-canal-tooth-need-a-crown-title",
      "title": "Does every root-canal tooth need a crown?",
      "blocks": [
        {
          "kind": "p",
          "text": "Not every one. [The American Association of Endodontists](https://www.aae.org/specialty/wp-content/uploads/sites/2/2018/04/TreatmentStandards_WhitePaper_v1.pdf) says coverage is typically recommended for back teeth after [root canal treatment](/restorative-dentistry/non-surgical-root-canal/), but that it may not be necessary in every case, and that the decision should depend on how much tooth tissue is left."
        },
        {
          "kind": "p",
          "text": "Most articles on this say root canal, therefore crown. The more accurate version is that most back teeth need coverage because of the forces they take and how much structure the treatment and the original decay removed between them. A front tooth with a small access hole and sound walls is a different situation."
        },
        {
          "kind": "p",
          "text": "Timing is the part almost nobody mentions. The AAE is clear that a permanent restoration should be placed as soon as is feasible after root canal treatment, and that the treatment cannot succeed without a timely and adequate definitive restoration."
        },
        {
          "kind": "p",
          "text": "In plain terms: the root canal deals with the inside of the tooth, and the crown keeps the outside intact and sealed. A tooth left under a temporary for months has neither job finished."
        }
      ]
    },
    {
      "id": "the-option-that-often-doesnt-get-mentioned-title",
      "title": "The option that often doesn't get mentioned",
      "blocks": [
        {
          "kind": "p",
          "text": "There is a middle step between a filling and a crown, and it gets skipped more often than it should."
        },
        {
          "kind": "p",
          "text": "[An inlay or onlay](/restorative-dentistry/inlays-onlays/) rebuilds part of the chewing surface without covering the whole tooth. An inlay sits within the cusps; an onlay extends over one or more of them. Both are made outside the mouth and bonded in, and both keep more of your own tooth than a crown does."
        },
        {
          "kind": "p",
          "text": "They suit a tooth that has lost too much for a filling but still has sound walls — which is a lot of teeth. If you are being offered a crown and the tooth is not cracked, it is a fair question to ask whether an onlay would do."
        }
      ]
    },
    {
      "id": "how-the-call-gets-made-at-our-bensalem-office-title",
      "title": "How the call gets made at our Bensalem office",
      "blocks": [
        {
          "kind": "p",
          "text": "It starts with looking at what is actually left, which usually means an X-ray as well as an exam."
        },
        {
          "kind": "p",
          "text": "[Dr. Keyur Dudhat, DMD](/about-us/dr-keyur-dudhat/) sees patients at 3101 Bristol Road, Suite 1. He studied at Penn State and took his DMD at Temple University, and restorative and cosmetic work is a stated focus."
        },
        {
          "kind": "p",
          "text": "Digital X-rays show what a mirror cannot: decay working in under the edge of an old filling, how close it has come to the nerve, and how much sound tooth is actually holding things up. A crack is often the thing you find by looking rather than by asking — patients rarely know they have one."
        },
        {
          "kind": "p",
          "text": "From there it is an explanation, not a verdict. You should leave knowing which row of that table your tooth is in and why. Patients here regularly name the hygienists in their reviews, and the practice holds a 4.8 rating from 223 of them."
        }
      ]
    },
    {
      "id": "four-questions-worth-asking-your-dentist-title",
      "title": "Four questions worth asking your dentist",
      "blocks": [
        {
          "kind": "p",
          "text": "**\"How much of the tooth is actually left?\"** This is the question the whole decision turns on, and it has a specific answer. Ask to see it on the X-ray."
        },
        {
          "kind": "p",
          "text": "**\"Would an onlay work instead?\"** Sometimes yes. If the answer is no, the reason should be easy to explain — usually a crack, or walls too thin to keep."
        },
        {
          "kind": "p",
          "text": "**\"What happens if I leave it six months?\"** A straight answer here tells you a great deal. \"Probably nothing, let us review it\" and \"I would not wait on this one\" are both useful, and both honest."
        },
        {
          "kind": "p",
          "text": "**\"Is the nerve involved?\"** Worth separating from the structural question, so you know whether you are discussing one procedure or possibly two."
        }
      ]
    },
    {
      "id": "when-not-to-wait-title",
      "title": "When not to wait",
      "blocks": [
        {
          "kind": "p",
          "text": "Book sooner, rather than leaving it until your next check-up, if you notice:"
        },
        {
          "kind": "ul",
          "items": [
            "A tooth that hurts when you bite down, or when you release the bite",
            "A sharp edge you can feel with your tongue, or a piece that has come away",
            "Sensitivity to cold that lingers after the cold has gone",
            "A temporary crown or temporary filling that has come loose, cracked or come out",
            "An old filling that feels different under pressure, or food packing in beside it"
          ]
        },
        {
          "kind": "p",
          "text": "Call or text the office as soon as it opens, rather than waiting, if you have noticeable swelling in your gum, face or jaw, pus around a tooth, or pain that is keeping you awake."
        },
        {
          "kind": "p",
          "text": "**Get emergency care.** Go to an emergency room rather than a dental office if swelling is spreading toward your eye or under your jaw, if you have difficulty breathing or swallowing, or if you have a fever alongside facial swelling. Those point to a spreading infection and need medical care straight away."
        },
        {
          "kind": "p",
          "text": "The office is open Monday 8–6, Tuesday 8–5, Wednesday 8–6 and Thursday 8–2, and closed Friday through Sunday. Call or text (215) 639-5331 and tell us what is going on."
        },
        {
          "kind": "note",
          "text": "Sources: American Dental Association (MouthHealthy) · American Association of Endodontists. This article is general information and not a diagnosis. Reviewed by Dr. Keyur Dudhat, DMD."
        }
      ]
    }
  ],
  "faqs": {
    "id": "crown-or-filling-faqs-title",
    "title": "Frequently asked questions",
    "items": [
      {
        "question": "What happens if I don't get the crown?",
        "answer": "The tooth does not stay as it is. A weakened tooth under normal chewing load tends to crack further, and a crack that reaches below the gumline can take a tooth past saving. Waiting rarely makes a crown unnecessary. It more often changes what the fix has to be, and the later fixes are bigger ones."
      },
      {
        "question": "Can I just have another filling instead?",
        "answer": "Sometimes, and a good dentist will tell you when. It depends on how much solid tooth is left around the filling. If the walls are still sound, another filling can be the right call. If the filling would be doing the work the tooth used to do, it tends to fail again and take a little more tooth with it each time."
      },
      {
        "question": "Is there anything in between a filling and a crown?",
        "answer": "Yes. An inlay or onlay rebuilds part of the chewing surface without covering the whole tooth, which keeps more of your own tooth than a crown does. It suits a tooth that has lost too much for a filling but still has sound walls. It is worth asking about, because it often does not get offered."
      },
      {
        "question": "My tooth doesn't hurt. Do I still need a crown?",
        "answer": "Possibly. A tooth that does not hurt can still be running out of structure, and pain is usually a late signal rather than an early one. The useful questions are how much tooth is left and how your bite is landing on it, not whether it aches yet."
      },
      {
        "question": "Why would a dentist replace a filling that isn't bothering me?",
        "answer": "Usually because of what is around the filling rather than the filling itself. Decay can work in at the edges, and a tooth that has been filled and refilled has less of its own structure holding things together each time. If that reasoning is not clear to you, ask what is being seen on the X-ray. A straight answer is reasonable to expect."
      },
      {
        "question": "How soon after a root canal should the crown go on?",
        "answer": "As soon as is practical. The American Association of Endodontists states that a permanent restoration should be placed as soon as feasible after root canal treatment, and that root canal treatment cannot succeed without a timely and adequate definitive restoration. A temporary filling is not built to hold up for months."
      },
      {
        "question": "Does needing a crown mean the tooth is dying?",
        "answer": "No. A crown is a structural fix, not a sign that the nerve is in trouble. Plenty of crowned teeth have healthy nerves and never need anything further. If the nerve is involved, that is a separate finding and your dentist would tell you about it."
      },
      {
        "question": "I grind my teeth. Does that change anything?",
        "answer": "It changes the odds. Grinding puts heavy, repeated load on teeth and on the work already in them, and it is one of the reasons a tooth wears down enough to need covering. If you grind, it is worth asking about [a night guard](/cosmetic-dentistry/night-guards/) as well, because protecting the crown matters as much as placing it."
      }
    ]
  },
  "finalCta": {
    "id": "not-sure-whether-yours-needs-one-title",
    "title": {
      "lead": "Not sure whether yours needs one?",
      "accent": "Let's look."
    },
    "body": "If a crown has been recommended and you want the reasoning in front of you, that is a short appointment: an exam, an X-ray, and a straight explanation of how much tooth is left. You will leave knowing which row of that table you are in, whether an onlay is an option, and whether this is a now job or a watch-and-review one. Our crowns page covers [what the visits involve and how long a crown should last](/restorative-dentistry/dental-crowns/) if you want to read ahead. Call or text (215) 639-5331, or visit Amazing Smiles By Design at 3101 Bristol Road, Suite 1, Bensalem, PA 19020.",
    "buttons": [
      {
        "label": "Book an Assessment",
        "href": "/patient-information/scheduling/"
      },
      {
        "label": "Call or Text (215) 639-5331",
        "href": "tel:+12156395331"
      }
    ]
  },
  "related": {
    "label": "Dental crowns",
    "href": "/restorative-dentistry/dental-crowns/"
  }
};
