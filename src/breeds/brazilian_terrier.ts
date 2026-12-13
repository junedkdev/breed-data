import type { Breed } from "../schema/breed.types";

export const brazilian_terrier: Breed = {
  slug: "brazilian-terrier",
  name: "Brazilian Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Terrier Brasileiro",
    "Fox Paulistinha",
    "Terrier brésilien",
    "Brasilianischer Terrier",
    "Terrier brasileño",
    "Brasilianterrieri"
  ],

  group: "Terriers (Large and Medium-Sized Terriers)",

  origin: {
    country: "Brazil",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/TERRIER_BRASILEIRO,_DK_JV-15_DK_V-15_Jyv%C3%A4m%C3%A4en_Zircon_Zr_(24265479706).2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:TERRIER_BRASILEIRO,_DK_JV-15_DK_V-15_Jyv%C3%A4m%C3%A4en_Zircon_Zr_(24265479706).2.jpg",
      title:
        "TERRIER BRASILEIRO, DK JV-15 DK V-15 Jyvämäen Zircon Zr (24265479706).2.jpg",
      description:
        "Side-profile photograph of a mature tricolour Brazilian Terrier displaying its slim, square outline with softly rounded contours, tight white coat patterned with rich brown and tan patches, wedge-shaped head, and neatly folded half-pricked ears.",
      creator: "Svenska Mässan / Johan Frick-Meijer",
      uploader: "Trigueiro martins",
      capturedOn: "2016-01-10",
      uploadedOn: "2016-09-06",
      width: 957,
      height: 786,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Svenska Mässan / Johan Frick-Meijer (derivative uploaded by Trigueiro martins), Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:TERRIER_BRASILEIRO,_DK_JV-15_DK_V-15_Jyv%C3%A4m%C3%A4en_Zircon_Zr_(24265479706).2.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Terrier_brasileiro.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Terrier_brasileiro.jpg",
      title: "Terrier brasileiro.jpg",
      description:
        "Outdoor portrait of a black-and-tan tricolour Brazilian Terrier showing its bright, watchful expression, dark round eyes, tan eyebrow spots and cheek accents, triangular half-folded ears, and smooth white body coat.",
      creator: "Mauro Prizibela",
      uploader: "Mauro Prizibela",
      capturedOn: "2013-03-30",
      uploadedOn: "2013-03-30",
      width: 523,
      height: 441,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Mauro Prizibela, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Terrier_brasileiro.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A trim, lively, always-tricolour terrier native to Brazil—popularly called the 'Fox Paulistinha'—combining nimble ratting reflexes and alert watchdog instincts with warm, playful family devotion and an easy-care smooth coat.",

    description:
      "Known in Brazil as the Terrier Brasileiro or Fox Paulistinha, this sleek, athletic terrier pairs a compact square frame with smoothly curved body contours rather than sharp, boxy lines. Measuring 35 to 40 cm at the shoulder in males and 33 to 38 cm in females, it moves with crisp, light, brisk strides on lean front legs and well-muscled, slightly wider-set hindquarters. Viewed from above, its head forms a clean triangle narrowing from wide-set ears to a tapered muzzle, with a rounded skull, clear forehead furrow, distinct stop, tight lips, a full 42-tooth scissor bite, large round forward-facing eyes, and triangular half-pricked ears whose folded tips angle toward the outer corners of the eyes. Its short, sleek, close-fitting single coat is always tricolour—mostly white marked with black, blue, brown, or isabella patches alongside tan points above the eyes, along the muzzle sides, and on the ear borders—and dogs may be born with either a long gently curved tail or a natural bobtail. Quick-minded, watchful around unfamiliar visitors, and deeply affectionate with its household, it thrives as an active family companion, vocal alarm dog, and agile canine-sports partner.",

    history:
      "One of only two internationally recognized native Brazilian dog breeds, the Brazilian Terrier developed across Brazilian farms and estates during the 1800s and early 1900s. Breed lore traces its roots to young Brazilians studying in Europe—particularly France and England—who returned home accompanied by small European ratting terriers, while maritime accounts also note small shipboard terriers brought earlier by seafarers. Crossed with nimble local farm dogs on rural estates and coffee plantations, these energetic ratters quickly established a uniform, hardy tricolour type within just a few generations. As Brazil shifted toward urban life, rural households carried their prized 'Fox Paulistinhas' into growing cities, where the dogs proved adaptable household pets and even gained renown as clever circus performers. Provisional international recognition arrived in March 1995, full international recognition followed in May 2007, and early recognition in the United States began in May 2023. Outside South America, the breed enjoys an enthusiastic following in Northern Europe—particularly Finland—for agility, obedience, and rally.",

    originalPurpose:
      "Controlling rodents and hunting small game, serving as an alert estate watchdog, and acting as an adaptable farm and city family companion in Brazil.",

    currentRoles: [
      "Lively, affectionate companion in both city apartments and country homes",
      "Alert, vocal household watchdog",
      "Fast-learning dog-sports competitor (agility, obedience, rally, barn hunt, earthdog, canicross, and tracking)",
      "Small-game ratter and rural helper in Brazil"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 35,
        max: 40
      },
      female: {
        min: 33,
        max: 38
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 7,
        max: 10
      },
      female: {
        min: 6,
        max: 8
      }
    },

    lifespanYears: {
      min: 12,
      max: 14
    },

    coatType:
      "Short, flat, fine (not soft), close-lying single coat lacking an undercoat—thick enough to conceal the skin, turning slightly finer on the head, ears, throat, inner forelegs, and backs of the thighs.",

    coatLength: "Short",

    coatColors: [
      "Predominantly white base with black patches and required tan markings above the eyes, along both sides of the muzzle, and on the inner edges of the ears (black tricolour)",
      "Predominantly white base with brown (liver) patches and required tan markings (brown tricolour)",
      "Predominantly white base with blue patches and required tan markings (blue tricolour)",
      "Predominantly white base with isabella (fawn) patches and required tan markings (isabella tricolour); the forehead and ears must always carry dark colour, with an optional neat white blaze"
    ],

    sheddingLevel:
      "Moderate seasonally; the short, sleek single coat needs very little brushing most of the year while shedding more noticeably twice a year",

    droolingLevel:
      "Low; tight, dry lips sealing cleanly over the teeth keep drooling minimal",

    distinctiveFeatures: [
      "Trim, square-built terrier (body length matching shoulder height) shaped by gently curved contours rather than hard, blocky angles",
      "Shoulder height of 35 to 40 cm for males and 33 to 38 cm for females",
      "Adult weight of roughly 7 to 10 kg for males and 6 to 8 kg for females (around 10 kg maximum overall)",
      "Firm backline sloping subtly upward from distinct withers toward a gently angled croup",
      "Triangular head viewed from above—broad between wide-set ears and tapering crisply from the eyes to a cone-shaped muzzle—with a clear forehead groove, pronounced stop, lean cheeks, and a complete 42-tooth scissor bite",
      "Large, rounded, slightly prominent forward-facing eyes set midway between nose tip and occiput, matching coat colour (darkest in black tricolours; bluish grey allowed in blue; brown, green, or blue in brown; light-to-dark amber also allowed in isabella)",
      "Triangular pointed ears set laterally at eye level and carried half-pricked with folded tips angling toward the outer eye corners",
      "Low-set active tail that is either naturally short (bobtail) or long without dropping past the hock, carried cheerfully in a slight curve rather than curled over the back",
      "Straight, lean forelegs (~110-degree shoulder angle) paired with muscular, slightly wider-set hindquarters and compact feet whose two middle toes are longer (hind toes slightly longer than front toes)",
      "Sleek, close-lying single coat that is always tricolour—mostly white with black, blue, brown, or isabella markings plus tan points above the eyes, muzzle sides, and ear borders"
    ]
  },

  temperament: {
    traits: [
      "Lively, watchful, energetic, and curious with classic terrier bounce and enduring playfulness",
      "Warm, gentle, and deeply devoted to its immediate family and familiar friends, thriving on close companionship",
      "Naturally reserved or cautious around unfamiliar people, making calm, positive early socialization important",
      "Keen, vocal alarm dog quick to bark at unfamiliar footsteps, knocks, or unusual noises",
      "Sharp, fast-learning, and eager to partner with its handler in agility, tricks, rally, or scent work",
      "Strong ratting and small-prey drive requiring careful management around pet rodents, rabbits, or birds",
      "Dislikes long stretches of solitary boredom and is happiest sharing daily life with its household"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; an energetic, quick-footed terrier needing consistent daily brisk walks, interactive play, and dog sports or mental puzzles to burn off lively energy",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk daily leash walks, trail hikes, or canicross",
        "Fast-paced canine sports such as agility, obedience, rally, barn hunt, earthdog, and tracking",
        "Lively fetch, trick training, and scent-based food puzzles",
        "Supervised off-leash sprints inside a tightly enclosed, escape-proof yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Minimal upkeep throughout most of the year—use a rubber grooming mitt or soft bristle brush two or three times a week during the twice-yearly seasonal shed to sweep away loose hair.",

      bathing:
        "Bathe only when genuinely dirty using a gentle dog shampoo.",

      notes: [
        "Check the half-pricked ears regularly—especially around bath time—for wax, debris, or redness.",
        "Keep nails trimmed so the compact feet and elongated middle toes grip comfortably.",
        "Use a snug, warm dog jacket on long winter walks in cold climates, as the thin single coat offers little insulation.",
        "Brush teeth several times each week with canine enzymatic toothpaste to protect the 42-tooth scissor bite."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; exceptionally clever and quick to pick up tricks and sports, yet sensitive and spirited—responding best to upbeat, gentle, consistent training from puppyhood",

      tips: [
        "Begin gentle, reward-based training and handling early, keeping sessions lively, varied, and completely free of harsh corrections.",
        "Teach a dependable 'quiet' cue early to keep its alert watchdog barking manageable in apartments or close neighbourhoods.",
        "Use a secure leash or tightly fenced space outdoors, since a darting rodent or squirrel can trigger an instant chase.",
        "Put its sharp mind to work in structured sports like agility, rally, nosework, or barn hunt."
      ],

      socialization:
        "Steady, positive early exposure to unfamiliar visitors, calm dogs, children, and busy urban sights helps guide its natural stranger caution into confident manners."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Warm, tropical, and temperate climates—bred in Brazil, its thin smooth single coat handles warm weather comfortably with shade and fresh water",
        "Well suited to both city apartments and rural farms provided daily walks, mental work, and regular company are supplied",
        "Cold winter regions require a fitted warm dog coat for extended walks and cozy indoor bedding, since there is no insulating undercoat"
      ],

      aloneTimeTolerance:
        "Low; closely bonded to its family and craving daily interaction, a Brazilian Terrier dislikes long hours alone and may bark or grow restless if left isolated."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food suited to active small-to-medium terrier breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until around six months of age to support steady, lean growth.",
      adult:
        "Two measured meals per day to sustain active energy and lean muscle.",
      senior:
        "Two portion-controlled meals daily adjusted for lower calorie needs and joint comfort."
    },

    guidelines:
      "Measure each meal carefully so this trim 6 to 10 kg terrier stays lean and nimble—extra weight puts unnecessary strain on its kneecaps (patellas) and fast-turning joints. Split daily adult rations into two meals, count training rewards toward the daily calorie allowance, and keep fresh water available at all times.",

    considerations: [
      "Keep adult weight strictly lean to support healthy stifle joints and reduce stress in dogs prone to patellar luxation.",
      "Factor small, low-calorie treats into the daily ration during frequent trick or agility practice.",
      "Introduce any new food formula gradually over five to seven days."
    ],

    note:
      "Daily calorie requirements differ between high-output agility or farm dogs and quieter apartment pets. Consult a veterinarian to set exact meal portions."
  },

  health: {
    overview:
      "Generally a sturdy, rustic terrier with a typical lifespan of 12 to 14 years and relatively few established breed-specific disorders, the Brazilian Terrier nonetheless has two important DNA-testable genetic conditions that breeders must actively manage. The first is Mucopolysaccharidosis Type VII (MPS VII), a fatal autosomal-recessive lysosomal storage disease linked in 2012 to a breed-specific missense mutation in the GUSB gene (c.866C>T; p.P289L): affected puppies show severe skeletal dysplasia, dwarfism, crooked front joints, hind-limb looseness, and marked growth delay by 3 to 4 weeks of age, and nearly one-third of 202 tested dogs carried the mutation at discovery—making pre-breeding DNA screening essential to prevent affected litters. The second is the autosomal-dominant ancestral T-box natural bobtail variant (TBXT:c.189C>G), which is lethal before birth when inherited from both parents; Nordic breeding rules therefore ban mating two bobtailed dogs together. Clinical kneecap checks for patellar luxation, periodic veterinary eye exams, and careful genetic-diversity planning outside Brazil round out sound preventive care.",

    commonConditions: [
      "Mucopolysaccharidosis Type VII (MPS VII, GUSB) — a scientifically established, fatal autosomal-recessive lysosomal storage disorder caused by a breed-specific GUSB missense mutation (c.866C>T; p.P289L) identified in 2012; affected puppies develop severe skeletal dysplasia, dwarfism, crooked forelimb joints, and hind-limb hyperlaxity within 4 weeks of birth (with nearly one-third of 202 tested dogs carrying the variant when discovered); fully preventable through pre-breeding DNA screening",
      "Homozygous bobtail embryonic lethality (TBXT) — natural short tails in this breed stem from the autosomal-dominant ancestral T-box mutation (TBXT:c.189C>G), which is lethal in utero if inherited from both parents; mating two natural bobtails is prohibited in Nordic breeding programmes",
      "Patellar luxation — intermittent or permanent kneecap slipping documented as a low-frequency breed concern checked clinically by veterinarians prior to breeding",
      "Hereditary eye conditions — monitored prudently through periodic specialist veterinary eye exams in European breeding programmes",
      "Genetic-diversity considerations outside Brazil — smaller populations in Europe and North America make avoiding popular-sire overuse important for long-term health",
      "Cold sensitivity and dental tartar — practical care considerations tied to its short undercoat-free single coat and compact jaws"
    ],

    preventiveCare: [
      "Ask for documented pre-breeding clearances on both parents: DNA testing for Mucopolysaccharidosis Type VII (MPS VII / GUSB c.866C>T) so two carriers are never paired, tail-length / TBXT DNA verification ensuring two bobtails are never bred together, a clinical patellar luxation check, and periodic veterinary ophthalmologist eye exams.",
      "Keep adults lean on two measured meals per day to protect kneecaps and agile joints.",
      "Use a fitted warm coat during long cold-weather walks, brush teeth several times weekly, and check ears and nails regularly.",
      "Schedule yearly veterinary wellness visits and keep core vaccinations and parasite prevention current."
    ],

    recommendedScreenings: [
      "Pre-breeding DNA test for Mucopolysaccharidosis Type VII (MPS VII / GUSB c.866C>T)",
      "Pre-breeding clinical veterinary patellar luxation evaluation",
      "Bobtail (TBXT:c.189C>G) DNA verification and strict avoidance of bobtail-to-bobtail matings",
      "Periodic eye examination by a veterinary ophthalmologist prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep gums and the 42-tooth scissor bite clean.",

    earCare:
      "Check the triangular half-pricked ears weekly—and around bath time—for wax, dirt, odour, or redness, cleaning gently with a vet-approved rinse when needed.",

    skinCare:
      "Run a rubber grooming mitt over the sleek coat during seasonal sheds and check the dry, close-fitting skin for ticks, scrapes, or winter dryness."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active singles, couples, and families looking for a portable 6 to 10 kg, low-grooming, deeply affectionate, playful terrier",
      "Apartment or house owners ready to provide 60 to 90 minutes of daily brisk walks, mental games, and early barking guidance",
      "Dog-sports enthusiasts seeking a swift, quick-learning partner for agility, rally, obedience, barn hunt, earthdog, or canicross",
      "Dedicated first-time owners willing to invest in gentle positive training, broad puppy socialization, and daily companionship"
    ],

    notIdealFor: [
      "Households expecting a quiet dog or leaving a closely bonded pet alone for long workdays",
      "Homes with loose pet rodents, rabbits, or small caged animals given its sharp ratting prey drive",
      "Low-activity owners unable to meet daily high-energy terrier exercise and brain-work needs",
      "Unfenced yards or off-leash areas near traffic where chasing small prey creates danger"
    ]
  },

  funFacts: [
    "In its homeland, the breed is warmly nicknamed 'Fox Paulistinha' after the state of São Paulo, and it is one of just two native Brazilian dog breeds recognized internationally.",
    "Because of its bright mind, springy athleticism, and knack for learning tricks rapidly, the Brazilian Terrier was long a popular circus performer.",
    "Brazil's postal service celebrated the breed's cultural place by featuring the Brazilian Terrier on a national postage stamp.",
    "Compared with the sharper, straighter lines of the Smooth Fox Terrier, the Brazilian Terrier has a square frame softened by curved contours, a backline rising gently toward the croup, and an always-tricolour coat with tan points.",
    "Natural bobtails in Brazilian Terriers come from an ancestral T-box gene variant; because inheriting two copies is fatal before birth, careful breeders never pair two bobtailed dogs."
  ],

  faq: [
    {
      question: "What is a Brazilian Terrier?",
      answer:
        "The Brazilian Terrier (Terrier Brasileiro or Fox Paulistinha) is a slim, square-proportioned, always-tricolour terrier developed in Brazil from European ratting terriers and local farm dogs, valued for its smooth coat, sharp alertness, rapid trainability, and affectionate family spirit."
    },
    {
      question: "How tall and heavy is a Brazilian Terrier?",
      answer:
        "Adult males stand 35 to 40 cm at the shoulder and weigh about 7 to 10 kg, while adult females stand 33 to 38 cm and weigh about 6 to 8 kg."
    },
    {
      question: "How long does a Brazilian Terrier live?",
      answer:
        "Brazilian Terriers typically live 12 to 14 years when cared for with lean nutrition, daily exercise, dental hygiene, and preventive veterinary checks."
    },
    {
      question: "Can a Brazilian Terrier live in an apartment?",
      answer:
        "Yes—its compact 6 to 10 kg frame and easy-care smooth coat suit city apartments as well as country homes, as long as it gets 60 to 90 minutes of daily brisk walks and play, plenty of company, and early training for its alert barking."
    },
    {
      question: "How much grooming and shedding does a Brazilian Terrier have?",
      answer:
        "Grooming is very simple: the short, smooth single coat needs little brushing most of the year, stepping up to two or three times a week during its twice-yearly shed, with occasional baths only when dirty plus routine nail trims, ear checks, and toothbrushing."
    },
    {
      question: "Are Brazilian Terriers good with families, strangers, and other pets?",
      answer:
        "They are warmly devoted, gentle, and playful with their own family and familiar friends, while naturally cautious around unfamiliar strangers unless well socialized early. Strong ratting instincts mean they should be supervised carefully around small household pets."
    },
    {
      question: "Are Brazilian Terriers easy to train?",
      answer:
        "Yes—they are very bright and pick up obedience, tricks, agility, rally, and barn hunt quickly when guided with gentle, upbeat, reward-based consistency from puppyhood."
    },
    {
      question: "What are the main health concerns for a Brazilian Terrier?",
      answer:
        "Overall a sturdy, rustic breed, its main documented priorities are DNA-testable Mucopolysaccharidosis Type VII (MPS VII / GUSB mutation—preventable via pre-breeding parent testing), avoiding bobtail-to-bobtail matings due to homozygous TBXT lethality, clinical patellar luxation checks, and periodic veterinary eye exams."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-brazilian-terrier-official-standard",
    "fci-brazilian-terrier-nomenclature",
    "akc-brazilian-terrier-breed-profile",
    "skk-terrier-brasileiro-profile",
    "scc-terrier-bresilien-profile",
    "kennelliitto-pevisa-2026-brazilian-terrier",
    "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
    "pubmed-hytonen-2009-canine-tbox-bobtail",
    "wikimedia-terrier-brasileiro-svenska-massan",
    "wikimedia-terrier-brasileiro-mauro-prizibela"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris (Domestic Dog) species taxonomy"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog subspecies taxonomy verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: TERRIER BRASILEIRO (PT), BRAZILIAN TERRIER (EN), TERRIER BRESILIEN (FR), BRASILIANISCHER TERRIER (DE), TERRIER BRASILEÑO (ES)"
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "verified",
          locator: "Official Finnish Kennel Club name: Brasilianterrieri"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Terrier Brasileiro, Fox Paulistinha"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 341, Finnish Kennel Club records, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers. Section 1 Large and medium-sized Terriers. Without working trial."
        },
        {
          id: "fci-brazilian-terrier-nomenclature",
          role: "verified",
          locator: "Group n°3 - Terriers; Section Large and medium sized Terriers; Not subject to a working trial"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification formulated cleanly without prohibited registry or trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Brazil."
        },
        {
          id: "fci-brazilian-terrier-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: BRAZIL."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Brazil"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country of origin (Brazil) verified directly from FCI Standard No. 341, FCI Nomenclature No. 341, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 341, FCI Nomenclature No. 341, AKC, SKK, SCC, and The Dog API specify Brazil as a whole without restricting official breed origin to a single Brazilian state."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION (small-game hunting, guard dog, companion), BRIEF HISTORICAL SUMMARY (19th/early 20th-century Brazilian students in France and England returning with small European terriers crossing with local farm dogs; subsequent urban shift), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (square with curved lines)"
        },
        {
          id: "fci-brazilian-terrier-nomenclature",
          role: "verified",
          locator: "Provisional FCI acceptance 1995-03-10; definitive FCI acceptance 2007-05-21"
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Accepted into AKC Foundation Stock Service in May 2023; maritime shipboard ratting history, historical circus performer, postage-stamp honour, agility/canicross/barn hunt/earthdog sports"
        },
        {
          id: "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
          role: "verified",
          locator: "Notes Finland holds one of the largest Brazilian Terrier populations outside Brazil (~150 annual registrations)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (confirms 19th/early 20th-century Brazilian farm terrier development from European terriers and local farm dogs)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose grounded in FCI Standard No. 341 (2022), FCI Nomenclature No. 341, AKC, SKK, peer-reviewed literature, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (square with curved lines), HEAD (triangular from top, rounded skull, well-developed frontal groove, well-marked stop, truncated-cone muzzle, dry firm lips, 42-tooth scissor bite), EYES (halfway between occiput and nose tip, large rounded, colour rules for black/blue/brown/isabella varieties), EARS (lateral eye-level, triangular pointed, half-pricked pointing to outer eye corner; fully erect disqualified), TOPLINE (firm straight rising slightly from withers to croup; downward severe fault; flat croup disqualified), TAIL (naturally short or long not below hock, vigorous, low-set, gentle curve never curled over back), LIMBS/FEET (~110° shoulder-upper arm angle, tight feet with two longer median toes, wider-set muscled hindquarters), GAIT (elegant free short quick), SKIN (dry tight), COAT (short smooth fine not soft close-lying, skin not visible), COLOUR (predominantly white with black/blue/brown/isabella markings + mandatory tan markings above eyes, muzzle sides, and ear edges)"
        },
        {
          id: "scc-terrier-bresilien-profile",
          role: "verified",
          locator: "Notes curved-line square silhouette distinguishing the Brazilian Terrier from the straight-lined Smooth Fox Terrier and rat-hair coat texture"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, triangular head, eye-colour variety rules, half-pricked ears, rising topline, natural bobtail/long tail, rat-like single coat, mandatory tricolour markings, and disqualifications follow FCI Standard No. 341 (2022)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "COLOUR: Ground colour predominant white with black, blue, brown, or isabella markings and mandatory tan markings above the eyes, on both sides of the muzzle, and inside/along the edges of the ears."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (returns generic 17-colour species list including Brindle, Merle, Cream, etc., which are excluded in favour of official tricolour breed colours)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official FCI Standard No. 341 requires a predominantly white tricolour coat (black, blue, brown, or isabella markings plus tan points); The Dog API's generic species-wide colour list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Males from 35 to 40 cm. Females from 33 to 38 cm."
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 35–40 cm och tikar 33–38 cm."
        },
        {
          id: "scc-terrier-bresilien-profile",
          role: "verified",
          locator: "Mâles: 35-40 cm; Femelles: 33-38 cm."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: males 35-40 cm, females 33-38 cm"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of centimetres (males 35 to 40 cm, females 33 to 38 cm) across FCI Standard No. 341, SKK, SCC, and The Dog API."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Storlek och utseende: Vikten är ungefär 10 kg (tikar cirka 6-8 kg, hanar cirka 7-10 kg)."
        },
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "cited",
          locator: "FCI Standard No. 341 states 'Weight: 10 kg approximately' without sex-specific bounds."
        },
        {
          id: "scc-terrier-bresilien-profile",
          role: "cited",
          locator: "SCC states 'Poids maximal : 10 kg'."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: males 7-10 kg, females 6-10 kg (agrees on males; lists a higher 10 kg upper bound for females than SKK's 6-8 kg)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of kilograms (males 7 to 10 kg, females 6 to 8 kg) from the Swedish Kennel Club (SKK), aligning with FCI Standard No. 341's ~10 kg benchmark; The Dog API's higher female upper bound (6 to 10 kg) is noted as conflicting."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Filled from The Dog API (12 to 14 years); FCI Standard No. 341, SKK, and SCC do not publish a lifespan range."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Grooming: Sheds usually twice a year (brush 2 to 3 times a week during shedding); little brushing needed the rest of the year."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "Lips: Dry and firm, the upper lip just over the lower, covering the teeth, allowing to close the mouth completely."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Dry, firm, tight-sealing lips keep drooling virtually absent."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Restless, alert, active and keen; friendly and gentle to friends, suspicious of strangers; aggressive or overly shy disqualified."
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Cheerful, lively, playful even into older age, loves family deeply, cautious/reserved with strangers (early socialization vital), barks to alert, hunting instinct around small pets, dislikes long alone time."
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Loving, courageous, affectionate, intelligent, learns new tasks quickly, excellent alarm dog."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Alert, friendly, energetic, intelligent, playful, loyal"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "cited",
          locator: "Friendly and gentle to friends, suspicious of strangers, restless/alert/active"
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "cited",
          locator: "Deep family love, vocal alarm barking, easy to train, high terrier energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family devotion, stranger caution, alert watchdog barking, rapid trainability, and high terrier energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Simple grooming (2-3x/wk brushing during twice-yearly sheds, rare baths, ear/nail checks), high daily exercise on leash or fenced yards, gentle early training"
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "cited",
          locator: "Winter coat needed during long cold walks, early socialization, agility/obedience/tracking enrichment"
        }
      ],
      verifiedOn: null,
      note:
        "General small-to-medium smooth-terrier care combining high daily exercise, gentle positive training, and minimal grooming with winter coat protection."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Exercise: Has a lot of energy like most other terriers; constant walks and sports recommended on leash or in fenced areas."
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Filled with energy, active, enjoys working in agility, obedience, and game tracking."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "High terrier energy needing constant daily walks and canine sports"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) matching an energetic adult Brazilian Terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Fits equally well in a city apartment or on a large country farm ('passar in såväl i en stadslägenhet som på en stor gård på landet')."
        },
        {
          id: "scc-terrier-bresilien-profile",
          role: "verified",
          locator: "Vivre en ville: Can live in an apartment provided outings are regular ('Il peut vivre en appartement si les sorties sont régulières')."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Suited to country farms and houses with secure outdoor exercise."
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Recommends fenced areas or leashed outings."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Skötsel: May need a coat during long outdoor stays in winter due to its short coat ('kan behöva ett täcke under lång utevistelse vintertid på grund av den korta pälsen')."
        },
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "Brazilian origin and short, smooth, close-lying single coat."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Om du funderar på terrier brasileiro: Not a breed that thrives being alone for longer periods ('inte en hundras som trivs att vara ensam några längre stunder')."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Nutrition: Good-quality commercial feed divided into two daily portions."
        }
      ],
      verifiedOn: null,
      note:
        "General veterinary nutrition guidance for active small-to-medium terriers emphasizing lean body weight and two daily adult meals."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Recommends dividing the daily adult ration into two meals."
        }
      ],
      verifiedOn: null,
      note: "Standard small-to-medium breed life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
          role: "verified",
          locator: "PLoS One 2012 (PMC3395332, PMID 22815736): Maps autosomal-recessive GUSB:c.866C>T (p.P289L) missense mutation causing severe congenital MPS VII skeletal dysplasia in Brazilian Terriers (onset <=4 wk, 35% growth retardation, spondyloepiphyseal dysplasia; confirmed across 202 dogs with nearly one-third carrying the allele at discovery)."
        },
        {
          id: "pubmed-hytonen-2009-canine-tbox-bobtail",
          role: "verified",
          locator: "J Hered 2009 (PMID 18854372): Identifies autosomal-dominant T-box (C189G) natural bobtail mutation across short-tailed breeds including Brazilian Terrier; homozygous state is embryonic lethal."
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "verified",
          locator: "Finnish Kennel Club special breed rule prohibiting bobtail-to-bobtail matings ('Töpö-töpö-yhdistelmät ovat kiellettyjä') and noting available bobtail DNA test."
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Health: Very rustic overall; notes Patellar Luxation (clinical exam) and MPS VII (genetic test) at low frequencies."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes peer-reviewed molecular genetics (GUSB MPS VII and TBXT bobtail lethality), Finnish Kennel Club breeding rules, AKC health overview, and The Dog API lifespan without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
          role: "verified",
          locator: "GUSB:c.866C>T (p.P289L) Mucopolysaccharidosis Type VII (MPS VII)"
        },
        {
          id: "pubmed-hytonen-2009-canine-tbox-bobtail",
          role: "verified",
          locator: "TBXT:c.189C>G homozygous embryonic lethality in natural bobtails"
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "verified",
          locator: "Prohibition of bobtail-to-bobtail matings"
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Patellar luxation and MPS VII"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly distinguishes molecularly mapped genetic conditions (GUSB MPS VII and TBXT bobtail lethality) and clinically screened patellar luxation from prudent ocular, genetic-diversity, and cold-weather/dental considerations."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Clinical patellar luxation screening, MPS VII genetic test, ear and nail checks"
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "cited",
          locator: "Avoiding bobtail-to-bobtail matings"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Brazilian Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
          role: "verified",
          locator: "GUSB c.866C>T (MPS VII) pre-breeding DNA screening"
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Clinical patellar luxation exam and MPS VII DNA test"
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "verified",
          locator: "Bobtail DNA testing and prohibition on bobtail-to-bobtail breeding"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes MPS VII DNA, clinical patella, bobtail breeding safety, and prudent eye screenings without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "cited",
          locator: "42 regularly set, well-developed teeth in a scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard small-to-medium terrier home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Check ears and nails when bathing."
        },
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "cited",
          locator: "Triangular pointed half-pricked ears folding toward outer eye corner."
        }
      ],
      verifiedOn: null,
      note: "Routine ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "cited",
          locator: "Dry, tightly applied skin beneath short smooth single coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and cold-weather coat protection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "cited",
          locator: "Fits both families and singles, easy coat care, fast learner, high energy"
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "cited",
          locator: "Adapts to apartments and farms, dislikes long alone time, vocal alarm barker, small-pet prey drive"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, apartment adaptability, easy grooming, and fast learning against high daily exercise needs, vocal barking, prey drive, and dislike of long isolation."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Honoured with a Brazilian Post postage stamp; historically used as a circus dog for its intelligence and trainability"
        },
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "Curved-line square silhouette, rising topline, mandatory tricolour tan points, and natural bobtail option"
        },
        {
          id: "pubmed-hytonen-2009-canine-tbox-bobtail",
          role: "verified",
          locator: "Ancestral T-box mutation embryonic lethality when homozygous"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified cultural, historical, anatomical, and genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-brazilian-terrier-official-standard",
          role: "verified",
          locator: "Origin (Brazil), height (35-40 cm males / 33-38 cm females), smooth tricolour coat, friendly to friends / suspicious of strangers"
        },
        {
          id: "skk-terrier-brasileiro-profile",
          role: "verified",
          locator: "Weight (7-10 kg males / 6-8 kg females), apartment/farm adaptability, small-pet prey drive"
        },
        {
          id: "akc-brazilian-terrier-breed-profile",
          role: "verified",
          locator: "Simple twice-yearly shedding grooming, gentle rapid training, patellar luxation and MPS VII"
        },
        {
          id: "pmc-hytonen-2012-brazilian-terrier-gusb-mps7",
          role: "verified",
          locator: "GUSB MPS VII DNA screening"
        },
        {
          id: "kennelliitto-pevisa-2026-brazilian-terrier",
          role: "verified",
          locator: "Prohibition of bobtail-to-bobtail matings"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 341, AKC, SKK, SCC, Finnish Kennel Club rules, peer-reviewed genetics, and The Dog API lifespan without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
