import type { Breed } from "../schema/breed.types";

export const french_spaniel: Breed = {
  slug: "french-spaniel",
  name: "French Spaniel",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Epagneul Français",
    "Épagneul Français"
  ],

  group: "Continental pointing spaniels and versatile gundogs",

  origin: {
    country: "France",
    region:
      "Rural France (descended from medieval European bird-hunting spaniels)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Epagneul_Fran%C3%A7ais_Fond_Blanc.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Epagneul_Fran%C3%A7ais_Fond_Blanc.jpg",
      title: "Epagneul Français Fond Blanc.jpg",
      description:
        "Cutout profile of a female French Spaniel set against a plain white background, highlighting its brown-and-white feathered coat and balanced outline.",
      creator: "Desaix83 (after Canarian)",
      uploader: "Desaix83",
      capturedOn: "2013-09-21",
      uploadedOn: "2015-02-20",
      width: 300,
      height: 260,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Image by Desaix83, adapted from work by Canarian, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Epagneul_Fran%C3%A7ais_Fond_Blanc.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/French_Spaniel_or_%C3%89pagneul_Fran%C3%A7ais.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:French_Spaniel_or_%C3%89pagneul_Fran%C3%A7ais.JPG",
      title: "French Spaniel or Épagneul Français.JPG",
      description:
        "Female French Spaniel photographed outdoors in France, showing its long wavy-fringed drop ears, brown markings, and athletic stance.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2013-09-21",
      uploadedOn: "2013-09-23",
      width: 492,
      height: 412,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:French_Spaniel_or_%C3%89pagneul_Fran%C3%A7ais.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    }
  ],

  overview: {
    summary:
      "A graceful, muscular pointing spaniel from France prized for its silky brown-and-white feathered coat, steady upland hunting instinct, and remarkably calm, gentle nature indoors.",

    description:
      "The French Spaniel is a medium-to-large pointing dog combining refined lines with solid working muscle. Slightly longer than tall, it wears a dense, flat, silky white coat patterned with irregular brown markings ranging from cinnamon to deep liver, set off by long feathering along the ears, legs, and tail. Its well-proportioned head carries large dark-amber eyes with a soft, attentive gaze and supple drop ears resting close to the cheeks. Outdoors in woods, fields, or marshes, this dog hunts methodically, freezes cleanly on point, and retrieves reliably from land and water. Indoors, it shifts readily into a quiet, mild-mannered companion that forms close, trusting bonds with everyone in the household.",

    history:
      "One of Europe's oldest pointing spaniels, the French Spaniel descends from the medieval 'Chien d'Oysel' bird dogs described by Gaston Fébus in the fourteenth century and used alongside falconers and netters. By the seventeenth century, these spaniels were prized hunters at the royal estates around Versailles for locating partridge and pheasant. Competition from imported British pointers and setters during the nineteenth century pushed the breed close to disappearance. Dedicated French enthusiasts intervened near the turn of the twentieth century—following the first formal breed description drafted in 1891—and rebuilt pure working lines. Introduced to Canada in 1974 and still uncommon in many regions, the breed remains valued by upland hunters and active families alike for its field endurance and gentle home manners.",

    originalPurpose:
      "Locating, pointing, and retrieving feathered and furred game across woods, open plains, and marshes, originally for net hunters and falconers.",

    currentRoles: [
      "Versatile pointing and retrieving hunting dog",
      "Participant in field trials, hunt tests, and tracking",
      "Calm, affectionate family companion",
      "Therapy and visiting dog suited by its mild, steady temperament"
    ]
  },

  physical: {
    sizeCategory: "Medium to large",

    height: {
      unit: "cm",
      male: {
        min: 56,
        max: 61
      },
      female: {
        min: 55,
        max: 59
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 23,
        max: 27
      },
      female: {
        min: 20,
        max: 27
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Dense, flat, silky coat with generous wavy feathering along the ears, backs of the legs, chest, underside, and tail; hair stays short and fine on the head.",

    coatLength: "Medium",

    coatColors: [
      "White and brown (brown shades range from cinnamon to dark liver)",
      "Irregular brown patches with light to moderate flecking or roaning",
      "A narrow white blaze on the forehead is favored, though an all-brown head is also accepted"
    ],

    sheddingLevel:
      "Moderate; sheds steadily throughout the year and needs routine brushing to lift dead hair from the feathering.",

    droolingLevel:
      "Low to moderate; well-joined upper lips limit everyday drooling, though heavy exercise can cause minor moisture.",

    distinctiveFeatures: [
      "Balanced, muscular, slightly rectangular build suited to sustained field work",
      "Withers height of 56 to 61 cm in males and 55 to 59 cm in females, allowing 2 cm above or 1 cm below",
      "Typical adult weight of 23 to 27 kg in males and 20 to 27 kg in females",
      "Exclusively white-and-brown silky coat with long feathering and brown-pigmented nose, lips, and eye rims",
      "Proudly carried head with a moderate stop and slightly curved nasal bridge",
      "Complete scissor bite (a level pincer bite is also tolerated)",
      "Large, oval dark-amber eyes conveying warmth and alertness",
      "Long, supple, well-set-back drop ears fringed with wavy hair lying close to the cheeks",
      "Deep chest reaching the elbows with well-rounded ribs and strong bone",
      "Feathered tail set slightly below the backline, tapering toward the tip and carried horizontally or gently curved in motion",
      "Compact oval feet with tight toes and sturdy dark pads"
    ]
  },

  temperament: {
    traits: [
      "Mild-mannered, affectionate, and deeply loyal to household members",
      "Remarkably calm and quiet inside the home once exercised",
      "Quick to learn, attentive, and eager to cooperate with its handler",
      "Friendly and poised with unfamiliar guests, showing neither shyness nor aggression",
      "Patient, gentle, and playful around children",
      "Driven, methodical, and persistent when hunting across land or water",
      "Peaceable and sociable alongside other dogs",
      "Sensitive to harsh handling or raised voices, thriving on calm encouragement",
      "Strongly attached to its people and unhappy when left isolated for long stretches"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 2,
      trainability: 4,
      barking: 2,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an endurance-built pointing dog that needs substantial daily outdoor exercise and scent work before relaxing indoors.",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Long daily trail hikes or brisk walks",
        "Supervised off-leash running in a securely fenced field",
        "Swimming and water retrieving sessions",
        "Scent tracking, pointing drills, and structured fetch",
        "Dog sports such as agility, obedience, and rally"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush two to three times weekly with a pin brush and metal comb to prevent knots in the long ear, leg, chest, and tail feathering.",

      bathing:
        "Bathe every six to eight weeks or after muddy field outings using a gentle, moisturizing dog shampoo.",

      notes: [
        "Check and comb out the feathering right after brush or woodland walks to clear burrs, seeds, and twigs.",
        "Inspect and dry the heavily feathered drop ears weekly—and after swimming—using a veterinarian-approved ear cleanser.",
        "Trim stray fur between the paw pads regularly to prevent mud buildup and improve traction.",
        "Clip nails every two to three weeks.",
        "Brush teeth several times a week with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy; naturally biddable, intelligent, and keen to work closely with its handler when taught gently.",

      tips: [
        "Use calm, reward-based training exclusively; harsh corrections or shouting can make this sensitive breed withdraw.",
        "Introduce leash manners and basic cues early to channel enthusiasm into attentive teamwork.",
        "Tap into natural pointing and retrieving instincts through structured scent and fetch exercises.",
        "Build a dependable recall early so strong bird and wildlife scents do not pull the dog out of range."
      ],

      socialization:
        "Give puppies steady, positive exposure to varied people, friendly dogs, everyday sounds, and new places. Early experiences reinforce their naturally poised, sociable temperament."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool and damp climates, where the dense, weather-resistant coat offers reliable protection",
        "Warm climates, provided shade, indoor cooling, and fresh water are always available and vigorous outings are scheduled during cooler hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; strongly people-oriented, this breed struggles with long daily stretches alone and can develop separation distress without regular companionship."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food formulated for active medium-to-large adult breeds, matched to life stage and workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to six months of age.",
      adult:
        "Two measured meals per day to sustain energy and support digestive safety.",
      senior:
        "Two portion-controlled meals per day adjusted for lower activity and healthy joint weight."
    },

    guidelines:
      "Portion daily meals using a digital kitchen scale or measuring cup and adjust amounts so the ribs remain easy to feel under a lean, muscular coat. Split daily intake into two meals, avoid intense running right before or after eating to help reduce bloat risk, and keep fresh water available at all times.",

    considerations: [
      "Maintain a lean, athletic weight to protect the hips and joints during active field work.",
      "Include training treats in the daily calorie budget to prevent excess weight gain.",
      "Schedule quiet rest periods around mealtimes because deep-chested sporting dogs carry a risk of gastric dilatation-volvulus (bloat).",
      "Increase calorie and protein intake moderately during peak hunting seasons."
    ],

    note:
      "Exact calorie requirements depend on age, metabolism, weather, and daily workload. Consult a veterinarian for individualized feeding amounts."
  },

  health: {
    overview:
      "The French Spaniel is generally sturdy and active, with a typical life expectancy of 10 to 12 years. Key breed health priorities center on DNA screening for an established inherited sensory neuropathy called Acral Mutilation Syndrome (AMS) and radiographic evaluation for hip dysplasia, alongside routine ear care for its heavily feathered drop ears.",

    commonConditions: [
      "Acral Mutilation Syndrome (AMS) — an established autosomal recessive sensory neuropathy linked to a point mutation upstream of the GDNF gene (GDNF-AS); affected puppies typically develop loss of pain sensation in the paws around four months of age, often leading to licking, biting, or self-injury of the toes, while motor function and reflexes stay normal; preventable through parent DNA testing",
      "Hip dysplasia — developmental malformation of the hip joint that can lead to stiffness and osteoarthritis, managed through pre-breeding radiographic screening",
      "Otitis externa — ear-canal inflammation and infections promoted by long, heavily feathered drop ears that limit airflow and retain moisture after water work",
      "Eyelid conformation issues — occasional reports of entropion (inward-rolling eyelids) or ectropion (outward-sagging eyelids) that may require veterinary evaluation",
      "Gastric dilatation-volvulus (GDV / bloat) — a sudden, life-threatening stomach twisting risk shared by deep-chested sporting breeds that requires emergency veterinary care",
      "Field-related minor injuries — brush scrapes, paw cuts, or thorn punctures incurred during active hunting"
    ],

    preventiveCare: [
      "Confirm that breeding parents have verified DNA test results for Acral Mutilation Syndrome (AMS) and radiographic hip clearances.",
      "Check and dry the feathered drop ears thoroughly after swimming, baths, or damp outings.",
      "Keep body weight lean from puppyhood onward to limit joint strain.",
      "Feed two smaller daily meals and rest the dog before and after eating to help reduce bloat risk.",
      "Maintain year-round tick, flea, and heartworm prevention, particularly when working in woods or wetlands.",
      "Schedule annual veterinary wellness exams and routine dental and eye checks."
    ],

    recommendedScreenings: [
      "DNA test for the GDNF-associated Acral Mutilation Syndrome (AMS) variant prior to breeding",
      "Radiographic hip dysplasia evaluation prior to breeding",
      "Periodic ophthalmic examination by a board-certified veterinary ophthalmologist"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep gums healthy around the complete scissor bite.",

    earCare:
      "Inspect the long, wavy-fringed drop ears weekly for moisture, odor, or redness, cleaning gently with a veterinarian-recommended cleanser and drying carefully.",

    skinCare:
      "Part the silky coat weekly while brushing to check for ticks, burrs, or skin scrapes from brush work, keeping feathering detangled so the skin breathes cleanly."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families and individuals wanting a gentle, calm, and deeply affectionate sporting companion",
      "Committed first-time dog owners ready to meet daily exercise needs with a highly cooperative breed",
      "Upland hunters and outdoor enthusiasts seeking a versatile pointing and retrieving partner",
      "Homes with a securely fenced yard or regular access to safe open trails",
      "Multi-pet households looking for a sociable, even-tempered dog around children and other dogs"
    ],

    notIdealFor: [
      "Low-activity households seeking a minimal-exercise indoor companion",
      "Apartments without reliable daily access to outdoor running and scent-work space",
      "Owners frequently away for long workdays, as prolonged isolation can trigger separation distress",
      "Handlers who use loud, stern, or punitive training methods",
      "People seeking an aloof or territorial guard dog"
    ]
  },

  funFacts: [
    "Tracing back to medieval European 'Chien d'Oysel' bird dogs mentioned in fourteenth-century hunting writings, the French Spaniel is among the oldest pointing spaniels in Europe.",
    "During the seventeenth century, French royalty kept these spaniels at Versailles to hunt pheasants and partridges.",
    "Owners prize the breed's clear 'on/off switch'—a tireless, focused hunter in open country that turns remarkably quiet and relaxed inside the house.",
    "Unlike flushing spaniels that drive game immediately into flight, the French Spaniel freezes on point to mark birds before retrieving.",
    "Standing up to 61 cm at the shoulder, the French Spaniel ranks alongside the Irish Water Spaniel as one of the tallest spaniel breeds."
  ],

  faq: [
    {
      question: "What is a French Spaniel?",
      answer:
        "The French Spaniel (Épagneul Français) is an ancient, medium-to-large pointing and retrieving gundog from France recognized by its silky brown-and-white feathered coat, steady field ability, and calm, affectionate household manners."
    },
    {
      question: "How tall and heavy is a French Spaniel?",
      answer:
        "Adult males stand 56 to 61 cm at the withers and typically weigh 23 to 27 kg, while adult females stand 55 to 59 cm and weigh 20 to 27 kg."
    },
    {
      question: "How long does a French Spaniel live?",
      answer:
        "With balanced nutrition, consistent daily exercise, and preventive veterinary care, French Spaniels typically live 10 to 12 years."
    },
    {
      question: "Do French Spaniels shed much, and how should they be groomed?",
      answer:
        "They shed moderately year-round. Brushing two to three times a week keeps their flat coat and long ear, leg, and tail feathering tangle-free, alongside weekly drop-ear checks."
    },
    {
      question: "Can a French Spaniel live in an apartment?",
      answer:
        "Usually not. Even though they settle quietly indoors, their high outdoor energy and endurance fit much better in a home with a securely fenced yard and ample daily exercise."
    },
    {
      question: "Are French Spaniels easy to train?",
      answer:
        "Yes. They are intelligent, attentive, and eager to cooperate, responding quickly to calm, reward-based training—though harsh corrections can easily undermine their confidence."
    },
    {
      question: "Are French Spaniels good with children and other pets?",
      answer:
        "Yes. Their patient, gentle, and sociable temperament makes them dependable companions for children and peaceable housemates for other dogs."
    },
    {
      question: "What health screenings are recommended for a French Spaniel?",
      answer:
        "Pre-breeding health screening centers on DNA testing for Acral Mutilation Syndrome (AMS) and radiographic hip dysplasia evaluations, along with periodic specialist eye exams."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-french-spaniel-official-standard",
    "fci-french-spaniel-nomenclature",
    "scc-epagneul-francais-standard",
    "ckc-french-spaniel-breed-standard",
    "ukc-french-spaniel-breed-standard",
    "akc-french-spaniel-breed-profile",
    "club-epagneul-francais-health",
    "pmc-french-spaniel-ams-gdnf-2016",
    "omia-french-spaniel-ams",
    "the-dog-api",
    "wikimedia-epagneul-francais-fond-blanc",
    "wikimedia-french-spaniel-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Scientific Name: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Catalog-wide domestic-dog taxonomy verified via NatureServe Explorer; breed standards do not state binomial names."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "Standard heading: FRENCH SPANIEL (Epagneul français)"
        },
        {
          id: "fci-french-spaniel-nomenclature",
          role: "verified",
          locator: "Official nomenclature: EPAGNEUL FRANÇAIS (175)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Épagneul Français"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Verified across FCI Standard No. 175, FCI Nomenclature, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "Group 7 Pointing Dogs; Section 1.2 Continental Pointing Dogs, Spaniel type; With working trial"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Sporting Dogs"
        },
        {
          id: "ukc-french-spaniel-breed-standard",
          role: "cited",
          locator: "Gun Dog Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Expressed in plain user-facing terminology without registry or show group names."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "ORIGIN: France"
        },
        {
          id: "fci-french-spaniel-nomenclature",
          role: "verified",
          locator: "Country of origin: France; definitive FCI acceptance 1955-06-25"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: France"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "UTILIZATION, BRIEF HISTORICAL SUMMARY, GENERAL APPEARANCE, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "scc-epagneul-francais-standard",
          role: "verified",
          locator: "Description générale, Historique, Comportement"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Origin (Versailles, Canada 1974, CKC 1985), Temperament, Activity Level"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (Gaston Fébus 14th century, 19th-century standardization)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Rewritten in original prose synthesizing FCI Standard No. 175, SCC, CKC, and The Dog API factual points; corrected earlier conflation of the 1891 standard and early 20th-century club revival."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "HEAD, BODY, TAIL, LIMBS, COAT, COLOUR (White and brown only), SIZE"
        },
        {
          id: "scc-epagneul-francais-standard",
          role: "verified",
          locator: "Description générale, Poil plat et soyeux"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Coat, Colour (white with brown markings)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (17 species-wide color variants)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Follows FCI Standard No. 175 and CKC requiring white-and-brown coat exclusively (brown from cinnamon to dark liver); excluded non-breed species colors from The Dog API."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers — Males 56 to 61 cm; Females 55 to 59 cm (tolerance +2 cm / -1 cm)"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Height/Weight: Adult male 22–24 in (56–61 cm) at shoulder"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 56–61 cm, females 53–58 cm"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Kept official FCI Standard No. 175 centimetres (56–61 cm males, 55–59 cm females). The Dog API lists 53–58 cm for females; official FCI standard retained."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: males 23–27 kg, females 20–27 kg"
        },
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Poids: NP (non précisé)"
        },
        {
          id: "fci-french-spaniel-official-standard",
          role: "cited",
          locator: "SIZE section specifies height only without fixed numeric weight limits"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Neither FCI Standard No. 175 nor the live SCC profile ('Poids: NP') publishes fixed numeric weight ranges. Stored 23–27 kg (males) and 20–27 kg (females) directly from The Dog API in published kilograms without unit conversion."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-french-spaniel-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-12 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-12 years"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Updated from 10–13 years to 10–12 years to match both the live AKC breed profile and The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "COAT: Close and silky with feathering"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Coat and Grooming sections"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "Lips: Well-joined, not overly pendulous"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Well-fitted lips keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Balanced, frank, gentle, calm, docile, eager hunter, sociable"
        },
        {
          id: "scc-epagneul-francais-standard",
          role: "verified",
          locator: "Comportement: Doux, débonnaire, intelligent, supporte mal les brutalités, très attaché à son maître"
        },
        {
          id: "akc-french-spaniel-breed-profile",
          role: "verified",
          locator: "Breed tagline: intelligent, sociable, gentle"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, intelligent, calm, adaptable, eager to please"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Comportement et vie de famille"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "cited",
          locator: "Temperament and Activity Level"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 ratings based on documented calm household docility, high sociability, and energetic hunting drive."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Vivre en ville, Alimentation & Santé"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "cited",
          locator: "Activity Level and Grooming"
        }
      ],
      verifiedOn: null,
      note:
        "General care combining daily pointing-dog exercise with feathered coat and drop-ear maintenance."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "UTILIZATION: Pointing dog"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Activity Level: Hardy breed that likes to cover ground and requires substantial outdoor exercise"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "cited",
          locator: "Activity Level"
        }
      ],
      verifiedOn: null,
      note:
        "Estimated 60–90 minutes daily reflects the exercise demands of an endurance continental pointing spaniel."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Vivre en ville: adapts if exercised very regularly, but primary vocation is hunting and dislikes solitude"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial evaluation that high daily outdoor exercise needs make a house with a yard generally better suited than an apartment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "verified",
          locator: "Vivre en ville: hunting vocation and regular outdoor exercise requirements"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Coat: Medium-length weatherproof coat"
        },
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "COAT: Dense, flat, silky coat"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Vivre en ville: Très attaché à son maître, l'Epagneul Français supporte mal la solitude"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Alimentation & Santé: diet adapted to lifestyle and activity"
        }
      ],
      verifiedOn: null,
      note: "General nutrition guidance for active medium-to-large sporting breeds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Alimentation & Santé"
        }
      ],
      verifiedOn: null,
      note: "General divided-meal feeding schedule for deep-chested sporting dogs."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "Plassais et al. (2016, PLOS Genetics): Autosomal recessive GDNF-AS point mutation causing Acral Mutilation Syndrome in French Spaniels"
        },
        {
          id: "omia-french-spaniel-ams",
          role: "verified",
          locator: "OMIA 001514-9615: Acral mutilation syndrome in French Spaniel"
        },
        {
          id: "club-epagneul-francais-health",
          role: "verified",
          locator: "Hip dysplasia screening encouragement for breeding parents"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Combines peer-reviewed genetic confirmation of AMS (GDNF-AS variant) with French parent club hip dysplasia screening guidance."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "Clinical onset (~4 months), acral analgesia, paw self-mutilation, normal motor/proprioception, autosomal recessive chr4.g.70,875,561C>T GDNF-AS mutation"
        },
        {
          id: "omia-french-spaniel-ams",
          role: "verified",
          locator: "OMIA 001514-9615: French Spaniel listed among affected sporting breeds"
        },
        {
          id: "club-epagneul-francais-health",
          role: "verified",
          locator: "Dysplasie des hanches (hip dysplasia) screening"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Distinguishes genetically established AMS (Plassais et al. 2016 / OMIA), parent-club screened hip dysplasia, anatomical drop-ear infection risk, occasional eyelid reports, and deep-chested GDV risk."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "club-epagneul-francais-health",
          role: "cited",
          locator: "Parent hip dysplasia screening recommendations"
        },
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "cited",
          locator: "DNA screening for recessive GDNF-AS AMS variant"
        }
      ],
      verifiedOn: null,
      note: "General preventive health routine tailored to sporting spaniels."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "Validated GDNF-AS point mutation test for Acral Mutilation Syndrome"
        },
        {
          id: "club-epagneul-francais-health",
          role: "verified",
          locator: "Dépistage de la dysplasie des hanches (hip dysplasia screening)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Reflects peer-reviewed AMS DNA testing and French parent club hip dysplasia screening recommendations."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Complete scissor bite"
        }
      ],
      verifiedOn: null,
      note: "General canine dental care guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "cited",
          locator: "Ears: Set well back, lying close to cheeks, fringed with wavy hair"
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear hygiene for feathered gundog ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "cited",
          locator: "COAT: Dense, flat, silky coat with feathering"
        }
      ],
      verifiedOn: null,
      note: "General coat and skin inspection guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-epagneul-francais-standard",
          role: "cited",
          locator: "Comportement, Vivre en ville"
        },
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "cited",
          locator: "Temperament and Activity Level"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability assessment based on calm indoor manners, high trainability, strong social attachment, and daily exercise needs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "ckc-french-spaniel-breed-standard",
          role: "verified",
          locator: "Origin: Versailles 17th-century engravings; shares largest-spaniel distinction with Irish Water Spaniel"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.history: Gaston Fébus 14th-century writings"
        },
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "Pointing utility and height up to 61 cm"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Verified historical and conformational facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-french-spaniel-official-standard",
          role: "verified",
          locator: "Height (56–61 cm males, 55–59 cm females), white-and-brown coat, pointing role"
        },
        {
          id: "akc-french-spaniel-breed-profile",
          role: "verified",
          locator: "Lifespan (10–12 years) and temperament"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (23–27 kg males, 20–27 kg females) and lifespan (10–12 years)"
        },
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "AMS DNA screening"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "FAQ answers synthesize verified kennel club, API, and peer-reviewed veterinary facts in original prose."
    }
  },

  updatedOn: "2026-11-26"
};
