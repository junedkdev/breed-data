import type { Breed } from "../schema/breed.types";

export const anglo_francais_de_petite_venerie: Breed = {
  slug: "anglo-francais-de-petite-venerie",
  name: "Anglo-Français de Petite Vénerie",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Medium-Sized Anglo-French Hound",
    "Petit Anglo-Français",
    "Little Anglo-French Hound",
    "Mittelgrosser Anglo-Französischer Laufhund"
  ],

  group: "Scenthounds (Medium-Sized Hounds)",

  origin: {
    country: "France",
    region: "Western and central France (notably Poitou)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Englantilaisranskalainenpien1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Englantilaisranskalainenpien1.jpg",
      title: "Englantilaisranskalainenpien1.jpg",
      description:
        "Side profile of an adult Anglo-Français de Petite Vénerie showing its balanced, athletic medium-sized frame, short smooth white-black-and-tan coat, deep chest, and supple low-set drop ears.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2026-06-04",
      uploadedOn: "2026-06-04",
      width: 1204,
      height: 1118,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Englantilaisranskalainenpien1.jpg. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Englantilaisranskalainenpien2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Englantilaisranskalainenpien2.jpg",
      title: "Englantilaisranskalainenpien2.jpg",
      description:
        "Vertical portrait of an Anglo-Français de Petite Vénerie highlighting its elongated hound head, dark expressive eyes, clean throat without dewlap, and sleek close-lying coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2026-06-04",
      uploadedOn: "2026-06-04",
      width: 1764,
      height: 2601,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Englantilaisranskalainenpien2.jpg. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "A nimble, solidly built medium-sized French scenthound created for small-game pack hunting, pairing keen scenting drive, speed, and endurance in the field with an affectionate, sociable nature around people and fellow hounds.",

    description:
      "The Anglo-Français de Petite Vénerie is a well-proportioned French scenthound whose silhouette reflects classic French hound lines without excess weight. Standing 48 to 56 cm at the withers and wearing a short, dense, smooth coat in tricolour, white-and-black with pale tan, or white-and-orange, it combines agility with lasting stamina. Originally shaped to trail hare and other small game on foot or in packs, it also adapts readily to roe deer and wild boar. Energetic, determined, and vocal on a scent line outdoors, it is typically friendly, steady, and cooperative with handlers and other hounds when its daily exercise and mental needs are met.",

    history:
      "The breed took shape in France during the mid-twentieth century as hunters crossed English Harriers with several traditional French scenthounds—including the Poitevin, Porcelaine, Petit Gascon Saintongeois, and Petit Bleu de Gascogne—to produce a brisk, hardy pack hound suited to petite vénerie (small-game hunting). Known early on as the Petit Anglo-Français, it received its formal name and national recognition in France in 1978 through efforts led by Dr. Émile Guillet and the breed's parent club, followed by international recognition in January 1983. Although deeply respected among French pack hunters, it remains an uncommon breed worldwide, with 65 recorded pedigree births in France in 2025.",

    originalPurpose:
      "Pack and foot scenthound bred for trailing and hunting small game—chiefly hare and fox—while also capable of pursuing larger game such as wild boar and roe deer.",

    currentRoles: [
      "Small-game and big-game pack scenthound",
      "Hunting-test and scent-aptitude competitor",
      "Active rural companion for experienced outdoor households",
      "Scent-work and trailing sport participant"
    ]
  },

  physical: {
    sizeCategory: "medium",

    height: {
      unit: "cm",
      male: { min: 48, max: 56 },
      female: { min: 48, max: 56 }
    },

    weight: {
      unit: "kg",
      male: { min: 16, max: 20 },
      female: { min: 16, max: 20 }
    },

    lifespanYears: { min: 12, max: 14 },

    coatType: "smooth",
    coatLength: "short",

    coatColors: [
      "Tricolour (white and black with bright tan markings)",
      "White and black with pale tan markings",
      "Bicolour (white and orange)"
    ],

    sheddingLevel:
      "Low to moderate; the short, dense smooth coat sheds lightly year-round and stays tidy with weekly rubber-mitt brushing.",
    droolingLevel:
      "Low; the upper lip covers the lower lip cleanly and the neck is free of dewlap, so drooling is generally minimal.",

    distinctiveFeatures: [
      "Balanced, medium-sized French hound silhouette without heaviness",
      "Elongated head with a barely marked stop and clean neck free of dewlap",
      "Large brown eyes with a gentle yet lively expression",
      "Supple, low-set drop ears reaching within about two fingers of the nose",
      "Deep chest extending at least to the elbow with firm, lean, tight feet",
      "Medium-length, fairly fine tail carried neatly without coarse brush",
      "Black nose in tricolour and pale-tan coats, or tobacco-brown nose in white-and-orange coats"
    ]
  },

  temperament: {
    traits: [
      "Energetic",
      "Resilient",
      "Courageous",
      "Intelligent",
      "Alert",
      "Loyal",
      "Work-focused",
      "Sociable with other hounds"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 5,
      withStrangers: 3,
      protectiveness: 2,
      independence: 4,
      trainability: 3,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level: "high",
      minutesPerDay: { min: 90, max: 120 },
      activities: [
        "Structured scent tracking and nosework games",
        "Brisk long-distance hiking and trail running on a long line",
        "Pack hunting and hunting tests",
        "Securely fenced free-running sessions",
        "Canicross or endurance conditioning once skeletally mature"
      ]
    },

    grooming: {
      level: "low",
      brushing: "Once weekly with a rubber grooming mitt or soft bristle brush",
      bathing: "Every 6 to 8 weeks or as needed after muddy field outings",
      notes: [
        "Inspect and gently dry the long, hanging ears weekly—especially after wet or brushy outings—to help prevent moisture buildup.",
        "Check paws, pads, and coat for burrs, thorns, and ticks after every woodland or field excursion.",
        "Keep nails trimmed regularly if the dog exercises mainly on soft ground."
      ]
    },

    training: {
      difficulty: "moderate",
      tips: [
        "Begin recall and impulse-control training early using high-value food rewards, as an intriguing scent trail can quickly override loose attention.",
        "Keep sessions upbeat, varied, and cooperative; harsh corrections tend to make sensitive pack hounds shut down or become evasive.",
        "Channel its natural nose into structured scent games so tracking becomes a rewarded partnership with the handler.",
        "Avoid off-leash outings in unfenced areas near roads or wildlife unless recall is thoroughly proofed in safe environments."
      ],
      socialization:
        "Expose puppies early to everyday household noises, traffic, unfamiliar people, and non-hound pets. While naturally comfortable living alongside other dogs, strong pursuit instincts mean small household pets require careful supervision."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,
      climates: [
        "Temperate climates (well suited to active outdoor work and pack housing)",
        "Cool to mild weather with dry, draft-free shelter",
        "Warm weather with shade, hydration, and exercise timed for cooler hours"
      ],
      aloneTimeTolerance: "low"
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial diet formulated for medium-sized athletic dogs matched to life stage and workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day until about six months old on a balanced medium-breed growth formula supporting steady musculoskeletal development.",
      adult:
        "Two measured meals per day to sustain endurance and keep body condition lean.",
      senior:
        "Two portion-controlled meals per day adjusted for lower activity levels and joint comfort."
    },

    guidelines:
      "Feed to body condition rather than fixed charts, keeping this athletic 16-to-20 kg hound lean and well muscled. Dogs hunting regularly or covering long trail distances require noticeably higher calorie intake during peak seasons than quieter companion hounds. Divide adult rations into two measured meals, allow calm rest around mealtimes, and keep fresh water available before and after every outing.",

    considerations: [
      "Adjust daily portions between peak hunting or high-mileage seasons and quieter rest periods to prevent both weight loss and excess gain.",
      "Split daily food into two measured meals and avoid strenuous running right before or after eating.",
      "Provide fresh water frequently during and after long scenting or trail sessions.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Calorie requirements differ widely between active working pack hounds and moderately active home companions; ask a veterinarian for individualized daily portions."
  },

  health: {
    overview:
      "The Anglo-Français de Petite Vénerie is generally regarded as a hardy, functional working hound with a typical lifespan of 12 to 14 years. No large-scale breed-specific veterinary prevalence studies are currently published, and French breed selection focuses on physical type, hunting-aptitude assessments, and DNA parentage identification rather than mandatory orthopedic or eye panels. Preventive care therefore centers on routine veterinary wellness exams, ear hygiene for its low-set drop ears, parasite control, and field-injury checks.",

    commonConditions: [
      "External ear infections (otitis externa) — general susceptibility shared by flop-eared scenthounds because long, folded ear flaps restrict airflow and trap moisture or plant debris after outdoor work; not established by a breed-specific prevalence study",
      "Field-related soft-tissue, paw, and parasite injuries — practical occupational risk for active brush-hunting hounds exposed to thorns, brambles, ticks, and strenuous terrain rather than an inherited genetic disorder"
    ],

    preventiveCare: [
      "Schedule annual veterinary physical exams, dental checks, and core vaccinations.",
      "Maintain year-round tick, flea, and internal parasite prevention, especially for dogs working in woods or fields.",
      "Clean and inspect ear canals routinely and check feet, eyes, and skin after every outdoor run.",
      "Monitor body condition score regularly to avoid unnecessary joint strain."
    ],

    recommendedScreenings: [
      "DNA parentage identification (used in French breed selection programs)",
      "Routine veterinary musculoskeletal, cardiac, and ear evaluations as advised by your veterinarian"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep teeth and gums healthy.",

    earCare:
      "Inspect the long, supple low-set hanging ears weekly—and gently dry them after wet or brushy outings—using a veterinarian-approved ear cleaner to help prevent wax buildup and ear infections.",

    skinCare:
      "Brush the short, dense smooth coat weekly with a rubber grooming mitt to remove loose hair and check closely for woodland ticks, thorns, burrs, or brush scrapes."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active hunters and scent-sport enthusiasts seeking a tireless, cooperative medium-sized hound",
      "Rural or suburban households with a securely fenced yard and time for daily vigorous exercise",
      "Multi-dog homes where a sociable pack hound can enjoy canine companionship"
    ],

    notIdealFor: [
      "Apartment dwellers or noise-sensitive neighborhoods due to high stamina and resonant hound voice",
      "Sedentary households unable to provide 90 to 120 minutes of daily physical and scent enrichment",
      "Owners seeking a reliably off-leash companion in unfenced, wildlife-rich areas",
      "Homes with unsupervised free-roaming small pets such as rabbits or rodents"
    ]
  },

  funFacts: [
    "The phrase 'petite vénerie' refers to the French tradition of hunting small game—especially hare and fox—on foot with a pack of hounds, rather than on horseback for stag.",
    "Although bred primarily for hare and fox, many French packs also value the breed's grit and speed when tracking wild boar and roe deer.",
    "Coat colour dictates nose pigment in this breed: tricolour and pale-tan hounds have a black nose, whereas white-and-orange hounds carry a warm tobacco-brown nose.",
    "Despite its long hunting reputation in France, the breed remains genuinely rare, with only 65 recorded pedigree births in France in 2025.",
    "Breeders created it in the mid-1900s by blending the speed and drive of the English Harrier with the keen nose and musical voice of French scenthounds like the Poitevin and Porcelaine."
  ],

  faq: [
    {
      question: "How big does an Anglo-Français de Petite Vénerie get?",
      answer:
        "Both males and females typically stand 48 to 56 cm at the withers (with a 2 cm allowance for exceptional individuals) and weigh around 16 to 20 kg."
    },
    {
      question: "What is the lifespan of an Anglo-Français de Petite Vénerie?",
      answer:
        "They generally live 12 to 14 years when kept lean, active, and up to date on routine veterinary and parasite care."
    },
    {
      question: "Can an Anglo-Français de Petite Vénerie live in an apartment?",
      answer:
        "No. Their high daily stamina, strong desire to follow scents, resonant hound voice, and discomfort with long periods alone make a house with a securely fenced yard in a rural or quiet suburban setting much more suitable."
    },
    {
      question: "Is the Anglo-Français de Petite Vénerie good with other dogs and children?",
      answer:
        "Yes, when properly socialized. Bred to work harmoniously in packs, they usually thrive alongside other dogs and are affectionate and sturdy with respectful children, though their hunting instincts make them unreliable around small pets like rabbits."
    },
    {
      question: "How much grooming does an Anglo-Français de Petite Vénerie need?",
      answer:
        "Very little coat upkeep is needed—weekly brushing with a rubber mitt or soft brush keeps the short, smooth coat tidy. The main grooming priorities are weekly ear checks and post-walk inspections for ticks, burrs, and paw scratches."
    }
  ],

  references: [
    "fci-anglo-francais-de-petite-venerie-official-standard",
    "fci-anglo-francais-de-petite-venerie-nomenclature",
    "scc-anglo-francais-de-petite-venerie-profile",
    "scc-afpv-grille-selection-2007",
    "scc-races-francaises-naissances-2025",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-afpv-englantilaisranskalainenpien1-canarian",
    "wikimedia-afpv-englantilaisranskalainenpien2-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon record: Canis lupus familiaris (domestic dog)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Standard zoological subspecies name for all domestic dog breeds."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Header: ANGLO-FRANÇAIS DE PETITE VÉNERIE (Medium-Sized Anglo-French Hound)"
        },
        {
          id: "fci-anglo-francais-de-petite-venerie-nomenclature",
          role: "verified",
          locator: "Official FCI English (Medium-Sized Anglo-French Hound) and German (Mittelgrosser Anglo-Französischer Laufhund) names"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "alternateNames (Petit Anglo-Français, Little Anglo-French Hound)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Combines official FCI multilingual names with common historical/English aliases."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "FCI-Classification: Group 6 Scenthounds and related breeds, Section 1.2 Medium-sized Hounds"
        },
        {
          id: "fci-anglo-francais-de-petite-venerie-nomenclature",
          role: "verified",
          locator: "Group 6 - Scent hounds and related breeds (No. 325)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "group: Hound"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Classified as a medium-sized scenthound."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Origin: France"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "French breed origin and 1978 parent club development in western/central France"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "origin.country: France"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Originates in France."
    },

    "overview.summary": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Utilization and General Appearance"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Breed profile overview and working character"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Synthesized from FCI Standard No. 325 and SCC breed profile."
    },

    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "General Appearance, Coat, Colour, and Size (48-56 cm)"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Temperament and multi-game hunting capability (hare, roe deer, wild boar)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Grounded in FCI Standard No. 325 and SCC profile."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "1978 SCC recognition led by Dr. Émile Guillet and French/English hound crosses"
        },
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Date of publication of official valid standard: 26.01.1983"
        },
        {
          id: "scc-races-francaises-naissances-2025",
          role: "verified",
          locator: "L'Anglo Français de Petite Vénerie: 65 naissances en 2025"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "overview.history (Harrier and French scenthound crosses)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Combines SCC historical account, FCI recognition date, and 2025 French birth statistics."
    },

    "overview.originalPurpose": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Utilization: Scenthound for hunting small game"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Used on hare, fox, roe deer, and wild boar"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified against FCI utilization and SCC profile."
    },

    "overview.currentRoles": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Active small- and big-game hunting roles"
        },
        {
          id: "scc-afpv-grille-selection-2007",
          role: "verified",
          locator: "Hunting-aptitude tests (TAN, BAC, BC)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Reflects active French hunting, aptitude-testing, and rural companion roles."
    },

    "physical.sizeCategory": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Section 1.2 Medium-sized Hounds; Height 48-56 cm"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Explicitly categorized as medium-sized in FCI Standard No. 325."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Size: Height at the withers 48 - 56 cm (+/- 2 cm tolerance for exceptional subjects)"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Taille: 48 à 56 cm"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "physical.height: 48-56 cm"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Unsexed 48-56 cm range matches FCI Standard No. 325, SCC, and The Dog API."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "physical.weight: 16-20 kg"
        },
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "No weight range specified in FCI Standard No. 325"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "Poids: NP (non précisé)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "FCI Standard No. 325 and SCC do not specify a weight range; 16-20 kg unsexed range is drawn from The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "physical.lifespanYears: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "FCI and SCC omit lifespan; 12-14 years is sourced from The Dog API."
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Coat — Hair: Short, dense and smooth"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Poil: court, serré et lisse"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Smooth, dense coat verified in FCI Standard No. 325 and SCC."
    },

    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Coat — Hair: Short, dense and smooth"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Short coat verified in FCI Standard No. 325."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Coat — Colour: Tricolour (white & black with bright tan), white & black with pale tan, bicolour (white & orange)"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Accepted colours match FCI Standard No. 325"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "physical.coatColors lists generic species-wide colours (e.g., Blue, Brindle, Merle, Sable) not accepted by FCI Standard No. 325"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Retains only the three official FCI/SCC colour combinations; generic species-wide labels in The Dog API are excluded."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Short, dense, smooth coat"
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate typical for short, dense smooth hound coats."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Upper lip covers lower lip; clean neck without dewlap; fine skin without folds"
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate reflecting tight lips and clean throat without dewlap."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "General Appearance, Head, Eyes, Ears, Neck, Body, Limbs, Tail, and Coat/Colour"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly verified against anatomical descriptions in FCI Standard No. 325."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Character: energetic, resilient, courageous, fast, sociable pack hound"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "temperament.traits (Energetic, intelligent, alert, loyal, work-focused, devoted)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Matches SCC character description and The Dog API temperament profile."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "Working pack scenthound character and high stamina"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "temperament.traits"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 ratings reflecting a high-energy, dog-sociable, vocal pack scenthound."
    },

    "care.exercise": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "High endurance and active pack hunting utilization"
        }
      ],
      verifiedOn: null,
      note: "Practical daily exercise guidance tailored to an athletic medium-sized scenthound."
    },

    "care.grooming": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Short, dense, smooth coat and supple hanging ears"
        }
      ],
      verifiedOn: null,
      note: "Routine grooming and ear-care guidance for short-coated drop-eared hunting hounds."
    },

    "care.training": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "Strong hunting drive and cooperative pack temperament"
        }
      ],
      verifiedOn: null,
      note: "General reward-based scenthound training and recall safety guidance."
    },

    "care.livingEnvironment": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "Pack-hunting background and high outdoor activity requirements"
        }
      ],
      verifiedOn: null,
      note: "General housing and climate suitability guidance for active pack scenthounds."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "the-dog-api",
          role: "cited",
          locator: "Adult weight range 16-20 kg"
        }
      ],
      verifiedOn: null,
      note: "General feeding and life-stage nutrition guidance for an active 16-20 kg working hound; consult a veterinarian for individual needs."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-afpv-grille-selection-2007",
          role: "verified",
          locator: "Selection grid criteria: confirmation, hunting-aptitude tests (TAN/BAC/BC), and DNA identification (no mandatory orthopedic or eye health tests listed)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "lifespanYears: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Reflects absence of mandatory breed-specific health panels in the SCC selection grid and general working-hound preventive care."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Long hanging ears and active field hunting utilization"
        }
      ],
      verifiedOn: null,
      note: "General anatomical and occupational risks for drop-eared field hounds; not breed-specific epidemiological prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "Active outdoor hunting lifestyle"
        }
      ],
      verifiedOn: null,
      note: "Standard veterinary preventive care recommendations for active hunting hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-afpv-grille-selection-2007",
          role: "verified",
          locator: "Identification génétique (DNA identification)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "DNA identification is listed in the SCC selection grid; other checks follow routine veterinary guidance."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidance for medium-sized dogs."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Supple, low-set hanging ears reaching within two fingers of the nose"
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol for active scenthounds."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "cited",
          locator: "Short, dense, smooth coat and fine skin without folds"
        }
      ],
      verifiedOn: null,
      note: "General coat, tick, and brush-scrape inspection guidance for field hounds."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "cited",
          locator: "High energy, pack sociability, and strong game drive"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment balancing friendly pack temperament and easy coat care against high exercise, vocalization, and prey drive."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Small-game utilization and coat-linked nose pigmentation (black vs. tobacco-brown)"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "Multi-game versatility (hare, fox, wild boar, roe deer) and Harrier/French hound crosses"
        },
        {
          id: "scc-races-francaises-naissances-2025",
          role: "verified",
          locator: "65 recorded births in France in 2025"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified historical, anatomical, hunting, and demographic facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-anglo-francais-de-petite-venerie-official-standard",
          role: "verified",
          locator: "Height 48-56 cm (+/- 2 cm tolerance), short smooth coat, drop ears"
        },
        {
          id: "scc-anglo-francais-de-petite-venerie-profile",
          role: "verified",
          locator: "High stamina, pack sociability, and hunting drive"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight 16-20 kg and lifespan 12-14 years"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "FAQ answers synthesize FCI Standard No. 325, SCC profile, The Dog API, and general scenthound care."
    }
  },

  updatedOn: "2026-12-14"
};