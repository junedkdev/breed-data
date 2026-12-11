import type { Breed } from "../schema/breed.types";

export const poodle: Breed = {
  slug: "poodle",
  name: "Poodle",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Caniche",
    "Pudel",
    "Standard Poodle",
    "Miniature Poodle",
    "Toy Poodle",
    "Medium Poodle"
  ],

  group:
    "Companion and Toy Dogs (also grouped as Non-Sporting and Toy Dogs)",

  origin: {
    country: "Germany and France",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Standard_Poodle_black_lying_down.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Standard_Poodle_black_lying_down.jpg",
      title: "Standard Poodle black lying down.jpg",
      description:
        "An outdoor portrait of a black Standard Poodle resting on the ground, highlighting its finely sculpted head, straight muzzle, expressive dark almond eyes, close-hanging ears, and thick curly coat.",
      creator: "Belinda Hankins Miller",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-09-18",
      uploadedOn: "2007-09-24",
      width: 1828,
      height: 1827,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Belinda Hankins Miller, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Standard_Poodle_black_lying_down.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Standard_Poodle_black_male_sitting.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Standard_Poodle_black_male_sitting.jpg",
      title: "Standard Poodle black male sitting.jpg",
      description:
        "A black male Standard Poodle named Theo seated upright, displaying his alert head carriage, trim throat free of loose skin, and springy dark curls.",
      creator: "A W",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-06-29",
      uploadedOn: "2007-07-05",
      width: 854,
      height: 1279,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by A W, Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Standard_Poodle_black_male_sitting.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A remarkably clever, athletic, and dignified water-retrieving breed raised in four distinct sizes, pairing keen working agility and rapid trainability with warm, people-centred companionship.",

    description:
      "The Poodle is an evenly balanced, lightly built yet muscular dog recognized around the world for its sharp intellect, buoyant stride, and signature curly or corded single coat. Never clunky or overly delicate, it carries a finely chiselled head high on a strong, gently arched neck free of loose throat skin. Its oval skull meets a straight muzzle nearly matching skull length (about nine-tenths), paired with dark almond eyes and long, flat pendant ears framing the cheeks. Its thick, elastic coat grows either in tight, even woolly curls or in heavy cords at least 20 cm long, traditionally clipped to leave limbs mobile while shielding the chest and joints. Whether in Standard, Medium, Miniature, or Toy size, the Poodle is warm, attentive, quick to pick up new cues, and happiest when sharing daily walks, swimming, games, or dog sports with its household.",

    history:
      "Descending from historic European water dogs—closely tied to the French Barbet—the Poodle was originally bred to swim into marshes and lakes to retrieve downed waterfowl. Its English name comes from the German word 'Pudel' (linked to splashing in water), while in France it has been called the 'Caniche' (from 'cane,' meaning female duck) since at least the mid-1700s, eventually becoming celebrated as France's national dog. Over the centuries, breeders gradually refined the breed into four distinct size categories—Standard, Medium, Miniature, and Toy—carrying its quick mind and agility from wildfowling and stage performances into modern homes, therapy work, and competitive canine sports.",

    originalPurpose:
      "Swimming and retrieving waterfowl from marshes and open water, later expanding into versatile working, performing, and companion roles.",

    currentRoles: [
      "Loyal family and household companion across four size varieties",
      "Competitor in obedience, agility, rally, tracking, and dock diving",
      "Water-retrieving sporting partner and therapy dog"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 24,
        max: 62
      },
      female: {
        min: 24,
        max: 62
      }
    },

    weight: {
      unit: null,
      male: null,
      female: null
    },

    lifespanYears: {
      min: 10,
      max: 18
    },

    coatType:
      "Dense, springy single coat with no shedding undercoat, growing either as abundant, fine, woolly, even curls or as thick, heavy cords measuring at least 20 cm in length; traditionally maintained in structured clips.",

    coatLength: "Medium",

    coatColors: [
      "Solid Black",
      "Solid White",
      "Solid Brown (deep, uniform warm brown)",
      "Solid Grey",
      "Solid Fawn (spanning pale cream and apricot through red fawn)",
      "Parti-coloured / two-colour (predominantly white with irregular patches of black, blue/grey, brown, or fawn)",
      "Black with fawn markings (tan-point pattern)",
      "Brown with fawn markings (tan-point pattern)"
    ],

    sheddingLevel:
      "Low; the dense curly or corded single coat catches loose hairs instead of dropping them freely around the house, so regular brushing and combing are essential to avoid mats",

    droolingLevel:
      "Low; snug, tidy lips resting cleanly over the lower jaw and a smooth, dewlap-free neck keep slobber minimal",

    distinctiveFeatures: [
      "Harmonious, athletic build slightly longer than tall, with shoulder height nearly equal to croup height",
      "Four recognized height categories at the withers: Standard (over 45 to 60 cm, with +2 cm tolerance up to 62 cm), Medium (over 35 to 45 cm), Miniature (over 28 to 35 cm), and Toy (24 to 28 cm, with a 1 cm lower tolerance to 23 cm)",
      "Finely sculpted head with a gently rounded oval skull, straight muzzle roughly nine-tenths of skull length, dark almond-shaped eyes, and flat pendant ears hanging close to the cheeks",
      "Complete scissor bite and a strong, slightly arched neck without dewlap held proudly upright",
      "Straight, parallel legs moving with a light, springy gait and a high-set tail carried obliquely upward in motion",
      "Abundant curly or corded single coat styled in practical or traditional clips"
    ]
  },

  temperament: {
    traits: [
      "Exceptionally bright, quick to grasp cues, and eager to work alongside people",
      "Warm, faithful, and closely bonded with its family",
      "Upbeat, playful, and alert with a light, springy energy",
      "Sociable and attentive, thriving on shared routines, games, and mental challenges",
      "Very responsive to calm, consistent training and prone to restlessness if left under-stimulated"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an energetic, agile dog in every size variety that stays happiest with brisk daily walks, retrieving or swimming, and regular mental challenges",

      minutesPerDay: {
        min: 45,
        max: 90
      },

      activities: [
        "Brisk daily walks and lively outdoor fetch sessions",
        "Swimming, water retrieves, and dock-diving play",
        "Agility, obedience, rally, and structured nosework",
        "Food puzzles, trick training, and interactive brain games"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Line-brush and comb all the way to the skin several times each week—or daily for longer or corded coats—to stop tangles and tight mats from forming.",

      bathing:
        "Wash regularly with a gentle dog shampoo and conditioner, removing all knots beforehand and drying the coat thoroughly afterward.",

      notes: [
        "Book routine grooming trims every four to eight weeks depending on coat length and clip style.",
        "Check hanging ears weekly for trapped moisture, wax, or odour, and clean gently as needed.",
        "Keep nails trimmed regularly and brush teeth several times a week with canine toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy; fast-learning and people-focused, excelling when lessons are upbeat, clear, and varied",

      tips: [
        "Use positive, reward-based methods with treats, praise, and play; harsh corrections are unnecessary and can dampen confidence.",
        "Rotate exercises and add new tricks or scent games so a sharp Poodle stays mentally engaged.",
        "Teach dependable recall and impulse control early, especially around water, wildlife, and busy streets."
      ],

      socialization:
        "Early, pleasant introductions to varied people, polite dogs, grooming tools, and everyday noises build calm confidence in every size variety."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and four-season regions with coat length adjusted for weather and warm indoor shelter in cold months",
        "Warm weather calls for shade, cool drinking water, and scheduling vigorous exercise during cooler hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely attached to its household, a Poodle can grow restless or vocal if left alone for long hours without companionship or enrichment."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food matched to the dog's specific size variety, age, and activity level.",

    feedingFrequency: {
      puppy:
        "Three to four small, measured meals a day until around six months of age.",
      adult:
        "Two measured meals a day to keep energy steady and body weight lean.",
      senior:
        "Two portion-controlled meals a day adjusted for lower activity, dental comfort, and joint health."
    },

    guidelines:
      "Measure every meal carefully according to size variety and daily exercise so the ribs remain easy to feel without excess fat. Keep fresh, clean water available at all times.",

    considerations: [
      "Keep treat portions modest so weight does not creep up, especially in smaller or less active dogs.",
      "For larger, deep-chested Poodles, avoid heavy running immediately before or after full meals and learn the early warning signs of bloat.",
      "Switch diets gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Daily calorie and nutrient targets differ dramatically between Toy, Miniature, Medium, and Standard Poodles; ask a veterinarian to tailor feeding amounts."
  },

  health: {
    overview:
      "Poodles across all size varieties have a broad typical lifespan of 10 to 18 years, though specific hereditary and age-related health risks differ by size and bloodline. Well-documented breed priorities include sebaceous adenitis (an immune-mediated inflammatory skin disorder destroying oil glands that requires lifelong care and has no single cure) and Addison's disease (hypoadrenocorticism)—both linked in peer-reviewed genetic research to a mid-20th-century founder bottleneck in Standard Poodles. Other documented concerns include progressive retinal atrophy (such as prcd-PRA) and inherited eye disorders, hip dysplasia in larger varieties, patellar luxation in smaller varieties, Cushing's disease, and acute gastric dilatation-volvulus (bloat) in deep-chested larger dogs.",

    commonConditions: [
      "Sebaceous adenitis — an established immune-mediated skin condition that destroys sebaceous glands, leading to scaling, hair casts, coat thinning, and hair loss requiring lifelong veterinary skin therapy (especially documented in Standard Poodles)",
      "Addison's disease (hypoadrenocorticism) and Cushing's disease — adrenal hormone imbalances requiring veterinary testing and lifelong medication, with genetic bottleneck research documenting elevated Addison's risk in Standard Poodles",
      "Progressive retinal atrophy (including prcd-PRA) and hereditary eye disorders — progressive vision loss and ocular conditions tracked via DNA testing and regular veterinary eye exams",
      "Hip dysplasia and patellar luxation — joint developmental conditions affecting hips (more relevant to larger varieties) or kneecaps (more common in smaller varieties), screened by X-rays or clinical exams",
      "Gastric dilatation-volvulus (bloat) — a life-threatening stomach-twisting emergency primarily affecting deep-chested larger Poodles"
    ],

    preventiveCare: [
      "Request documented parental health clearances from breeders (hip or patella evaluations, veterinary eye exams, prcd-PRA DNA results, and relevant elective screenings).",
      "Maintain a lean, fit body weight, daily exercise, routine dental care, and regular skin and ear inspections.",
      "Contact a veterinarian promptly for persistent skin flaking, patchy hair loss, vision changes, limping, or sudden lethargy, vomiting, or abdominal swelling."
    ],

    recommendedScreenings: [
      "Hip X-ray evaluation (especially in larger varieties) and clinical patellar luxation exam (especially in smaller varieties)",
      "Periodic veterinary ophthalmologist eye exam and DNA testing for progressive retinal atrophy (prcd-PRA)",
      "Elective thyroid, cardiac, or sebaceous adenitis skin-biopsy evaluations as recommended by a veterinarian or breeding programme"
    ],

    dentalCare:
      "Brush teeth several times a week with a dog-safe enzymatic toothpaste and schedule regular veterinary dental check-ups.",

    earCare:
      "Inspect hanging ears every week for wax, dampness, odour, or redness, drying thoroughly after swimming and cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Part the dense curly or corded coat down to the skin during grooming to spot dryness, flaking, follicular casts, irritation, mats, or parasites early."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active singles and families seeking an intelligent, affectionate, highly trainable companion in a size that fits their home",
      "Owners ready to commit to regular brushing and professional grooming trims",
      "Households that enjoy daily walks, swimming, games, or dog sports"
    ],

    notIdealFor: [
      "People wanting a wash-and-wear coat that needs minimal brushing or clipping",
      "Low-activity households unable to provide daily exercise and mental engagement",
      "Busy schedules that leave a people-focused dog alone for long periods"
    ]
  },

  funFacts: [
    "The English name 'Poodle' comes from the German word 'Pudel,' tied to splashing in water—a nod to the breed's early job retrieving ducks.",
    "In France, the breed has been known as the 'Caniche' (from 'cane,' the French word for a female duck) since at least 1743 and is celebrated as France's national dog.",
    "Traditional Poodle trims began as practical cold-water work clips, leaving heavier fur over the chest and joints for warmth while clipping the rest to reduce drag while swimming.",
    "A single Poodle blueprint spans four recognized size categories—Standard, Medium, Miniature, and Toy—sharing the same athletic proportions and sharp intelligence."
  ],

  faq: [
    {
      question: "What is a Poodle?",
      answer:
        "The Poodle is an intelligent, athletic, and affectionate dog breed with European water-retrieving roots, famous for its curly or corded single coat and four distinct size varieties."
    },
    {
      question: "How tall are Poodles?",
      answer:
        "Shoulder height varies by size category: Standard Poodles stand over 45 to 60 cm (up to 62 cm with tolerance), Medium Poodles over 35 to 45 cm, Miniature Poodles over 28 to 35 cm, and Toy Poodles 24 to 28 cm."
    },
    {
      question: "How long do Poodles live?",
      answer:
        "Across its size varieties, a Poodle has a typical life expectancy of 10 to 18 years with balanced nutrition, regular exercise, and routine veterinary care."
    },
    {
      question: "Do Poodles shed much, and how demanding is grooming?",
      answer:
        "Loose hair stays trapped inside the dense curly or corded single coat rather than shedding heavily around the home, but grooming upkeep is high—requiring frequent brushing to the skin and routine trims every four to eight weeks."
    },
    {
      question: "Can a Poodle live in an apartment?",
      answer:
        "Yes. Poodles adapt well to apartment living as long as they receive daily walks, play, and mental stimulation suited to their size and energy."
    },
    {
      question: "Are Poodles easy to train?",
      answer:
        "Yes. They are among the quickest breeds to learn and respond enthusiastically to upbeat, consistent, reward-based training."
    },
    {
      question: "What are the main health concerns for a Poodle?",
      answer:
        "Key documented concerns include sebaceous adenitis, Addison's disease and Cushing's disease, progressive retinal atrophy (prcd-PRA) and other eye disorders, hip dysplasia or patellar luxation depending on size, and bloat in deep-chested larger dogs."
    }
  ],

  references: [
    "fci-poodle-official-standard-172",
    "akc-poodle-standard-breed-profile",
    "akc-poodle-toy-breed-profile",
    "pcaf-poodle-health-concerns",
    "pmc-canine-sebaceous-adenitis-7877684",
    "pmc-pedersen-2015-poodle-autoimmune-bottleneck",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-standard-poodle-black-lying-down-miller",
    "wikimedia-standard-poodle-black-male-sitting-aw"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified domestic dog scientific name from NatureServe Explorer taxonomy."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "Standard heading: CANICHE (Poodle) and size varieties (Standard, Medium, Miniature, Toy)"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "French name Caniche, German Pudel, and Toy Poodle designation"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Caniche, Pudel, Standard Poodle"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Standard No. 172, AKC, and corroborated by The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "FCI-St. N° 172: Group 9 Companion and Toy Dogs, Section 2 Poodle, without working trial"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "AKC Toy Group classification"
        },
        {
          id: "akc-poodle-standard-breed-profile",
          role: "verified",
          locator: "AKC Non-Sporting Group classification"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Non-Sporting"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification formulated without prohibited registry, section-number, or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "ORIGIN: France; BRIEF HISTORICAL SUMMARY (French 'caniche' from 'cane' / Barbet descent, and foreign water-splashing etymology)"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "German 'Pudel' water-retrieving origins and French 'Caniche' / national dog of France heritage"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Germany, France"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "FCI Standard No. 172 designates France as official country of origin while AKC and The Dog API credit both Germany (early water-retrieving 'Pudel') and France (refinement as 'Caniche'); single founding sub-region is not uniform across varieties."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 172 and AKC do not specify a single founding region across all Poodle size varieties."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (Barbet descent, 1743 'caniche'), GENERAL APPEARANCE, PROPORTIONS, HEAD, COAT, and four size varieties"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Water-retrieving background, Caniche / Pudel history, sports and companion versatility"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: German water retriever ('pudelin'), refined in France, intelligent versatile companion"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Synthesized in original prose from FCI Standard No. 172 (2024), AKC, and corroborated by The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS, HEAD, NECK, BODY, TAIL, LIMBS, GAIT, SKIN, COAT (curly and corded single coat), and COLOUR (solid colours, parti-coloured two-colour white-predominant, and black/brown with fawn markings)"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from FCI Standard No. 172 (05.04.2024, valid from 01.08.2024). Coat colours include the 2024 FCI additions (parti-coloured and fawn-marked patterns); The Dog API's generic non-breed colours (Brindle, Merle, Sable, Tricolour) were excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "SIZE: Standard over 45 to 60 cm (+2 cm tolerance up to 62 cm), Medium over 35 to 45 cm, Miniature over 28 to 35 cm, Toy 24 to 28 cm (-1 cm tolerance to 23 cm)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 45-61 cm (Standard variety only)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in centimetres (24 to 62 cm spanning Toy through Standard varieties) from FCI Standard No. 172 without unit conversion. The Dog API lists 45–61 cm (Standard only), and AKC uses inches (over 15 in Standard, 10–15 in Miniature, 10 in or under Toy); official FCI multi-variety standard takes precedence."
    },

    "physical.weight": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "cited",
          locator: "FCI Standard No. 172 omits a numerical weight range across varieties"
        },
        {
          id: "akc-poodle-standard-breed-profile",
          role: "cited",
          locator: "AKC lists 60-70 lb (male Standard), 40-50 lb (female Standard); 10-15 lb (Miniature); 4-6 lb (Toy)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 20-32 kg (males), 18-27 kg (females) — Standard variety only"
        }
      ],
      verifiedOn: null,
      note:
        "Kept null because FCI Standard No. 172 specifies no weight range and this multi-variety entry spans Toy through Standard sizes (whereas The Dog API's 20–32 kg / 18–27 kg applies only to Standard Poodles)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-poodle-standard-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-18 years"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-18 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-18 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified as 10 to 18 years across AKC Poodle profiles (Standard, Miniature, and Toy) and corroborated by The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Low shedding characteristic of curly/corded Poodle single coat"
        },
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "COAT: Profuse fine woolly curly or dense corded coat"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "Lips: Moderately developed, rather tight, resting cleanly without hanging over; NECK: without dewlap"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight lips and dewlap-free neck keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "GENERAL APPEARANCE & BEHAVIOUR/TEMPERAMENT: Lively, alert, proud, loyal, capable of learning and being trained"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Intelligent, agile, self-confident, people-oriented, and eager to please"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Intelligent, athletic, alert, confident, loyal, eager to please"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "cited",
          locator: "Affectionate, intelligent, trainable, playful, and active"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates reflecting general Poodle temperament traits."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "cited",
          locator: "Regular brushing/clipping, daily exercise, swimming/sports, and positive training"
        }
      ],
      verifiedOn: null,
      note: "General Poodle care guidance."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Active daily exercise, swimming, retrieving, and sports engagement"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial daily activity range (45 to 90 minutes) depending on size variety and fitness."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment that apartments suit Poodles when daily exercise and mental stimulation are provided."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment that houses with fenced yards suit active Poodles."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General climate and coat-care guidance."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General companionship guidance for people-oriented Poodles."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "cited",
          locator: "Calorie and treat moderation to avoid excess weight"
        }
      ],
      verifiedOn: null,
      note: "General canine nutrition guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pcaf-poodle-health-concerns",
          role: "verified",
          locator: "Documents Addison's disease, Cushing's disease, bloat/GDV, hip dysplasia, patellar luxation, PRA/eye conditions, and sebaceous adenitis screening"
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "PMC7877684 (PMID 33692587): Reviews canine sebaceous adenitis presentation, Poodle predisposition, and lifelong management"
        },
        {
          id: "pmc-pedersen-2015-poodle-autoimmune-bottleneck",
          role: "verified",
          locator: "PMC4579369: Documents mid-20th-century genetic bottleneck concentrating risk for sebaceous adenitis and Addison's disease in Standard Poodles"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Synthesizes parent-club health records and peer-reviewed dermatology and genetics literature without naming clubs in user-facing prose."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Sebaceous adenitis (follicular casts, scaling, hair loss, lifelong management)"
        },
        {
          id: "pmc-pedersen-2015-poodle-autoimmune-bottleneck",
          role: "verified",
          locator: "Addison's disease and sebaceous adenitis genetic predisposition in Standard Poodles"
        },
        {
          id: "pcaf-poodle-health-concerns",
          role: "verified",
          locator: "PRA/ocular disorders, hip dysplasia, patellar luxation, Addison's disease, Cushing's disease, and bloat/GDV"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from peer-reviewed veterinary studies and parent-club health documentation."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pcaf-poodle-health-concerns",
          role: "cited",
          locator: "Parental health screening, weight/bloat awareness, and periodic eye/joint checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care guidance."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pcaf-poodle-health-concerns",
          role: "verified",
          locator: "Hip evaluation, patellar luxation evaluation, ophthalmologist eye exam, prcd-PRA DNA test, and elective thyroid/cardiac/SA evaluations"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from parent-club health testing guidance."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General home and veterinary dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "cited",
          locator: "Pendant drop ears set along the cheeks"
        }
      ],
      verifiedOn: null,
      note: "General ear-inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "cited",
          locator: "Coat scaling, follicular casts, and sebaceous gland care"
        }
      ],
      verifiedOn: null,
      note: "General coat and skin inspection guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "cited",
          locator: "Active, smart, people-oriented companion requiring regular coat grooming"
        }
      ],
      verifiedOn: null,
      note: "Editorial owner-suitability estimates."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "German 'Pudel' origin and French 'Caniche' / national dog of France heritage"
        },
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "1743 'caniche' etymology from 'cane', four recognized size varieties, and traditional grooming clips"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical and coat-related facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-poodle-official-standard-172",
          role: "verified",
          locator: "Height ranges across four size varieties and curly/corded single coat"
        },
        {
          id: "akc-poodle-standard-breed-profile",
          role: "verified",
          locator: "Life expectancy (10-18 years)"
        },
        {
          id: "akc-poodle-toy-breed-profile",
          role: "verified",
          locator: "Origin, grooming/shedding, apartment adaptability, and trainability"
        },
        {
          id: "pcaf-poodle-health-concerns",
          role: "verified",
          locator: "Key health conditions and screenings"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "FAQ answers written in original wording without mentioning source or club names."
    }
  },

  updatedOn: "2026-12-11"
};
