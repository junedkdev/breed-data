import type { Breed } from "../schema/breed.types";

export const bedlington_terrier: Breed = {
  slug: "bedlington-terrier",
  name: "Bedlington Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Rothbury Terrier",
    "Rodbery Terrier"
  ],

  group: "Terriers",

  origin: {
    country: "Great Britain",
    region: "Bedlington, Northumberland, England"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bedlington_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Bedlington_Terrier.jpg",
      title: "Bedlington Terrier.jpg",
      description:
        "Profile portrait of a Bedlington Terrier showing its arched loin, pear-shaped head without stop, and crisp linty coat",
      creator: "Jeffrey Beall",
      uploader: "Ltshears",
      capturedOn: "2012-02-18",
      uploadedOn: "2012-07-13",
      width: 4143,
      height: 3228,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by Jeffrey Beall, via Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Bedlington_Terrier.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bedlington_terrier.jpeg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Bedlington_terrier.jpeg",
      title: "Bedlington terrier.jpeg",
      description:
        "Two Bedlington Terriers resting outdoors on grass, displaying their pale silky topknots and tasseled drop ears",
      creator: "David Owsiany",
      uploader: "Le magicien",
      capturedOn: "2009-07-29",
      uploadedOn: "2009-08-07",
      width: 2816,
      height: 2120,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by David Owsiany, via Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Bedlington_terrier.jpeg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A graceful, swift Northern English terrier famous for its lamb-like pear-shaped head, crisp linty coat, arched loin, and spirited courage.",

    description:
      "The Bedlington Terrier combines a gentle, lamb-like appearance with the muscle, agility, and nerve of a classic working terrier. Its narrow, deep, rounded skull flows straight into the muzzle without any stop, crowned by a profuse, nearly white silky topknot. Low-set, filbert-shaped drop ears lie flat against the cheeks and finish in pale silky tassels, while small, bright eyes look mild at rest yet keen when alert. Beneath its thick, linty coat—crisp without feeling wiry and prone to curling on the face—the body arches naturally over the loin with a clear sighthound-like tuck-up and longer-looking hind legs built for rapid galloping. Indoors it is affectionate, playful, and companionable, yet outdoors it remains a swift, game sporting terrier.",

    history:
      "Originating in the early nineteenth century in the coal-mining region of Northumberland, England, the breed was first known as the Rothbury or Rodbery Terrier before taking the name of the town of Bedlington around 1825. Local miners and sportsmen bred it to clear rats from mines and hunt rabbits, foxes, and badgers at high speed—a blend of grit and fleetness widely thought to reflect crosses among local working terriers, Whippets, and Dandie Dinmont Terriers. A dedicated breed association formed in England in the 1870s, with kennel-club recognition in Britain in 1877 and in the United States in 1886. Today its unmistakable silhouette makes it a favorite in conformation events as well as a warm, low-shedding family pet.",

    originalPurpose:
      "Clearing vermin from coal mines and hunting rabbits, foxes, and badgers at high speed.",

    currentRoles: [
      "Affectionate household companion",
      "Participant in conformation events",
      "Competitor in agility, earthdog, and lure-coursing sports",
      "Low-shedding indoor pet"
    ]
  },

  physical: {
    sizeCategory: "Small to medium",

    height: {
      unit: "in",
      male: {
        min: 16,
        max: 17.5
      },
      female: {
        min: 15,
        max: 16.5
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 17,
        max: 23
      },
      female: {
        min: 17,
        max: 23
      }
    },

    lifespanYears: {
      min: 11,
      max: 16
    },

    coatType:
      "Thick, crisp, linty mixture of hard and soft hair standing well away from the skin (not wiry), with a strong tendency to curl on the head and face and a profuse lighter silky topknot",

    coatLength: "Medium",

    coatColors: [
      "Blue",
      "Liver",
      "Sandy",
      "Blue and tan",
      "Liver and tan",
      "Sandy and tan"
    ],

    sheddingLevel:
      "Low; the crisp linty coat sheds minimally, trapping loose hair inside the curls so regular brushing is essential",

    droolingLevel:
      "Low; close-fitting lips without flews keep drooling minimal",

    distinctiveFeatures: [
      "Pear-shaped, narrow, deep skull with a straight, unbroken profile and no stop",
      "Height of 16 to 17.5 inches in males (preferred 16.5 inches) and 15 to 16.5 inches in females (preferred 15.5 inches)",
      "Lithe, athletic working weight of 17 to 23 pounds",
      "Thick linty coat topped with a nearly white silky crown topknot",
      "Low-set, filbert-shaped flat drop ears ending in a fine whitish silky tassel",
      "Muscular, flexible body with a natural arch over the loin and clear sighthound-like tuck-up",
      "Low-set, tapering tail never carried over the back",
      "Hind legs appearing longer than the straight forelegs, built for fast galloping",
      "Small, bright, deeply set eyes—mild at rest and keen when alert"
    ]
  },

  temperament: {
    traits: [
      "Mild, gentle, and affectionate at rest",
      "Spirited, courageous, and energetic when active",
      "Playful and charming with family",
      "Alert and observant watchdog",
      "Strong sporting and chase drive",
      "Can be assertive if challenged by unfamiliar dogs"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; calm and cuddly indoors, yet built for fast sprinting and daily brisk outings",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily leashed walks",
        "Supervised sprinting inside a securely fenced yard",
        "Agility, lure coursing, rally, or earthdog trials",
        "Interactive indoor fetch and scent games"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Comb and brush thoroughly several times a week (every day or two) with a slicker brush and metal comb to prevent mats from tightening in the linty curls.",

      bathing:
        "Bathe roughly once a month with a gentle canine shampoo, rinsing cleanly to protect skin comfort.",

      notes: [
        "Professional clipping every six to eight weeks keeps the classic arched silhouette, pear-shaped head, and ear tassels tidy.",
        "Wipe the pale facial hair gently if tear staining appears.",
        "Check the flat drop ears weekly for wax, moisture, or redness.",
        "Trim nails every two weeks to maintain a light, springy stride.",
        "Brush teeth several times weekly with dog-safe toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright and agreeable with an engaging partner, yet retains classic terrier independence",

      tips: [
        "Use upbeat, reward-based training with treats and praise rather than harsh corrections, which quickly dampen cooperation.",
        "Build impulse control early around squirrels, birds, and small pets.",
        "Socialize thoroughly with calm, well-mannered dogs during puppyhood.",
        "Keep on a leash or inside sturdy fencing—fast galloping speed and chase drive make off-leash recall unreliable near wildlife."
      ],

      socialization:
        "Early, positive exposure to varied people, friendly dogs, grooming tables, and everyday noises helps maintain the breed's confident, good-tempered poise."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool weather, aided by its thick linty coat",
        "Warm weather with air-conditioned indoor shelter, shade, fresh water, and walks timed for cooler hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply people-oriented and happiest indoors beside its family, so prolonged isolation can spark restlessness or anxiety."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for small-to-medium active dogs, adjusted by age and any veterinary copper-management needs.",

    feedingFrequency: {
      puppy:
        "Three to four small measured meals daily until about six months of age.",
      adult: "Two measured meals each day.",
      senior:
        "Two lighter daily meals tailored to lower activity and lean condition."
    },

    guidelines:
      "Measure every meal with a kitchen scale or calibrated scoop to maintain a sleek, tucked-up silhouette—extra weight flattens the natural loin arch and strains the knees. Keep fresh water available at all times.",

    considerations: [
      "Keep body weight lean to support fast galloping and protect the patellas.",
      "Count training treats within the daily calorie budget.",
      "Dogs diagnosed with or genetically predisposed to copper toxicosis may require a veterinarian-prescribed low-copper diet and low-copper drinking water.",
      "Transition gradually over five to seven days when switching diets."
    ],

    note:
      "Individual calorie needs vary by age, activity, and liver health; a veterinarian can advise on target weight and copper intake."
  },

  health: {
    overview:
      "The Bedlington Terrier is generally a sturdy, long-lived terrier with a life expectancy of 11 to 16 years. Its most scientifically prominent breed-specific condition is hereditary copper toxicosis, historically driven by a homozygous exon 2 deletion in COMMD1; mandatory DNA screening has sharply lowered COMMD1 cases, though recent veterinary genetics research shows copper accumulation can also occur in dogs lacking the COMMD1 deletion and is associated with an ATP7B variant. Other documented screening priorities include patellar luxation, retinal dysplasia and progressive retinal atrophy (including the RPGRIP1 CRD4/CORD1 risk variant), and occasional renal dysplasia.",

    commonConditions: [
      "Copper toxicosis (COMMD1 and non-COMMD1 / ATP7B-associated) — an inherited hepatic copper storage disorder causing progressive liver damage if unmanaged; classic cases stem from an autosomal recessive COMMD1 exon 2 deletion (DNA-testable), while a 2023 study confirmed non-COMMD1 cases also occur and are associated with an ATP7B variant",
      "Patellar luxation — slipping of the kneecap out of its groove, causing an intermittent skip or lameness; screened clinically prior to breeding",
      "Retinal dysplasia and progressive retinal atrophy (including CRD4/CORD1 RPGRIP1 risk variant) — inherited ocular disorders monitored through specialist eye exams and DNA testing (RPGRIP1 shows incomplete penetrance)",
      "Renal dysplasia — a congenital kidney developmental abnormality reported in the breed",
      "Environmental or dietary skin sensitivities"
    ],

    preventiveCare: [
      "Request parental DNA clearances for COMMD1 copper toxicosis alongside clinical patella and veterinary ophthalmologist eye clearances.",
      "Schedule periodic veterinary blood panels to monitor liver enzymes and kidney function, especially in middle-aged and older dogs.",
      "If a dog shows elevated liver copper or genetic risk, follow a veterinarian-guided low-copper diet and water plan.",
      "Maintain a lean weight to protect the kneecaps and keep annual exams, dental care, and parasite prevention current."
    ],

    recommendedScreenings: [
      "DNA test for Copper Toxicosis (COMMD1; plus ATP7B where available)",
      "Clinical patellar luxation evaluation prior to breeding",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist",
      "Basic cardiac evaluation"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly with canine toothpaste and schedule routine veterinary dental checks to prevent tartar buildup.",

    earCare:
      "Inspect the flat, tasseled drop ears weekly for wax buildup, moisture, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Part the thick linty coat during regular brushing to check for skin dryness, irritation, or parasites, and rinse thoroughly after monthly baths."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Households wanting a low-shedding, affectionate indoor companion",
      "Apartment dwellers committed to brisk daily walks and active play",
      "Active families with respectful children interested in agility or lure coursing",
      "Owners ready to commit to routine brushing and professional clipping every six to eight weeks"
    ],

    notIdealFor: [
      "Homes with pet rabbits, rodents, or birds due to strong chase and hunting drive",
      "Owners unwilling to maintain regular clipping and combing for a linty coat",
      "People expecting a couch-bound dog with minimal daily exercise",
      "Handlers seeking an outdoor-only or heavy guard dog"
    ]
  },

  funFacts: [
    "Admirers often say the breed wears 'the head of a lamb and the heart of a lion,' contrasting its mild resting look with fierce terrier nerve.",
    "Before taking the name of the mining town of Bedlington around 1825, it was known as the Rothbury or Rodbery Terrier.",
    "Early breeders are widely believed to have blended local working terriers with Whippets, explaining its arched loin and rapid galloping stride.",
    "Puppies are born with dark brown or black coats that gradually pale into adult blue, liver, or sandy shades as they mature.",
    "One of England's earliest breed associations was formed for the Bedlington Terrier in the 1870s."
  ],

  faq: [
    {
      question: "What kind of dog is a Bedlington Terrier?",
      answer:
        "The Bedlington Terrier is a graceful, agile small-to-medium terrier from Northern England, recognized by its pear-shaped head, pale silky topknot, crisp linty coat, arched loin, and fast galloping gait."
    },
    {
      question: "How tall and heavy does a Bedlington Terrier get?",
      answer:
        "Males stand 16 to 17.5 inches at the withers and females stand 15 to 16.5 inches, with both sexes typically weighing between 17 and 23 pounds."
    },
    {
      question: "How long do Bedlington Terriers live?",
      answer:
        "With balanced nutrition, regular exercise, and preventive veterinary care, most live between 11 and 16 years."
    },
    {
      question: "Do Bedlington Terriers shed, and how much grooming do they need?",
      answer:
        "They shed very little because loose hair stays caught in their crisp curls. Plan on brushing every day or two to prevent mats plus professional clipping every six to eight weeks."
    },
    {
      question: "Are Bedlington Terriers good apartment dogs?",
      answer:
        "Yes. They are calm, affectionate, and low-shedding indoors, adapting well to apartments as long as they get daily brisk walks or fenced running time."
    },
    {
      question: "Are Bedlington Terriers good with children and other pets?",
      answer:
        "They are generally playful and warm with respectful children (with supervision for young kids). Socialized adults can live with other dogs, though their strong chase drive makes them unsafe around small pets like rabbits or rodents."
    },
    {
      question: "What are the main health concerns in Bedlington Terriers?",
      answer:
        "The signature breed concern is hereditary copper toxicosis (linked to COMMD1 and, in some non-COMMD1 cases, ATP7B). Responsible breeders also screen for patellar luxation and inherited eye disorders such as retinal dysplasia."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "akc-bedlington-terrier-breed-standard",
    "akc-bedlington-terrier-breed-profile",
    "fci-bedlington-terrier-official-standard",
    "ofa-bedlington-terrier-chic-requirements",
    "ofa-crd4-cord1-pra",
    "omia-bedlington-terrier-commd1",
    "pubmed-37038639-bedlington-copper-toxicosis-2023",
    "wikimedia-bedlington-terrier-jeffrey-beall",
    "wikimedia-bedlington-terrier-david-owsiany",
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
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY: once known as the Rothbury Terrier"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "History: Rothbury Terrier"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Rothbury Terrier (omitted historical slang 'Gypsy Dog' from user-facing list)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Terrier Group"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers, Section 1 Large and medium sized Terriers, Without working trial"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Group 3, Section 1; AKC Terrier Group; displayed as Terriers."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain (mining areas of the north of England)"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "History: Bedlington, Northumberland, England"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: England (Northumberland)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY; GENERAL APPEARANCE; HEAD; BODY; COAT; BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "General Appearance; Head; Body; Coat"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed; History"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description; breed.history"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Freshly written in original prose grounded in FCI Standard No. 9 and AKC breed records."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "General Appearance; Size, Proportion, Substance; Head; Coat; Color; Gait"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "HEAD; EYES; EARS; BODY; TAIL; LIMBS; GAIT; COAT; COLOUR"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Height: 16 to 17.5 inches (males, preferred 16.5 in); 15 to 16.5 inches (females, preferred 15.5 in)"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Height at the withers: About 41 cm (allowing slight variation below for bitches and above for dogs)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 41–44 cm (male), 38–42 cm (female)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Preserved exact AKC published inches (16–17.5 in males; 15–16.5 in females); FCI lists about 41 cm and The Dog API gives 41–44 cm / 38–42 cm."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Weight: 17 to 23 pounds"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Between 8–10 kg"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 8–10 kg"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Preserved exact AKC published pounds (17–23 lb); FCI and The Dog API list 8–10 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 11-16 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 11-16 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Corrected from 12–14 to 11–16 years per live AKC breed profile and The Dog API."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "Colour: Blue, liver, or sandy with or without tan; any other colour or combination unacceptable"
        },
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Color: Blue, sandy, liver, blue & tan, sandy & tan, liver & tan"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (includes non-standard species-wide colors)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Retained only official breed colors; non-standard species-wide colors from The Dog API excluded."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Shedding: No Shedding"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "COAT: Thick and linty, standing well out from skin"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "Lips: Close fitting, without flew"
        },
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Jaws: Close-fitting lips, no flews"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Spirited and game, full of confidence; good-tempered, affectionate, mild in repose, full of courage when roused"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Personality: Loyal, charming, frollicking"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Intelligent, affectionate, energetic, playful, courageous, alert"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics ratings (Energetic, Agreeable, Occasional barking)"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates informed by kennel-club temperament ratings."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "cited",
          locator: "Grooming, Exercise, Training, and Nutrition"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Energy Level: Energetic"
        },
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "GAIT/MOVEMENT: Capable of galloping at high speed"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "cited",
          locator: "Daily exercise recommendations"
        }
      ],
      verifiedOn: null,
      note: "Estimated 45–60 minutes daily reflecting an athletic, fast-galloping terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "High indoor adaptability"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Secure fenced-yard exercise guidance"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "COAT: Thick and linty, standing well out from skin"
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
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "cited",
          locator: "Small/medium active-breed nutrition and copper-management considerations"
        }
      ],
      verifiedOn: null,
      note: null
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
          id: "omia-bedlington-terrier-commd1",
          role: "verified",
          locator: "OMIA:001988-9615 Copper toxicosis, COMMD1-related in Bedlington Terrier"
        },
        {
          id: "pubmed-37038639-bedlington-copper-toxicosis-2023",
          role: "verified",
          locator: "COMMD1 deletion remains present but non-COMMD1 CT also occurs and is associated with ATP7B mutation"
        },
        {
          id: "ofa-bedlington-terrier-chic-requirements",
          role: "verified",
          locator: "CHIC requirements: Eye exam, Patellar Luxation, Copper Toxicosis DNA test"
        },
        {
          id: "ofa-crd4-cord1-pra",
          role: "verified",
          locator: "RPGRIP1 risk variant >5% incidence in Bedlington Terriers (incomplete penetrance)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "omia-bedlington-terrier-commd1",
          role: "verified",
          locator: "COMMD1 exon 2 deletion copper toxicosis"
        },
        {
          id: "pubmed-37038639-bedlington-copper-toxicosis-2023",
          role: "verified",
          locator: "COMMD1 and ATP7B-associated copper toxicosis in Bedlington Terriers"
        },
        {
          id: "ofa-crd4-cord1-pra",
          role: "verified",
          locator: "CRD4/CORD1 RPGRIP1 variant in Bedlington Terriers"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Copper toxicosis, patellar luxation, retinal dysplasia, renal dysplasia"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Distinguishes genetically established copper toxicosis (COMMD1 and ATP7B) and RPGRIP1 risk variant from broader reported conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ofa-bedlington-terrier-chic-requirements",
          role: "cited",
          locator: "Pre-breeding DNA, patella, and eye screening"
        },
        {
          id: "pubmed-37038639-bedlington-copper-toxicosis-2023",
          role: "cited",
          locator: "Ongoing liver monitoring even in COMMD1-clear dogs"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-bedlington-terrier-chic-requirements",
          role: "verified",
          locator: "CHIC requirements: Clinical Patellar Luxation, Eye examination, Copper Toxicosis DNA test"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "cited",
          locator: "Jaw/Teeth: large and strong, scissor bite"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "cited",
          locator: "Ears: filbert-shaped, low-set, flat to cheek with silky tip fringe"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "cited",
          locator: "COAT: Thick and linty"
        }
      ],
      verifiedOn: null,
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "cited",
          locator: "Good with Children (With Supervision), No Shedding, Weekly Grooming, Energetic"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bedlington-terrier-official-standard",
          role: "verified",
          locator: "Rothbury Terrier, 1877 association, lamb-like look"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Head of a lamb / heart of a lion, Whippet ancestry, dark puppy coat lightening"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bedlington-terrier-breed-standard",
          role: "verified",
          locator: "Height (16–17.5 in / 15–16.5 in), weight (17–23 lb), coat, colors"
        },
        {
          id: "akc-bedlington-terrier-breed-profile",
          role: "verified",
          locator: "Lifespan (11–16 years), No Shedding, grooming, family suitability"
        },
        {
          id: "pubmed-37038639-bedlington-copper-toxicosis-2023",
          role: "verified",
          locator: "COMMD1 and ATP7B copper toxicosis"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Living and pet-compatibility answers pair verified facts with general terrier guidance."
    }
  },

  updatedOn: "2026-12-02"
};
