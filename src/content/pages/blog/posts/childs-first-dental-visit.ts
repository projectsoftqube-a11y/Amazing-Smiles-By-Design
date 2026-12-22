import type { BlogPostContent } from "@/content/blog-post";

/**
 * Verbatim from PART 12 (Final Page) of the "Your Child's First Dental Visit" post package
 * (Botfinity zip, received 21 Dec 2026; not stored in the repo). Meta title/description are the
 * package's "best" picks (PART 14); heading levels follow PART 4. Straight quotes; the doc's CTA
 * markers are dev notes, not copy.
 * - The baby-teeth diagram (V4) sits under "Do baby teeth need fillings?", where PART 9 places it.
 * - The supplied photo-style cover of a child is not used: PART 9/13 forbid any photograph or
 *   AI-generated image of a child, so the post shows its code-drawn art (see images.ts).
 * - The closing block folds in the doc's NAP lines, as on the other posts, plus the PART 5
 *   conditional link to the visit-frequency article, which is now live.
 */
export const childsFirstDentalVisit: BlogPostContent = {
  "slug": "childs-first-dental-visit",
  "meta": {
    "path": "/blog/childs-first-dental-visit/",
    "title": "Your Child's First Dental Visit | Bensalem, PA Dentist",
    "description": "When to book a child's first dental visit, what happens at the appointment, and what doesn't. Family dental guidance from Bensalem, PA."
  },
  "label": "Your Child's First Dental Visit",
  "topic": "prevention-and-everyday-care-title",
  "art": "family",
  "title": {
    "lead": "Your Child's First Dental Visit:",
    "accent": "What Actually Happens, and What Doesn't"
  },
  "author": "Dr. Keyur Dudhat, DMD",
  "published": "2026-12-21",
  "updated": "2026-12-21",
  "quickAnswer": {
    "text": [
      "A first dental visit is short, gentle and mostly a conversation. The AAPD, ADA and American Academy of Pediatrics all recommend it happens within six months of the first tooth and no later than the first birthday. The dentist counts and checks the teeth, looks at how the jaw is developing, and talks you through brushing, diet and what comes next."
    ],
    "buttons": []
  },
  "takeaways": [
    "The AAPD, ADA and American Academy of Pediatrics all recommend a first visit within six months of the first tooth, and no later than the first birthday.",
    "The visit is short and mostly a conversation with you. Your child is there to find out the room is ordinary.",
    "No drills and no needles. X-rays are not routine at a first visit.",
    "Yes, baby teeth get filled. They hold the space for the adult teeth coming in behind them.",
    "If your child is older than one, book anyway. The guidance is a target, not a deadline you have missed."
  ],
  "intro": [
    "Most parents book a first dental visit with a knot in their stomach. Not about the teeth — about the room. Will she cry. Will he sit still. Will someone look at me like I should have come sooner."
  ],
  "sections": [
    {
      "id": "when-should-it-happen-title",
      "title": "When should it happen — and what if you are already past that?",
      "blocks": [
        {
          "kind": "p",
          "text": "Within six months of the first tooth coming through, and no later than the first birthday. That is the recommendation from [the American Academy of Pediatric Dentistry](https://www.aapd.org/globalassets/media/policy-center/year1visit.pdf), and the ADA, the American Public Health Association and the American Academy of Pediatrics all say the same thing. [The ADA](https://www.mouthhealthy.org/life-stages/babies-and-kids) puts it as: after the first tooth appears, and by the first birthday."
        },
        {
          "kind": "p",
          "text": "If your child is two, or three, or five, you have not failed anything. Plenty of first visits happen later than age one, and nobody in the room is going to comment on it. The AAPD does report that the odds of finding decay rise with age at the first visit — roughly by a factor of two for each extra year. That is a reason to book this month rather than next, not a reason to feel bad about the months already gone."
        },
        {
          "kind": "p",
          "text": "The guidance is a target. It is not a deadline you have missed."
        }
      ]
    },
    {
      "id": "what-actually-happens-at-the-visit-title",
      "title": "What actually happens at the visit",
      "blocks": [
        {
          "kind": "p",
          "text": "The first visit is mostly a conversation with you. Your child is there to find out that the room is boring."
        },
        {
          "kind": "p",
          "text": "That is not a soft version of events. The AAPD's own guidance on infant oral health describes the initial visit as a history, a careful look at the mouth, a toothbrushing demonstration pitched at your child's age, a cleaning and fluoride varnish where those are indicated, an assessment of how likely decay is for this particular child, and a plan for prevention and when to come back. Most of that is talking. Very little of it is doing."
        },
        {
          "kind": "p",
          "text": "With a baby or a young toddler, the look itself often happens with your child lying back in your lap, knees touching the dentist's — your arms around them the whole time. It takes a couple of minutes. Many children barely notice."
        },
        {
          "kind": "p",
          "text": "What the visit looks like depends mostly on how old your child is."
        },
        {
          "kind": "table",
          "head": [
            "Your child's age",
            "What the visit usually looks like",
            "What you will be asked about"
          ],
          "rows": [
            [
              "Under 1, first tooth just through",
              "A few minutes in your lap, knee to knee. A look at the teeth and gums, a wipe or soft polish if it is welcome.",
              "Feeding, bottles at night, teething, how you clean the teeth now"
            ],
            [
              "1 to 2",
              "Still mostly your lap. Counting teeth, checking how they are coming through, fluoride varnish if it is indicated.",
              "Sippy cups, snacks between meals, thumb or pacifier habits"
            ],
            [
              "2 to 4",
              "Often the chair, with you beside it. A gentle exam, a polish, and a toothbrushing demonstration aimed at your child rather than you.",
              "Brushing battles, toothpaste amount, juice and dried fruit"
            ],
            [
              "4 and over",
              "A standard checkup, shorter than an adult one. Sealants may come up once the back teeth arrive.",
              "Independence at brushing, sport, and whether any adult teeth are moving"
            ]
          ]
        },
        {
          "kind": "p",
          "text": "Ages are a guide, not a rule. A confident two-year-old can do more than a nervous five-year-old, and nobody is marking anyone."
        },
        {
          "kind": "p",
          "text": "Once the back teeth are through, [dental sealants](/general-dentistry/dental-sealants/) usually come up — a thin coating over the grooved chewing surfaces where decay tends to start. Whether they make sense for your child is a short conversation at a checkup rather than something to decide in advance."
        },
        {
          "kind": "h3",
          "title": "What the dentist is actually checking",
          "blocks": [
            {
              "kind": "p",
              "text": "More than the teeth. How the jaw and bite are developing. Whether the teeth are coming through in a sensible order. Whether the tissues of the mouth look healthy. And, quietly, how likely decay is for this particular child — which depends on diet, on habits, on what the family's dental history looks like, and on how brushing is going at home."
            },
            {
              "kind": "p",
              "text": "That last assessment is why the conversation matters more than the examination. [Our children's dentistry page](/general-dentistry/child-dentistry/) goes through what we cover at a child's appointment in more detail."
            }
          ]
        }
      ]
    },
    {
      "id": "and-what-doesnt-happen-title",
      "title": "And what doesn't happen",
      "blocks": [
        {
          "kind": "p",
          "text": "There is no drill, there are no needles, and X-rays are not routine. Most of what parents brace for at a first visit simply is not part of it, and nothing gets started that you have not agreed to."
        },
        {
          "kind": "table",
          "head": [
            "What parents often picture",
            "What actually happens"
          ],
          "rows": [
            [
              "A drill",
              "There is no drill at a routine first visit"
            ],
            [
              "An injection",
              "There are no needles at a routine first visit"
            ],
            [
              "A set of X-rays",
              "X-rays are not routine this early, and are only taken if there is a specific reason"
            ],
            [
              "Being asked to wait outside",
              "Your child usually sits in your lap, and you stay in the room"
            ],
            [
              "A long appointment",
              "Commonly around half an hour, and often less for a very young child"
            ],
            [
              "Being told off for the sugar or the bottle",
              "Questions about habits, not judgment about them"
            ]
          ]
        }
      ]
    },
    {
      "id": "how-to-get-your-child-ready-title",
      "title": "How to get your child ready — and what not to say",
      "blocks": [
        {
          "kind": "p",
          "text": "The preparation that matters most is what you leave out."
        },
        {
          "kind": "p",
          "text": "Children do not arrive frightened of the dentist. They arrive with whatever words they have heard. If the only sentence your child has about a dentist is \"it will not hurt\", you have handed them a word they did not have before, attached to a place they have never been."
        },
        {
          "kind": "p",
          "text": "So keep these out of the conversation beforehand:"
        },
        {
          "kind": "ul",
          "items": [
            "Hurt and pain, including in the reassuring form — \"it will not hurt\" plants the idea that it might",
            "Needle, shot, drill, pull — none of which belong at a first visit anyway",
            "Brave — it tells a child there is something here to be brave about",
            "Your own dentist stories. Whatever happened to you at nine does not need to travel."
          ]
        },
        {
          "kind": "p",
          "text": "What to say instead is almost disappointingly plain. Someone is going to count your teeth. We are going in the morning. You can sit on my lap."
        },
        {
          "kind": "p",
          "text": "A few practical things that genuinely help:"
        },
        {
          "kind": "ul",
          "items": [
            "Book a morning slot. A rested toddler is a different proposition from one who has been at nursery all day.",
            "Read a picture book about a dentist, a few days ahead rather than the night before.",
            "Let them bring something — a toy, a blanket, whatever usually travels.",
            "Keep your own voice flat and ordinary. Children read tone long before they understand sentences."
          ]
        },
        {
          "kind": "p",
          "text": "And if you are already in the habit, keep going with the [brushing routines at home](/general-dentistry/oral-hygiene/). A child who is used to someone looking in their mouth has a much easier first appointment."
        }
      ]
    },
    {
      "id": "do-baby-teeth-need-fillings-title",
      "title": "Do baby teeth need fillings?",
      "blocks": [
        {
          "kind": "p",
          "text": "Yes — baby teeth hold the space for the adult teeth coming in behind them, and they hurt just as much when they decay."
        },
        {
          "kind": "p",
          "text": "This is the question parents ask most often, usually in the form of: but they fall out anyway."
        },
        {
          "kind": "p",
          "text": "They do. But each baby tooth is holding a space in the jaw for the adult tooth sitting underneath it, waiting. If a baby tooth is lost too early, the teeth either side tend to drift into the gap, and the adult tooth underneath can find there is no longer room for it to come up where it should."
        },
        {
          "kind": "figure",
          "image": "blogBabyTeethSpace"
        },
        {
          "kind": "p",
          "text": "There is also the simpler point. Decay in a baby tooth behaves like decay in any tooth. It hurts. It can get infected. It keeps children awake and off school. A child does not experience a baby tooth as temporary."
        },
        {
          "kind": "p",
          "text": "Whether a particular tooth gets filled depends on how much decay there is and how long that tooth has left in the mouth — a tooth that is weeks from falling out is a different conversation from one with five years to go. That is a judgment made tooth by tooth, with you, after a look."
        }
      ]
    },
    {
      "id": "what-a-dental-home-means-title",
      "title": "What a \"dental home\" means, and why it matters",
      "blocks": [
        {
          "kind": "p",
          "text": "A dental home is an ongoing relationship with one dental provider, and the AAPD says it should start no later than twelve months."
        },
        {
          "kind": "p",
          "text": "It is a term you will almost never see on a parenting page, and it is the most useful idea in this whole subject. [The American Academy of Pediatric Dentistry](https://www.aapd.org/media/policies_guidelines/p_dentalhome.pdf) defines it as a continuing relationship with a primary dental care provider — somebody who knows the child, has seen the mouth before, and is delivering care in a coordinated way over years rather than appointment by appointment."
        },
        {
          "kind": "p",
          "text": "The reason that matters is simple. Most of what protects a child's teeth is not treatment. It is somebody noticing a pattern across three visits that was invisible at any one of them."
        },
        {
          "kind": "p",
          "text": "It is also why a family practice suits this well. The dentist who already knows your mouth, your family's history and how brushing actually goes in your house is in a better position on your child's second visit than a stranger is on their first. And bringing everyone to one place on one morning is simply easier to keep up — which, over fifteen years, is most of the battle."
        }
      ]
    },
    {
      "id": "if-it-goes-badly-title",
      "title": "If it goes badly",
      "blocks": [
        {
          "kind": "p",
          "text": "A first visit that ends in tears is not a failed visit. It is a first visit."
        },
        {
          "kind": "p",
          "text": "Some children open wide. Some will not get out of your arms. If your child will not open their mouth, the appointment gets shorter rather than forced — what matters is that they came, nothing bad happened, and the room is now a place they have been. Children who come back usually settle within a visit or two."
        },
        {
          "kind": "p",
          "text": "The thing that genuinely makes it worse is waiting until something hurts. A child whose first experience of a dentist is a toothache at two in the morning learns something quite different from a child who met the same room while nothing was wrong."
        },
        {
          "kind": "p",
          "text": "If you are booking after a long gap, or for a child who has had a difficult time somewhere else, say so when you call. It changes how we plan the appointment. [What to expect as a new patient](/patient-information/new-patients/) covers the practical side of a first appointment with us."
        }
      ]
    },
    {
      "id": "bringing-your-family-to-one-practice-in-bensalem-title",
      "title": "Bringing your family to one practice in Bensalem",
      "blocks": [
        {
          "kind": "p",
          "text": "Amazing Smiles By Design is a general and family dental practice. We see children alongside their parents and grandparents, which is exactly what a dental home looks like in practice — one place, one set of records, one relationship that carries on."
        },
        {
          "kind": "p",
          "text": "We are not a pediatric specialty practice, and we will tell you if your child would be better served by one."
        },
        {
          "kind": "p",
          "text": "Dr. Keyur Dudhat grew up in Lansdale, took his undergraduate degree at Penn State and his DMD at Temple. Our hygienists get named in reviews more often than anything else about us, which tells you where the patient experience actually comes from. The practice holds a 4.8 rating from 223 reviews."
        },
        {
          "kind": "p",
          "text": "For families without dental insurance, there is [a membership plan for children without insurance](/specials/) that covers routine visits across the year — worth asking about when you call. And [what a child's visit covers here](/general-dentistry/child-dentistry/) sets out the detail."
        },
        {
          "kind": "cta",
          "buttons": [
            {
              "label": "Book Your Family In",
              "href": "/patient-information/scheduling/"
            }
          ]
        }
      ]
    },
    {
      "id": "when-to-call-sooner-title",
      "title": "When to call sooner",
      "blocks": [
        {
          "kind": "p",
          "text": "Do not wait for a scheduled checkup if your child has:"
        },
        {
          "kind": "ul",
          "items": [
            "Toothache, or pain that wakes them at night",
            "Swelling of the face, cheek or gum, or a lump on the gum near a tooth",
            "A knocked-out, chipped or loosened tooth after a fall or a knock",
            "A white, brown or dark spot on a tooth, particularly along the gum line",
            "Bleeding gums that do not settle, or gums that look red and puffy",
            "Refusing to eat or drink because something in the mouth hurts"
          ]
        },
        {
          "kind": "p",
          "text": "Call the practice and describe what is happening — (215) 639-5331, or text the same number."
        },
        {
          "kind": "p",
          "text": "**When it is an emergency.** Go to an emergency room, not a dental office, if there is facial swelling that is spreading or closing an eye, swelling affecting breathing or swallowing, a high fever alongside mouth swelling, uncontrolled bleeding, or a head injury along with the dental injury. Those need a hospital."
        },
        {
          "kind": "note",
          "text": "Reviewed by Dr. Keyur Dudhat, DMD. Clinical guidance in this article follows the American Academy of Pediatric Dentistry and the American Dental Association. It is general information, not a diagnosis — anything specific to your child needs a look."
        }
      ]
    }
  ],
  "faqs": {
    "id": "childs-first-visit-faqs-title",
    "title": "Frequently asked questions",
    "items": [
      {
        "question": "Do baby teeth need fillings?",
        "answer": "Yes, they do. Baby teeth hold the space for the adult teeth coming in behind them, and a tooth lost too early can let the others drift into that gap. Decay in a baby tooth also hurts, gets infected and keeps children off school, exactly as it would in an adult tooth. Whether a particular tooth is filled depends on how much decay there is and how long that tooth has left."
      },
      {
        "question": "My child is already four. Is it too late for a first visit?",
        "answer": "No. The guidance is a target, not a deadline you have missed, and plenty of first visits happen at three, four or five. Nobody is going to comment on it. The only thing that changes is that there may be a little more to look at, which is a reason to book rather than a reason to put it off further."
      },
      {
        "question": "What should I avoid saying before the appointment?",
        "answer": "Leave out words your child has not yet connected with a dentist, including hurt, pain, needle, drill and pulling. Even saying it will not hurt plants the idea that it might. It also helps not to pass on your own feelings about the dentist. Keep it short and ordinary: someone is going to count your teeth."
      },
      {
        "question": "What if my child cries or won't open their mouth?",
        "answer": "That happens often and it is not a wasted appointment. A first visit that ends in tears is still a first visit, and children who come back usually settle quickly once the room is familiar. If your child will not open their mouth, the exam gets shorter rather than forced, and we pick it up next time."
      },
      {
        "question": "Will my child need X-rays at the first visit?",
        "answer": "Usually not. X-rays are not routine at a first visit and are taken only when there is a specific reason, such as teeth that sit too tightly together to see between. If any are suggested, you should be told what is being looked for before anything happens."
      },
      {
        "question": "How long does a first visit take?",
        "answer": "Usually around half an hour, and often less for a baby or a very young toddler. A good portion of that is talking with you rather than working on your child. Booking a morning slot, when a young child is rested, tends to go better than an appointment after nursery."
      },
      {
        "question": "Should I bring my child along to my own appointment first?",
        "answer": "It is one of the most useful things you can do, and it costs nothing. Your child sees the room, the chair and the lights while nothing is expected of them, and watches you be entirely relaxed about it. By the time their own appointment comes round, none of it is new."
      },
      {
        "question": "Does the whole family need to see the same dentist?",
        "answer": "No, but there is a reason the AAPD frames it the way it does. It recommends every child has a dental home, meaning one ongoing relationship with a dental provider rather than a series of one-off visits. A practice that already sees you can be that for your child, and it tends to be easier to keep up."
      }
    ]
  },
  "finalCta": {
    "id": "ready-when-you-are-title",
    "title": {
      "lead": "Ready",
      "accent": "when you are."
    },
    "body": "If your child has a tooth through, it is time. If your child is three and this has been on the list for a while, it is also time, and the conversation will be shorter than you think. Call and tell us how old your child is and how they are likely to find it. We will plan the appointment around that. After the first visit, see [how often children need to come back](/blog/how-often-should-you-see-a-dentist/). Amazing Smiles By Design · 3101 Bristol Road, Suite 1, Bensalem, PA 19020 · (215) 639-5331, call or text. We are open Monday 8–6, Tuesday 8–5, Wednesday 8–6 and Thursday 8–2, and closed Friday through Sunday. Four dental practices share 3101 Bristol Road — we are Suite 1.",
    "buttons": [
      {
        "label": "Book Your Family In",
        "href": "/patient-information/scheduling/"
      },
      {
        "label": "Call or Text (215) 639-5331",
        "href": "tel:+12156395331"
      }
    ]
  },
  "related": {
    "label": "Children's dentistry",
    "href": "/general-dentistry/child-dentistry/"
  }
};
