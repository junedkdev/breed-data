import type { Breed } from "../schema/breed.types";

export const serbian_tricolour_hound: Breed = {
  slug: "serbian-tricolour-hound",
  name: "Serbian Tricolour Hound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Srpski Trobojni Gonič",
    "Srpski Trobojni Gonic",
    "Yugoslavian Tricolour Hound",
    "Chien courant tricolore serbe"
  ],

  group: "Scenthound",

  origin: {
    country: "Serbia",
    region: "Balkan Peninsula (Serbia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Serbian_tricolour_hound.gif",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Serbian_tricolour_hound.gif",
      title: "Serbian tricolour hound.gif",
      description:
        "Adult Serbian Tricolour Hound showing its sturdy medium frame, smooth short tricolour coat with a rich red base, dark black saddle, and clean white markings, along with high-set drop ears and dark eyes.",
      creator: "Dare80",
      uploader: "Dare80",
      capturedOn: null,
      uploadedOn: "2007-09-15",
      width: 600,
      height: 450,
      licenseId: "public-domain",
      attribution:
        "Photo by Dare80, via Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Serbian_tricolour_hound.gif.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "A sturdy, energetic medium-sized scent hound from Serbia prized for its keen nose, stamina on rough ground, and warm, dependable nature at home.",
    description:
      "The Serbian Tricolour Hound is an athletic, solidly built Balkan scent hound recognised by its glossy short coat in deep red, black, and crisp white. Slightly longer than it is tall, it moves with a ground-covering, tireless trot built for hills and dense brush. Indoors it is affectionate, even-tempered, and closely bonded to its family, while outdoors it shows remarkable focus and persistence on a scent trail.",
    history:
      "Sharing its ancestry with other native scent hounds of the Balkan Peninsula, the tricolour variety was long debated as a possible colour form of the Serbian Hound. In 1946, Serbian dog specialists concluded that it was an independent breed and drafted its first formal description. It was presented to an international audience in Belgrade on June 7–8, 1950, and gained full international recognition on July 25, 1961 under the name Yugoslavian Tricolour Hound, later updated to Serbian Tricolour Hound. Despite decades of selective breeding, it remains uncommon outside Serbia and neighbouring regions.",
    originalPurpose:
      "Trailing and driving small and medium game—especially hare, fox, deer, and wild boar—across rugged, hilly Balkan terrain.",
    currentRoles: [
      "Scent-hunting hound",
      "Working tracker",
      "Active family companion",
      "Alert household watchdog"
    ]
  },

  physical: {
    sizeCategory: "Medium",
    height: {
      unit: "cm",
      male: { min: 45, max: 55 },
      female: { min: 44, max: 54 }
    },
    weight: {
      unit: "kg",
      male: { min: 20, max: 25 },
      female: { min: 20, max: 25 }
    },
    lifespanYears: { min: 11, max: 12 },
    coatType: "Short, dense, glossy double coat with a well-developed undercoat",
    coatLength: "Short",
    coatColors: [
      "Deep red or fox-red base with a black saddle or mantle and white markings (white not exceeding one-third of the body surface)"
    ],
    sheddingLevel: "Moderate",
    droolingLevel: "Low",
    distinctiveFeatures: [
      "Rectangular, muscular medium build whose body length exceeds height at the withers by roughly 10%, with ideal heights of 51 cm for males and 49 cm for females",
      "Long, narrow head (about 45% of withers height) with slightly divergent skull and muzzle planes, a muzzle-to-skull ratio of 8.5:10, and an always-black nose",
      "Almond-shaped dark eyes with dark-pigmented rims and medium-length, high-set pendulous ears held close to the cheeks",
      "Deep chest reaching roughly 50% of withers height (chest girth about 20% greater than withers height) and strong, straight legs built for steep ground",
      "Sabre-like tail tapering to hock level, carried in a gentle upward curve and never raised above the back line",
      "Short, gleaming tricolour coat—slightly longer along the back of the thighs and underside of the tail—where white markings may appear on the chest, belly, inner legs, and tail tip but must remain within one-third of total body area without speckling or a fourth colour"
    ]
  },

  temperament: {
    traits: [
      "Devoted",
      "Lively",
      "Energetic",
      "Even-tempered",
      "Tenacious",
      "Alert",
      "Sociable",
      "Dependable"
    ],
    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 3,
      independence: 4,
      trainability: 3,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level: "High",
      minutesPerDay: { min: 60, max: 120 },
      activities: [
        "Brisk long-line walks and trail hikes",
        "Structured scent work and tracking games",
        "Running or biking alongside an adult handler",
        "Off-lead exercise inside securely fenced areas",
        "Working scent events"
      ]
    },
    grooming: {
      level: "Low",
      brushing: "Once weekly with a rubber hound glove or bristle brush; more frequently during seasonal shedding",
      bathing: "Only as needed, typically every 6–8 weeks or after muddy field outings",
      notes: [
        "The short, close-lying coat naturally repels light dirt and dries quickly after wet weather.",
        "Trim strong nails regularly if outdoor surfaces do not wear them down naturally.",
        "Inspect paws, pads, and skin for burrs, thorns, or ticks after woodland or brush walks."
      ]
    },
    training: {
      difficulty: "Moderate",
      tips: [
        "Use reward-based methods with high-value food or scent-based payoffs to hold attention.",
        "Build a dependable recall early on a long line, as a fresh wildlife trail can easily override voice cues.",
        "Keep practice sessions varied, upbeat, and brief to suit an independent working hound.",
        "Channel its natural drive into nosework or tracking games rather than suppressing scenting instincts."
      ],
      socialization:
        "Introduce puppies gradually to varied people, household sounds, dogs, and urban settings; supervise around small non-canine pets because of strong scent-chasing instincts."
    },
    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,
      climates: ["Temperate", "Cool", "Moderate mountain climates"],
      aloneTimeTolerance:
        "Moderate; generally settles calmly indoors once thoroughly exercised, though prolonged isolation without mental and physical outlets can lead to restlessness or vocalising."
    }
  },

  nutrition: {
    dietType: "Complete, balanced commercial diet formulated for medium-sized active or working adult dogs",
    feedingFrequency: {
      puppy: "3–4 measured meals per day until around 6 months of age, then transition to 2 meals",
      adult: "2 measured meals per day",
      senior: "2 measured meals per day, adjusted for lower activity levels"
    },
    guidelines:
      "Portion meals according to body condition rather than package estimates alone, increasing calorie density during heavy outdoor work and scaling back during quieter periods to keep ribs easily palpable with a clear waist.",
    considerations: [
      "Provide fresh water before and after long runs or warm-weather outings.",
      "Avoid vigorous exercise immediately before or after large meals.",
      "Consult a veterinarian before switching to high-energy working formulas or adding joint supplements."
    ],
    note:
      "General canine nutrition guidance; individual calorie needs depend on age, neuter status, and daily workload."
  },

  health: {
    overview:
      "The Serbian Tricolour Hound is a hardy, rugged working breed with no large-scale breed-specific inherited disease surveys published in veterinary literature. As a rare native Balkan hound, formal prevalence data remain limited, so routine veterinary care focuses on routine preventive health for active medium-sized scent hounds, including weight control, parasite protection, and ear hygiene. A 2025 peer-reviewed study of native Balkan dog breeds included the Serbian Tricolour Hound in an analysis of AMY2B starch-digestion gene copy number variation and serum amylase activity.",
    commonConditions: [],
    preventiveCare: [
      "Annual veterinary wellness exams, core vaccinations, and year-round flea, tick, and heartworm prevention",
      "Routine post-outing checks for ticks, grass awns, paw-pad cuts, and brush scratches",
      "Maintaining a lean, muscular body condition to reduce unnecessary stress on hips and joints"
    ],
    recommendedScreenings: [
      "Routine physical and orthopaedic evaluations with a veterinarian as part of general medium-breed care",
      "Pre-breeding hip and general health evaluations when selecting breeding stock, given the absence of formal breed-specific mandatory screening protocols"
    ],
    dentalCare:
      "Brush teeth several times a week with canine toothpaste and schedule periodic veterinary dental checks to limit tartar buildup and gum inflammation.",
    earCare:
      "Check and gently clean the medium-length pendulous ears weekly, drying the ear canal entrance thoroughly after swimming, rain, or dense-brush outings to discourage moisture-related ear infections.",
    skinCare:
      "Part the dense short coat weekly to inspect for dry skin, parasites, or small abrasions acquired during outdoor activity."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,
    idealFor: [
      "Active owners and outdoor enthusiasts who enjoy daily hiking, running, or scent sports",
      "Homes in rural or suburban areas with a securely fenced yard",
      "Experienced handlers who appreciate an independent, nose-driven hound that is gentle and loyal indoors"
    ],
    notIdealFor: [
      "Sedentary households or small apartments without generous daily outdoor access",
      "Owners wanting a strictly off-lead dog in unfenced wildlife areas",
      "Noise-sensitive neighbourhoods where a resonant hound voice could be an issue",
      "Households with free-roaming small pets such as rabbits or rodents"
    ]
  },

  funFacts: [
    "Until 1946, many observers believed the Serbian Tricolour Hound was simply a three-coloured variant of the Serbian Hound before specialists formally recognised it as its own distinct breed.",
    "For decades after gaining international recognition in 1961, it was known internationally as the Yugoslavian Tricolour Hound before adopting its current name.",
    "Its coat pattern follows strict visual proportions: white markings may cover no more than one-third of the body surface, and speckling or a fourth coat colour is strictly unacceptable.",
    "Its build is engineered for mountain endurance, combining a deep chest measuring half its shoulder height with a slightly rectangular frame 10% longer than it is tall."
  ],

  faq: [
    {
      question: "How big does a Serbian Tricolour Hound get?",
      answer:
        "Adult males measure 45–55 cm at the withers (with 51 cm considered ideal) and females measure 44–54 cm (49 cm ideal). Typical adult weight is around 20–25 kg."
    },
    {
      question: "Is the Serbian Tricolour Hound a good family dog?",
      answer:
        "Yes, for active families. Indoors it is affectionate, even-tempered, and devoted to its household, provided its high daily exercise and scent-work needs are consistently met."
    },
    {
      question: "Can a Serbian Tricolour Hound live in an apartment?",
      answer:
        "It is generally poorly suited to apartment living. Bred to cover rugged ground for hours, it thrives best in a house with a securely fenced yard and ample daily outdoor time."
    },
    {
      question: "How much grooming does a Serbian Tricolour Hound need?",
      answer:
        "Very little. Its short, glossy double coat needs only a quick weekly brushing—slightly more during seasonal shedding—along with routine nail trims and weekly ear checks."
    },
    {
      question: "Can this breed be trusted off lead?",
      answer:
        "Only inside securely fenced spaces. Like most scent hounds, the Serbian Tricolour Hound has a powerful nose and strong tracking persistence, so an intriguing scent trail can quickly override recall."
    }
  ],

  references: [
    "fci-serbian-tricolour-hound-official-standard",
    "fci-serbian-tricolour-hound-nomenclature",
    "kss-serbian-tricolour-hound-standard",
    "scc-chien-courant-tricolore-serbe-profile",
    "royal-canin-serbian-tricolour-hound",
    "pmc-katica-2025-balkan-dogs-amy2b",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-serbian-tricolour-hound-dare80"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon: Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified domestic dog binomial/trinomial taxonomy via NatureServe Explorer / ITIS."
    },
    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-nomenclature",
          role: "verified",
          locator: "Nomenclature N° 229"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Original name"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "verified",
          locator: "Title and historical name"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Corroborated by FCI, KSRS, SCC, and The Dog API."
    },
    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Classification FCI: Group 6, Section 1.2 Medium-sized Scent Hounds"
        },
        {
          id: "fci-serbian-tricolour-hound-nomenclature",
          role: "verified",
          locator: "Group 6, Section 1.2 Medium-sized Scent Hounds"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Origin: Serbia; Brief Historical Summary"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Brief Historical Summary"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Brief Historical Summary, General Appearance, Utilisation"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Brief Historical Summary & General Appearance"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "verified",
          locator: "Historique & Comportement"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "verified",
          locator: "About the Serbian Tricolour Hound & Key facts"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.history"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "FCI, KSRS, and SCC confirm 1946 breed status and first written standard, June 7–8, 1950 Belgrade presentation, and July 25, 1961 FCI recognition; The Dog API conflicts by citing 1959 for the first standard."
    },
    "physical.sizeCategory": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "General Appearance"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "verified",
          locator: "Size category: Medium"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Size: Males 45–55 cm (ideal 51 cm), Females 44–54 cm (ideal 49 cm)"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Size"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Official FCI/KSRS height is 45–55 cm for males and 44–54 cm for females; The Dog API conflicts on males by listing 46–56 cm."
    },
    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "verified",
          locator: "Caractéristiques: Poids De 20 à 25 kg"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "FCI Standard N° 229 does not specify a weight range; SCC reports 20–25 kg, whereas The Dog API lists 20–30 kg for males and 18–25 kg for females."
    },
    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "verified",
          locator: "Avg life expectancy: 11–12 years"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Royal Canin reports an average life expectancy of 11–12 years; The Dog API lists 12–14 years."
    },
    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Coat: Hair"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Coat: Hair"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Coat: Hair"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Coat: Hair"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Coat: Colour"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Coat: Colour"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Excluded The Dog API's generic 17-colour species-wide list; only the official red, black, and white tricolour pattern (white <= 1/3) is permitted."
    },
    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "cited",
          locator: "Coat: Hair (short double coat with well-developed undercoat)"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Key facts: Requires minimal grooming"
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate based on the short dense double coat with undercoat."
    },
    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "cited",
          locator: "Lips: thin, close-fitting, firm corner of lips"
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from tight, close-fitting lips."
    },
    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Important Proportions, Head, Body, Tail, Coat, Size, Eliminating Faults"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Head, Body, Limbs, Coat, Size"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Behaviour / Temperament"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Behaviour / Temperament"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "verified",
          locator: "Breed specifics"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Corroborated across FCI, KSRS, Royal Canin, and The Dog API."
    },
    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "cited",
          locator: "Behaviour / Temperament"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "cited",
          locator: "Comportement"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Breed specifics & Key facts"
        }
      ],
      verifiedOn: null,
      note: "1–5 editorial scores informed by official temperament descriptions and breed profiles."
    },
    "care.exercise": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "cited",
          locator: "Comportement"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Key facts: Requires outdoor space"
        }
      ],
      verifiedOn: null,
      note: "Exercise duration and activity guidance estimated for an energetic medium-sized hunting scent hound."
    },
    "care.grooming": {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Key facts: Requires minimal grooming"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "cited",
          locator: "Coat: Hair"
        }
      ],
      verifiedOn: null,
      note: "General short-double-coat grooming routine."
    },
    "care.training": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "cited",
          locator: "Comportement"
        }
      ],
      verifiedOn: null,
      note: "General positive-reinforcement scent-hound training and socialization guidance."
    },
    "care.livingEnvironment": {
      reliability: "estimate",
      sources: [
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Key facts: Requires outdoor space"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "cited",
          locator: "Comportement"
        }
      ],
      verifiedOn: null,
      note: "Living environment suitability estimated from active outdoor working profile."
    },
    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General veterinary-aligned nutrition guidance for medium-sized active dogs."
    },
    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-katica-2025-balkan-dogs-amy2b",
          role: "verified",
          locator: "Abstract & Balkan breed sample (TRO - Serbian Tricolour Hound)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Confirms inclusion of Serbian Tricolour Hound (TRO) in Katica et al. 2025 Balkan AMY2B/amylase study and notes absence of large-scale breed-specific veterinary disease prevalence surveys."
    },
    "health.commonConditions": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No peer-reviewed breed-specific inherited disease prevalence data are published specifically for the Serbian Tricolour Hound."
    },
    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General preventive care guidance for active outdoor medium-sized hounds."
    },
    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "No formal breed-specific mandatory screening protocol is published; general veterinary evaluation guidance provided."
    },
    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard canine dental hygiene guidance."
    },
    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "cited",
          locator: "Ears: medium length, pendulous, close to cheeks"
        }
      ],
      verifiedOn: null,
      note: "General drop-ear care guidance informed by the breed's pendulous ear conformation."
    },
    "health.skinCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General outdoor working-hound coat and skin inspection guidance."
    },
    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "cited",
          locator: "Breed specifics & Key facts"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "cited",
          locator: "Comportement"
        }
      ],
      verifiedOn: null,
      note: "Editorial household suitability assessment informed by breed temperament and outdoor space needs."
    },
    funFacts: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Brief Historical Summary, Important Proportions, Coat, Eliminating Faults"
        },
        {
          id: "kss-serbian-tricolour-hound-standard",
          role: "verified",
          locator: "Brief Historical Summary & Coat"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },
    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-serbian-tricolour-hound-official-standard",
          role: "verified",
          locator: "Size, Coat, Behaviour / Temperament"
        },
        {
          id: "scc-chien-courant-tricolore-serbe-profile",
          role: "verified",
          locator: "Caractéristiques & Comportement"
        },
        {
          id: "royal-canin-serbian-tricolour-hound",
          role: "verified",
          locator: "Key facts"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    }
  },

  updatedOn: "2026-12-15"
};
