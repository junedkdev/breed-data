import type { Breed } from "../schema/breed.types";

export const lakeland_terrier: Breed = {
  slug: "lakeland-terrier",
  name: "Lakeland Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Lakie",
    "Fell Terrier",
    "Patterdale Terrier",
    "Cumberland Terrier"
  ],

  group: "Small working earthdog terriers",

  origin: {
    country: "Great Britain",
    region: "Lake District, Cumberland, Northern England"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lakeland_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Lakeland_Terrier.jpg",
      title: "Lakeland Terrier.jpg",
      description:
        "Side profile of an adult Lakeland Terrier displaying its compact square build, high-set tail, and harsh wiry coat.",
      creator: "Sannse",
      uploader: "Lennart.larsen",
      capturedOn: "2003-08-30",
      uploadedOn: "2005-12-06",
      width: 600,
      height: 509,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Sannse, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Lakeland_Terrier.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Grizzle_and_tan_lakeland_terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Grizzle_and_tan_lakeland_terrier.jpg",
      title: "Grizzle and tan lakeland terrier.jpg",
      description:
        "Grizzle-and-tan Lakeland Terrier standing on grass, showing its trimmed facial furnishings, straight front legs, and folded V-shaped ears.",
      creator: "Inkforest",
      uploader: "Inkforest",
      capturedOn: "2019-12-30",
      uploadedOn: "2019-12-30",
      width: 933,
      height: 1244,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Inkforest, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Grizzle_and_tan_lakeland_terrier.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    }
  ],

  overview: {
    summary:
      "A compact, squarely built, fearless terrier from Northern England's Lake District, known for its harsh weather-resistant wire coat, narrow working chest, and upbeat, self-assured personality.",

    description:
      "The Lakeland Terrier is a small, sturdy, athletic terrier built to work hard across rocky hills and underground crevices. Its balanced square outline pairs long, straight-boned legs with a deep yet purposefully narrow ribcage that lets the dog slip into tight rock dens. A dense, harsh double coat protects it from cold rain and scrub, with crisp, longer hair framing the muzzle and forming neat, cylindrical furnishings down the legs. The rectangular head carries powerful jaws, dark keen oval eyes, and small V-shaped ears folded neatly just above the skull. Moving with an agile, straight-ahead stride, this terrier projects lively confidence outdoors and brings affectionate, playful energy indoors.",

    history:
      "Bred in the steep, rocky Lake District of Cumberland in Northern England, the Lakeland Terrier ranks among Britain's oldest working earthdogs. Hill farmers—hunting on foot because the rugged fells were too steep for horses—relied on these agile, courageous terriers alongside packs of hounds to drive foxes out of rock crevices and protect lambing flocks. Descending from old English Black and Tan working terriers with Bedlington Terrier ancestry, the dogs went by several regional names such as Fell Terrier, Patterdale Terrier, and Cumberland Terrier before breeders organized formal guidelines in the 1920s. Although prized internationally for its bold character and workmanlike build, the Lakeland Terrier remains an uncommon breed today and has low annual registration numbers in its native Britain.",

    originalPurpose:
      "Pursuing and bolting foxes from rocky crevices in the steep fells of Northern England to safeguard hill-farm sheep flocks.",

    currentRoles: [
      "Spirited family companion",
      "Earthdog, agility, and scent-work competitor",
      "Alert household watchdog"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "in",
      male: {
        min: 14,
        max: 15
      },
      female: {
        min: 13.5,
        max: 14.5
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 15,
        max: 17
      },
      female: {
        min: 14,
        max: 16
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Dense, harsh, weather-resistant wiry outer coat layered over a close, soft undercoat, with crisp longer furnishings on the muzzle and legs.",

    coatLength: "Medium",

    coatColors: [
      "Black and tan",
      "Blue and tan",
      "Red",
      "Wheaten",
      "Red grizzle",
      "Liver",
      "Blue",
      "Black"
    ],

    sheddingLevel:
      "Low; the wiry double coat drops very little loose hair around the home but needs routine hand-stripping or clipping to keep its texture and shape.",

    droolingLevel:
      "Low; tight, darkly pigmented lips keep drooling minimal.",

    distinctiveFeatures: [
      "Square, sturdy, workmanlike frame balancing agility with solid bone",
      "Adult withers height of 14 to 15 inches in males and 13.5 to 14.5 inches in females",
      "Mature working weight of 15 to 17 pounds in males and 14 to 16 pounds in females",
      "Reasonably narrow, deep chest shaped for entering tight rocky dens",
      "Well-proportioned rectangular head with a flat skull and broad, powerful muzzle",
      "Strong jaws carrying a complete scissor or level bite with comparatively large teeth",
      "Small, dark, non-prominent oval eyes with an alert, keen look",
      "Small V-shaped drop ears set high and folding cleanly just above skull level",
      "Moderately short, strong back finishing in a high-set tail carried upright without curling over the back",
      "Straight, strong-boned forelegs ending in small, compact, round feet with thick pads"
    ]
  },

  temperament: {
    traits: [
      "Courageous, bold, and self-confident with a lively 'big dog' presence",
      "Cheerful, outgoing, and alert, always ready for activity",
      "Quick-witted and curious, constantly investigating its surroundings",
      "Independent and tenacious, showing classic working-terrier determination",
      "Warm, entertaining, and loyal with familiar family members",
      "Very strong prey drive toward foxes, rodents, and small animals",
      "Vocal and attentive, quick to announce visitors or outdoor movement"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 4,
      independence: 4,
      trainability: 3,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an energetic working terrier that needs daily brisk movement and mental puzzles to prevent boredom or digging.",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily leashed walks and urban exploration",
        "Earthdog trials, scent-tracking games, and digging pits",
        "Interactive fetch and tug play inside a securely fenced yard",
        "Agility courses and food-dispensing brain puzzles"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Brush and comb two to three times weekly with a pin brush and metal comb to prevent tangles in the soft undercoat and leg furnishings.",

      bathing:
        "Bathe only when needed using a crisp-coat or terrier shampoo so the harsh outer texture stays weather-resistant.",

      notes: [
        "Hand-stripping dead outer coat every few months preserves the harsh texture and rich pigment; machine clipping is simpler for home companions but gradually softens the hair and fades color.",
        "Comb and wipe facial furnishings regularly to clear food particles.",
        "Check the folded V-shaped ears weekly and clean gently as advised by a veterinarian.",
        "Trim nails every two to three weeks.",
        "Brush teeth daily with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; sharp and quick to grasp cues, yet independent enough to test limits without upbeat, consistent guidance.",

      tips: [
        "Keep training sessions short, varied, and reward-driven using high-value treats to hold attention.",
        "Set clear, consistent household rules early so terrier stubbornness does not take over.",
        "Avoid harsh corrections, which can trigger defensiveness or resistance.",
        "Practice recall steadily, but always rely on a leash or solid fence because intense prey drive can override verbal cues."
      ],

      socialization:
        "Expose puppies early and positively to varied people, calm dogs, and bustling environments. Thoughtful early socialization channels their bold confidence into polite manners rather than reactivity."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool and damp climates, where the dense wiry double coat insulates well against rain and wind",
        "Warm climates, provided shade, fresh water, and cooler-hour exercise schedules are maintained"
      ],

      aloneTimeTolerance:
        "Moderate; self-reliant by nature, yet prone to barking or mischief if left alone without enough prior exercise and enrichment."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food formulated for small active adult breeds, portioned carefully to protect compact joints.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day up to six months of age.",
      adult:
        "Two measured meals per day to sustain steady energy.",
      senior:
        "Two portion-controlled meals per day adjusted for lower calorie needs."
    },

    guidelines:
      "Measure every meal with a kitchen scale or measuring cup rather than free-feeding. Extra weight quickly burdens a small, agile frame, so adjust portions to keep a trim waist and easily felt ribs, while keeping clean drinking water available at all times.",

    considerations: [
      "Maintain a lean, athletic body condition to reduce strain on the knees and hips.",
      "Count training treats within the daily calorie budget.",
      "Wipe the beard and muzzle furnishings after wet or messy meals.",
      "Transition between food formulas gradually over five to seven days."
    ],

    note:
      "Daily calorie needs depend on activity level, age, and metabolism. Consult a veterinarian for individualized meal portions."
  },

  health: {
    overview:
      "The Lakeland Terrier is generally sturdy and long-lived, typically reaching 12 to 15 years. Key health priorities include DNA screening for Primary Lens Luxation (PLL), orthopedic monitoring for patellar luxation and Legg-Calvé-Perthes disease, periodic specialist eye exams, and consistent dental hygiene.",

    commonConditions: [
      "Primary Lens Luxation (PLL) — a heritable eye disorder linked to an ADAMTS17 splice-site mutation affecting terrier breeds, in which weakened zonular fibers allow the eye lens to dislocate (most often in adulthood, around 3 to 8 years of age) and can trigger painful secondary glaucoma; dogs with two copies carry high risk while single-copy carriers have a smaller estimated 5 to 10 percent risk, making DNA screening essential",
      "Legg-Calvé-Perthes disease — developmental degeneration of the femoral head in the hip joint seen in young small-breed dogs, causing hind-limb lameness that often requires surgery",
      "Patellar luxation — intermittent slipping of the kneecap out of its groove, which can cause a skipping gait and long-term joint wear",
      "Cataracts — clouding of the eye lens that can impair vision, monitored through periodic veterinary ophthalmologist exams",
      "Periodontal disease — tartar buildup and gum inflammation common in small-jawed terriers without regular brushing and veterinary dental care"
    ],

    preventiveCare: [
      "Verify that breeding parents have DNA test results for Primary Lens Luxation (PLL), patellar evaluations, and specialist eye clearances.",
      "Walk the dog on a well-fitted harness rather than a neck collar to avoid throat pressure if it lunges after small wildlife.",
      "Keep body weight lean to protect the knees and hips throughout life.",
      "Maintain year-round flea, tick, and heartworm prevention.",
      "Arrange annual veterinary wellness checkups and prompt eye evaluation if redness, squinting, or cloudiness appears."
    ],

    recommendedScreenings: [
      "DNA test for the ADAMTS17 Primary Lens Luxation (PLL) variant prior to breeding",
      "Veterinary orthopedic evaluation for patellar luxation",
      "Periodic ophthalmic examination by a board-certified veterinary ophthalmologist"
    ],

    dentalCare:
      "Brush teeth daily with dog-safe enzymatic toothpaste and schedule periodic veterinary dental cleanings to keep gums healthy around the strong scissor bite.",

    earCare:
      "Check the folded V-shaped ears weekly for wax buildup, odor, or redness, cleaning gently with a veterinarian-recommended ear cleanser.",

    skinCare:
      "Part the dense wire coat weekly during brushing to inspect the skin for ticks, mats, or irritation; routine hand-stripping helps keep the skin clear and promotes healthy coat turnover."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active owners and families wanting a bold, portable, and spirited companion",
      "Experienced handlers comfortable guiding an independent, tenacious terrier",
      "Dog-sport enthusiasts interested in earthdog trials, agility, or scent work",
      "Owners committed to regular wire-coat grooming or professional hand-stripping"
    ],

    notIdealFor: [
      "Passive or first-time owners unprepared for terrier stubbornness and strong prey drive",
      "Households keeping small pet rodents, rabbits, or other small prey animals",
      "Noise-sensitive apartment neighbors bothered by frequent alert barking",
      "People seeking a quiet, low-energy lap dog"
    ]
  },

  funFacts: [
    "Hill farmers in England's Lake District shaped the Lakeland Terrier's narrow chest specifically so the dog could squeeze into tight rocky fox dens; hunters historically checked chest width by spanning it with their hands.",
    "In 1967 and 1968, a Lakeland Terrier named Stingray of Derryabah achieved an extraordinarily rare transatlantic double by capturing top honors at Britain's and the United States' premier annual canine competitions.",
    "Before settling on the Lakeland Terrier name in the 1920s, regional working lines were known locally as Fell Terriers, Patterdale Terriers, and Cumberland Terriers.",
    "Despite its prominent international competitive record, the Lakeland Terrier is classified as a vulnerable native British breed, recording fewer than 100 new annual registrations in Britain in recent years.",
    "Unlike many heavy-shedding breeds, the Lakeland Terrier's harsh, double-ply wire coat sheds very lightly when brushed and maintained regularly."
  ],

  faq: [
    {
      question: "What is a Lakeland Terrier?",
      answer:
        "The Lakeland Terrier is a small, squarely built working terrier from Northern England's Lake District, originally bred to bolt foxes from rocky fells and known for its harsh wire coat and fearless, upbeat personality."
    },
    {
      question: "How big does a Lakeland Terrier get?",
      answer:
        "Adult males typically stand 14 to 15 inches at the shoulder and weigh 15 to 17 pounds, while adult females stand about 13.5 to 14.5 inches and weigh 14 to 16 pounds."
    },
    {
      question: "How long does a Lakeland Terrier live?",
      answer:
        "With balanced nutrition, daily activity, and routine veterinary care, Lakeland Terriers typically live 12 to 15 years."
    },
    {
      question: "Do Lakeland Terriers shed much, and what grooming do they need?",
      answer:
        "They shed very little. Their wiry double coat should be brushed two to three times a week and periodically hand-stripped or clipped to stay neat and tangle-free."
    },
    {
      question: "Can a Lakeland Terrier live in an apartment?",
      answer:
        "Yes. Their compact size fits apartment living well as long as they get 45 to 60 minutes of daily outdoor exercise and consistent training to manage alert barking."
    },
    {
      question: "Are Lakeland Terriers good with children?",
      answer:
        "They are lively and affectionate with older, respectful children, though their proud terrier temperament makes them less tolerant of rough handling from young toddlers."
    },
    {
      question: "Do Lakeland Terriers get along with other pets?",
      answer:
        "Early socialization helps them coexist with other dogs, but their hardwired prey drive makes them unsafe around small pets such as rabbits, hamsters, or guinea pigs."
    },
    {
      question: "What health screenings are recommended for a Lakeland Terrier?",
      answer:
        "Recommended pre-breeding checks include DNA testing for Primary Lens Luxation (PLL), veterinary patellar luxation exams, and periodic specialist eye examinations."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-lakeland-terrier-official-standard",
    "fci-lakeland-terrier-nomenclature",
    "akc-lakeland-terrier-breed-standard",
    "akc-lakeland-terrier-breed-profile",
    "the-kennel-club-lakeland-terrier-breed-standard",
    "rkc-vulnerable-native-breeds",
    "usltc-lakeland-terrier-health",
    "ofa-primary-lens-luxation",
    "pubmed-gould-2011-adamts17-lens-luxation",
    "the-dog-api",
    "wikimedia-lakeland-terrier-sannse",
    "wikimedia-grizzle-and-tan-lakeland-terrier-inkforest"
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
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed / History: Lakie, Fell Terrier, Patterdale Terrier, Cumberland Terrier"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Lakie"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Added 'Lakie' alongside historical regional names verified across AKC and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "FCI CLASSIFICATION: Group 3 Terriers; Section 1 Large and medium-sized Terriers; Without working trial"
        },
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Terrier Group"
        },
        {
          id: "the-kennel-club-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Terrier Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier"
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
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "History: Lake District of England, Cumberland"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Lake District, England"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "FCI Standard No. 70 lists Great Britain as country of origin, while AKC and The Dog API specify the Lake District of England; represented as country 'Great Britain' and region 'Lake District, Cumberland, Northern England'."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION, GENERAL APPEARANCE, BEHAVIOUR AND TEMPERAMENT"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed and History"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (Old English Black and Tan & Bedlington Terrier ancestry, 1921/1934 recognition)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Rewritten in original prose synthesizing FCI Standard No. 70, AKC, Royal Kennel Club, and The Dog API factual points."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "HEAD, BODY, TAIL, LIMBS, COAT, COLOUR, SIZE AND WEIGHT"
        },
        {
          id: "the-kennel-club-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Head and skull, Coat, Colour (Black and tan, blue and tan, red, wheaten, red grizzle, liver, blue, or black)"
        },
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "General Appearance, Size, Proportion, Substance, Coat, Color"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (17 species-wide color variants)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Retained the eight official colors from FCI Standard No. 70 and The Royal Kennel Club; excluded non-standard species colors from The Dog API."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Adult dogs ~14.5 inches; bitches 1/2 inch less"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Height: standing less than 15 inches (14–15 in males, 13.5–14.5 in females)"
        },
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Height not exceeding 37 cm at shoulder"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 34–38 cm, females 33–37 cm"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Preserved in published inches (14–15 in males, 13.5–14.5 in females) per AKC. FCI Standard No. 70 sets a 37 cm maximum only, and The Dog API reports 34–38 cm (males) / 33–37 cm (females)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Mature male in hard condition averages approximately 17 pounds"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Weight: approximately 17 pounds (males 15–17 lb, females 14–16 lb)"
        },
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Dogs 7.7 kg; bitches 6.8 kg"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 7–8 kg, females 6–7 kg"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Preserved in published pounds (15–17 lb males, 14–16 lb females) per AKC. FCI Standard No. 70 lists 7.7 kg (dogs) and 6.8 kg (bitches), and The Dog API lists 7–8 kg / 6–7 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Consistent 12–15 year range across AKC and The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed: hard, wiry, low-shedding coat"
        },
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "COAT: Dense, harsh and weather-resisting with good undercoat"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Lips: dark, close and even, no looseness"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Tight-fitting lips keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR AND TEMPERAMENT: Gay, fearless demeanour, bold, friendly and self-confident"
        },
        {
          id: "the-kennel-club-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Characteristics & Temperament: Bold, friendly and self-confident; keen expression"
        },
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Gay, friendly, self-confident, not overly aggressive, alert"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Confident, alert, courageous, intelligent, friendly, energetic"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics ratings"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 scores reflecting bold terrier confidence, high prey drive, alert barking, and affectionate family bonding."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Grooming, Exercise, Training, and Care sections"
        }
      ],
      verifiedOn: null,
      note:
        "General care combining daily terrier exercise with wire-coat hand-stripping and prey-drive safety."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Energy and exercise guidance for active working terrier"
        },
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE: Smart, workmanlike, quick of movement"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Daily exercise and canine sports recommendations"
        }
      ],
      verifiedOn: null,
      note:
        "Estimated 45–60 minutes daily reflects the activity level of a compact, energetic working terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Compact size adaptable to indoor/apartment living with regular daily exercise"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Securely fenced yard recommendations for high-prey-drive terrier"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "verified",
          locator: "COAT: Dense, harsh and weather-resisting with good undercoat"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Independent terrier temperament requiring daily stimulation"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Nutrition for active small breeds with portion control"
        }
      ],
      verifiedOn: null,
      note: "General nutrition guidance for active small terriers."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Life-stage divided meal recommendations"
        }
      ],
      verifiedOn: null,
      note: "General canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "usltc-lakeland-terrier-health",
          role: "verified",
          locator: "Parent club health overview and genetic screening guidance"
        },
        {
          id: "ofa-primary-lens-luxation",
          role: "verified",
          locator: "Primary Lens Luxation (PLL) inheritance, adult onset (3–8 years), and carrier risk (5–10%)"
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "ADAMTS17 splice-site mutation associated with primary lens luxation across terrier breeds"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Synthesizes parent-club guidance, OFA Primary Lens Luxation risk profiles, and peer-reviewed ADAMTS17 genetics."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-primary-lens-luxation",
          role: "verified",
          locator: "Primary Lens Luxation: zonular ligament weakness, carrier 5–10% risk, affected high risk (4–8 years)"
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "ADAMTS17 mutation widespread across terrier breeds"
        },
        {
          id: "usltc-lakeland-terrier-health",
          role: "verified",
          locator: "PLL, Legg-Calvé-Perthes disease, patellar luxation, cataracts"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Distinguishes DNA-screenable ADAMTS17 Primary Lens Luxation (with carrier vs. affected risk) from orthopedic conditions, cataracts, and small-terrier periodontal risk."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "usltc-lakeland-terrier-health",
          role: "cited",
          locator: "Parent club screening and terrier wellness guidance"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Harness use, weight management, and dental care"
        }
      ],
      verifiedOn: null,
      note: "General preventive care routine for small working terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "usltc-lakeland-terrier-health",
          role: "verified",
          locator: "Recommended screenings: PLL DNA test, patellar luxation, specialist eye exam"
        },
        {
          id: "ofa-primary-lens-luxation",
          role: "verified",
          locator: "ADAMTS17 Primary Lens Luxation DNA testing"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Summarizes parent-club and veterinary screening recommendations without naming registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Strong jaws with regular scissor bite"
        }
      ],
      verifiedOn: null,
      note: "General small-terrier dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-lakeland-terrier-official-standard",
          role: "cited",
          locator: "Ears: Moderately small, V-shaped, carried alertly"
        }
      ],
      verifiedOn: null,
      note: "Routine ear care for folded terrier ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "Wire-coat brushing and hand-stripping maintenance"
        }
      ],
      verifiedOn: null,
      note: "General skin and harsh wire-coat maintenance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "cited",
          locator: "About the Breed, Temperament, and Family Life traits"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability assessment based on bold terrier independence, high prey drive, grooming needs, and compact adaptability."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Lake District fox hunting, Stingray of Derryabah double crown (Crufts 1967, Westminster 1968), historical names"
        },
        {
          id: "rkc-vulnerable-native-breeds",
          role: "verified",
          locator: "Vulnerable native breeds table: Lakeland Terrier registrations 220 (2016) to 86 (2024)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Corrected Stingray of Derryabah double-win years to 1967 and 1968 and verified Vulnerable Native Breed registration decline without naming shows or registries in user-facing text."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-lakeland-terrier-breed-standard",
          role: "verified",
          locator: "Height (14–15 in males, 13.5–14.5 in females), weight (15–17 lb males, 14–16 lb females)"
        },
        {
          id: "akc-lakeland-terrier-breed-profile",
          role: "verified",
          locator: "Lifespan (12–15 years), low shedding, apartment adaptability, prey drive"
        },
        {
          id: "usltc-lakeland-terrier-health",
          role: "verified",
          locator: "PLL, patellar, and specialist eye screenings"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "FAQ answers synthesize verified kennel club, API, and veterinary facts in original prose."
    }
  },

  updatedOn: "2026-11-26"
};
