import type { Breed } from "../schema/breed.types";

export const norwegian_buhund: Breed = {
  slug: "norwegian-buhund",
  name: "Norwegian Buhund",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Norsk Buhund",
    "Norwegian Sheepdog",
    "Buhund",
    "Buhund Norvégien",
    "Norwegischer Buhund",
    "Buhund Noruego"
  ],

  group: "Herding",

  origin: {
    country: "Norway",
    region: "Western and coastal rural Norway (traditional Nordic farmsteads)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Buhunden.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Buhunden.jpg",
      title: "Buhunden.jpg",
      description:
        "Adult wheaten Norwegian Buhund standing on grass showing its compact square Nordic spitz silhouette, erect pointed ears, dense smooth-lying coat, and curled tail.",
      creator: "Canossa",
      uploader: "Canossa~commonswiki",
      capturedOn: "2012-10-02",
      uploadedOn: "2014-08-05",
      width: 2489,
      height: 2656,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canossa, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Buhunden.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Norwegian_Buhund_600.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Norwegian_Buhund_600.jpg",
      title: "Norwegian Buhund 600.jpg",
      description:
        "Close view of a wheaten Norwegian Buhund highlighting its clean wedge-shaped head, dark oval eyes, black nose, strongly erect mobile ears, and fuller neck ruff.",
      creator: "sannse",
      uploader: "Muu-karhu",
      capturedOn: "2003-08-30",
      uploadedOn: "2006-07-31",
      width: 600,
      height: 600,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by sannse, Wikimedia Commons, CC BY-SA 3.0 Unported. Source: https://commons.wikimedia.org/wiki/File:Norwegian_Buhund_600.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Black_Buhund_dogs.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Black_Buhund_dogs.jpg",
      title: "Black Buhund dogs.jpg",
      description:
        "Two black Norwegian Buhund females displaying the breed's solid dark coat variety, alert pointed ears, tight dark lips, and sturdy medium-sized build.",
      creator: "Knytshall",
      uploader: "Liftarn",
      capturedOn: "2003-02-08",
      uploadedOn: "2007-03-28",
      width: 454,
      height: 404,
      licenseId: "public-domain",
      attribution:
        "Photo by Knytshall, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Black_Buhund_dogs.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "A lively, squarely built Nordic spitz herding and farm dog standing 41 to 47 cm tall and weighing 12 to 18 kg, admired for its crisp weather-resistant double coat, tightly curled tail, bright people-oriented nature, and keen watchdog voice.",

    description:
      "The Norwegian Buhund is a classic medium-sized Nordic spitz whose compact, square frame blends agility, endurance, and everyday practicality. Males measure 43 to 47 cm at the withers and weigh roughly 14 to 18 kg, while females measure 41 to 45 cm and weigh roughly 12 to 16 kg. Its wedge-shaped head is clean and well proportioned, with a straight muzzle roughly equal in length to the skull, a black nose, tight black lips, a complete scissor bite, dark oval eyes with black rims, and medium-sized pointed ears held crisply upright yet folding back affectionately when greeting loved ones. A strong, clean neck leads into a short, level back, deep well-ribbed chest, moderately angulated limbs with compact oval feet, and a high-set tail curled tightly over the midline of the back. Covered in a thick, hard, smooth-lying outer coat over a soft, dense undercoat in wheaten or solid black, the Buhund stays remarkably clean and nearly odour-free, brings cheerful energy and sharp intelligence to active households, and remains a devoted, vocal partner that thrives on daily mental and physical engagement.",

    history:
      "Named from the Norwegian words 'bu' (homestead or farm) and 'hund' (dog), the Norwegian Buhund descends from ancient spitz dogs that accompanied Norway's earliest settlers. Archaeological excavations of Viking-era graves have uncovered skeletons closely matching the modern Buhund, reflecting its centuries-long role guarding homesteads, driving sheep and cattle across rugged terrain, and assisting on occasional hunts. Selective preservation during the twentieth century stabilized the breed's uniform wheaten and black types while maintaining a modest annual birthrate—around 100 to 150 puppies per year in its homeland—making careful genetic stewardship important. Enthusiasm eventually spread to Great Britain and North America, where a dedicated national breed club formed in 1983 and broader recognition followed in 2009.",

    originalPurpose:
      "All-purpose Norwegian homestead dog used to herd sheep and cattle, alert farmers to visitors or predators, and occasionally assist with hunting game such as elk.",

    currentRoles: [
      "Versatile herding competitor and active farm helper",
      "Enthusiastic canine-sport partner in agility, obedience, rally, tracking, and scent work",
      "Alert, affectionate family companion for energetic, outdoors-oriented households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: { min: 43, max: 47 },
      female: { min: 41, max: 45 }
    },

    weight: {
      unit: "kg",
      male: { min: 14, max: 18 },
      female: { min: 12, max: 16 }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Weatherproof double coat: thick, harsh, abundant outer guard hairs lying smoothly close to the body over a soft, dense woolly undercoat; shorter on the head and front of the legs, longer around the neck, chest, and back of the thighs",
    coatLength: "Medium",

    coatColors: [
      "Wheaten (ranging from pale cream to bright yellowish-red, with or without dark-tipped hairs, minimal white preferred; dark mask permitted in some traditions)",
      "Black (preferably solid self-coloured without heavy bronzing, minimal white preferred)",
      "Red and wolf-sable (additionally recognized in British breeding lines)"
    ],

    sheddingLevel:
      "Moderate year-round with two heavy seasonal coat blows (typically shedding the dense undercoat first, followed by guard hairs)",
    droolingLevel: "Low",

    distinctiveFeatures: [
      "Square, light-footed Nordic spitz outline sitting just under medium size",
      "Clean wedge-shaped head with a straight nasal bridge and dark oval eyes",
      "Medium-sized, sharply pointed ears carried firmly upright yet highly expressive and mobile",
      "High-set tail curled tightly over the centre of the back",
      "Naturally clean, virtually odour-free double coat that sheds dirt readily once dry",
      "Height deviations more than 1 cm under the lower limit or 2 cm over the upper limit are considered major type departures"
    ]
  },

  temperament: {
    traits: [
      "Energetic",
      "Courageous",
      "Affectionate",
      "Intelligent",
      "Alert",
      "Self-confident",
      "Loyal",
      "Playful",
      "Vocal"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 4,
      independence: 3,
      trainability: 4,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level: "High",
      minutesPerDay: { min: 60, max: 90 },
      activities: [
        "Brisk daily walks or trail hikes, ideally split into two active outings",
        "Agility, obedience, rally, and structured herding competitions",
        "Interactive puzzle games, nosework, and trick training to channel sharp mental drive",
        "Supervised off-lead running in securely fenced areas"
      ]
    },

    grooming: {
      level: "Moderate",
      brushing:
        "Brush thoroughly once or twice weekly with a slicker brush and metal comb during normal months, increasing to daily sessions during the twice-yearly seasonal coat blows.",
      bathing:
        "Bathe only when genuinely dirty, as the harsh outer coat naturally repels mud and stays almost odourless even when damp.",
      notes: [
        "Never shave, clip, or sculpt the double coat; only light tidying around the feet is appropriate.",
        "Leave facial whiskers intact, as they serve an important sensory function.",
        "Check and trim nails regularly and inspect the compact oval paws after rough terrain outings."
      ]
    },

    training: {
      difficulty: "Moderate",
      tips: [
        "Begin consistent, reward-based training in early puppyhood before clever habits become entrenched.",
        "Keep practice sessions short, upbeat, and varied; repetitive drilling quickly bores this quick-thinking breed.",
        "Teach a reliable 'quiet' cue early to manage the breed's keen watchdog barking.",
        "Pair physical exercise with structured mental tasks so excess energy does not turn into restlessness or vocalizing."
      ],
      socialization:
        "Introduce puppies early to varied people, friendly dogs, urban noises, and everyday handling to reinforce their naturally confident, sociable disposition and prevent excessive alarm barking."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,
      climates: ["Cold", "Temperate", "Cool maritime"],
      aloneTimeTolerance:
        "Low to moderate; strongly people-oriented and prone to boredom or vocalizing if left alone for long stretches without prior exercise and enrichment."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial diet formulated for medium-sized active dogs, matched to life stage (puppy, adult, or senior) and daily workload.",

    feedingFrequency: {
      puppy: "3 to 4 measured meals daily until about 6 months of age, then transition to 2 meals",
      adult: "2 measured meals daily",
      senior: "2 smaller measured meals daily with calories adjusted for lower activity"
    },

    guidelines:
      "Feed measured portions rather than free-feeding and adjust intake according to body condition and exercise level so ribs remain easily felt under a light fat cover without excess weight stressing the joints.",

    considerations: [
      "Keep training treats within roughly 10% of total daily calories, especially during frequent obedience or agility work.",
      "Provide fresh water at all times, particularly after vigorous exercise or in warmer weather.",
      "Consult a veterinarian before adding supplements or switching to specialized diets."
    ],

    note:
      "General veterinary nutrition guidance; individual caloric needs vary with age, neuter status, metabolism, and daily activity."
  },

  health: {
    overview:
      "The Norwegian Buhund is generally a hardy, long-lived breed with a typical lifespan of 12 to 15 years, though its small global breeding population makes careful genetic screening important. Scientific studies document two well-characterized hereditary concerns in the breed: pulverulent nuclear cataracts (and other lens opacities, which remain common yet seldom cause blindness) and hereditary cerebellar ataxia linked to a KCNIP4 gene variant, alongside routine screening for hip dysplasia and occasional bleeding-disorder checks.",

    commonConditions: [
      "Pulverulent nuclear cataracts (PNC) and other hereditary cataracts — scientifically established at high prevalence in Norwegian Buhunds; early changes may not appear in young dogs and progression varies, though vision loss is rare",
      "Hereditary cerebellar ataxia (HCA) — scientifically linked to a canine KCNIP4 gene variant in Norwegian Buhunds, causing progressive loss of coordination; preventable in breeding programmes through DNA testing",
      "Hip dysplasia — orthopedic screening is routinely recommended for breeding stock",
      "von Willebrand's disease — screened in some breeding programmes as a precautionary check for clotting disorders"
    ],

    preventiveCare: [
      "Schedule annual veterinary wellness exams and keep vaccinations and parasite prevention current",
      "Arrange periodic veterinary ophthalmologist eye checks, as lens changes can develop or become visible after puppyhood",
      "Maintain lean body weight and steady low-impact conditioning to support lifelong joint health",
      "Monitor for subtle gait unsteadiness or coordination changes and seek veterinary evaluation promptly if observed"
    ],

    recommendedScreenings: [
      "DNA test for hereditary cerebellar ataxia (KCNIP4 variant) prior to breeding",
      "Formal veterinary ophthalmologist eye examination (repeated periodically through adulthood)",
      "Radiographic hip dysplasia evaluation",
      "von Willebrand's disease screening where recommended by breed health advisers"
    ],

    dentalCare:
      "Brush teeth several times a week (ideally daily) using dog-safe enzymatic toothpaste and schedule routine veterinary dental assessments to control plaque and tartar.",

    earCare:
      "Inspect the erect, open ears weekly for wax buildup, redness, or debris and wipe gently with a veterinarian-approved ear cleanser only when needed.",

    skinCare:
      "Keep the dense undercoat combed free of dead hair and trapped moisture during seasonal blows so air reaches the skin cleanly and prevents irritation or hot spots."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families or individuals who enjoy daily brisk walks, hiking, or canine sports",
      "Owners willing to provide consistent early training and regular mental stimulation",
      "Homes with a securely fenced garden where an alert, vocal watchdog will not disturb close neighbours",
      "People who appreciate a clean, virtually odourless coat and do not mind twice-yearly heavy shedding"
    ],

    notIdealFor: [
      "Noise-sensitive apartments or dense multi-unit buildings where barking is a problem",
      "Sedentary households or owners unable to commit at least an hour of daily active engagement",
      "People away from home for long workdays without midday exercise or companionship",
      "Owners seeking a low-shedding coat or a dog that requires minimal mental work"
    ]
  },

  funFacts: [
    "The name 'Buhund' combines the Norwegian word 'bu' (homestead or farm) with 'hund' (dog), reflecting its centuries-old role watching over rural Nordic farms.",
    "Archaeologists have found spitz-type dog skeletons matching the Norwegian Buhund in Viking-era graves, linking the breed to Norway's early seafaring and farming heritage.",
    "Despite its thick double coat, the Buhund is famously clean and stays practically odour-free even after getting caught in rain or snow.",
    "When relaxed or greeting someone affectionately, a Buhund flattens its normally upright pointed ears backward—a classic friendly expression that is considered normal during formal breed evaluations.",
    "A landmark 2020 whole-genome study of affected Norwegian Buhunds pinpointed KCNIP4 as a novel canine gene for hereditary cerebellar ataxia, enabling targeted DNA screening."
  ],

  faq: [
    {
      question: "How big does a Norwegian Buhund get?",
      answer:
        "The Norwegian Buhund is a compact, medium-sized spitz. Males typically stand 43 to 47 cm tall at the withers and weigh roughly 14 to 18 kg, while females stand 41 to 45 cm tall and weigh roughly 12 to 16 kg."
    },
    {
      question: "Are Norwegian Buhunds noisy or prone to barking?",
      answer:
        "Yes—they are alert watchdogs with sharp hearing and a ready voice. While they can be calm and devoted indoors once their exercise and mental needs are met, boredom or under-stimulation quickly leads to vocalizing, so early 'quiet' training and daily activity are essential."
    },
    {
      question: "How much do Norwegian Buhunds shed, and do they smell?",
      answer:
        "They shed moderately throughout the year and blow their dense undercoat heavily twice a year, usually dropping the soft undercoat before the outer guard hairs. Even so, their harsh outer coat naturally sheds dirt and remains nearly odourless, even when wet."
    },
    {
      question: "What health tests matter most for a Norwegian Buhund?",
      answer:
        "Key breed screenings include a DNA test for hereditary cerebellar ataxia (linked to the KCNIP4 gene), periodic veterinary eye examinations for pulverulent nuclear and other cataracts, and radiographic hip evaluations. Some breeders also screen for von Willebrand's disease."
    },
    {
      question: "Are Norwegian Buhunds good family dogs for apartments?",
      answer:
        "They are warm, playful, and loyal with families and children, making them wonderful companions for active homes. However, their high daily energy, need for outdoor space, and alert barking make a house with a securely fenced garden a much better fit than an apartment."
    }
  ],

  references: [
    "fci-norwegian-buhund-official-standard",
    "fci-norwegian-buhund-nomenclature",
    "rkc-norwegian-buhund-breed-standard",
    "rkc-norwegian-buhund-breed-profile",
    "akc-norwegian-buhund-official-standard",
    "akc-norwegian-buhund-breed-profile",
    "akc-polish-lowland-sheepdog-health-testing",
    "skk-norsk-buhund-profile",
    "nku-norwegian-buhund-profile",
    "royal-canin-norwegian-buhund",
    "pmc-jenkins-2020-buhund-kcnip4-ataxia",
    "pubmed-kristiansen-2017-buhund-cataracts",
    "pubmed-bjerkas-1995-buhund-pulverulent-cataract",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-buhunden-canossa",
    "wikimedia-norwegian-buhund-600-sannse",
    "wikimedia-black-buhund-dogs-knytshall"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon Canis lupus familiaris / Canis familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Title: Norsk Buhund (Norwegian Buhund)"
        },
        {
          id: "fci-norwegian-buhund-nomenclature",
          role: "verified",
          locator: "NORSK BUHUND (237), French/German/English nomenclature"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Also known as: Norsk buhund, Buhund Norvegien, Norwegischer Buhund, Buhund Noruego, Buhund"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Also known as Norsk Buhund and Norwegian Sheepdog"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Norsk Buhund, Norwegian Sheepdog"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    group: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Herding dog classification"
        },
        {
          id: "fci-norwegian-buhund-nomenclature",
          role: "verified",
          locator: "Group 5 Spitz and primitive types, Section 3 Nordic Watchdogs and Herders"
        },
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Pastoral Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Herding"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Mapped to Herding; classified in Nordic Watchdogs and Herders internationally and Pastoral in the UK."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Origin: Norway"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Direct descendant of dogs used by the first settlers in Norway"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Norway"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "General appearance, utilization, size, weight, coat, and colour"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Club history (1983), recognition (2009), clean odourless coat"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Archaeological history, sheep herding, elk hunting, 100–150 puppies/year"
        },
        {
          id: "skk-norsk-buhund-profile",
          role: "verified",
          locator: "Viking grave finds, twice-yearly shedding, social watchdog temperament"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.sizeCategory": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Size: Medium"
        },
        {
          id: "royal-canin-norwegian-buhund",
          role: "verified",
          locator: "Size: Medium"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Height at withers: Males 43–47 cm, Females 41–45 cm"
        },
        {
          id: "skk-norsk-buhund-profile",
          role: "verified",
          locator: "Males 43–47 cm, females 41–45 cm"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Males 43–47 cm, bitches 41–45 cm"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "height.metric: 43–47 cm male, 41–45 cm female"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Weight: Males approx. 14–18 kg, Females approx. 12–16 kg"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "weight.metric: 14–18 kg male, 12–16 kg female"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-norwegian-buhund",
          role: "verified",
          locator: "Average life expectancy: 12–15 years"
        },
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Lifespan: Over 12 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "life_span: 12–15 years"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Coat: thick, abundant, hard smooth-lying outer coat; soft dense undercoat"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Coat texture and distribution across head, neck, chest, and thighs"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Smooth-lying medium-length double coat; short on head/front legs, fuller on neck and thighs"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Shorter on head and front of legs, longer on neck, chest, and back of thighs"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Colour: Wheaten and Black"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Color: Wheaten (black mask acceptable) and Black"
        },
        {
          id: "rkc-norwegian-buhund-breed-standard",
          role: "verified",
          locator: "Colour: Wheaten, Black, Red, Wolf-sable"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "Generic 17-colour species list (excluded in favour of official breed colours)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Official standards accept wheaten and black internationally, while the British standard additionally lists red and wolf-sable; The Dog API's generic 17-colour list was excluded."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-norsk-buhund-profile",
          role: "verified",
          locator: "Sheds twice yearly, undercoat first then guard hairs"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Sheds heavily a couple of times a year"
        },
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Sheds: Yes"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "cited",
          locator: "Tightly closed black lips without loose flews"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "cited",
          locator: "Lips black and tightly closed"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on dry, tightly closed lip conformation."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Square build, wedge head, prick ears, tightly curled tail, height fault limits (-1 cm / +2 cm)"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Mobile erect ears folding back affectionately, natural untrimmed coat, functional whiskers"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Temperament: Energetic, courageous, friendly"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Self-confident, alert, lively, very affectionate with people"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "temperament: Intelligent, energetic, friendly, confident, alert, loyal, playful"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "nku-norwegian-buhund-profile",
          role: "cited",
          locator: "Very active, friendly, loyal, vocal when under-stimulated"
        },
        {
          id: "skk-norsk-buhund-profile",
          role: "cited",
          locator: "Social with children and dogs, keen watchdog hearing"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 synthesis derived from Nordic and international breed profiles."
    },

    "care.exercise": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Exercise: Up to 1 hour per day"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Needs vigorous exercise twice a day"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Very active, needs daily exercise and mental stimulation"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.grooming": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Natural coat untrimmed except feet; facial whiskers must not be removed"
        },
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Grooming: More than once a week"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Naturally clean and essentially odourless even when wet"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.training": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Extremely intelligent; consistent training needed from early puppyhood"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Excellent learning abilities; vocalizing mitigated by daily challenges"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "cited",
          locator: "Small house, small/medium garden"
        },
        {
          id: "royal-canin-norwegian-buhund",
          role: "cited",
          locator: "Requires outdoor space"
        }
      ],
      verifiedOn: null,
      note: "Editorial living-environment guidance based on exercise, outdoor-space, and vocalization traits."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-canin-norwegian-buhund",
          role: "cited",
          locator: "Medium-sized active dog nutritional profile"
        }
      ],
      verifiedOn: null,
      note: "General veterinary feeding guidance for medium-sized active breeds."
    },

    health: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-jenkins-2020-buhund-kcnip4-ataxia",
          role: "verified",
          locator: "KCNIP4 gene identified for hereditary cerebellar ataxia in Norwegian Buhunds"
        },
        {
          id: "pubmed-kristiansen-2017-buhund-cataracts",
          role: "verified",
          locator: "Persistent high prevalence of pulverulent nuclear cataracts; rarely causes vision loss"
        },
        {
          id: "pubmed-bjerkas-1995-buhund-pulverulent-cataract",
          role: "verified",
          locator: "52 of 102 Buhunds affected; autosomal dominant inheritance with high penetrance suggested"
        },
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Best Practice: HCA DNA test, BVA/KC/ISDS Eye Scheme, BVA/KC Hip Dysplasia Scheme"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Recommended screenings: hip dysplasia, eye disease, von Willebrand's disease"
        },
        {
          id: "akc-polish-lowland-sheepdog-health-testing",
          role: "verified",
          locator: "Herding Group breed health testing requirements page"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-norwegian-buhund-breed-profile",
          role: "cited",
          locator: "Medium size, up to 1 hr/day exercise, small house and garden"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "cited",
          locator: "Friendly loyal family dog requiring daily activity and stimulation"
        },
        {
          id: "royal-canin-norwegian-buhund",
          role: "cited",
          locator: "Great family dog requiring outdoor space"
        }
      ],
      verifiedOn: null,
      note: "Editorial household suitability assessment."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-norsk-buhund-profile",
          role: "verified",
          locator: "Viking grave finds"
        },
        {
          id: "akc-norwegian-buhund-breed-profile",
          role: "verified",
          locator: "Clean, practically odourless coat even when wet"
        },
        {
          id: "akc-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Ears folding back affectionately accepted during examination"
        },
        {
          id: "pmc-jenkins-2020-buhund-kcnip4-ataxia",
          role: "verified",
          locator: "2020 whole-genome discovery of KCNIP4 ataxia gene"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-norwegian-buhund-official-standard",
          role: "verified",
          locator: "Height 43–47 / 41–45 cm, weight 14–18 / 12–16 kg"
        },
        {
          id: "nku-norwegian-buhund-profile",
          role: "verified",
          locator: "Vocalizing when under-stimulated, family loyalty"
        },
        {
          id: "skk-norsk-buhund-profile",
          role: "verified",
          locator: "Twice-yearly shedding pattern"
        },
        {
          id: "pmc-jenkins-2020-buhund-kcnip4-ataxia",
          role: "verified",
          locator: "KCNIP4 hereditary cerebellar ataxia DNA test"
        },
        {
          id: "pubmed-kristiansen-2017-buhund-cataracts",
          role: "verified",
          locator: "Pulverulent nuclear cataracts and eye exams"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    }
  },

  updatedOn: "2026-12-15"
};
