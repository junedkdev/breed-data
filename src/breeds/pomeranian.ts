import type { Breed } from "../schema/breed.types";

export const pomeranian: Breed = {
  slug: "pomeranian",
  name: "Pomeranian",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Pom",
    "Zwergspitz",
    "Toy Spitz",
    "Dwarf Spitz",
    "Loulou de Poméranie"
  ],

  group: "European Spitz (Toy)",

  origin: {
    country: "Germany",
    region: "Pomerania (historical northeastern Germany and northwestern Poland)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pomeranian_orange_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pomeranian_orange_1.jpg",
      title: "Pomeranian orange 1.jpg",
      description:
        "Adult orange female Pomeranian standing outdoors, showing her compact square build, dense stand-off double coat with a full chest ruff, fox-like wedge head, small upright ears, and dark eyes.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 925,
      height: 1006,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Pomeranian_orange_1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pomeranian.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pomeranian.JPG",
      title: "Pomeranian.JPG",
      description:
        "Eighteen-month-old male Pomeranian viewed from the side outdoors, displaying neat cat-like paws, a thick neck frill, feathered rear legs, and a heavily plumed tail resting flat along the back.",
      creator: "Blackoranges",
      uploader: "Blackoranges",
      capturedOn: "2008-12-12",
      uploadedOn: "2008-12-14",
      width: 768,
      height: 636,
      licenseId: "public-domain",
      attribution:
        "Photo by Blackoranges, Wikimedia Commons, released into the public domain by the copyright holder. Source: https://commons.wikimedia.org/wiki/File:Pomeranian.JPG.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "The smallest variety of the German Spitz family: a lively, outgoing, fox-faced toy companion with a thick stand-off double coat, generous neck ruff, and plumed tail resting flat over a short back.",

    description:
      "Often nicknamed the Pom and known in German as the Zwergspitz, the Pomeranian pairs bold, confident presence with a tiny, square-built body. Its length matches its height in a 1:1 outline, with a short level back, well-sprung ribs, straight fine-to-medium legs, and small compact paws that support a light, brisk gait. The wedge-shaped head has a gently rounded rather than domed skull, a clear stop, and a short straight muzzle roughly half the skull's length, finished cleanly without loose lips. Bright dark almond-shaped eyes, a scissor bite, and small high-set triangular ears held upright give the face its characteristic alert expression. A dense, woolly undercoat lifts a long, straight, crisp outer coat away from the body, creating a full ruff across the neck and chest, feathered legs, fuller rear breeches, and a heavily plumed tail laid flat over the spine. Found in nearly two dozen colours—most famously rich orange and red—this bright, vocal, affectionate dog thrives in both flats and houses when given consistent training, gentle handling, and regular brushing.",

    history:
      "The breed takes its name from Pomerania, a Baltic coastal region spanning parts of northeastern Germany and northwestern Poland. Its ancestors were much larger northern and Central European spitz dogs used to herd livestock, pull sleds, and guard farms. As the tiniest of the five German Spitz sizes, the Pomeranian reached its modern toy form largely in nineteenth-century Britain. Queen Victoria admired smaller spitz dogs she encountered in Florence and went on to breed and champion diminutive Pomeranians in London, inspiring breeders to reduce the breed's size dramatically over a few decades. Formal recognition in the United States followed in 1888, the first British breed club and written description appeared in 1891, and the breed soon became a favourite companion worldwide.",

    originalPurpose:
      "Scaled down from larger northern herding, sled-pulling, and farm-guarding spitz dogs to serve as an alert household watchdog and close companion.",

    currentRoles: [
      "Affectionate, outgoing companion for city flats and suburban homes",
      "Alert, vocal indoor watchdog",
      "Nimble miniature dog-sport partner in agility, rally, obedience, nosework, and tricks",
      "Gentle therapy dog"
    ]
  },

  physical: {
    sizeCategory: "Toy",

    height: {
      unit: "cm",
      male: {
        min: 18,
        max: 24
      },
      female: {
        min: 18,
        max: 24
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 1.8,
        max: 2
      },
      female: {
        min: 2,
        max: 2.5
      }
    },

    lifespanYears: {
      min: 12,
      max: 16
    },

    coatType:
      "Thick double coat made up of a short, soft, dense undercoat and a longer, straight, harsh-textured outer coat that stands off from the body. Hair forms a full mane-like ruff around the neck, chest, and shoulders, stays short and plush on the face, ears, and front of the legs, feathers the forelegs and rear thighs down to the hocks, and creates a heavy plume on the tail. Females often carry slightly less coat volume than males, while soft, flat, or open adult coats are undesirable.",

    coatLength: "Long",

    coatColors: [
      "Orange (from light to bright or red-orange) and red, the most familiar shades",
      "Solid black, white, cream, chocolate or brown, blue, and beaver",
      "Sable shades including orange sable, red sable, cream sable, wolf sable, shaded sable, chocolate sable, and blue sable",
      "Parti-colour (white with coloured patches), piebald, Irish-marked, black-and-tan, and brindle patterns (widely accepted in some regions, while other regional traditions favour solid colours and exclude merle)"
    ],

    sheddingLevel:
      "Moderate to high; sheds steadily year-round and drops heavy amounts of woolly undercoat during seasonal coat changes and the adolescent puppy-coat transition",

    droolingLevel:
      "Low; the short, neatly finished muzzle has tight lips and produces virtually no drool",

    distinctiveFeatures: [
      "Compact, short-backed square toy frame (1:1 length-to-height ratio) with lively, buoyant carriage",
      "Shoulder height of 18 to 24 cm (ideal 21 cm) for both males and females",
      "Ideal adult weight of 1.8 to 2 kg for males and 2 to 2.5 kg for females",
      "Fox-like wedge head that tapers cleanly from a slightly rounded skull to a short straight muzzle (1:2 muzzle-to-skull ratio) with a clear stop",
      "Black nose and eye rims in most colours (matching pigment allowed in chocolate, beaver, and blue) paired with a neat scissor bite",
      "Medium-sized, dark, bright almond-shaped eyes set securely in the skull",
      "Small, triangular, high-set ears held straight up and framed by the neck ruff",
      "Level back, oval ribcage reaching the elbows, straight parallel legs, and small tight-toed cat feet",
      "High-set tail that turns cleanly over the back and lies flat, covered in long spreading hair",
      "Stand-off double coat forming a lush neck ruff, feathered legs, and full hindquarter trousers"
    ]
  },

  temperament: {
    traits: [
      "Outgoing, cheerful, curious, and spirited, carrying big-dog confidence in a tiny frame",
      "Warm, affectionate, and deeply devoted to family members, enjoying both lively play and quiet lap time",
      "Clever, alert, and quick to pick up tricks, agility, rally, and nosework, though occasionally headstrong",
      "Watchful and notably vocal, quick to sound a sharp bark at knocks, doorbells, or unfamiliar movement",
      "Minimal hunting drive compared with scenting or terrier breeds, helping it stay focused on its people",
      "Often bold around much larger dogs despite its delicate 1.8 to 2.5 kg build, making close outdoor supervision essential",
      "Strongly people-oriented and unhappy when left on its own for long periods"
    ],

    scores: {
      affection: 5,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 3,
      independence: 2,
      trainability: 4,
      barking: 5,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Low to moderate; energetic and playful indoors, easily satisfied by short brisk walks, interactive games, and mental enrichment—always on a soft chest harness rather than a neck collar",

      minutesPerDay: {
        min: 30,
        max: 45
      },

      activities: [
        "Short daily walks using a well-fitted chest harness to keep pressure off the delicate windpipe",
        "Indoor fetch, trick training, and puzzle feeders for mental stimulation",
        "Small-dog sports such as agility, rally obedience, and nosework",
        "Supervised play inside a secure, predator-safe garden or yard"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Line-brush down to the skin two to three times a week—and daily during heavy seasonal shedding—using a slicker brush, pin brush, and metal comb. Pay extra attention behind the ears, under the front legs, through the chest ruff, along the rear breeches, and in the tail so the dense undercoat does not pack into mats.",

      bathing:
        "Bathe every few weeks or as needed with a gentle dog shampoo and conditioner, rinsing thoroughly and drying completely down to the skin while brushing.",

      notes: [
        "Never shave or clip the double coat short; doing so strips natural insulation and can trigger poor or halted coat regrowth.",
        "Light trimming around the paws, hocks, sanitary zones, and stray edges keeps the outline tidy.",
        "Brush teeth daily or several times a week with canine enzymatic toothpaste because tiny jaws build tartar quickly.",
        "Trim nails regularly and check the upright ears weekly for wax or irritation."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, eager, and quick to learn tricks and small-dog sports, yet vocal and sometimes stubborn, so steady, cheerful rules are essential from day one",

      tips: [
        "Apply real-dog manners from puppyhood, teaching calm greetings and a reliable quiet cue early to keep alert barking manageable.",
        "Keep sessions short, upbeat, and reward-based with tiny treats; harsh corrections frighten small dogs while leniency invites bossy habits.",
        "Fit a soft step-in or Y-shaped chest harness instead of a neck collar to protect the windpipe.",
        "Provide pet steps or ramps for tall furniture and discourage jumping from heights to protect fragile legs and knees."
      ],

      socialization:
        "Calm, positive early exposure to guests, household sounds, polite small dogs, and routine brushing builds steady confidence and reduces reactive barking."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Indoor-focused flats and houses across temperate four-season climates",
        "Cool weather is comfortable during short brisk walks thanks to the insulating double coat",
        "Hot or humid weather calls for early-morning or evening walks, air-conditioned indoor rest, and cool water because the thick coat holds heat and tiny bodies warm up fast"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded to its household, a Pomeranian can learn to settle alone for a few hours with gradual practice but does poorly with all-day isolation."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced toy-breed dog food with small, nutrient-dense kibble suited to miniature jaws.",

    feedingFrequency: {
      puppy:
        "Three to four small, measured meals a day until roughly six months old to help prevent dangerous blood-sugar drops (juvenile hypoglycemia).",
      adult:
        "Two to three small measured meals daily to keep energy steady without overloading a tiny stomach.",
      senior:
        "Two portion-controlled small meals daily supporting dental comfort, heart health, and lean joints."
    },

    guidelines:
      "Weigh portions accurately on a digital kitchen scale. On a 1.8 to 2.5 kg frame, even a couple of hundred extra grams adds serious weight strain that worsens kneecap slipping, airway collapse, and heart workload. Because some toy dogs are picky eaters, avoid rich table scraps, count every training treat inside the daily allowance, and provide fresh water at all times.",

    considerations: [
      "Watch small puppies closely for signs of low blood sugar—sudden weakness, trembling, wobbliness, or lethargy—and keep meal times consistent.",
      "Pair small-bite kibble or veterinary dental diets with regular toothbrushing to slow tartar accumulation.",
      "Switch diets gradually over five to seven days to avoid stomach upset."
    ],

    note:
      "Because adult weights sit between 1.8 and 2.5 kg, tiny portion changes matter. Work with a veterinarian to set exact daily gram amounts for each life stage."
  },

  health: {
    overview:
      "The Pomeranian is typically a long-lived toy dog with an expected lifespan of 12 to 16 years (a large UK veterinary mortality study recorded a median age at death of 12.33 years). Still, very small size carries well-documented orthopaedic, airway, heart, hormone, dental, and coat concerns. Key established priorities include medial patellar luxation (the breed's most frequent joint issue, seen roughly twelve times more often in small breeds than large ones, with genetic risk regions identified in Pomeranians), tracheal collapse (weakened, flattened windpipe rings producing a honking cough), heart conditions such as degenerative valve disease, hypothyroidism, early periodontal disease and retained baby teeth, juvenile hypoglycemia, and Alopecia X (non-inflammatory hair cycle arrest, often called 'Black Skin Disease'). Peer-reviewed studies from 2017 and 2024 linked Alopecia X in Pomeranians to downregulated Wnt and Shh hair-follicle pathways, altered local hormone metabolism, and marked hair-shaft fragility without internal illness. Overly short-muzzled dogs can also face upper-airway narrowing.",

    commonConditions: [
      "Patellar luxation — intermittent or permanent slipping of the kneecap out of its groove (usually inward in toy breeds); scientifically established as the breed's most frequent orthopaedic disorder and routinely screened before breeding",
      "Tracheal collapse — progressive weakening and flattening of windpipe cartilage rings, well documented in Pomeranians and other toy breeds, causing a dry honking cough worsened by excitement, heat, excess weight, or collar pressure",
      "Alopecia X (hair cycle arrest / 'Black Skin Disease') — a non-inflammatory cosmetic coat-loss and skin-darkening condition strongly associated with Pomeranians; peer-reviewed studies (2017 and 2024) documented reduced Wnt/Shh follicle signalling, altered local sex-hormone metabolism, and high hair-shaft fragility (trichorrhexis nodosa) without systemic disease",
      "Heart disease (myxomatous mitral valve disease and congenital patent ductus arteriosus) — acquired age-related valve wear and congenital defects screened through pre-breeding cardiac checks and senior exams",
      "Hypothyroidism and idiopathic epilepsy — underactive thyroid function (screened via autoimmune thyroiditis blood panels) and occasional inherited seizures, typically first appearing between 3 and 7 years of age",
      "Legg-Calvé-Perthes disease and hip dysplasia — reduced blood flow to the hip ball joint in young toy dogs (4 to 12 months) and developmental hip looseness, optionally screened with X-rays prior to breeding",
      "Periodontal disease, retained baby teeth, juvenile hypoglycemia, skeletal fragility, and upper-airway narrowing — crowded small jaws, low blood sugar in young puppies, fracture risk from drops or rough play, and breathing restriction in overly short-muzzled individuals"
    ],

    preventiveCare: [
      "Ask for documented pre-breeding health clearances on both parents: veterinary patellar luxation assessment, cardiac examination, specialist eye examination, and autoimmune thyroiditis panel, plus optional hip, Legg-Calvé-Perthes, and respiratory checks where used.",
      "Always use a soft chest harness instead of a neck collar to protect the windpipe, and maintain a strictly lean body weight to ease stress on knees, airways, and the heart.",
      "Brush teeth daily or several times weekly, have a veterinarian check for retained baby teeth around six months, and never shave the double coat short.",
      "Feed small puppies on a strict schedule to prevent hypoglycemia, guard against high jumps or rough play with large dogs, and schedule yearly veterinary checkups (twice yearly in senior years)."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation orthopaedic exam before breeding",
      "Basic or advanced veterinary cardiac exam before breeding",
      "Eye exam by a board-certified veterinary ophthalmologist before breeding",
      "Autoimmune thyroiditis blood panel before breeding",
      "Optional pre-breeding X-ray screening for hip dysplasia and Legg-Calvé-Perthes disease, plus respiratory grading where overly short muzzles are monitored"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly with canine enzymatic toothpaste, check puppies for retained baby teeth, and schedule routine veterinary dental cleanings.",

    earCare:
      "Check the small upright ears once a week for wax, dirt, or redness, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Line-brush the double coat down to the skin two to three times weekly to prevent compacted mats, avoid shaving the coat short, and seek veterinary dermatology advice if symmetrical trunk hair loss, brittle hair, or darkened bare skin appears."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: false,
    seniorOwners: true,
    activeOwners: false,
    apartmentLiving: true,

    idealFor: [
      "Flat and city residents looking for a tiny, lively companion with modest daily exercise needs",
      "Active seniors, singles, and couples who enjoy regular coat brushing, trick training, and close lap-dog company",
      "Households with older, gentle children who know how to hold and handle a delicate 1.8 to 2.5 kg dog safely",
      "Dedicated first-time owners ready to teach quiet manners early and walk the dog on a chest harness"
    ],

    notIdealFor: [
      "Families with toddlers or very young children who could accidentally drop or squeeze a fragile toy dog",
      "Noise-sensitive flats if alert barking is not guided and managed early",
      "Owners seeking a wash-and-wear coat without several thorough brushings each week",
      "Homes where the dog would be left alone all day or play unsupervised with boisterous large dogs"
    ]
  },

  funFacts: [
    "Queen Victoria's enthusiasm for small Pomeranians in nineteenth-century Britain sparked selective breeding that reduced the breed from sturdy northern working ancestors down to today's 1.8 to 2.5 kg toy companions.",
    "The breed is named after Pomerania, a historic Baltic coastal territory spanning parts of modern northeastern Germany and northwestern Poland.",
    "The Pomeranian is the smallest of the five German Spitz sizes, sharing direct roots with the Wolfsspitz (Keeshond), Giant, Medium, and Miniature German Spitz.",
    "Unlike most dog breeds, adult female Pomeranians have a slightly higher ideal weight range (2 to 2.5 kg) than males (1.8 to 2 kg) to support safer whelping.",
    "Because the breed's narrow windpipe is vulnerable to tracheal collapse, veterinarians and experienced owners recommend using a soft chest harness rather than a neck collar on every walk."
  ],

  faq: [
    {
      question: "What is a Pomeranian?",
      answer:
        "The Pomeranian (also called the Pom or Zwergspitz) is a tiny, square-built, fox-faced toy dog—the smallest member of the German Spitz family—known for its plush stand-off double coat, full neck ruff, plumed tail carried flat on the back, and bright, outgoing personality."
    },
    {
      question: "How tall and heavy is a Pomeranian?",
      answer:
        "Adult Pomeranians measure 18 to 24 cm at the shoulder (ideal 21 cm), with an ideal weight of 1.8 to 2 kg for males and 2 to 2.5 kg for females."
    },
    {
      question: "How long does a Pomeranian live?",
      answer:
        "Pomeranians typically live 12 to 16 years when kept at a lean weight and supported with regular dental and veterinary care."
    },
    {
      question: "Can a Pomeranian live in an apartment?",
      answer:
        "Yes. Its small size and modest daily exercise needs (30 to 45 minutes of short harness walks and indoor play) suit apartment living well, as long as owners train calm manners to manage its alert barking."
    },
    {
      question: "Are Pomeranians good with children and other pets?",
      answer:
        "They are affectionate and fun with gentle older children and often live peacefully with cats and polite small dogs. Because their tiny 1.8 to 2.5 kg frame is fragile, they are not well suited to unsupervised play with toddlers or rough larger dogs."
    },
    {
      question: "Do Pomeranians shed, and can you shave their coat?",
      answer:
        "They shed moderately all year and heavily during seasonal coat blows, so they need thorough brushing two to three times a week (daily when shedding). Do not shave a Pomeranian short, as clipping harms thermal insulation and can worsen poor coat regrowth or hair cycle arrest."
    },
    {
      question: "Are Pomeranians easy to train?",
      answer:
        "Yes. They are clever, curious, and quick to learn tricks, rally, and agility with upbeat reward-based training. Steady, consistent rules from puppyhood help curb frequent barking and occasional stubbornness."
    },
    {
      question: "What are the main health concerns for a Pomeranian?",
      answer:
        "Documented breed priorities include medial patellar luxation, tracheal collapse, Alopecia X (non-inflammatory hair cycle arrest), heart valve disease, hypothyroidism, periodontal disease and retained baby teeth, juvenile hypoglycemia in small puppies, Legg-Calvé-Perthes disease, and occasional idiopathic epilepsy."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-german-spitz-standard-97",
    "akc-pomeranian-official-standard",
    "akc-pomeranian-breed-profile",
    "akc-pomeranian-club-flier",
    "rkc-pomeranian-breed-standard",
    "rkc-pomeranian-breed-profile",
    "skk-pomeranian-profile",
    "apc-pomeranian-health-testing",
    "apc-pomeranian-health",
    "pmc-brunner-2017-pomeranian-alopecia-x",
    "pmc-brennan-2024-pomeranian-hair-fragility-hca",
    "pmc-tracheal-collapse-small-breeds-2024",
    "pmc-patellar-luxation-dogs-2018",
    "pmc-savsnet-2024-pet-longevity",
    "wikimedia-pomeranian-orange-1-canarian",
    "wikimedia-pomeranian-blackoranges",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomy: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Canis lupus familiaris verified via NatureServe Explorer / ITIS taxonomy."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Historik: German name 'Zwergspitz'."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Uses common short form 'Pom'."
        },
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Recognised variety name: Toy Spitz (Zwergspitz / Pomeranian)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Pom, Zwergspitz, Toi-Spitz."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Pom, Zwergspitz, and Toy Spitz verified via AKC, SKK, FCI Standard No. 97, and The Dog API; Dwarf Spitz and Loulou de Poméranie are established international names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Group 5 Spitz and primitive types, Section 4 European Spitz (without working trial)."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Rasgrupp: Grupp 5, Spetsar och raser av urhundstyp."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "AKC Toy Group official breed standard."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Toy Group breed standard."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Toy."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group label kept concise and free of registry/section jargon per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Country of origin: Germany."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tyskland (Germany); smallest variant of German Spitz."
        },
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "History: Breed name pays homage to Pomerania, an area now part of northern Germany and Poland."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Pomerania region (now parts of Germany and Poland)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (Germany) and historical Pomerania region verified from FCI, SKK, AKC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Smallest of the five German Spitz varieties; compact square build, double coat, plumed tail."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "General Appearance (compact short-backed active toy dog of Nordic descent, double coat, heavily plumed tail flat on back), Proportion (1:1 square), Head (foxy wedge, 1/3 to 2/3 muzzle:skull), Temperament (extrovert, vivacious)."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Smallest spitz bred down from German Spitz; Victorian Era UK arrival and Queen Victoria patronage popularizing the breed."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "1891 founding of The Pomeranian Club in England and first breed standard; agility, rally, and nosework roles."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Recognized by AKC in 1888; nearly two dozen colours, most commonly orange or red."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (compact toy spitz, double coat, Queen Victoria patronage)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Rewritten in original prose from FCI Standard No. 97, AKC Official Standard (2011), RKC Standard (2025), RKC profile, SKK, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Double coat (short dense woolly undercoat, long straight stand-off outer coat), neck ruff, plumed tail, colours."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Proportion (1:1 square), Head (wedge, foxy expression, closed slightly round non-domed skull, 1/3:2/3 muzzle:skull, free of lippiness, black nose/rims except chocolate/beaver/blue, scissor bite), Eyes (dark bright almond), Ears (small high erect), Tail (heavily plumed set high flat on back), Feet (round tight cat-like), Coat (double coat with ruff and hind skirt), Color (all colours/patterns equal)."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Confirms cat-like feet, flat tail carriage, double coat, whole colours/sables/parti-colour, and exclusion of merle."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 19 broad colour tags including Merle, Liver, and Tricolour; kept official breed-standard colour groups and regional merle exclusion note."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, head ratios, erect ears, flat plumed tail, stand-off double coat, and colour distinctions follow FCI Standard No. 97, AKC Official Standard (2011), and RKC Standard (2025)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Size — Toy Spitz / Pomeranian: 21 cm +/- 3 cm (18 to 24 cm)."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Storlek och utseende: Mankhöjd är 21 cm +/- 3 cm (18 to 24 cm)."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 6-7 inches."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: 15-18 cm (narrower range converted from AKC web profile); official FCI Standard No. 97 range (18-24 cm) retained."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published centimetres (18 to 24 cm, ideal 21 cm, from 21 cm ± 3 cm) from FCI Standard No. 97 and SKK; AKC Official Standard and RKC Breed Standard omit height."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Size: Ideal weight: dogs: 1.8-2 kgs (4-4½ lbs); bitches: 2-2.5 kgs (4½-5½ lbs)."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately publishes 3 to 7 pounds (ideal show weight 4 to 6 pounds)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 1.4-3.2 kg (unseparated range converted from AKC pounds); official Royal Kennel Club sex-specific kg figures retained."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in first-stated published unit of kilograms (males 1.8 to 2 kg, females 2 to 2.5 kg) from The Royal Kennel Club Breed Standard (April 2025)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-16 years."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "pmc-savsnet-2024-pet-longevity",
          role: "verified",
          locator: "SAVSNET UK mortality study (PMC11579424): Pomeranian median age at death 12.33 years (95% CI 12.1-12.56)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-16 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and The Dog API, corroborated by RKC and UK SAVSNET mortality data."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming More than once a week."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Skötsel: Double coat requires more frequent brushing during seasonal shedding."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Muzzle: Rather short, straight, free of lippiness."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Muzzle finishes finely and free from lippiness."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Fine, lippiness-free muzzle keeps drooling virtually absent."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Temperament: Extrovert, exhibiting great intelligence and a vivacious spirit; alert, buoyant, inquisitive, cocky, commanding."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Temperament: Extrovert, lively and intelligent."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Cheerful, lively, positive, friendly, very attached to owner, quick to bark, almost no hunting drive, dislikes long periods alone."
        },
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "Gregarious family companion, playful yet loves curling in lap, territorial watchdog alert, strong desire to please yet can be stubborn."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Alert, intelligent, playful, confident, outgoing."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "Inquisitive, lively, bold, affectionate, vigilant watchdog, vocal barking, trainable."
        },
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Very attached to owner, quick to bark, cautious around rough children and big dogs."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented owner devotion, high vocal barking, bold toy confidence, and gentle-handling cautions around toddlers and large dogs."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Regular brushing (more often when shedding), agility/rally/nosework enrichment, gentle supervision around large dogs and small children."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes daily baseline exercise, flat/apartment suitability, grooming more than once a week."
        }
      ],
      verifiedOn: null,
      note:
        "General toy-spitz care combining modest daily harness walks and trick training with thorough double-coat line-brushing (never shaving) and daily dental care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 30 minutes per day."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Active yet easily exercised with indoor play and short walks, content in city and suburbs."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes per day baseline walk guidance."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (30 to 45 minutes) combining short harness walks with lively indoor play."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Flat/Apartment; Town or country: Either."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Content in both city and suburbs."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden; Town or country: Either."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Nordic spitz descent and dense insulating double coat."
        }
      ],
      verifiedOn: null,
      note: "General indoor-companion climate guidance inferred from dense woolly double coat and tiny body mass."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Om du funderar på pomeranian: Den vill inte vara ensam längre stunder då den är mycket bunden till sin ägare."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Notes hypoglycemia risk in young Pomeranians."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Notes some Toy breeds can be finicky eaters."
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "Weight control is essential to reduce undue stress on stifle joints in patellar luxation."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Toy-breed feeding guidance grounded in documented juvenile hypoglycemia risk, finicky appetite traits, and strict weight control for knee and airway wellness."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "cited",
          locator: "Frequent puppy meals to guard against juvenile hypoglycemia."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed life-stage feeding schedule emphasizing frequent small puppy meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Common health concerns: Luxating patellas (most common), hypothyroidism, collapsing trachea, heart issues, juvenile hypoglycemia, Alopecia X ('Black Skin Disease'), idiopathic epilepsy (3-7 yr), eyes, Legg-Calvé-Perthes (4-12 mo), and hip dysplasia."
        },
        {
          id: "apc-pomeranian-health-testing",
          role: "verified",
          locator: "CHIC requirements: Cardiac Exam (required), Patellar Luxation (required), Health Elective ACVO Eye Exam or Autoimmune Thyroiditis (required), plus optional Hip and Legg-Calvé-Perthes."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Notes patellar luxation, hormonal coat loss, BSI coat-quality attention, and RFG-S respiratory/BOAS screening programme."
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "PLoS One 2017 (PMC5655477): Alopecia X hair cycle arrest transcriptome showing Wnt/Shh downregulation and altered sex-hormone metabolism (CYP1A1, CYP1B1, HSD17B14), without systemic illness."
        },
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "verified",
          locator: "Vet Dermatol 2024 (PMC11696478): Elevated hair-shaft fragility (trichorrhexis nodosa) in alopecic HCA Pomeranians."
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "verified",
          locator: "PMC11349713 (2024): Tracheal collapse predominantly affects toy/small breeds including Pomeranians (25 of 110 cases)."
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "PMC6055913 (2018): 12x higher medial patellar luxation incidence in small breeds vs. large breeds; chromosomal risk regions identified in Pomeranians."
        },
        {
          id: "pmc-savsnet-2024-pet-longevity",
          role: "verified",
          locator: "PMC11579424: Median age at death of 12.33 years in UK Pomeranians."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes APC/OFA CHIC, RKC, SKK, and five peer-reviewed veterinary publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Patellar luxation, collapsing trachea, hypothyroidism, heart disease, Alopecia X, idiopathic epilepsy, hypoglycemia, Legg-Calvé-Perthes, hip dysplasia, eyes."
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "Alopecia X Wnt/Shh and sex-hormone pathway deregulation."
        },
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "verified",
          locator: "Trichorrhexis nodosa hair fragility in HCA Pomeranians."
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "verified",
          locator: "Tracheal collapse predisposition in Pomeranians."
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "Medial patellar luxation genomic risk in Pomeranians."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "BOAS respiratory monitoring in overly short-muzzled individuals."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Distinguishes peer-reviewed breed-associated disorders (patellar luxation, tracheal collapse, Alopecia X) and screened cardiac/endocrine/ocular conditions from general toy-breed dental and fracture precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "apc-pomeranian-health-testing",
          role: "cited",
          locator: "Pre-breeding patella, cardiac, eye, thyroid, and optional hip/Legg-Calvé-Perthes clearances."
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "cited",
          locator: "Weight control and airway protection (chest harness instead of neck collar)."
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Pomeranians."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health-testing",
          role: "verified",
          locator: "CHIC requirements: Cardiac Evaluation (required), Patellar Luxation (required), Health Elective ACVO Eye Exam or Autoimmune Thyroiditis (required), plus optional Hip Dysplasia and Legg-Calvé-Perthes radiographs."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Best Practice test: BVA/KC/ISDS Eye Scheme."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Nordic RFG-S respiratory/BOAS health programme."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes APC/OFA CHIC, Royal Kennel Club, and SKK screening protocols without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed daily dental hygiene and retained-deciduous-tooth guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Small, high-mounted erect ears."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "cited",
          locator: "Hair-shaft fragility and hair cycle arrest (Alopecia X) dermatological awareness."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, and non-shaving coat-preservation guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Flat/apartment suitability, up to 30 min daily exercise, grooming more than once a week."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "Best for families with children old enough to distinguish a toy dog from a toy; easily trained."
        },
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Careful around small children and larger dogs; dislikes long stretches alone; vocal barker."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing apartment adaptability, low exercise footprint, and trainability against skeletal fragility around toddlers, frequent barking, and regular coat brushing."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "Pomerania regional origin, larger Nordic herding/sledding ancestors, and Queen Victoria's miniaturization and popularization."
        },
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Smallest of the five German Spitz size variants."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "British ideal weight heavier for bitches (2-2.5 kg) than for dogs (1.8-2 kg)."
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "cited",
          locator: "Tracheal collapse predisposition motivating chest-harness walks."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, taxonomic, weight-range, and welfare facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-german-spitz-standard-97",
          role: "verified",
          locator: "Height (18-24 cm, ideal 21 cm) and smallest German Spitz variety."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Height (18-24 cm, ideal 21 cm), careful handling with small children and large dogs, vocal barking."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Ideal weight (1.8-2 kg males / 2-2.5 kg females)."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Lifespan (12-16 years), city/apartment suitability, easy training."
        },
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Patellar luxation, collapsing trachea, Alopecia X, heart, hypothyroidism, hypoglycemia, Legg-Calvé-Perthes, epilepsy."
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "Alopecia X hair cycle arrest research."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 97, AKC Official Standard, RKC Standard, SKK, APC, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
