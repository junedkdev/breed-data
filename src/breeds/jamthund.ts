import type { Breed } from "../schema/breed.types";

export const jamthund: Breed = {
  slug: "jamthund",
  name: "Jämthund",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Swedish Elkhound",
    "Moosehound",
    "Chien d'élan suédois",
    "Schwedischer Elchhund",
    "Perro cazador de alces sueco",
    "Jämtlanninpystykorva"
  ],

  group: "Spitz and Primitive",

  origin: {
    country: "Sweden",
    region: "Jämtland (Central Sweden)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/J%C3%A4mthund_(Swedish_Elkhound)_in_the_woods-_2_years_old_male-_2013-07-06_13-55.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:J%C3%A4mthund_(Swedish_Elkhound)_in_the_woods-_2_years_old_male-_2013-07-06_13-55.jpg",
      title: "Jämthund (Swedish Elkhound) in the woods- 2 years old male- 2013-07-06 13-55.jpg",
      description:
        "Two-year-old male Jämthund standing in a wooded clearing, showing its grey double coat, pale cream facial markings, and pointed erect ears",
      creator: "Arto Pääkkönen",
      uploader: "Arto Pääkkönen",
      capturedOn: "2013-07-06",
      uploadedOn: "2013-07-06",
      width: 2048,
      height: 1536,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Arto Pääkkönen, via Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:J%C3%A4mthund_(Swedish_Elkhound)_in_the_woods-_2_years_old_male-_2013-07-06_13-55.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/J%C3%A4mthund_drvd.png",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:J%C3%A4mthund_drvd.png",
      title: "Jämthund drvd.png",
      description:
        "Side profile of a Jämthund highlighting its strong rectangular frame, dense grey coat, and loosely curled tail",
      creator: "Anka Friedrich (derivative of Jörgen Blom)",
      uploader: "Anka Friedrich",
      capturedOn: "2005-06-03",
      uploadedOn: "2009-04-19",
      width: 1632,
      height: 1178,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Jörgen Blom, retouched derivative by Anka Friedrich, via Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:J%C3%A4mthund_drvd.png. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A large, wolf-like Swedish hunting spitz prized for quiet endurance, courage, and the ability to locate and hold moose at bay across rugged northern forests.",

    description:
      "The Jämthund—known in English as the Swedish Elkhound—is a large, strongly built, rectangular spitz that combines quiet composure with remarkable forest stamina. Larger and longer-bodied than the Norwegian Elkhound, it carries a clean, wedge-shaped head, high-set pointed ears, and a thick, weatherproof double coat in lighter or darker shades of grey. Signature pale grey or cream markings trace the sides of the muzzle, cheeks, throat, chest, belly, legs, and underside of the tail, creating a distinctly wolf-like appearance. Engineered for steady, ground-covering endurance through deep snow and taiga, the Jämthund works independently to track moose—and historically bear or lynx—before holding quarry in place with a rhythmic baying bark until the hunter arrives. Away from the forest, it is calm, steady, and deeply loyal to its household, though it remains a true working hunter rather than a casual pet.",

    history:
      "Large hunting spitzes have accompanied people across northern Sweden's boreal forests for thousands of years, becoming closely tied to the central province of Jämtland where they tracked moose, bear, and lynx and assisted with guarding and hauling. For decades, the taller Jämthund and the smaller Norwegian Elkhound were judged together as a single breed despite clear differences in height, proportions, and facial markings. Following vigorous national debate in Sweden during the 1930s and sustained advocacy by Swedish breeders—including Aksel Lindström—the Jämthund received separate national recognition in Sweden in 1946, with definitive international recognition following in 1954. Today it ranks among Sweden's most valued big-game hunting breeds while staying uncommon outside Scandinavia.",

    originalPurpose:
      "Tracking, locating, and holding large game—chiefly moose, and historically bear and lynx—at bay in Sweden's northern forests.",

    currentRoles: [
      "Big-game hunting dog (moose)",
      "Active rural companion for hunting households",
      "Winter sledding and skijoring partner",
      "Watchful rural property dog"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 57,
        max: 65
      },
      female: {
        min: 52,
        max: 60
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 40
      },
      female: {
        min: 25,
        max: 35
      }
    },

    lifespanYears: {
      min: 12,
      max: 13
    },

    coatType:
      "Weather-resistant double coat with a rather close-lying, harsh outer layer (longer on neck, chest, tail, and backs of legs) over a short, soft, light-colored (preferably cream) undercoat",

    coatLength: "Medium",

    coatColors: [
      "Lighter to darker grey with characteristic light grey or cream markings on the sides of the muzzle, cheeks, throat, chest, belly, legs, and underside of the tail"
    ],

    sheddingLevel:
      "High; sheds steadily year-round and drops its thick undercoat heavily during seasonal coat blows",

    droolingLevel:
      "Low; tight-fitting lips keep drooling minimal",

    distinctiveFeatures: [
      "Large, clean-cut, rectangular spitz outline slightly longer than tall",
      "Shoulder height of 57–65 cm in males (ideal 61 cm) and 52–60 cm in females (ideal 56 cm)",
      "Elongated, clean-cut head broad between the ears with a distinct yet moderate stop",
      "Pale grey or cream facial 'wolf markings' on muzzle sides and cheeks, contrasting with the black mask of the Norwegian Elkhound",
      "Slightly oval dark brown eyes with a calm, keen expression",
      "High-set, sharply pointed, highly mobile erect ears",
      "Deep chest with well-sprung ribs built for long-distance endurance",
      "High-set, medium-length tail of even thickness carried in a loose open curl over the back or hip rather than tightly twisted",
      "Strong bone and tight, slightly oval feet pointing straight ahead"
    ]
  },

  temperament: {
    traits: [
      "Courageous and energetic in the field",
      "Calm, composed, and steady at home",
      "Independent decision-maker",
      "Devoted and loyal to family",
      "Alert and vocal when baying game or announcing visitors",
      "Strong hunting and prey drive",
      "Can be assertive with unfamiliar dogs"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 2,
      withStrangers: 3,
      protectiveness: 4,
      independence: 5,
      trainability: 3,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a dedicated working hunter that needs extensive daily endurance exercise and purposeful scent or tracking outlets—not suited to life purely as a low-activity house pet",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Long trail hikes, wilderness trekking, or endurance runs",
        "Big-game tracking, scent work, and hunting trials",
        "Winter skijoring or sled pulling",
        "Supervised free running inside a large, securely fenced property"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush two to three times per week with a slicker brush and undercoat rake, stepping up to daily combing during heavy seasonal undercoat sheds.",

      bathing:
        "Bathe only when genuinely dirty so the harsh, dirt-shedding outer coat keeps its natural weather-repelling oils.",

      notes: [
        "The dense outer coat sheds dried mud readily once brushed.",
        "Inspect the erect, well-furred ears weekly for ticks or forest debris after woodland outings.",
        "Trim nails every few weeks if most exercise takes place on soft forest trails or snow.",
        "Brush teeth several times weekly with canine toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; bright and cooperative with a trusted partner, yet fiercely independent in the field and uninterested in monotonous drill",

      tips: [
        "Provide calm, fair, consistent leadership from puppyhood using reward-based training rather than harsh force.",
        "Practice recall early and often, while recognizing that strong wildlife drive makes off-leash freedom risky in unfenced areas.",
        "Socialize thoroughly with calm dogs early to manage assertive or same-sex reactivity.",
        "Teach a reliable 'quiet' cue early to channel its natural baying bark."
      ],

      socialization:
        "Consistent, positive early exposure to diverse people, calm dogs, and everyday sights helps balance its bold hunting confidence with steady household manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold northern climates, where the thick double coat insulates well in snow and freezing temperatures",
        "Temperate climates",
        "Warm climates are poorly tolerated; provide cool indoor shelter, deep shade, fresh water, and exercise only during cool early hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; despite forest independence, it bonds closely with its people and can bark heavily or dig if left isolated without work."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for large, high-endurance working dogs, adjusted by age and hunting season.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until about six months old to support steady large-breed growth.",
      adult: "Two measured meals each day.",
      senior:
        "Two lighter meals daily scaled to reduced activity and joint health."
    },

    guidelines:
      "Measure every meal with a kitchen scale or calibrated scoop and keep a lean, hard working body condition beneath the dense coat. Avoid strenuous running immediately before or after eating, and provide fresh water continuously.",

    considerations: [
      "Preventing excess weight protects hip and elbow joints over a long working life.",
      "Increase calorie and protein intake during cold-weather hunting or sledding seasons.",
      "Count training treats within the daily calorie total.",
      "Transition gradually over five to seven days when changing foods."
    ],

    note:
      "Calorie requirements vary markedly between off-season rest and active hunting; a veterinarian can help set an ideal target weight."
  },

  health: {
    overview:
      "The Jämthund is generally a hardy, resilient Nordic breed with a typical lifespan of 12 to 13 years. Officially documented breed health priorities include hip dysplasia and epilepsy, alongside a scientifically established predisposition in intact females to progesterone-related diabetes mellitus during diestrus (linked to elevated mammary growth hormone and insulin resistance). Progressive retinal atrophy (PRA)—unrelated to the prcd mutation—has also been documented in a Swedish case series, and elbow screening is recommended for large working dogs.",

    commonConditions: [
      "Hip dysplasia — documented in national breed health monitoring; screened via pre-breeding hip radiography",
      "Epilepsy — documented by national breed health records as an occurring neurological concern requiring veterinary management",
      "Progesterone-related diabetes mellitus (in intact females) — scientifically established predisposition in older intact female Swedish Elkhounds during diestrus, associated with growth-hormone-driven insulin resistance",
      "Progressive retinal atrophy (PRA, non-prcd) — bilateral generalized retinal degeneration causing dim-light vision loss documented in a Swedish veterinary study of nine Jämthunds (prcd mutation excluded)",
      "Elbow dysplasia and environmental skin irritation — general large-breed orthopedic and dense-undercoat moisture risks"
    ],

    preventiveCare: [
      "Confirm parental hip radiographic clearances (and elbow/eye checks where available) before choosing a puppy.",
      "For intact females over four years old, monitor closely for increased thirst or urination after heat cycles and discuss spaying or veterinary glucose screening with a veterinarian.",
      "Keep body weight lean throughout life to reduce mechanical stress on large joints.",
      "Dry the dense double coat thoroughly after swimming or wet snow work to avoid trapped moisture and skin irritation.",
      "Maintain year-round tick and parasite prevention and annual veterinary checkups."
    ],

    recommendedScreenings: [
      "Hip dysplasia radiographic evaluation prior to breeding",
      "Elbow dysplasia radiographic evaluation prior to breeding",
      "Veterinary ophthalmologist eye examination (for PRA monitoring)"
    ],

    dentalCare:
      "Brush teeth several times per week with dog-safe toothpaste and have the mouth inspected at each routine veterinary visit.",

    earCare:
      "Check the erect, fur-lined ears weekly for ticks, grass seeds, wax, or redness after forest outings, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Part the thick double coat weekly while brushing to check for ticks, burrs, or dampness close to the skin."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active hunters and outdoorspeople seeking a tireless big-game tracking partner",
      "Experienced owners familiar with independent Nordic spitz breeds",
      "Rural homes with spacious, securely fenced grounds and woodland trail access",
      "Handlers who appreciate a stoic, loyal, and vocal working watchdog"
    ],

    notIdealFor: [
      "First-time dog owners or households wanting a purely casual companion pet",
      "Apartments or dense urban areas where booming barks and confined space cause friction",
      "Homes with pet cats, rabbits, or small rodents due to strong hunting drive",
      "Owners expecting easy off-leash dog-park mingling with unfamiliar dogs",
      "Sedentary households or hot climates without cool indoor refuge"
    ]
  },

  funFacts: [
    "Although fearless enough to hold a full-grown moose—and historically even a bear—at bay, the Jämthund is prized in Sweden for its calm, gentle steadiness with its own family.",
    "For decades the Jämthund and the smaller Norwegian Elkhound were judged as one breed at early canine exhibitions until Sweden granted the Jämthund separate breed status in 1946.",
    "Its pale grey or cream muzzle and cheek markings—traditionally called 'wolf markings'—help distinguish it from the black-masked Norwegian Elkhound.",
    "Genetic studies show that roughly three-quarters of investigated Jämthund maternal lineages carry a rare Scandinavian mitochondrial DNA subclade (d1) linked to ancient local wolf-dog admixture.",
    "Beyond moose hunting, the breed's strength and winter stamina led to historical work pulling sleds and serving as a hardy rural guard dog."
  ],

  faq: [
    {
      question: "What kind of dog is a Jämthund?",
      answer:
        "The Jämthund (Swedish Elkhound) is a large, wolf-like Swedish hunting spitz bred for stamina, courage, and tracking and baying moose across northern forests."
    },
    {
      question: "How does a Jämthund differ from a Norwegian Elkhound?",
      answer:
        "The Jämthund is taller, heavier, and more rectangular in build, with pale cream or light grey facial markings rather than the Norwegian Elkhound's dark facial mask."
    },
    {
      question: "How tall and heavy does a Jämthund get?",
      answer:
        "Males stand 57 to 65 cm at the withers (ideal 61 cm) and typically weigh 30 to 40 kg; females stand 52 to 60 cm (ideal 56 cm) and typically weigh 25 to 35 kg."
    },
    {
      question: "How long do Jämthunds live?",
      answer:
        "With good nutrition, regular exercise, and preventive veterinary care, most live 12 to 13 years."
    },
    {
      question: "Is the Jämthund a good family pet?",
      answer:
        "It is calm, steady, and loyal with its own household, but it is a dedicated hunting breed that does not thrive purely as a sedentary companion and needs an experienced, very active owner."
    },
    {
      question: "Can a Jämthund live in an apartment?",
      answer:
        "No. Its large size, high endurance needs, and powerful baying bark make apartments a poor match."
    },
    {
      question: "Do Jämthunds shed heavily, and how are they groomed?",
      answer:
        "Yes. While the harsh outer coat resists dirt, the dense undercoat sheds heavily during seasonal blowouts and needs thorough brushing several times a week (daily while shedding)."
    },
    {
      question: "What health concerns are documented in Jämthunds?",
      answer:
        "Documented concerns include hip dysplasia, epilepsy, progesterone-related diabetes mellitus in older intact females, and a non-prcd form of progressive retinal atrophy."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-jamthund-official-standard",
    "fci-jamthund-nomenclature",
    "skk-jamthund-breed-standard",
    "skk-jamthund-breed-profile",
    "skk-jamthund-english-profile",
    "ukc-jamthund-breed-standard",
    "pmc-strage-2016-swedish-elkhound-diabetes",
    "pubmed-20447030-jamthund-pra",
    "pmc-klutsch-2011-scandinavian-mtdna-d1",
    "wikimedia-jamthund-woods-aanvandare",
    "wikimedia-jamthund-drvd-anka-friedrich",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Domestic dog subspecies classification verified via NatureServe Explorer / ITIS."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "Standard heading: JÄMTHUND (Swedish Elkhound)"
        },
        {
          id: "skk-jamthund-english-profile",
          role: "verified",
          locator: "Also known as: Swedish Elkhound; Chien d'élan suédois; Swedischer Elchhund; Perro cazador de alces sueco; Jämtlanninpystykorva"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Swedish Elkhound"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 5 Spitz and primitive type; Section 2 Nordic Hunting Dogs; With working trial"
        },
        {
          id: "ukc-jamthund-breed-standard",
          role: "cited",
          locator: "Northern Breed Group"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Group 5, Section 2 (with working trial); displayed as Spitz and Primitive."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "ORIGIN: Sweden"
        },
        {
          id: "skk-jamthund-english-profile",
          role: "verified",
          locator: "County of Jämtland, Sweden"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Jämtland, Sweden"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "UTILIZATION; BRIEF HISTORICAL SUMMARY; GENERAL APPEARANCE; BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "skk-jamthund-english-profile",
          role: "verified",
          locator: "History: 1877 Norwegian Elkhound naming; 1930s debate; 1946 SKK recognition; moose/bear hunting"
        },
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Dedicated hunting dog; moose, bear, lynx, forest birds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description; breed.history"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Freshly written in original prose grounded in FCI Standard No. 42 and SKK breed profiles."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS; HEAD; BODY; TAIL; LIMBS; COAT; COLOUR; HEIGHT"
        },
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Large rectangular spitz; 57–65 cm males, 52–60 cm females; grey double coat"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "HEIGHT: Males 57–65 cm (ideal 61 cm); Females 52–60 cm (ideal 56 cm)"
        },
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Mankhöjd: hanar 57–65 cm, tikar 52–60 cm"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: 57–65 cm (male), 52–60 cm (female)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Exact published FCI/SKK centimetres matching The Dog API."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 30–40 kg (male), 25–35 kg (female)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Standard No. 42 and SKK publish no weight limits; stored in exact metric kilograms from The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-13 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "SKK does not publish a numeric lifespan; stored per The Dog API (12–13 years)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "COLOUR: Lighter and darker grey with characteristic light grey or cream markings on muzzle sides, cheeks, throat, chest, belly, legs, and under tail"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (includes non-standard species-wide colors)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Retained only official FCI grey coat with light grey/cream markings; non-standard species-wide colors from The Dog API excluded."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Skötsel: double coat with soft undercoat; brush during shedding"
        },
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "COAT: dense topcoat with short, soft undercoat"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "Lips: Tight fitting"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Courageous and energetic but also stoically calm"
        },
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: stable, courageous, strong hunting drive, independent yet cooperative, marks game by barking"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Courageous, intelligent, calm, independent, alert, loyal, devoted"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Temperament, hunting drive, and baying behavior"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates informed by FCI and SKK breed descriptions."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Dedicated hunting dog needing active outlet; easy-care double coat brushed during shedding"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Active, physically enduring hunting dog that does not thrive purely as a companion"
        },
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "UTILIZATION: Hunting dog requiring great strength and endurance"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "High endurance and active hunting needs"
        }
      ],
      verifiedOn: null,
      note: "Estimated 90–120 minutes daily reflecting large Nordic hunting spitz endurance."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Dedicated hunting dog not thriving solely as a companion"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Active outdoor hunting lifestyle"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "COAT: dense weatherproof Nordic double coat"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General large working-breed nutrition guidance."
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
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Hälsa: generally healthy, though epilepsy and hip dysplasia (HD) occur"
        },
        {
          id: "pmc-strage-2016-swedish-elkhound-diabetes",
          role: "verified",
          locator: "Swedish Elkhounds predisposed to progesterone-related diabetes mellitus during diestrus (n=84 intact females >4 yr)"
        },
        {
          id: "pubmed-20447030-jamthund-pra",
          role: "verified",
          locator: "Bilateral generalized retinal degeneration (PRA) documented in nine Swedish Jämthunds; prcd mutation excluded"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Hälsa: epilepsy and hip dysplasia (HD) occur"
        },
        {
          id: "pmc-strage-2016-swedish-elkhound-diabetes",
          role: "verified",
          locator: "Progesterone-related diabetes mellitus and GH-linked insulin resistance in intact female Swedish Elkhounds"
        },
        {
          id: "pubmed-20447030-jamthund-pra",
          role: "verified",
          locator: "Non-prcd PRA in nine Swedish Jämthund dogs"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Distinguishes SKK-documented HD/epilepsy and peer-reviewed diestrous diabetes and PRA case series from general large-breed risks."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Check parental health status before buying a puppy"
        },
        {
          id: "pmc-strage-2016-swedish-elkhound-diabetes",
          role: "cited",
          locator: "Diestrus insulin-resistance monitoring in older intact females"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Parental health checks including hip dysplasia (HD)"
        },
        {
          id: "pubmed-20447030-jamthund-pra",
          role: "cited",
          locator: "Ophthalmic evaluation for non-prcd PRA"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Scissors bite"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "cited",
          locator: "Ears: High-set, erect, pointed, well covered with hair inside"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Double coat with soft undercoat"
        }
      ],
      verifiedOn: null,
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-jamthund-breed-profile",
          role: "cited",
          locator: "Dedicated hunting dog that does not thrive purely as a companion"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-jamthund-english-profile",
          role: "verified",
          locator: "1946 separate recognition from Norwegian Elkhound; moose and bear hunting"
        },
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "Light grey or cream markings on muzzle and cheeks"
        },
        {
          id: "pmc-klutsch-2011-scandinavian-mtdna-d1",
          role: "verified",
          locator: "74% of investigated Jämthund lineages carry Scandinavian mtDNA subclade d1"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jamthund-official-standard",
          role: "verified",
          locator: "Height (57–65 cm / 52–60 cm), coat, wolf markings"
        },
        {
          id: "skk-jamthund-breed-profile",
          role: "verified",
          locator: "Hunting focus, epilepsy, hip dysplasia, double-coat care"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (30–40 kg / 25–35 kg) and lifespan (12–13 years)"
        },
        {
          id: "pmc-strage-2016-swedish-elkhound-diabetes",
          role: "verified",
          locator: "Progesterone-related diabetes mellitus in intact females"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Living and training answers pair verified breed facts with general Nordic hunting-spitz guidance."
    }
  },

  updatedOn: "2026-12-02"
};
