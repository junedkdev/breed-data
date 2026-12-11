import type { Breed } from "../schema/breed.types";

export const karelian_bear_dog: Breed = {
  slug: "karelian-bear-dog",
  name: "Karelian Bear Dog",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Karjalankarhukoira",
    "Karelsk björnhund",
    "Chien d'ours de Carélie",
    "Karelischer Bärenhund",
    "Perro de osos de Carelia",
    "KBD"
  ],

  group:
    "Spitz and Primitive Types — Nordic Hunting Dogs (also grouped as Working Dogs)",

  origin: {
    country: "Finland",
    region: "Karelia"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Karjalankarhukoira,_Karelian_Bear_Dog_looking_at_camera.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Karjalankarhukoira,_Karelian_Bear_Dog_looking_at_camera.jpg",
      title: "Karjalankarhukoira, Karelian Bear Dog looking at camera.jpg",
      description:
        "An adult male Karelian Bear Dog sitting on grass, showing its sharp black-and-white markings, broad wedge-shaped head, erect medium ears, and keen dark brown eyes.",
      creator: "Uusijani",
      uploader: "Uusijani",
      capturedOn: "2010-09-17",
      uploadedOn: "2010-09-20",
      width: 3888,
      height: 2592,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by Uusijani, Wikimedia Commons, CC0 1.0 Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Karjalankarhukoira,_Karelian_Bear_Dog_looking_at_camera.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Karjalankarhukoira,_Karelian_Bear_Dog_standing_profile.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Karjalankarhukoira,_Karelian_Bear_Dog_standing_profile.jpg",
      title: "Karjalankarhukoira, Karelian Bear Dog standing profile.jpg",
      description:
        "An outdoor front-side view of a standing male Karelian Bear Dog, showing its sturdy chest, thick weather-resistant double coat, crisp white chest and leg trim, and upright stance.",
      creator: "Uusijani",
      uploader: "Uusijani",
      capturedOn: "2010-09-17",
      uploadedOn: "2010-09-20",
      width: 2444,
      height: 3667,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by Uusijani, Wikimedia Commons, CC0 1.0 Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Karjalankarhukoira,_Karelian_Bear_Dog_standing_profile.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A bold, heavy-boned, and self-reliant medium Finnish hunting spitz in crisp black and white, renowned for holding moose and brown bears at bay by barking and valued worldwide as a non-lethal wildlife-conflict partner.",

    description:
      "The Karelian Bear Dog—called the Karjalankarhukoira in Finland—is a sturdy, strongly boned medium Nordic hunting spitz shaped for quiet forest ranging and steady nerve in front of Europe's largest game. Barely longer than tall, with chest depth close to half its shoulder height, it has a broad triangular head, long gentle stop, wide black nose, deep muzzle, thin snug lips, powerful jaws, fairly small intense brown eyes, and erect medium ears with slightly rounded tips. Its harsh straight outer hair sits over a thick, soft undercoat that grows fuller along the neck, back, and rear thighs. Its jet-black coat—sometimes faintly dull or brownish—is set off by sharp white markings on the head, neck, chest, underside, and legs, paired with either a high-set curled tail or an equally prized natural bobtail. Moving smoothly from an easy trot into a ground-covering gallop, it works silently to locate quarry before holding moose or bear in place with persistent barking. Steady, self-assured, and never aggressive toward humans yet highly driven and often assertive around other dogs, it belongs with seasoned hunting or wildlife handlers rather than casual city pet homes.",

    history:
      "Rooted in the historic Komi (Zyrian) hunting dogs of northeastern Europe, the Karelian Bear Dog took shape from hardy all-around hunting spitzes across Ladoga Karelia, Olonets, and Russian Karelia. Dedicated purebred selection began in Finland in 1936 to establish a tough black-and-white big-game dog able to hold elk and bear at bay by barking, when the name Karelian Bear Dog was formally chosen. After steep wartime losses, Finnish breeders rebuilt the population; the first written description was drafted in 1945, the earliest dogs were formally recorded in 1946, and permanent international recognition followed in August 1954. Now a prized national Finnish hunting breed—marking its 90th anniversary in 2026 with roughly 5,000 dogs in Finland—it has also gained global respect since 1996 across the United States, Canada, and Japan as a trained non-lethal bear-conflict partner helping wildlife teams safely haze grizzly, black, and polar bears away from communities.",

    originalPurpose:
      "Ranging independently through northern forests to locate big game—mainly moose (elk) and brown bear—and hold quarry at bay by barking until the hunter arrives.",

    currentRoles: [
      "Working big-game hunting partner for moose (elk), bear, and wild boar",
      "Non-lethal wildlife-management and bear-conflict conservation dog in North America and Japan",
      "Active rural working dog for experienced hunting handlers",
      "Occasional dog-sport participant in agility, Fast CAT, and scent work"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 54,
        max: 60
      },
      female: {
        min: 49,
        max: 55
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 25,
        max: 28
      },
      female: {
        min: 17,
        max: 20
      }
    },

    lifespanYears: {
      min: 11,
      max: 13
    },

    coatType:
      "Weather-resistant double coat pairing a harsh, straight outer coat—longer over the neck, back, and backs of the upper thighs—with a thick, soft insulating undercoat.",

    coatLength: "Medium",

    coatColors: [
      "Black (may appear slightly dull or carry faint brownish shades) with crisp, well-defined white markings on the head, neck, chest, belly, and legs",
      "Mostly black with minimal white markings",
      "Mostly white coats with black patches, wolf-shaded hair, or heavy ticking in the white areas are considered faults"
    ],

    sheddingLevel:
      "Moderate to high; the coarse outer coat sheds lightly most of the year, while the dense soft undercoat blows out heavily each spring and autumn",

    droolingLevel:
      "Low; thin, close-fitting lips on a clean, deep muzzle keep slobber away",

    distinctiveFeatures: [
      "Sturdy, heavy-boned medium Nordic hunting spitz whose body length slightly exceeds its shoulder height",
      "Shoulder height of 54 to 60 cm in males (ideal 57 cm) and 49 to 55 cm in females (ideal 52 cm)",
      "Ideal working weight of 25 to 28 kg for males and 17 to 20 kg for females",
      "Chest depth close to half the height at the withers, with pronounced withers (especially in males) and strong, well-muscled legs",
      "Wedge-shaped head from the front with roughly a 2:3 muzzle-to-skull ratio and skull length matching its width and depth",
      "Broad, gently rounded skull, faint frontal furrow, long gradual stop, large black nose, straight bridge, thin snug lips, strong cheekbones, and 42 sturdy teeth meeting in a tight scissor bite",
      "Rather small, slightly oval brown eyes in varied shades showing an alert, fiery gaze",
      "High-set, medium erect triangular ears with lightly rounded tips",
      "High-set medium tail curved over the back with its tip touching the back or flank—or a naturally born bobtail, valued equally with a full tail",
      "Light, effortless parallel gait shifting smoothly from a brisk trot into a natural ground-covering gallop"
    ]
  },

  temperament: {
    traits: [
      "Keen, fearless, and remarkably tenacious big-game hunter with a sharp nose and strong sense of direction",
      "Deeply self-reliant in dense forest yet willing to cooperate with its handler, tracking silently and signalling game with steady barking",
      "Even-tempered, self-assured, loyal, and composed indoors when given demanding daily outdoor work",
      "Somewhat reserved with unfamiliar people, yet never aggressive toward humans",
      "Strong fighting spirit and marked territoriality or same-sex assertiveness around other dogs, requiring vigilant management",
      "Clever and food-motivated, yet independent enough to tune out repetitive drills or heavy-handed pressure"
    ],

    scores: {
      affection: 3,
      withChildren: 2,
      withDogs: 1,
      withStrangers: 2,
      protectiveness: 4,
      independence: 5,
      trainability: 3,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an enduring big-game forest spitz built to cover rugged northern ground for hours, needing substantial daily outdoor exercise and purposeful tracking or hunting work",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Active forest hunting and baying fieldwork on moose, bear, or wild boar",
        "Long, brisk woodland hikes, trail runs, or skijoring on a strong leash or long line",
        "Structured scent work, tracking exercises, Fast CAT, or agility with a seasoned handler",
        "Supervised outdoor activity inside a tall, sturdy, escape-proof rural enclosure"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Straightforward double-coat upkeep—brush thoroughly once a week with a slicker brush or undercoat rake during normal months, stepping up to daily brushing during heavy spring and autumn undercoat sheds.",

      bathing:
        "Wash only occasionally when clearly muddy or smelly after forest trips, using a gentle dog shampoo to preserve natural weather-shedding coat oils.",

      notes: [
        "Never shave or clip down the double coat; it protects against freezing snow, thick brush, and biting insects.",
        "Check the erect ears regularly for wax, ticks, or woodland debris.",
        "Keep sturdy, fast-growing nails clipped or ground regularly to avoid splitting or overgrowth.",
        "Brush teeth several times a week using a dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; bright, alert, and responsive to food rewards, yet fiercely independent with intense hunting and dog-fighting drive that calls for calm, experienced leadership",

      tips: [
        "Run short, varied, high-value reward sessions (such as smoked meat, fish, or peanut butter) that engage this independent problem-solver rather than drilling dull repetitions.",
        "Avoid harsh or confrontational corrections; quiet consistency and earned trust build far stronger teamwork.",
        "Keep strict leash control and tall, secure fencing around unfamiliar dogs, cats, livestock, and wildlife, as prey drive and same-sex dog assertiveness can flare quickly.",
        "Direct its resonant baying voice and boldness into legitimate hunting, tracking, or wildlife-management work."
      ],

      socialization:
        "Early, calm, structured exposure to varied people, routine handling, traffic, and neutral environments with other dogs helps steady its natural reserve and encourages reliable self-control."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and sub-arctic forest climates where its harsh outer hair and dense soft undercoat naturally excel",
        "Cool temperate four-season rural areas with regular access to woods and open ground",
        "Hot, humid summer days call for moving strenuous outings to cool dawn or dusk hours with deep shade, cool indoor shelter, and plenty of cold water"
      ],

      aloneTimeTolerance:
        "Moderate; self-reliant when given secure rural space and thorough daily fieldwork, though an under-exercised dog left bored in confinement will quickly resort to loud barking, digging, or escaping."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for active, medium-sized working and hunting dogs.",

    feedingFrequency: {
      puppy:
        "Three to four small, measured meals a day until around six months old to support steady bone and muscle growth.",
      adult:
        "Two measured meals a day to sustain forest stamina and comfortable digestion.",
      senior:
        "Two portion-controlled meals a day adjusted for lighter activity and joint care."
    },

    guidelines:
      "Measure every portion carefully to hold a lean, muscular working frame—ideally 25 to 28 kg in males and 17 to 20 kg in females—without extra weight straining the hips. Dogs working long autumn hunting days in cold woods require higher calorie and protein density than off-season adults. Split adult rations into two meals, allow quiet rest around mealtimes, and keep fresh water available continuously.",

    considerations: [
      "Keep growing puppies trim on a balanced medium-breed growth diet to reduce stress on developing hips.",
      "Count high-value training rewards inside the daily calorie budget so weight stays in check.",
      "Avoid hard running right before or after full meals as a sensible active-breed precaution.",
      "Switch foods gradually over five to seven days to avoid stomach upset."
    ],

    note:
      "Calorie needs differ sharply between hard-working forest or wildlife dogs and off-season adults. Consult a veterinarian to set individualized portions."
  },

  health: {
    overview:
      "The Karelian Bear Dog is broadly regarded as a tough, sound working breed with a typical life expectancy of 11 to 13 years. Because historic population bottlenecks narrowed its gene pool, mandatory Finnish breeding programmes require pre-breeding hip X-rays and veterinary eye examinations—screening for hereditary cataracts, Progressive Retinal Atrophy (PRA), and PHTVL/PHPV—along with offspring limits to safeguard genetic diversity. Peer-reviewed University of Helsinki genetic studies have also pinpointed three autosomal-recessive single-gene skeletal and hormone disorders in the breed—ALPL canine hypophosphatasia (17% carrier rate in 509 tested dogs), POU1F1 pituitary dwarfism (8% carrier rate), and ITGA10 chondrodysplasia (8% carrier rate)—each now fully preventable through pre-breeding DNA screening.",

    commonConditions: [
      "Hip dysplasia — developmental joint looseness that can lead to arthritis; actively managed in Finland and Sweden via mandatory pre-breeding hip X-rays (under current Finnish rules, HD-D dogs may only be paired with HD-A mates)",
      "Hereditary eye disorders (cataracts, Progressive Retinal Atrophy / PRA, and PHTVL/PHPV) — tracked through mandatory pre-breeding veterinary ophthalmologist exams in Finland, excluding dogs with hereditary cataracts, PRA, or PHTVL/PHPV grades 2–6 from breeding",
      "Canine Hypophosphatasia (HPP, ALPL-related) — a severe autosomal-recessive bone-mineralization disorder caused by a homozygous ALPL missense variant (c.1301T>G; p.Val434Gly), causing stunted growth, fragile hypomineralized bones, seizures, and movement problems in puppies; the first naturally occurring animal HPP documented (17% carrier rate in 509 tested dogs) and completely preventable via DNA testing",
      "Pituitary dwarfism / combined pituitary hormone deficiency (POU1F1-related) — an autosomal-recessive endocrine disorder caused by an intronic POU1F1 splice variant (c.605-3C>A), leading to proportional small size (about 18 cm shorter than normal adults), retained puppy coat or adult hair loss, and occasional neurological signs; found at an 8% carrier rate in screened cohorts and preventable via DNA testing",
      "Chondrodysplasia (ITGA10-related) — an autosomal-recessive short-limbed skeletal dysplasia caused by an ITGA10 nonsense variant (c.2083C>T; p.Arg695*), shared with Norwegian Elkhounds (8% carrier rate in Karelian Bear Dogs) and fully preventable via DNA testing",
      "Big-game fieldwork injuries — cuts, paw scrapes, tick-borne exposure, and wildlife-encounter trauma during moose, bear, or boar work"
    ],

    preventiveCare: [
      "Confirm that both parents carry documented pre-breeding clearances: official hip X-ray grades, valid veterinary eye exams (valid 36 months under age 6, permanent from age 6 onward), and DNA results for ALPL hypophosphatasia, POU1F1 pituitary dwarfism, and ITGA10 chondrodysplasia.",
      "Keep adult weight lean and avoid repetitive high-impact jumping during puppyhood while growth plates close.",
      "Review multi-generation pedigrees to maintain broad genetic diversity in breeding pairs.",
      "Keep up year-round tick, flea, heartworm, and internal parasite prevention—essential for forest-working dogs—alongside yearly veterinary exams."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation (mandatory in Finnish breeding rules)",
      "Periodic veterinary ophthalmologist eye examination (minimum age 12 months, checking hereditary cataracts, PRA, and PHTVL/PHPV)",
      "DNA test for Canine Hypophosphatasia (ALPL c.1301T>G)",
      "DNA test for Pituitary Dwarfism (POU1F1 c.605-3C>A)",
      "DNA test for Chondrodysplasia (ITGA10 c.2083C>T)"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the 42 sturdy scissor-bite teeth and gums.",

    earCare:
      "Check the erect medium ears regularly for wax, dirt, ticks, or redness, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Part the harsh double coat during weekly brushing and seasonal sheds to spot forest ticks, burrs, skin irritation, or minor brush scrapes."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced big-game hunters in wooded or rural areas wanting a fearless, independent moose, bear, or boar baying hound",
      "Wildlife biologists, park rangers, and conservation handlers training non-lethal bear-conflict dogs",
      "Seasoned Northern-breed handlers with spacious, tall-fenced rural land and time for demanding daily outdoor activity",
      "Single-dog rural homes seeking a clean, weatherproof, low-fuss double coat and a deeply loyal working partner"
    ],

    notIdealFor: [
      "First-time dog owners, apartment residents, or households wanting a relaxed companion-only pet",
      "Multi-dog households, busy off-leash dog parks, or homes with cats and small animals, given its strong hunting and fighting drive",
      "Families with young children needing high tolerance and carefree play",
      "Low-activity owners unable to meet heavy daily outdoor exercise and mental-work demands"
    ]
  },

  funFacts: [
    "Since 1996, specially chosen Karelian Bear Dogs trained in Montana have worked with wildlife biologists across Alaska, the American West, Canada, and Japan—safely hazing grizzly, black, and polar bears away from towns and campsites to protect both people and bears.",
    "Only around 20 percent of evaluated puppies combine the boldness, steady nerves, and quick reflexes needed to qualify as wildlife bear-conflict dogs.",
    "While most Karelian Bear Dogs carry a medium tail curled over the back, some puppies are born with a natural bobtail—and both tail lengths are regarded as completely equal.",
    "In 2019, geneticists studying Karelian Bear Dogs published the first documented case of naturally occurring hypophosphatasia in animals, linking the severe bone disorder to a recessive ALPL variant now preventable through DNA testing.",
    "Celebrated as one of Finland's signature native hunting breeds, it holds its annual national Moose-Barking Championship ('Hirvenhaukut') every November, with the 2026 event marking 90 years since purebred breeding started in 1936."
  ],

  faq: [
    {
      question: "What is a Karelian Bear Dog?",
      answer:
        "The Karelian Bear Dog (Karjalankarhukoira) is a rugged, fearless medium Finnish hunting spitz in crisp black and white, developed from 1936 onward to locate and hold moose and brown bears at bay by barking."
    },
    {
      question: "How tall and heavy is a Karelian Bear Dog?",
      answer:
        "Adult males stand 54 to 60 cm at the withers (ideally 57 cm) with an ideal weight of 25 to 28 kg, while adult females stand 49 to 55 cm (ideally 52 cm) with an ideal weight of 17 to 20 kg."
    },
    {
      question: "How long does a Karelian Bear Dog live?",
      answer:
        "Broadly a hardy, rugged working spitz, it has a typical lifespan of 11 to 13 years with sound nutrition and routine veterinary care."
    },
    {
      question: "Can a Karelian Bear Dog live in an apartment or solely as a family pet?",
      answer:
        "No. It is a dedicated, high-energy big-game hunting dog with strong outdoor drive and territorial instincts around other animals, making it unsuited to apartments or casual pet-only homes."
    },
    {
      question: "Are Karelian Bear Dogs aggressive toward people or other dogs?",
      answer:
        "They are slightly reserved around strangers yet steady and never aggressive toward humans when properly bred and raised. Around other dogs and animals, however, their strong hunting and fighting spirit often triggers territorial or same-sex clashes."
    },
    {
      question: "How much grooming and shedding should I expect?",
      answer:
        "Coat care is straightforward: weekly brushing handles its harsh, weather-resistant double coat most of the year, increasing to daily brushing during heavy spring and autumn undercoat blows, with occasional baths as needed."
    },
    {
      question: "Are Karelian Bear Dogs easy to train?",
      answer:
        "They are intelligent and food-motivated, picking up skills quickly in short, varied positive sessions—even earning agility titles—but their strong independence means they push back against harsh handling and lose interest in repetitive drills."
    },
    {
      question: "What are the main health concerns for a Karelian Bear Dog?",
      answer:
        "Generally a tough working dog, its primary screening priorities are hip dysplasia and hereditary eye disorders (cataracts, PRA, and PHTVL/PHPV), plus three autosomal-recessive disorders now preventable via pre-breeding DNA tests: ALPL hypophosphatasia, POU1F1 pituitary dwarfism, and ITGA10 chondrodysplasia."
    }
  ],

  references: [
    "fci-karelian-bear-dog-official-standard",
    "fci-karelian-bear-dog-nomenclature",
    "spj-karjalankarhukoira-pevisa-2026-2028",
    "kennelliitto-karjalankarhukoira-hirvenhaukut-2026",
    "skk-karelsk-bjornhund-profile",
    "akc-karelian-bear-dog-profile",
    "wrbi-wind-river-bear-institute",
    "guardian-2023-karelian-bear-conflict-dogs",
    "pmc-kyostila-2013-itga10-chondrodysplasia",
    "pmc-kyostila-2019-alpl-hypophosphatasia",
    "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-karjalankarhukoira-looking-at-camera-uusijani",
    "wikimedia-karjalankarhukoira-standing-profile-uusijani"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified domestic dog scientific name from NatureServe Explorer taxonomy."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "Standard heading: KARJALANKARHUKOIRA (Karelian Bear Dog)"
        },
        {
          id: "fci-karelian-bear-dog-nomenclature",
          role: "verified",
          locator: "Official multilingual names: KARJALANKARHUKOIRA, KARELIAN BEAR DOG, CHIEN D'OURS DE CARELIE"
        },
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Swedish breed name: Karelsk björnhund"
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "verified",
          locator: "Uses standard veterinary and club abbreviation 'KBD'"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Karjalankarhukoira"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Standard No. 48, FCI Nomenclature No. 48, SKK, peer-reviewed literature, and corroborated by The Dog API; Karelischer Bärenhund and Perro de osos de Carelia are established German and Spanish names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 5 Spitz and primitive types. Section 2 Nordic hunting dogs. Working trial only in the Nordic countries (Finland, Sweden & Norway)."
        },
        {
          id: "fci-karelian-bear-dog-nomenclature",
          role: "verified",
          locator: "Group 5, Section Nordic Hunting Dogs"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Working"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification formulated without prohibited registry, section-number, or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "ORIGIN: Finland; BRIEF HISTORICAL SUMMARY: basic stock originated from Ladoga's Karelia, Olonets, and Russian Karelia."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Karelia Finland"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (Finland) and historic Karelia regional origin verified directly from FCI Standard No. 48 and corroborated by The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "UTILIZATION (elk and bear hunting, holds game at bay), BRIEF HISTORICAL SUMMARY (Komi / Zyrians dog origin, 1936 breeding start, 1945 first standard, 1946 first registrations), GENERAL APPEARANCE, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "fci-karelian-bear-dog-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-08-02"
        },
        {
          id: "kennelliitto-karjalankarhukoira-hirvenhaukut-2026",
          role: "verified",
          locator: "Confirms 90th breed anniversary in 2026 and Finland's national Hirvenhaukut championship"
        },
        {
          id: "wrbi-wind-river-bear-institute",
          role: "verified",
          locator: "1996 founding of Wind River Bear Institute deploying Karelian Bear Dogs for non-lethal bear-conflict work on black, grizzly, and polar bears"
        },
        {
          id: "guardian-2023-karelian-bear-conflict-dogs",
          role: "verified",
          locator: "Bear-conflict wildlife conservation deployments across the US (Montana, Alaska / Denali National Park), Canada, and Japan"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: Black-and-white Karelian hunting spitz rebuilt by Finnish breeders after WWII"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 48, FCI Nomenclature No. 48, Suomen Kennelliitto, WRBI, reporting on bear-conflict work, and corroborated by The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (slightly longer than tall, chest depth ~half height, muzzle:skull 2:3), HEAD (triangular, 42 teeth scissor bite, thin tight lips), EYES (rather small slightly oval brown, fiery), EARS (erect slightly rounded tips), NECK, BODY, TAIL (curled over back or equal-value natural bobtail), LIMBS, GAIT (parallel trot to natural gallop), COAT (harsh straight outer, soft dense undercoat), COLOUR (black with clearly defined white markings), SIZE AND WEIGHT"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All proportions, 42-tooth scissor bite, equal-value natural bobtail allowance, double coat, black-and-white colour rules, and faults follow FCI Standard No. 48. The Dog API's generic 17-colour species list (Blue, Brindle, Merle, Cream, etc.) was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Males: 54–60 cm, females 49–55 cm. Ideal height: males 57 cm and females 52 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 54-61 cm (males), 48-56 cm (females)."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of centimetres (males 54 to 60 cm, ideal 57 cm; females 49 to 55 cm, ideal 52 cm) from country-of-origin FCI Standard No. 48. The Dog API lists 54–61 cm (males) / 48–56 cm (females) and AKC publishes 19–23.5 inches overall; official FCI standard takes precedence."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Weight: Ideal weight males 25–28 kg and females 17–20 kg."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 20-23 kg (males), 17-20 kg (females)."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of kilograms (males 25 to 28 kg, females 17 to 20 kg) from FCI Standard No. 48. The Dog API lists 20–23 kg (males) / 17–20 kg (females) and AKC publishes 44–49 pounds overall; official FCI standard takes precedence."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-karelian-bear-dog-profile",
          role: "verified",
          locator: "AKC breed record: Life Expectancy 11-13 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 11-13 years."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from AKC breed profile and corroborated by The Dog API (11–13 years); FCI Standard No. 48 omits lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Skötsel: Double coat with tough outer coat and soft thick undercoat; brush through several times during seasonal shedding."
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "verified",
          locator: "Shedding: Moderate; weekly grooming."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "Lips: Rather thin and tight."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Thin, tight lips prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Eager hunter, very independent yet cooperative marking game by barking; sharp smell, good sense of direction; balanced, courageous, persistent, highly developed game spirit; very self-confident, may be territorial toward other males, never aggressive toward people; slightly reserved."
        },
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Even temperament, somewhat reserved with strangers, brave with high endurance, great fighting spirit, can behave aggressively toward other dogs but never toward humans."
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "verified",
          locator: "Independent, courageous, loyal; fighting spirit surfaces around other dogs; not recommended for young children."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Courageous, independent, loyal, alert, protective."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Independent, courageous, loyal; not recommended with young children; dog-assertive fighting spirit; reserved with strangers"
        },
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "cited",
          locator: "Strong hunting drive, high endurance, barking at bay, assertive with other dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented intense independence, same-sex/dog assertiveness, stranger reserve, courage, and big-game barking instinct."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "cited",
          locator: "Easy-care double coat bathed as needed and brushed during moults; strong hunting drive placing special demands on owners"
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Weekly grooming, nail trims, regular ear checks, toothbrushing, fenced yard exercise, and food-motivated non-repetitive training"
        }
      ],
      verifiedOn: null,
      note:
        "General Nordic big-game hunting-spitz care combining high daily outdoor activity and firm dog-safety management with easy-care double-coat grooming."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Brave, energetic big-game baying hound with great endurance and strong hunting passion placing special demands on the owner."
        },
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "GAIT & UTILIZATION: Ground-covering natural gallop; elk and bear hunting."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 120 minutes) reflecting the stamina of a big-game Nordic hunting spitz."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Allmänt: Intended mainly for elk and bear hunting and is not suitable solely as a companion dog ('passar inte enbart som sällskapshund')."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-karelian-bear-dog-profile",
          role: "verified",
          locator: "Exercise: Play time in a securely fenced backyard alongside daily walks."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "Finnish/Karelian sub-arctic forest origin and dense weatherproof double coat (harsh straight outer coat with soft dense undercoat)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General behavioural guidance for independent, high-drive Nordic hunting spitzes."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Nutrition: Measure treats to avoid obesity and provide fresh water at all times."
        }
      ],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles for lean, high-endurance medium-sized Nordic hunting breeds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-breed canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "spj-karjalankarhukoira-pevisa-2026-2028",
          role: "verified",
          locator: "Mandatory 2026-2028 Finnish PEVISA rules: official hip dysplasia radiographs (HD-D mated only to HD-A), official eye exams (min age 12 mo; excluding hereditary cataracts, PRA, and PHTVL/PHPV grades 2-6), and 60-offspring breeding cap (max 25 under age 5)."
        },
        {
          id: "pmc-kyostila-2019-alpl-hypophosphatasia",
          role: "verified",
          locator: "Sci Rep 2019 (PMC6353930, PMID 30700765): Autosomal-recessive ALPL missense variant (c.1301T>G; p.Val434Gly) causing severe canine hypophosphatasia (17% carrier frequency in 509 tested KBDs)."
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "verified",
          locator: "Hum Genet 2021 (PMC8519942, PMID 33550451): Autosomal-recessive POU1F1 intronic splice variant (c.605-3C>A) causing canine pituitary dwarfism (8% carrier frequency in KBDs)."
        },
        {
          id: "pmc-kyostila-2013-itga10-chondrodysplasia",
          role: "verified",
          locator: "PLoS One 2013 (PMC3783422, PMID 24086591): Autosomal-recessive ITGA10 nonsense mutation (c.2083C>T; p.Arg695*) causing short-limbed chondrodysplasia in Norwegian Elkhounds and Karelian Bear Dogs (8% carrier frequency in KBDs)."
        },
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Hälsa: Considered healthy and sound overall; hip dysplasia (HD) occurs."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes 2026–2028 Finnish PEVISA mandatory screening rules, SKK health profile, and three University of Helsinki peer-reviewed Mendelian gene discoveries without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "spj-karjalankarhukoira-pevisa-2026-2028",
          role: "verified",
          locator: "Hip dysplasia and hereditary eye disorders (cataracts, PRA, PHTVL/PHPV)"
        },
        {
          id: "pmc-kyostila-2019-alpl-hypophosphatasia",
          role: "verified",
          locator: "ALPL-related canine hypophosphatasia (c.1301T>G; p.Val434Gly; 17% carrier rate in 509 tested KBDs)"
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "verified",
          locator: "POU1F1-related pituitary dwarfism (c.605-3C>A; 8% carrier rate in screened KBDs)"
        },
        {
          id: "pmc-kyostila-2013-itga10-chondrodysplasia",
          role: "verified",
          locator: "ITGA10-related chondrodysplasia (c.2083C>T; p.Arg695*; 8% carrier rate in KBDs)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Explicitly stratifies mandatory PEVISA-screened hip/ocular disorders and three molecularly characterized recessive genetic conditions (ALPL, POU1F1, ITGA10) from big-game fieldwork trauma precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "spj-karjalankarhukoira-pevisa-2026-2028",
          role: "cited",
          locator: "Pre-breeding hip radiograph and eye-exam requirements and offspring diversity limits"
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "cited",
          locator: "Pre-breeding DNA testing for POU1F1, ALPL, and ITGA10 variants"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Karelian Bear Dogs."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "spj-karjalankarhukoira-pevisa-2026-2028",
          role: "verified",
          locator: "Mandatory 2026-2028 PEVISA screenings: official hip dysplasia radiographs and official ophthalmic exam (min age 12 mo, covering hereditary cataracts, PRA, and PHTVL/PHPV)."
        },
        {
          id: "pmc-kyostila-2019-alpl-hypophosphatasia",
          role: "verified",
          locator: "DNA test for ALPL hypophosphatasia (c.1301T>G)"
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "verified",
          locator: "DNA test for POU1F1 pituitary dwarfism (c.605-3C>A)"
        },
        {
          id: "pmc-kyostila-2013-itga10-chondrodysplasia",
          role: "verified",
          locator: "DNA test for ITGA10 chondrodysplasia (c.2083C>T)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes mandatory Finnish PEVISA screenings and three peer-reviewed breed-specific DNA tests without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Very strong jaws; 42 well-developed symmetrical teeth in a close-fitting scissor bite."
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Teeth should be brushed regularly."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Ears should be checked regularly to avoid wax and debris buildup."
        },
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "cited",
          locator: "EARS: Erect, set rather high, medium sized with slightly rounded tips."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "cited",
          locator: "Harsh straight outer coat over soft dense undercoat."
        }
      ],
      verifiedOn: null,
      note: "General skin, seasonal-moult, and woodland-tick inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "cited",
          locator: "Unsuited solely as a companion dog; intense big-game hunting passion and potential aggression toward other dogs"
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "cited",
          locator: "Not recommended for young children; strong dog-fighting spirit; independent working breed"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting intense big-game hunting drive, same-sex/dog assertiveness, and unsuitability for apartments or novice pet homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "wrbi-wind-river-bear-institute",
          role: "verified",
          locator: "1996 Wind River Bear Institute founding and work with black, grizzly, and polar bears"
        },
        {
          id: "guardian-2023-karelian-bear-conflict-dogs",
          role: "verified",
          locator: "Only ~20% of tested puppies pass selection as wildlife bear-conflict dogs; deployments in Alaska, Montana, Canada, and Japan"
        },
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "Natural bobtail permitted and of equal value to a natural long curled tail; 1936 breeding start"
        },
        {
          id: "pmc-kyostila-2019-alpl-hypophosphatasia",
          role: "verified",
          locator: "2019 first report of naturally occurring hypophosphatasia (ALPL) in animals"
        },
        {
          id: "kennelliitto-karjalankarhukoira-hirvenhaukut-2026",
          role: "verified",
          locator: "Finland's annual Hirvenhaukut national championship and 90th anniversary in 2026"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified conservation, anatomical, veterinary-genetics, and cultural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-karelian-bear-dog-official-standard",
          role: "verified",
          locator: "Origin (Finland/Karelia, 1936), height (54-60 cm males / 49-55 cm females), weight (25-28 kg males / 17-20 kg females), temperament (never aggressive to people, territorial to other males)"
        },
        {
          id: "akc-karelian-bear-dog-profile",
          role: "verified",
          locator: "Lifespan (11-13 years), grooming, dog assertiveness, non-repetitive food-motivated training"
        },
        {
          id: "skk-karelsk-bjornhund-profile",
          role: "verified",
          locator: "Unsuitability for apartments or solely as a casual family pet"
        },
        {
          id: "spj-karjalankarhukoira-pevisa-2026-2028",
          role: "verified",
          locator: "Hip dysplasia and hereditary eye disorders (cataracts, PRA, PHTVL/PHPV)"
        },
        {
          id: "pmc-kyostila-2019-alpl-hypophosphatasia",
          role: "verified",
          locator: "ALPL hypophosphatasia DNA testing"
        },
        {
          id: "pmc-kyostila-2021-pou1f1-pituitary-dwarfism",
          role: "verified",
          locator: "POU1F1 pituitary dwarfism DNA testing"
        },
        {
          id: "pmc-kyostila-2013-itga10-chondrodysplasia",
          role: "verified",
          locator: "ITGA10 chondrodysplasia DNA testing"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 48, Finnish PEVISA rules, SKK, AKC, and University of Helsinki genetic studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
