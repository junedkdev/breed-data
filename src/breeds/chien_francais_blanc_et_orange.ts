import type { Breed } from "../schema/breed.types";

export const chien_francais_blanc_et_orange: Breed = {
  slug: "chien-francais-blanc-et-orange",
  name: "Chien Français Blanc et Orange",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "French White and Orange Hound",
    "Français Blanc et Orange",
    "Französischer Weiß-Oranger Laufhund",
    "Sabueso francés blanco y naranja"
  ],

  group: "Large-sized Scenthounds",

  origin: {
    country: "France",
    region: null
  },

  images: [],

  overview: {
    summary:
      "A tall, noble, yet rugged French pack scenthound dressed in a short, fine white coat patched with lemon or light orange, ranking among the rarest native hounds of France.",

    description:
      "The Chien Français Blanc et Orange embodies the classic silhouette of France's large hunting pack hounds—refined in carriage yet unmistakably hardy and utilitarian. Its fairly broad, moderately elongated head pairs a gently domed skull and clear stop with a well-developed black or brown-orange nose and moderately full lips that lend a square finish to the muzzle. Large dark brown eyes and supple, fine, slightly curled ears hanging nearly to the nose create a calm, gentle hound expression. A broad straight back, deep wide chest with rounded ribs, powerfully muscled thighs, and elongated hare feet support a light, sustained gallop over long scent trails. Its short, fine white coat carries lemon or orange markings (never deepening toward red), and the underlying skin mirrors the coat pattern. Nearly all dogs of this breed live and work in organized hunting packs in France rather than in ordinary pet households.",

    history:
      "Rooted in historic French pack-hunting lines—with the Billy among its documented ancestors—the Chien Français Blanc et Orange was developed in France for cooperative pursuit of red deer and roe deer. Kept almost exclusively by French hunting packs, it gained definitive international recognition on 1 February 1982 and was officially recognized in the United States on 20 January 1996. Purebred numbers remain exceptionally small in French national breeding records, which logged only four new entries in 2024 and none in 2025, though many working pack hounds in France are never formally recorded.",

    originalPurpose:
      "Tracking and pursuing red deer and roe deer by scent as part of a coordinated hunting pack.",

    currentRoles: [
      "Working pack hound for deer hunting in France",
      "Field-performance and scent-tracking hound"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 62,
        max: 70
      },
      female: {
        min: 62,
        max: 70
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 28,
        max: 32
      },
      female: {
        min: 25,
        max: 30
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType: "Short and fine",

    coatLength: "Short",

    coatColors: [
      "White and lemon",
      "White and orange (provided the orange stays light and does not deepen toward red)"
    ],

    sheddingLevel: null,

    droolingLevel: null,

    distinctiveFeatures: [
      "Height at the withers of 62 to 70 cm for both males and females, with up to 2 cm over the maximum tolerated",
      "Working adult weight typically around 28 to 32 kg for males and 25 to 30 kg for females",
      "Skin pigmentation mirrors the coat—white under white hair with yellow or orange patches beneath coloured markings, and the roof of the mouth may be yellow",
      "Well-developed black or brown-orange nose with fairly full lips giving a square muzzle outline",
      "Large, dark brown eyes",
      "Fine, supple, lightly twisted hanging ears reaching to roughly two fingers' width from the base of the nose",
      "Broad straight back leading to a rounded croup that does not slope off steeply, paired with a long tail",
      "Long hare feet driving an easy, light, sustained gallop"
    ]
  },

  temperament: {
    traits: [
      "Even-tempered and steady—neither aggressive nor excessively timid",
      "Hardy, bold, fine-nosed, and meticulous when trailing scent for hours at a brisk pace",
      "Strong-voiced and cooperative in a pack, working best under a clear, respected leader",
      "Gentle, calm, loyal, and intelligent alongside high working energy"
    ],

    scores: {
      affection: 3,
      withChildren: 3,
      withDogs: 5,
      withStrangers: 3,
      protectiveness: 1,
      independence: 4,
      trainability: 2,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; built to follow a scent trail at a steady gallop for hours, requiring generous daily physical activity in secure spaces",

      minutesPerDay: null,

      activities: [
        "Organized pack hunting or trailing where permitted",
        "Long, brisk walks and countryside hikes on a sturdy leash",
        "Structured scent-trailing and tracking exercises",
        "Off-leash running strictly inside expansive, escape-proof fenced grounds"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Run a grooming mitt or soft brush over the short, fine coat roughly once weekly to lift dead hair and field dust.",

      bathing:
        "Bathe only occasionally when needed, such as after muddy or messy field outings.",

      notes: [
        "Inspect the long hanging ears every week and after every field outing.",
        "Check paws and pads thoroughly after running over rough or wooded ground.",
        "Look over the short coat and skin for ticks, burrs, thorns, and scrapes after hunts or hikes.",
        "Trim nails whenever natural wear does not keep them short."
      ]
    },

    training: {
      difficulty:
        "Challenging for casual household obedience; powerful scenting drive and pack instincts readily override routine commands",

      tips: [
        "Keep training fair, firm, calm, and reward-based in short, focused sessions so the hound recognizes clear leadership.",
        "Never trust off-leash recall once a strong scent trail catches the dog's attention.",
        "Rely on tall, well-maintained fencing, since determined scenthounds will travel far on a trail.",
        "Prepare for a loud, carrying hound voice that does not suit quiet neighbourhoods."
      ],

      socialization:
        "Hounds raised in packs thrive around other dogs but may have limited exposure to household noises, traffic, and unfamiliar people. Gradual, gentle introduction helps them adapt, and careful supervision is essential around cats and small animals."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: null,

      climates: [
        "Temperate rural climates",
        "Warm weather with ample shade, fresh water, and activity scheduled during cooler hours",
        "Cold, damp weather with dry, draft-free shelter and warm bedding"
      ],

      aloneTimeTolerance:
        "Low when housed solo; as a true pack hound it thrives on canine companionship and may bay or attempt to roam if left bored and isolated."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for large, high-endurance working dogs, adjusted across active and off-season workloads.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until roughly six months of age, transitioning to two meals a day.",
      adult:
        "Two measured meals daily, increasing portions when hunting or heavy field work ramps up.",
      senior:
        "Two smaller measured meals daily scaled to reduced activity and healthy body condition."
    },

    guidelines:
      "Feed to maintain a lean, well-muscled athletic frame rather than excess weight, and keep clean fresh water readily available—especially after long runs.",

    considerations: [
      "Allow calm rest before and after meals as a general precaution against bloat in large, deep-chested hounds.",
      "Scale calories back during quieter off-season months to prevent weight gain.",
      "Switch foods gradually over roughly seven days to avoid stomach upset."
    ],

    note:
      "Daily energy requirements shift significantly with workload, age, and neuter status; consult a veterinarian to set target weight and portions."
  },

  health: {
    overview:
      "No breed-specific veterinary health studies, population surveys, or formal screening statistics have been published for this very rare hound. Care should follow sound general practices for large, active scenthounds: routine inspection of the long hanging ears, keeping the dog lean and conditioned, vigilance for bloat, hip X-ray screening of breeding stock, and diligent vaccination and parasite control in group housing.",

    commonConditions: [],

    preventiveCare: [
      "Inspect and gently clean the long hanging ears regularly to help ward off moisture buildup and infections.",
      "Maintain a lean, athletic weight to reduce unnecessary joint strain.",
      "Know the emergency warning signs of bloat—such as abdominal distension and unproductive retching—and seek urgent veterinary care immediately.",
      "Stay current on vaccinations and parasite prevention, particularly for hounds housed in groups.",
      "Examine the coat, skin, and paws for ticks, thorns, and cuts after every field outing."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia screening prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine toothpaste and have the mouth checked during routine veterinary exams.",

    earCare:
      "Because long, folded ears can hold moisture and field debris, inspect them weekly and after outings, cleaning with a veterinarian-approved solution when needed.",

    skinCare:
      "Scan the short coat and skin for ticks, bramble scratches, and thorns after woodland or meadow exercise, addressing minor scrapes promptly."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: null,
    seniorOwners: null,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Organized hunting packs and experienced scenthound handlers",
      "Highly active rural owners with access to spacious, securely fenced exercise grounds",
      "Multi-dog settings that satisfy its strong pack-oriented social nature"
    ],

    notIdealFor: [
      "Apartments or close-set neighbourhoods where loud baying and howling cause friction",
      "Owners expecting effortless off-leash obedience around wildlife scents",
      "Households with cats or small pets unless an individual hound is proven trustworthy",
      "Owners away from home for long stretches without canine company for the hound"
    ]
  },

  funFacts: [
    "Its skin mirrors its coat pattern—white skin beneath white hair, yellow or orange patches beneath coloured markings, and sometimes even a yellow palate.",
    "Among French hunting hounds, it shares ancestry with the historic Billy and is prized for its resonant voice and meticulous deer-trailing endurance.",
    "French national breeding records logged just four new entries for the breed in 2024 and zero in 2025, making it one of France's rarest recognized hounds.",
    "Although bred almost exclusively for French deer-hunting packs, it gained formal recognition in the United States in January 1996."
  ],

  faq: [
    {
      question: "How big is the Chien Français Blanc et Orange?",
      answer:
        "Both males and females stand 62 to 70 cm at the withers, with up to 2 cm above the maximum tolerated. Males typically weigh 28 to 32 kg and females 25 to 30 kg (around 30 kg overall)."
    },
    {
      question: "What colours does the breed come in?",
      answer:
        "White and lemon or white and orange, as long as the orange stays light rather than deepening toward red; black or red hairs are undesirable."
    },
    {
      question: "Is it a good family pet?",
      answer:
        "It is bred and kept almost entirely as a pack hunting hound. Its intense scent drive, loud voice, pack mentality, and high exercise demands make it poorly suited to most ordinary pet homes."
    },
    {
      question: "How rare is the breed?",
      answer:
        "Extremely rare—only four new dogs were recorded in French national breeding figures in 2024 and none in 2025, though some working pack hounds are never formally registered."
    },
    {
      question: "How long does the breed live?",
      answer:
        "Its typical life expectancy is around 10 to 12 years."
    },
    {
      question: "Does it have known health problems?",
      answer:
        "No breed-specific health studies or surveys have been published. Owners should follow general large-scenthound care, including regular ear checks, hip screening before breeding, and awareness of bloat."
    },
    {
      question: "Does it need much grooming?",
      answer:
        "Very little—its short, fine coat needs only a weekly brush or rub with a grooming mitt, while the long hanging ears and paws require regular checks after outdoor work."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-francais-blanc-et-orange-official-standard",
    "fci-francais-blanc-et-orange-nomenclature",
    "ukc-francais-blanc-et-orange-standard",
    "scc-francais-blanc-et-orange-profile",
    "venerie-francais-blanc-et-orange",
    "scc-statistiques-lof-2025",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification for domestic dog: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog taxonomy verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-nomenclature",
          role: "verified",
          locator: "Official names: FRENCH WHITE AND ORANGE HOUND; FRANÇAIS BLANC ET ORANGE; FRANZÖSISCHER WEISS-ORANGER LAUFHUND; SABUESO FRANCÉS BLANCO Y NARANJA"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: French White and Orange Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official multilingual names verified from FCI Nomenclature No. 316."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds; Section 1.1 Large-sized Hounds; with working trial"
        },
        {
          id: "fci-francais-blanc-et-orange-nomenclature",
          role: "verified",
          locator: "Section: Scent hounds; Subsection: Large-sized Hounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "User-facing group formatted without registry or section numbers."
    },

    "origin.country": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "ORIGIN: France"
        },
        {
          id: "fci-francais-blanc-et-orange-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: FRANCE"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: France"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No official source specifies a sub-national region of origin in France."
    },

    "overview.summary": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; COAT"
        },
        {
          id: "scc-statistiques-lof-2025",
          role: "verified",
          locator: "Groupe VI: FRANCAIS BLANC ET ORANGE — Inscr 2024: 4; Inscr 2025: 0"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Rarity supported by official French LOF registration statistics."
    },

    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; HEAD; EYES; EARS; BODY; LIMBS; GAIT; SKIN; COAT"
        },
        {
          id: "venerie-francais-blanc-et-orange",
          role: "verified",
          locator: "Listed among chiens de chasse à courre (pack hounds)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description confirming large muscular French pack scenthound with white and orange coat"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Written in original wording."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Historique: issu d'anciennes races françaises; dans ses origines, on retrouve le Billy; chasse le cerf et le chevreuil"
        },
        {
          id: "fci-francais-blanc-et-orange-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 01/02/1982; working trial"
        },
        {
          id: "ukc-francais-blanc-et-orange-standard",
          role: "verified",
          locator: "History: recognized by the United Kennel Club January 20, 1996"
        },
        {
          id: "venerie-francais-blanc-et-orange",
          role: "verified",
          locator: "Breed listed among French pack hounds for hunting with hounds"
        },
        {
          id: "scc-statistiques-lof-2025",
          role: "verified",
          locator: "Groupe VI: FRANCAIS BLANC ET ORANGE — Inscr 2024: 4; Inscr 2025: 0"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.history confirming French hound ancestry including the Billy and pack hunting of large game"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "SCC confirms ancient French hound origins including the Billy and deer-hunting quarry; FCI Standard No. 316 omits a history section."
    },

    "overview.originalPurpose": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "UTILIZATION: scenthound"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Comportement: Ils chassent le cerf et le chevreuil (hunts red deer and roe deer in packs)"
        },
        {
          id: "venerie-francais-blanc-et-orange",
          role: "verified",
          locator: "Chiens de chasse à courre"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Deer quarry (red deer and roe deer) verified from Société Centrale Canine (SCC)."
    },

    "overview.currentRoles": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-nomenclature",
          role: "cited",
          locator: "Subject to a working trial"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "cited",
          locator: "Pack hunting of red deer and roe deer"
        }
      ],
      verifiedOn: null,
      note: "Editorial summary of current roles."
    },

    "physical.sizeCategory": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Large-sized Hounds"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: 62-70 cm with 2 cm tolerance for the maximum size"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Taille: 62 à 70 cm"
        },
        {
          id: "ukc-francais-blanc-et-orange-standard",
          role: "cited",
          locator: "Height: males and females 24.5 to 27.5 (no unit printed), with a tolerance of one inch upwards"
        },
        {
          id: "venerie-francais-blanc-et-orange",
          role: "conflicting",
          locator: "French text: Mâles et femelles 0,62 à 0,70 m, no tolerance stated"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists 62-70 cm (male) and 60-66 cm (female), differing from official FCI Standard No. 316 for females."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "FCI Standard No. 316 and SCC publish one range (62 to 70 cm) for both sexes; the 2 cm upward tolerance is noted in text rather than added to the range, and The Dog API's lower female range is logged as conflicting."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: males 28-32 kg, females 25-30 kg"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "cited",
          locator: "Poids: Environ 30 kg"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "FCI Standard No. 316 and UKC omit weight; sex-split kilogram ranges from The Dog API align closely with SCC's published figure of approximately 30 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-12 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "FCI, UKC, and SCC omit lifespan; range sourced from The Dog API."
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "COAT: Hair short and fine"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "COAT: Hair short and fine"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "COAT, Colour: White-lemon or white and orange, orange not too dark going on to red; FAULTS: black or red hair"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 17 generic species colours; excluded in favour of official FCI Standard No. 316 white-lemon and white-orange coats"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.sheddingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates shedding level for this breed."
    },

    "physical.droolingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates drooling level for this breed."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "HEAD; EYES; EARS; BODY; TAIL; LIMBS; GAIT; SKIN; SIZE"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: aggressive or overly shy dogs"
        },
        {
          id: "ukc-francais-blanc-et-orange-standard",
          role: "verified",
          locator: "Disqualifications: viciousness or extreme shyness"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Comportement: hardy, bold, strong-voiced, fine-nosed, meticulous pack workers accepting a leader"
        },
        {
          id: "venerie-francais-blanc-et-orange",
          role: "verified",
          locator: "Listed among pack hounds for hunting with hounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Gentle, calm, loyal, intelligent, energetic, work-focused"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "FCI Standard No. 316 omits a temperament section; traits combine FCI/UKC disqualifications, SCC behavioural profile, Vénerie pack use, and The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial 1–5 estimates based on documented pack-scenthound behaviour; no formal numeric trait ratings exist."
    },

    "care.exercise.level": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "cited",
          locator: "Capable of sustaining hours of pursuit at a brisk pace"
        }
      ],
      verifiedOn: null,
      note: "Editorial judgement for a large endurance pack scenthound."
    },

    "care.exercise.minutesPerDay": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source publishes a specific daily exercise minute target."
    },

    "care.exercise.activities": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General large-scenthound activity guidance."
    },

    "care.grooming": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "cited",
          locator: "COAT: Hair short and fine; EARS"
        }
      ],
      verifiedOn: null,
      note: "General grooming advice for a short-coated hanging-eared hound; grooming level is editorial."
    },

    "care.training": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "cited",
          locator: "Comportement: needs to feel the clear authority of a handler accepted as pack leader"
        }
      ],
      verifiedOn: null,
      note: "General pack-scenthound training guidance."
    },

    "care.training.difficulty": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement reflecting strong scenting and pack instincts."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement based on size, loud voice, and high endurance exercise needs."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source evaluates suburban home living; most dogs live in working hunting packs."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General climate care for a short-coated working hound."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement for a strongly pack-oriented hound."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General feeding guidance for large active working hounds."
    },

    health: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "No breed-specific veterinary health study, survey, or screening dataset was found; guidance reflects general large-scenthound care."
    },

    "health.commonConditions": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No reliable breed-specific evidence of common conditions exists."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "venerie-francais-blanc-et-orange",
          role: "cited",
          locator: "Pack hound for hunting with hounds"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability judgements."
    },

    "suitability.familiesWithChildren": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No official or kennel-club statement evaluates suitability with children."
    },

    "suitability.seniorOwners": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates suitability for senior owners."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "SKIN: white with yellow or orange markings; palate may be yellow"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Billy ancestry, resonant voice, and deer-hunting endurance"
        },
        {
          id: "scc-statistiques-lof-2025",
          role: "verified",
          locator: "Groupe VI: FRANCAIS BLANC ET ORANGE — Inscr 2024: 4; Inscr 2025: 0"
        },
        {
          id: "ukc-francais-blanc-et-orange-standard",
          role: "verified",
          locator: "History: recognized January 20, 1996"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-francais-blanc-et-orange-official-standard",
          role: "verified",
          locator: "SIZE; COAT; FAULTS"
        },
        {
          id: "scc-francais-blanc-et-orange-profile",
          role: "verified",
          locator: "Poids: Environ 30 kg"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (28-32 kg male / 25-30 kg female) and breed.life_span (10-12 years)"
        },
        {
          id: "scc-statistiques-lof-2025",
          role: "verified",
          locator: "Registration figures 2024–2025"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "FAQ answers combine verified standard, kennel-club, and The Dog API facts with general large-scenthound guidance."
    }
  },

  updatedOn: "2026-12-13"
};
