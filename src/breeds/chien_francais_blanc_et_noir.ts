import type { Breed } from "../schema/breed.types";

export const chien_francais_blanc_et_noir: Breed = {
  slug: "chien-francais-blanc-et-noir",
  name: "Chien Français Blanc et Noir",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "French White and Black Hound",
    "Français Blanc et Noir"
  ],

  group: "Scenthounds",

  origin: {
    country: "France",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Fran%C3%A7ais_noir_et_blanc.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Fran%C3%A7ais_noir_et_blanc.JPG",
      title: "Français noir et blanc.JPG",
      description:
        "A Chien Français Blanc et Noir standing in a pack yard, showing its tall, balanced build, long folded ears, and white-and-black coat.",
      creator: "Abujoy",
      uploader: "Abujoy",
      capturedOn: "2016-04-30",
      uploadedOn: "2016-05-06",
      width: 674,
      height: 506,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Abujoy, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Fran%C3%A7ais_noir_et_blanc.JPG. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A tall, noble French pack scenthound bred for pursuing deer across forests and fields, prized for its endurance, fine nose, carrying voice, and friendly, easy-to-manage kennel temperament.",

    description:
      "The Chien Français Blanc et Noir is a large, stately, and solidly balanced pack hound built to maintain a brisk pace for hours on end. Its fairly long, expressive head has a slightly domed, moderately narrow skull, a gently arched nasal bridge, dark eyes with an intelligent, trusting look, and supple ears set at eye level that curl slightly inward toward the base of the nose. The body combines a deep chest—deeper than it is wide, reaching at least to the elbow—with a well-supported back, muscular thighs, dry elongated feet, and a long tail carried high. Its short, firm, dense coat is white and black with a mantle or patches, often accented by black or bluish ticking, pale tan markings around the eyes, cheeks, ears, and tail base, and frequently a characteristic fawn roebuck patch on the thigh. Amiable with people and naturally cooperative in packs, it remains a dedicated large-game hunter with a rich, far-carrying bay.",

    history:
      "This hound descends from the old Saintonge Hound, whose earliest roots remain uncertain; while unrelated to the St. Hubert Hound, historians trace a distant link to the celebrated white royal 'Greffier' hounds of sixteenth-century France. The modern breed took shape during the second half of the nineteenth century and was subsequently refreshed with Poitevin and Gascon-Saintongeois bloodlines to strengthen substance, nose, and staying power. It received its first formal breed description in 1957. Today roughly 2,000 dogs exist—producing around 300 to 400 puppies annually—almost all maintained in French hunting packs (équipages) pursuing roe deer and red deer, making the breed very rare outside France.",

    originalPurpose:
      "Hunting and trailing large game—especially roe deer and red deer—in organized packs across French woodlands and open countryside.",

    currentRoles: [
      "Large-game pack scenthound in French hunting équipages",
      "Scent-trailing and hunting dog",
      "Active rural companion for experienced countryside owners (uncommon as a purely indoor pet)"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 65,
        max: 72
      },
      female: {
        min: 62,
        max: 68
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 35
      },
      female: {
        min: 28,
        max: 33
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Short, fairly strong, and tightly packed single coat that resists thorns, wet brush, and woodland weather.",

    coatLength: "Short",

    coatColors: [
      "White and black with a black mantle or black patches of varying size",
      "Black or bluish speckling (mouchetures) on the white areas, with small tan flecks permitted only on the legs",
      "Pale tan markings above each eye, on the cheeks, below the eyes, beneath the ears, and at the base of the tail",
      "Characteristic tan roebuck marking (marque de chevreuil) often present on the thigh"
    ],

    sheddingLevel:
      "Moderate; the short, dense working coat sheds steadily and needs simple weekly brushing",

    droolingLevel:
      "Low to moderate; the upper lip covers the lower cleanly without excessive pendulous flews, so drooling is usually light",

    distinctiveFeatures: [
      "Tall, balanced large-pack scenthound build with a chest deeper than it is wide, reaching at least to the elbow",
      "Shoulder height of 65 to 72 cm in males and 62 to 68 cm in females",
      "Adult weight of roughly 30 to 35 kg in males and 28 to 33 kg in females (averaging around 30 kg)",
      "Fairly long, expressive head with a slightly domed, rather narrow skull and a gently arched muzzle profile",
      "Dark eyes expressing calm intelligence and trust",
      "Supple, slightly curled ears set at eye level, ideally reaching the base of the nose (and at least within two fingers' breadth of it)",
      "White-and-black coat with pale tan facial points and often a fawn roebuck patch on the thigh",
      "Long, thick-rooted tail carried high and elegantly",
      "Dry, somewhat elongated, tough feet built for hours of steady pursuit"
    ]
  },

  temperament: {
    traits: [
      "Friendly, close to people, and notably easy to handle in a kennel",
      "Hardy, bold, and methodical when following a scent line",
      "Naturally sociable with other dogs and quick to pack together",
      "Resonant, far-carrying voice while trailing game",
      "Responsive to a calm, authoritative handler accepted as pack leader",
      "Built for multi-hour endurance runs with a strong instinct to pursue deer and wild game"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 5,
      withStrangers: 4,
      protectiveness: 2,
      independence: 3,
      trainability: 4,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; bred to sustain hours of steady trailing at a brisk pace, requiring extensive daily outdoor exercise and scent work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Long rural trail hikes or endurance runs",
        "Structured scent trailing, tracking, and field work",
        "Pack exercise on large, securely enclosed countryside grounds",
        "Mental enrichment games built around sniffing and search tasks"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Run a rubber grooming glove or firm bristle brush over the coat once a week to lift dead hair and keep the skin clean.",

      bathing:
        "Bathe only when heavily muddy or smelly from outdoor work, using a gentle canine shampoo.",

      notes: [
        "Inspect and dry the long, hanging ears weekly—especially after damp woodland outings—to help prevent ear infections.",
        "Check paw pads and between toes for thorns, burrs, or cuts after field exercise.",
        "Trim nails regularly if outdoor surfaces do not wear them down naturally.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; more cooperative and handler-oriented than many pack hounds, yet an intense scenting drive makes reliable off-leash recall difficult",

      tips: [
        "Provide calm, firm, consistent leadership—this breed expects a clear pack leader rather than harsh discipline.",
        "Use positive rewards and scent-based games to build focus and reliable leash manners.",
        "Keep the dog on a long line or inside tall, sturdy fencing outside hunting grounds, because a fresh wildlife scent can draw it miles away.",
        "Teach a calm 'quiet' cue early to help manage its loud, carrying hound voice around neighbors."
      ],

      socialization:
        "Naturally amiable with people and dogs, though early exposure to everyday household routines, traffic, and calm indoor settling helps if kept as a rural companion."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate and cool European forest climates",
        "Handles damp outdoor conditions well while active, provided dry, draft-free shelter is available afterward",
        "Needs shade, rest, and plenty of water during hot summer weather"
      ],

      aloneTimeTolerance:
        "Low; as a true pack hound, it strongly prefers canine or human company and can grow vocal or destructive when left isolated."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for large, high-endurance working hounds.",

    feedingFrequency: {
      puppy:
        "Three measured meals a day until about six months of age to support steady large-breed bone growth.",
      adult:
        "Two measured meals daily to sustain stamina and help lower bloat risk.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism."
    },

    guidelines:
      "Working pack hounds burn substantial energy during active hunting months and need calorie-dense rations, while off-season or companion dogs require carefully scaled-back portions to stay lean. Always keep cool, fresh water available.",

    considerations: [
      "Keep body weight trim and muscular to protect large hips and joints over long runs.",
      "Because deep-chested large hounds face bloat risk, avoid strenuous running for at least an hour before and after meals.",
      "Count training treats within the daily calorie budget and change diets gradually over five to seven days."
    ],

    note:
      "Daily calorie needs shift considerably between active hunting seasons and quieter months; consult a veterinarian for tailored portions."
  },

  health: {
    overview:
      "A hardy, resilient working hound with a typical lifespan of about 10 to 12 years. No peer-reviewed breed-specific hereditary disease or mandatory DNA screening panel is established in veterinary literature for this rare breed. Practical health management focuses on general risks shared by large, deep-chested, long-eared hunting hounds—such as gastric dilatation-volvulus (bloat), hip dysplasia, ear infections, and minor field injuries.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — a general life-threatening risk in deep-chested large breeds rather than a uniquely documented breed-specific defect",
      "Hip dysplasia — a general developmental joint precaution monitored in large working hounds",
      "Otitis externa (ear infections) — a conformational risk associated with long, folded drop ears that limit airflow and hold moisture after wet outings",
      "Field and woodland injuries — minor cuts, thorn punctures, or muscle strains from prolonged brush and forest running"
    ],

    preventiveCare: [
      "Divide daily food into two meals and enforce calm rest before and after eating to reduce bloat risk.",
      "Keep the hound lean and well-conditioned to reduce wear on hips and joints.",
      "Check and thoroughly dry the long drop ears after rain, streams, or bathing.",
      "Maintain strict year-round flea, tick, and heartworm prevention for dogs active in forests and meadows.",
      "Schedule annual veterinary wellness exams, core vaccinations, and routine health checks."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip evaluation as a general large-breed orthopedic precaution",
      "Routine veterinary ear, eye, and heart checks during annual wellness visits"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and have the scissor bite and gums checked at routine vet visits.",

    earCare:
      "Inspect the long, curled drop ears weekly for moisture, wax, or redness, cleaning gently with a veterinarian-approved ear cleanser as needed.",

    skinCare:
      "Check the short, dense coat weekly for ticks, thorns, or brush scratches picked up outdoors."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Hunters, pack masters, and countryside owners experienced with large scenthounds",
      "Highly active rural households with spacious, securely fenced land",
      "Multi-dog homes that appreciate a sociable, pack-minded hound",
      "Handlers seeking a tireless tracking partner with a deep, carrying voice"
    ],

    notIdealFor: [
      "Apartments, city homes, or small suburban yards",
      "First-time dog owners unprepared for intense scent drive and loud baying",
      "Sedentary households or owners unable to provide lengthy daily outdoor exercise",
      "Anyone expecting casual off-leash reliability in unfenced areas"
    ]
  },

  funFacts: [
    "It belongs to a trio of closely related French large-game pack hounds alongside the Chien Français Tricolore and the Chien Français Blanc et Orange.",
    "Many dogs carry a distinctive pale tan patch on the thigh called the 'roebuck marking' (marque de chevreuil), in addition to pale tan spots above each eye.",
    "Even among the three French pack hounds, it is the best known, yet its worldwide population remains around 2,000 dogs—with only roughly 300 to 400 puppies born each year.",
    "Unlike many aloof or stubborn scenthounds, this breed is prized in France for being notably friendly with people and calm and easy to manage in kennels.",
    "Its deep, resonant bay was bred to carry across dense forests so mounted huntsmen could track the pack's progress from afar."
  ],

  faq: [
    {
      question: "What is a Chien Français Blanc et Noir?",
      answer:
        "Also called the French White and Black Hound, it is a tall, hardy French pack scenthound bred to trail roe deer and red deer over long distances with a fine nose and carrying voice."
    },
    {
      question: "How tall and heavy does a Chien Français Blanc et Noir get?",
      answer:
        "Males stand 65 to 72 cm at the shoulder and weigh roughly 30 to 35 kg, while females stand 62 to 68 cm and weigh about 28 to 33 kg (averaging around 30 kg)."
    },
    {
      question: "How long does a Chien Français Blanc et Noir live?",
      answer:
        "Typical lifespan for this large working hound is around 10 to 12 years with good nutrition, exercise, and preventive veterinary care."
    },
    {
      question: "Are they suited to typical indoor family life?",
      answer:
        "Although they are friendly, gentle, and easy to handle, they are true outdoor pack hounds with massive exercise needs and a loud voice, making typical indoor family living very demanding."
    },
    {
      question: "How much grooming and shedding should owners expect?",
      answer:
        "They shed moderately and need little coat care—a weekly pass with a rubber grooming glove and regular checks of their long drop ears are usually enough."
    },
    {
      question: "Can a Chien Français Blanc et Noir live in an apartment?",
      answer:
        "No. Their size, multi-hour running stamina, pack nature, and loud baying make them unsuited to apartments or dense city neighborhoods."
    },
    {
      question: "Are they difficult to train?",
      answer:
        "They are more cooperative and responsive to a calm leader than many scenthounds, but their powerful scenting instinct makes reliable off-leash recall around wildlife very difficult."
    },
    {
      question: "What health concerns should owners watch for?",
      answer:
        "No breed-specific genetic disease is established in veterinary studies, so care focuses on general large-hound risks: bloat (GDV), hip health, moisture-related ear infections, and minor outdoor field injuries."
    }
  ],

  references: [
    "fci-chien-francais-blanc-et-noir-standard",
    "fci-chien-francais-blanc-et-noir-nomenclature",
    "scc-francais-blanc-et-noir-profile",
    "venerie-francais-blanc-et-noir-standard",
    "scc-club-du-chien-d-ordre",
    "wikimedia-francais-noir-et-blanc-abujoy",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification (Canis lupus familiaris, ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified domestic dog taxonomic classification from NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "Standard heading: FRENCH WHITE AND BLACK HOUND (Français Blanc et Noir)"
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Title: Francais blanc et noir"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (French White and Black Hound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Standard No. 220, SCC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "FCI Classification: Group 6 Scenthounds and related breeds, Section 1.1 Large-sized Hounds, with working trial"
        },
        {
          id: "fci-chien-francais-blanc-et-noir-nomenclature",
          role: "verified",
          locator: "Section 1.1 Large-sized Hounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Hound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clean Scenthounds label without prohibited group or section numbers."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "ORIGIN: France"
        },
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "ORIGINE: France"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (France)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Official standards list France without naming a single founding region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "UTILIZATION, BRIEF HISTORICAL SUMMARY, GENERAL APPEARANCE, BEHAVIOUR / TEMPERAMENT"
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Historique (Chien de Saintonge, Greffiers, Poitevin & Gascon-Saintongeois crosses, 1957 standard, ~2,000 dogs / 300-400 annual births), Description générale, Comportement"
        },
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "ASPECT GÉNÉRAL, TÊTE, CORPS, UTILISATION"
        },
        {
          id: "scc-club-du-chien-d-ordre",
          role: "cited",
          locator: "Official French parent club overseeing the Français Blanc et Noir"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 220, SCC, and Société de Vènerie."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "HEAD, BODY, TAIL, LIMBS, COAT, COLOUR, SIZE"
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "COULEUR: white and black mantle/patches, black/bluish ticking, small tan flecks only on legs, pale tan eye/cheek/ear/tail-base markings, marque de chevreuil on the thigh"
        },
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "Poitrine (deeper than wide, reaching elbow); Oreilles (set at eye level, reaching base of nose / within two fingers' breadth); Chanfrein (slightly arched); Pieds (elongated, dry, tough)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide list filtered strictly to official white-and-black with pale tan markings)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Corrected three draft inaccuracies against FCI/SCC/Société de Vènerie: chest is deeper than wide (not broad), ears reach the base of the nose (not tip), and the roebuck marking (marque de chevreuil) sits on the thigh rather than above the eyes."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males 65 to 72 cm; Females 62 to 68 cm."
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Caractéristiques: Taille 62 à 72 cm"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric (males 65-72 cm, females 62-68 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Standard No. 220, SCC, and The Dog API all agree on 65-72 cm for males and 62-68 cm for females."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (males 30-35 kg, females 28-33 kg)"
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Caractéristiques: Poids Environ 30 kg"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FCI Standard No. 220 omits weight; uses The Dog API sex-split metric weights (30-35 kg males, 28-33 kg females) corroborated by SCC's ~30 kg average."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (10-12 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Updated from the previous draft's unsupported 12-15 years to 10-12 years per The Dog API (SCC does not publish a lifespan on its breed page)."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "COAT: Short, rather strong and dense."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment from short, dense single coat."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "Babines: Recouvrant la lèvre inférieure."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment from lip conformation."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Description générale & Comportement: amical, proche de l'homme, facile au chenil, résistant, hardi, bien gorgé, fin de nez, s'ameute bien."
        },
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Friendly, close to humans; easy to manage in kennels."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament (courageous, intelligent, work-focused, independent, loyal)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "cited",
          locator: "Comportement and kennel temperament description"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 scores reflecting pack sociability, docility, vocal voice, and high endurance."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "cited",
          locator: "Vivre en ville & Comportement"
        }
      ],
      verifiedOn: null,
      note: "Practical care guidance for a large French pack scenthound."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Comportement: capables de soutenir plusieurs heures de menée à bonne allure; Vivre en ville: il leur faut de l'espace et de l'exercice."
        },
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "UTILIZATION: Pack hound for large game."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "cited",
          locator: "Multi-hour endurance hunting capacity"
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate of 90-120 minutes daily."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Vivre en ville: Leur habitat est le chenil. Il leur faut de l'espace et de l'exercice."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Vivre en ville: Il leur faut de l'espace et de l'exercice."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "COAT: Short, rather strong and dense; ORIGIN: France."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "cited",
          locator: "Pack-oriented hound, close to people"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General nutrition guidance for large, deep-chested working hounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General life-stage feeding schedule supporting bloat prevention."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Comportement: Ces chiens sont résistants (hardy/robust)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (10-12 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "No peer-reviewed breed-specific genetic disease is established; conformational risks are framed as general large-hound precautions."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "Deep-chested large build and long drop ears"
        }
      ],
      verifiedOn: null,
      note: "General conformational and field-work precautions rather than documented breed-specific hereditary prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General preventive care for large, deep-chested, long-eared hunting hounds."
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "No mandatory breed-specific genetic panel is published; reflects general large-breed orthopedic and wellness checks."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "Scissor bite."
        }
      ],
      verifiedOn: null,
      note: "General canine dental hygiene."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "venerie-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "Oreilles: Attachées à hauteur de la ligne de l'œil, légèrement tournées."
        }
      ],
      verifiedOn: null,
      note: "Routine ear care for long drop ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "cited",
          locator: "Short, dense working coat."
        }
      ],
      verifiedOn: null,
      note: "General skin and coat checks for woodland working hounds."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "cited",
          locator: "Vivre en ville & Comportement"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment based on pack hound exercise, space, and vocal needs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Marque de chevreuil on thigh, ~2,000 population / 300-400 annual births, friendly kennel temperament, carrying voice"
        },
        {
          id: "scc-club-du-chien-d-ordre",
          role: "verified",
          locator: "Sister French pack hound breeds (Français Tricolore, Français Blanc et Orange)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified heritage, population, and conformation facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-chien-francais-blanc-et-noir-standard",
          role: "verified",
          locator: "Origin, height (65-72 cm / 62-68 cm), coat, and pack hunting utility"
        },
        {
          id: "scc-francais-blanc-et-noir-profile",
          role: "verified",
          locator: "Weight (~30 kg), kennel living, temperament, and exercise needs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (30-35 kg / 28-33 kg) and lifespan (10-12 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A grounded in FCI, SCC, Société de Vènerie, and The Dog API."
    }
  },

  updatedOn: "2026-12-02"
};
