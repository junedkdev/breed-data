import type { Breed } from "../schema/breed.types";

export const japanese_terrier: Breed = {
  slug: "japanese-terrier",
  name: "Japanese Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Nihon Teria",
    "Nippon Terrier",
    "Oyuki Terrier",
    "Mikado Terrier",
    "Kobe Terrier",
    "Terrier Japonais",
    "Japanischer Terrier",
    "日本テリア"
  ],

  group: "Terriers — Small-sized Terriers",

  origin: {
    country: "Japan",
    region: "Nagasaki, Kobe, and Yokohama"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Japanese_Terrier_22.04.2012_2pl.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Japanese_Terrier_22.04.2012_2pl.jpg",
      title: "Japanese Terrier 22.04.2012 2pl.jpg",
      description:
        "An adult Japanese Terrier outdoors in Poland, showing its tidy square build, ultra-short sleek white coat with black patches, tricolour head, dark oval eyes, and high-set V-shaped forward-dropping ears.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2012-04-22",
      uploadedOn: "2012-05-07",
      width: 2012,
      height: 2016,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Japanese_Terrier_22.04.2012_2pl.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Nihon_teria_aka_Japanese_Terrier.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Nihon_teria_aka_Japanese_Terrier.JPG",
      title: "Nihon teria aka Japanese Terrier.JPG",
      description:
        "An adult female Japanese Terrier showing her crisp black-and-tan-marked head, slender straight legs, neatly tucked belly, and glossy white body coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2013-12-14",
      uploadedOn: "2014-04-16",
      width: 530,
      height: 483,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Nihon_teria_aka_Japanese_Terrier.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A rare, sleek, compact companion terrier—the only terrier native to Japan—instantly set apart by its velvety 2 mm glossy coat, square frame, tricolour head over a white marked body, and devoted household loyalty.",

    description:
      "The Japanese Terrier (Nihon Teria) is a smart, crisp-outlined small companion terrier that blends nimble lightness with unmistakable lapdog polish. Built on an exact 1:1 square frame with slender straight legs, a deep narrow chest, and a clean tuck-up, it has a flat, moderately narrow skull matched in length by a straight muzzle, black nose, lean cheeks, tight thin lips, dark oval eyes, and small, thin V-shaped ears set high to drop forward or fold outward from the sides of the head. Its defining feature is an extraordinarily short, dense, shiny coat—roughly 2 mm long across the body—displaying a black, tan, and white tricolour head above a mostly white body accented with black spots or black or tan markings. Unlike rugged earth-going hunting terriers, the Japanese Terrier was prized mainly as an indoor city lapdog and keen household watchdog: lively, cheerful, bright, and deeply devoted to its chosen owner, yet politely cautious around strangers.",

    history:
      "The only terrier breed originating in Japan, the Japanese Terrier grew out of seventeenth-century Edo-period trade, when Dutch vessels brought Smooth Fox Terriers to the port of Nagasaki. Crossed with small pointers or compact local Japanese dogs at a time when most native breeds were medium or large, these nimble little dogs became popular city lapdogs in cosmopolitan ports such as Kobe and Yokohama, picking up local nicknames like 'Kobe Terrier,' 'Oyuki Terrier,' and 'Mikado Terrier.' Around 1916 in the Nada area of Hyogo, a foundation dog named Kuro-Go was bred with Kobe Terriers to shape the sleek modern look; deliberate breeding centred around Osaka from roughly 1920 fixed the breed's type by 1930. World War II and a later wave of popular Western toy breeds brought the Japanese Terrier dangerously close to disappearing twice—in the 1940s and again by the 1980s. International recognition arrived in April 1964, with further overseas recognition following in 2008 and 2020. It remains very rare worldwide, with only several dozen puppies typically born and recorded in Japan each year.",

    originalPurpose:
      "Prized primarily as an affectionate city lapdog and alert small household watchdog in Japanese port towns, alongside occasional light vermin control.",

    currentRoles: [
      "Affectionate, devoted indoor companion and lapdog",
      "Alert, sharp-eared household watchdog",
      "Rare heritage companion and occasional rally or small-dog agility partner"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 30,
        max: 33
      },
      female: {
        min: 30,
        max: 33
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 10,
        max: 12
      },
      female: {
        min: 10,
        max: 12
      }
    },

    lifespanYears: {
      min: 13,
      max: 15
    },

    coatType:
      "Ultra-short, smooth, dense, glossy coat measuring about 2 mm across the body, giving very little natural insulation against cold weather. Long hair is disqualified.",

    coatLength: "Short",

    coatColors: [
      "Tricolour head (black, tan, and white) paired with a mostly white body showing black spots, black markings, or tan markings",
      "Solid or bicolour patterns lacking the signature tricolour head are faulted"
    ],

    sheddingLevel:
      "Moderate; the ultra-short 2 mm smooth coat drops fine short hairs steadily through the year.",

    droolingLevel:
      "Low; tight thin lips, lean cheeks, and a clean neck without dewlap keep drooling minimal.",

    distinctiveFeatures: [
      "Small, tidy square terrier with a 1:1 height-to-body-length proportion and light, lively movement",
      "Height at the withers of roughly 30 to 33 cm for both males and females",
      "Adult weight typically 10 to 12 lb",
      "Ultra-short, dense, glossy coat measuring about 2 mm across the body",
      "Signature tricolour head (black, tan, and white) above a white body marked with black spots or black or tan patches",
      "Equal 1:1 skull-to-muzzle length with a flat moderately narrow skull, slight stop, straight nasal bridge, black nose, lean cheeks, thin tight lips, and strong white teeth closing in a scissor bite",
      "Medium-sized, dark oval eyes with a bright, attentive expression",
      "High-set, moderately small, thin V-shaped ears dropping forward—or folded and standing outward from the skull",
      "Strong, medium-length dewlap-free neck flowing into slightly sloping shoulders, clear withers, short firm back, gently arched loin, deep narrow chest, and well-tucked underline",
      "Moderately thin tail carried moderately high in motion—traditionally docked in its homeland, or left natural with a slight curve tapering to the tip where docking is restricted",
      "Straight fine-boned front legs, long thighs, moderately angled hind legs, and tight feet with elastic pads and hard, preferably dark nails"
    ]
  },

  temperament: {
    traits: [
      "Quick, cheerful, lively, bright, and keenly attentive indoors and out",
      "Deeply loving and loyal, often forming an especially close 'one-person' or tight family bond",
      "Naturally selective and mildly reserved with unfamiliar people without fearful shyness",
      "Sharp-eared household sentinel that quickly announces visitors or strange sounds, barking mainly to alert",
      "Independent, inquisitive, and a little self-willed in classic terrier style while staying tuned to its owner's mood",
      "Usually gets along well with respectful children and other dogs under supervision, though small-prey chasing instincts can surface"
    ],

    scores: {
      affection: 5,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 3,
      independence: 4,
      trainability: 3,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; an agile, cheerful little terrier that stays happy and fit with two brisk daily walks or fenced-yard play sessions before curling up next to its owner.",

      minutesPerDay: {
        min: 30,
        max: 45
      },

      activities: [
        "Two brisk daily leashed walks (with a warm sweater in chilly weather)",
        "Supervised play and short sprints inside a securely fenced yard",
        "Indoor fetch, trick training, and simple puzzle enrichment",
        "Light dog sports such as rally, obedience, or small-dog agility"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Very easy-care 2 mm glossy coat; wipe or brush weekly with a soft bristle brush, hound glove, or damp cloth to remove loose short hairs and keep the coat shining.",

      bathing:
        "Bathe only occasionally when visibly dirty using mild dog shampoo, drying thoroughly right away so this ultra-short-coated dog does not get chilled.",

      notes: [
        "Clip the hard dark nails often to keep them short, as long nails quickly cause soreness on small tight feet.",
        "Brush teeth daily—or at least several times a week—with canine enzymatic toothpaste to stay ahead of small-breed tartar.",
        "Check the high-set thin V-shaped ears weekly for wax, dirt, or allergy-related redness.",
        "Dress the dog in a fitted sweater or jacket during cold weather, and protect pale white skin areas from harsh midday sun."
      ]
    },

    training: {
      difficulty:
        "Moderate; sharp, alert, and quick to pick up cues, yet independent enough to need upbeat, patient consistency rather than stiff repetition.",

      tips: [
        "Keep sessions short, lively, and reward-based with tiny soft treats and warm praise; harsh corrections can trigger wariness or stubbornness.",
        "Teach polite guest greetings and a calm 'quiet' cue early to balance its keen watchdog alertness.",
        "Use a secure leash in unfenced spaces, since terrier curiosity and agility can draw it quickly toward scents or small animals.",
        "Introduce puppies gently to nail clipping, toothbrushing, and wearing cosy winter sweaters."
      ],

      socialization:
        "Early, unhurried, positive exposure to visitors, gentle children, friendly dogs, and everyday city noises keeps its natural stranger reserve poised and confident rather than nervous."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Mild, temperate, and warm indoor-focused climates—well suited to city apartments and houses",
        "Bright, hot climates call for shade and sun protection over white skin areas under the thin 2 mm coat",
        "Cold winter climates require a warm dog sweater or coat outdoors, since the 2 mm coat provides almost no natural cold insulation"
      ],

      aloneTimeTolerance:
        "Low to moderate; bred for close indoor companionship, this dog prefers staying near its family and can become anxious or vocal if left alone for long workdays."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-breed dog food suited to active small companions.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age to keep blood sugar steady and support healthy growth.",
      adult:
        "Two measured meals daily on a steady schedule to fuel lively energy without weight gain.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism, dental comfort, and joint health."
    },

    guidelines:
      "Measure every portion carefully with a scale or measuring cup—on a slender 10 to 12 lb frame, even one extra pound adds noticeable strain to the kneecaps and heart. Count training treats within the daily calorie allowance, skip fatty table scraps, and keep fresh water available at all times.",

    considerations: [
      "Pick small-breed kibble sized comfortably for narrow terrier jaws.",
      "Watch for itchy skin or digestive sensitivity, as mild-to-moderate food allergies are occasionally reported by owners; work with a veterinarian if a diet trial is needed.",
      "Switch foods gradually over five to seven days to prevent stomach upset."
    ],

    note:
      "Daily calorie needs depend on age, metabolism, and activity level. Ask a veterinarian to set exact portions."
  },

  health: {
    overview:
      "Because the Japanese Terrier is extremely rare worldwide—with only several dozen puppies recorded each year in Japan and very small numbers in Europe and North America—no large-scale peer-reviewed epidemiological studies or breed-specific genetic mutations have been published to date, and national breed records note that populations are too small for broad statistical health assessment. Owner reports and small-breed veterinary care point to a generally hardy, long-lived companion (13 to 15 years), with occasional reports of mild-to-moderate food or environmental allergies, umbilical hernias, cataracts, and small-breed patellar luxation, alongside dental tartar risk and winter cold sensitivity from its 2 mm coat.",

    commonConditions: [
      "Food and environmental allergies — mild-to-moderate allergic sensitivities noted in owner reports, managed with veterinary diet trials and skin care",
      "Patellar luxation — occasional slipping of the kneecap out of its groove, a common small-breed joint concern recommended for pre-breeding clinical screening",
      "Hereditary eye concerns (cataracts and progressive retinal atrophy / PRA) — cataracts appear in owner reports, and periodic specialist eye exams plus PRA screening are advised for breeding dogs",
      "Umbilical hernia — small congenital abdominal-wall openings noted in owner reports and checked by veterinarians during puppy exams",
      "Small-breed periodontal disease and cold sensitivity — quick tartar buildup on compact jaws and rapid chilling in winter weather due to the 2 mm coat",
      "Small-population genetic-diversity risk — after multiple twentieth-century bottlenecks and tiny global numbers, thoughtful multi-generation pedigree planning is essential to maintain breed vitality"
    ],

    preventiveCare: [
      "Request documented parental health checks from breeders, including specialist veterinary ophthalmologist eye exams, clinical patellar luxation evaluations, PRA screening, and multi-generation pedigree diversity information.",
      "Brush teeth daily (or several times a week) with canine enzymatic toothpaste and schedule regular veterinary dental cleanings.",
      "Keep the dog trim to protect small kneecaps and joints.",
      "Use a warm sweater on chilly walks and maintain annual veterinary wellness visits, vaccinations, and parasite prevention."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation evaluation before breeding",
      "Eye examination by a board-certified veterinary ophthalmologist",
      "Progressive retinal atrophy (PRA) screening for breeding stock",
      "Optional baseline hip and elbow radiographs plus careful multi-generation pedigree review to protect genetic diversity"
    ],

    dentalCare:
      "Brush teeth daily if possible (or several times weekly) with canine enzymatic toothpaste and book regular veterinary dental checks to keep the strong white scissor bite and gums healthy.",

    earCare:
      "Inspect the high-set, thin V-shaped ears every week for wax, dust, or allergy-related redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Check the thin skin under the 2 mm coat regularly for allergic redness, dry flakes, tiny scratches, winter chapping, or sunburn on exposed white areas."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Apartment or house dwellers looking for a rare, tidy, compact lapdog with moderate exercise needs and effortless coat care",
      "Singles, couples, active seniors, and calm families with respectful children who want an affectionate, loyal 'one-person' companion and alert watchdog",
      "Dedicated first-time owners ready for gentle consistent training, winter sweaters, and regular dental care",
      "Heritage-breed fans interested in supporting one of Japan's rarest native dogs"
    ],

    notIdealFor: [
      "Outdoor-only or cold-kennel living—this 2 mm-coated lapdog belongs indoors and needs warm clothing in cold weather",
      "Noisy homes with unsupervised roughhousing toddlers or loose pet rodents",
      "Households that leave a closely bonded companion alone all day",
      "People expecting an indiscriminately outgoing dog that leaps into every stranger's lap right away"
    ]
  },

  funFacts: [
    "The Japanese Terrier is the only terrier breed developed in Japan, tracing back to seventeenth-century Smooth Fox Terriers brought by Dutch ships to Nagasaki and blended with small local dogs.",
    "Its sleek, velvety coat measures only about 2 mm across the body—one of the shortest coats of any dog breed—so it often wears a cosy sweater on cold walks.",
    "Before the name 'Japanese Terrier' became established around 1930, port-city residents in Kobe and Yokohama fondly called these little lapdogs 'Oyuki Terriers,' 'Mikado Terriers,' and 'Kobe Terriers.'",
    "World War II and a later boom in Western toy breeds pushed the Japanese Terrier close to extinction twice, and it remains so rare today that only about 50 to 80 puppies are typically registered in Japan each year.",
    "Unlike rugged earthworking terriers bred to chase foxes and badgers underground, the Japanese Terrier is classified as a toy/companion dog, cherished for centuries as an indoor lapdog and keen household sentinel."
  ],

  faq: [
    {
      question: "What is a Japanese Terrier?",
      answer:
        "The Japanese Terrier (Nihon Teria) is a rare, sleek, compact companion terrier—the only terrier breed native to Japan—known for its velvety 2 mm glossy coat, tricolour head, white marked body, and devoted lapdog character."
    },
    {
      question: "How tall and heavy is a Japanese Terrier?",
      answer:
        "Both adult males and females stand about 30 to 33 cm at the withers and typically weigh 10 to 12 lb."
    },
    {
      question: "How long does a Japanese Terrier live?",
      answer:
        "With balanced nutrition, steady dental care, and regular veterinary check-ups, the Japanese Terrier typically lives 13 to 15 years."
    },
    {
      question: "Can a Japanese Terrier live in an apartment?",
      answer:
        "Yes. Its compact 30 to 33 cm square size, moderate daily exercise needs (30 to 45 minutes), and indoor lapdog temperament suit apartment life well, as long as it gets daily walks and gentle training to manage alert barking."
    },
    {
      question: "How much grooming does a Japanese Terrier need, and does it get cold easily?",
      answer:
        "Coat care is minimal—weekly wiping or soft brushing keeps the 2 mm coat gleaming, alongside regular nail trims and daily toothbrushing. Because its hair is so short, it chills quickly in winter and benefits from a warm sweater or jacket outdoors."
    },
    {
      question: "Are Japanese Terriers good with children and other pets?",
      answer:
        "They usually get along well with respectful children and other dogs under supervision, though rough play does not suit their slender 10 to 12 lb frame and early socialization helps keep their natural stranger reserve relaxed."
    },
    {
      question: "Are Japanese Terriers easy to train?",
      answer:
        "They are smart, alert, and quick learners in short, upbeat, reward-based sessions, though they have an independent terrier streak and can grow wary under harsh corrections."
    },
    {
      question: "What are the main health concerns in Japanese Terriers?",
      answer:
        "Very small global numbers prevent large epidemiological studies, though the breed is generally considered hardy. Owner reports and small-breed care highlight mild-to-moderate allergies, cataracts, umbilical hernias, patellar luxation, PRA screening, dental tartar, and winter cold sensitivity."
    }
  ],

  references: [
    "fci-japanese-terrier-official-standard",
    "fci-japanese-terrier-nomenclature",
    "jkc-japanese-terrier-breed-standard",
    "akc-japanese-terrier-breed-profile",
    "jtca-japanese-terrier-health",
    "jtca-japanese-terrier-history",
    "skk-nihon-teria-profile",
    "scc-terrier-japonais-profile",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-japanese-terrier-22-04-2012-2pl-pleple2000",
    "wikimedia-nihon-teria-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon record: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Standard domestic dog taxonomic classification verified via NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: NIHON TERIA, JAPANESE TERRIER, TERRIER JAPONAIS, JAPANISCHER TERRIER"
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "Japanese title 日本テリア and historic names 'Oyuki Terrier' (お雪テリア) and 'Mikado Terrier' (ミカド・テリア)"
        },
        {
          id: "jtca-japanese-terrier-history",
          role: "verified",
          locator: "Documents historic regional name 'Kobe Terrier'"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Nippon Terrier"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Nomenclature No. 259, JKC, JTCA, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers. Section 2 Small sized Terriers. Without working trial."
        },
        {
          id: "fci-japanese-terrier-nomenclature",
          role: "verified",
          locator: "Group 3 - Terriers; Section: Small sized Terriers"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Terrier"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group label omits registry names, section numbers, and working-trial phrasing per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Japan; BRIEF HISTORICAL SUMMARY: Nagasaki (17th-century Dutch Smooth Fox Terrier imports), Kobe, and Yokohama"
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "Origin: Japan; Nagasaki, Kobe, and Yokohama port-city heritage"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Japan"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (Japan) and historic port cities (Nagasaki, Kobe, and Yokohama) verified directly from FCI Standard No. 259 and JKC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION (Toy Dog / Chien de compagnie), BRIEF HISTORICAL SUMMARY (17th-century Dutch Smooth Fox Terrier imports to Nagasaki crossed with small pointers/native dogs, Kobe & Yokohama lapdogs, ~1920 planned breeding, ~1930 type fixed), GENERAL APPEARANCE (approx. 2 mm coat)"
        },
        {
          id: "fci-japanese-terrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1964-04-01"
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "Oyuki Terrier / Mikado Terrier lapdog heritage in Kobe and Yokohama"
        },
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Only terrier breed originating in Japan; WWII and ~1948 near-extinction bottlenecks; October 2020 AKC FSS acceptance"
        },
        {
          id: "jtca-japanese-terrier-history",
          role: "verified",
          locator: "1916 Nada/Hyogo foundation dog Kuro-Go, Osaka close breeding, 1980s near-extinction, UKC (2008), ~50-80 annual registrations in Japan"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 259, FCI Nomenclature No. 259, JKC, AKC, JTCA, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (1:1 height:body length; 1:1 skull:nasal bridge), HEAD (flat narrow skull, subtle stop, black nose, thin tight lips, lean cheeks, scissor bite), EYES (dark oval), EARS (high-set V-shaped forward drop or folded outward), NECK (dewlap-free), BODY, TAIL (traditionally docked in origin country; natural tail slightly curved), LIMBS, MOVEMENT (light and agile), COAT (short smooth dense glossy ~2 mm; long coat disqualified), COLOUR (tricolour head, white body with black spots/black or tan markings; bicolour faulted), SIZE"
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "Confirms ~2 mm coat length, tricolour head, white body with markings, and 30–33 cm height"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Proportions, ~2 mm glossy coat, tricolour-head colour pattern, ear carriage options, and disqualifications follow FCI Standard No. 259 (2016) and JKC. The Dog API's generic 17-colour species list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers for both males and females: approximately 30 to 33 cm."
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "体高 牡牝とも約30～33cm (both males and females approx. 30 to 33 cm)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: 30-33 cm"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Kept verbatim in published centimetres (30–33 cm for both sexes) from country-of-origin JKC, FCI Standard No. 259, and The Dog API. (AKC separately publishes 10–13 inches)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "AKC breed record: Weight 10-12 lbs."
        },
        {
          id: "scc-terrier-japonais-profile",
          role: "cited",
          locator: "SCC lists weight as unspecified (NP), mirroring FCI Standard No. 259."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 2.5-4 kg"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 259, JKC, and SCC omit weight; stored verbatim in published pounds (10–12 lb) from AKC. The Dog API separately lists a lighter metric range of 2.5–4 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "AKC breed record: Life Expectancy 13-15 years."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 12-15 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Kept verbatim from AKC (13–15 years); The Dog API lists 12–15 years. FCI Standard No. 259 and JKC omit lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "AKC breed traits: Shedding: Moderate; minimal grooming care."
        },
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "COAT: Very short (~2 mm), smooth, dense, and glossy."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "Lips: Thin and tight; Cheeks: Lean, not full; NECK: Without dewlap."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Thin tight lips, lean cheeks, and a dewlap-free neck keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Swift and lively in temperament; lively and cheerful character."
        },
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Reserved, independent, curious; highly intelligent one-person dog often reserved with strangers; keen alert watchdog warning of strangers; good with respectful children and other dogs under supervision."
        },
        {
          id: "skk-nihon-teria-profile",
          role: "verified",
          locator: "Lively, springy, positive, attentive, enjoys staying close to family members."
        },
        {
          id: "scc-terrier-japonais-profile",
          role: "verified",
          locator: "Lively, vigilant, joyful, and very affectionate pleasant companion."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Lively, alert, intelligent, playful, affectionate"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Reserved with strangers, independent/self-willed trainability, alert watchdog barking, moderate exercise, supervision with children and dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented affectionate family devotion, stranger reserve, self-willed terrier curiosity, and moderate energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Minimal smooth-coat care, frequent nail trims, daily/frequent toothbrushing, moderate exercise (walks + fenced yard), couch companionship"
        },
        {
          id: "skk-nihon-teria-profile",
          role: "cited",
          locator: "Very easy-care short glossy coat; warming coat or sweater may be needed in cold weather"
        }
      ],
      verifiedOn: null,
      note:
        "General small companion-terrier care combining moderate daily exercise and warm winter apparel with minimal coat care and diligent dental hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Exercise: Moderate exercise needs—a couple of good walks or daily fenced-yard sessions while happily curling up on the couch next to its owner."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Moderate exercise (a couple of good daily walks or fenced-yard sessions)"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (30 to 45 minutes) suited to a compact, moderate-energy companion terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Adaptable to most living conditions (noting a fenced yard is a bonus) and happy curling indoors beside its owner."
        },
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION: Toy Dog / Companion dog; historically kept as urban lapdogs in Kobe and Yokohama."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Does very well with a securely fenced yard for daily play sessions."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-nihon-teria-profile",
          role: "verified",
          locator: "Pälsen är kort. Ett värmande täcke eller tröja kan behövas vid kall väderlek (warming coat or sweater may be needed in cold weather)."
        },
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "Ultra-short ~2 mm single-style coat."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-nihon-teria-profile",
          role: "cited",
          locator: "Enjoys staying close to family members as a pronounced companion dog"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Nutrition: Limit treats to prevent obesity, verify safe human foods, and provide fresh water continuously."
        }
      ],
      verifiedOn: null,
      note:
        "General small-breed veterinary nutrition guidance emphasizing lean body weight and awareness of occasional owner-reported food allergies."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General small-breed canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "jtca-japanese-terrier-health",
          role: "verified",
          locator: "Owner-reported health concerns include minor to moderate food/environmental allergies, umbilical hernia, and cataracts, plus general small-breed patellar luxation; recommends PRA, OFA CAER eye, and OFA Patellar Luxation testing (with additional hip/elbow testing)."
        },
        {
          id: "skk-nihon-teria-profile",
          role: "verified",
          locator: "Hälsa: Very few individuals prevent reliable national breed-wide health assessment."
        },
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Regular veterinary check-ups, dental brushing, parasite control, and no formal AKC CHIC panel yet established."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes parent-club owner reports, SKK rarity caveats, and AKC preventive guidance without overclaiming unverified disease prevalence or naming clubs/registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "jtca-japanese-terrier-health",
          role: "verified",
          locator: "Owner-reported allergies (food/environmental), umbilical hernia, cataracts, and general small-breed luxating patella plus PRA screening"
        },
        {
          id: "skk-nihon-teria-profile",
          role: "verified",
          locator: "Cold sensitivity due to ultra-short coat and rarity limitation on population-wide health data"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Distinguishes owner-reported concerns and recommended screenings from general small-breed dental, cold-weather, and small-population genetic-diversity precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "jtca-japanese-terrier-health",
          role: "cited",
          locator: "Pre-breeding CAER eye, patellar luxation, and PRA screening"
        },
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Frequent dental brushing, nail trims, routine check-ups, and parasite control"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Japanese Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "jtca-japanese-terrier-health",
          role: "verified",
          locator: "JTCA Recommended Testing: Progressive Retinal Atrophy (PRA), OFA CAER eye exam, and OFA Patellar Luxation; Additional Testings: OFA Elbows and OFA Hips."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes Japanese Terrier Club of America recommended and elective screenings without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed daily if possible using dog toothpaste."
        },
        {
          id: "fci-japanese-terrier-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Strong white teeth meeting in a scissor bite."
        }
      ],
      verifiedOn: null,
      note: "General small-breed home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "cited",
          locator: "EARS: Set high, moderately small, thin, V-shaped, dropping forward or folded outward."
        }
      ],
      verifiedOn: null,
      note: "Routine ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "cited",
          locator: "Ultra-short (~2 mm) smooth glossy coat."
        },
        {
          id: "jtca-japanese-terrier-health",
          role: "cited",
          locator: "Owner-reported minor to moderate food/environmental allergies."
        }
      ],
      verifiedOn: null,
      note: "General skin, allergy, cold, and sun-protection guidelines for an ultra-short-coated breed."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "cited",
          locator: "Adaptable moderate-exercise companion, minimal grooming, reserved with strangers, supervision with children and other dogs"
        },
        {
          id: "skk-nihon-teria-profile",
          role: "cited",
          locator: "Pronounced indoor companion dog needing cold-weather sweater protection"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact apartment adaptability and easy coat care against cold sensitivity, stranger reserve, and desire for close human company."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Only terrier breed originating in Japan; WWII and ~1948 near-extinction bottlenecks"
        },
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "Approx. 2 mm ultra-short glossy coat; classified as toy/companion dog; 17th-century Nagasaki Dutch Smooth Fox Terrier origins"
        },
        {
          id: "jkc-japanese-terrier-breed-standard",
          role: "verified",
          locator: "Historic port-city nicknames Oyuki Terrier and Mikado Terrier"
        },
        {
          id: "jtca-japanese-terrier-history",
          role: "verified",
          locator: "Kobe Terrier name and ~50-80 annual registrations in Japan"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical, anatomical, demographic, and cultural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-japanese-terrier-official-standard",
          role: "verified",
          locator: "Origin (Japan), height (30-33 cm), ~2 mm coat, tricolour head over white body"
        },
        {
          id: "akc-japanese-terrier-breed-profile",
          role: "verified",
          locator: "Weight (10-12 lb), lifespan (13-15 years), moderate exercise, apartment adaptability, dental/nail care, supervision with children and dogs"
        },
        {
          id: "skk-nihon-teria-profile",
          role: "verified",
          locator: "Winter sweater/coat need and minimal grooming"
        },
        {
          id: "jtca-japanese-terrier-health",
          role: "verified",
          locator: "Owner-reported allergies, cataracts, umbilical hernia, patellar luxation, and PRA screening"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 259, JKC, AKC, JTCA, and SKK records without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
