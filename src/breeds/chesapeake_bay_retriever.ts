import type { Breed } from "../schema/breed.types";

export const chesapeake_bay_retriever: Breed = {
  slug: "chesapeake-bay-retriever",
  name: "Chesapeake Bay Retriever",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chessie",
    "CBR",
    "Retriever (Chesapeake Bay)",
    "Retriever de la Baie de Chesapeake"
  ],

  group: "Retrievers (Water & Flushing Dogs)",

  origin: {
    country: "United States",
    region: "Chesapeake Bay (Maryland and Virginia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Chesapeake_Bay_Retriever1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Chesapeake_Bay_Retriever1.jpg",
      title: "Chesapeake Bay Retriever1.jpg",
      description:
        "Full-grown Chesapeake Bay Retriever standing alert in wetland reeds, displaying its short wavy oily coat, broad rounded head, bright amber eyes, and sturdy swimming frame.",
      creator: "Keith Rousseau (Roussk)",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-06-16",
      uploadedOn: "2007-08-23",
      width: 3324,
      height: 2544,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Keith Rousseau (Roussk), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Chesapeake_Bay_Retriever1.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Chesapeake_Bay_Retriever_in_the_snow.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Chesapeake_Bay_Retriever_in_the_snow.jpg",
      title: "Chesapeake Bay Retriever in the snow.jpg",
      description:
        "Brown Chesapeake Bay Retriever carrying a branch across winter snow, highlighting its dense insulating double coat, deep barrel chest, and cold-climate toughness.",
      creator: "Will Thomas",
      uploader: "A11w1ss3nd",
      capturedOn: "2017-03-13",
      uploadedOn: "2019-10-11",
      width: 4489,
      height: 3304,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Will Thomas, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Chesapeake_Bay_Retriever_in_the_snow.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A stout, powerfully muscled, oil-coated American waterfowl dog born along the icy marshes of the Chesapeake Bay, pairing relentless cold-water retrieving grit with steadfast, protective loyalty to its household.",

    description:
      "Affectionately called the 'Chessie,' the Chesapeake Bay Retriever is a heavy-boned, muscular large retriever built to smash through thin ice and haul ducks back across freezing coastal tides hour after hour. Heavier in frame than many other retrievers, it has a distinctive profile where the strong hindquarters stand level with or slightly higher than the shoulders, fueling a commanding swim backed by broad, well-webbed hare feet. A wide, rounded skull meets a medium stop and an equal-length tapering muzzle with thin, neat lips, small loosely hanging ears, and bright, wide-set yellow or amber eyes. Its signature trait is a harsh, short, naturally oily double coat—never exceeding 1.5 inches long over a thick woolly undercoat—that waves gently along the neck, shoulders, back, and loins while shedding freezing spray like duck plumage in marsh-blending shades of brown, sedge, and deadgrass. Clever, sensitive, and deeply devoted to its people, the Chessie is more self-directed, strong-willed, and protective of family and property than easygoing retrievers, thriving under calm, steady, experienced guidance.",

    history:
      "A true American original shaped along the tidal waters of Maryland and Virginia, the Chesapeake Bay Retriever's story begins in 1807 when an American ship called the Canton rescued the crew of a wrecked English brig off Maryland along with two St. John's Water Dog (Lesser Newfoundland) pups bound for England. George Law, nephew of the Canton's owner, bought both puppies for a guinea apiece: a dingy-red, thick-coated male named Sailor and a black female named Canton. Raised on opposite sides of the Chesapeake Bay—Canton with Dr. James Stewart at Sparrow's Point and Sailor on Maryland's Eastern Shore—both became legendary duck retrievers and were bred with local retrievers, hounds, setters, and water spaniels to produce a fearless cold-water hunter that also guarded hunters' boats, decoys, and game from theft. First exhibited in Baltimore in 1876, the breed received its first written blueprint in 1890, formed its American parent club in 1918, gained full international recognition in September 1964, and arrived in Sweden in 1973. Today it remains North America's premier rough-water duck dog and a loyal guardian-companion for active outdoor families.",

    originalPurpose:
      "Relentlessly retrieving waterfowl from freezing coastal currents, choppy surf, and ice-crusted marshes of the Chesapeake Bay while watching over hunters' boats, gear, and harvest.",

    currentRoles: [
      "All-weather waterfowl and upland-bird retrieving partner",
      "Competitor in hunt tests, retrieving competitions, obedience, rally, agility, and dock diving",
      "Loyal country or active-family companion and alert home watchdog"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "in",
      male: {
        min: 23,
        max: 26
      },
      female: {
        min: 21,
        max: 24
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 65,
        max: 80
      },
      female: {
        min: 55,
        max: 70
      }
    },

    lifespanYears: {
      min: 10,
      max: 13
    },

    coatType:
      "Dense, short, naturally oily, weather-shedding double coat—nowhere longer than 1.5 inches—pairing a harsh outer coat with a thick, fine, woolly undercoat. Waves appear only across the neck, shoulders, back, and loins (never tightly curled all over), while facial and leg hair remains very short and straight and tail or leg feathering stays within 1.75 inches. Freezing water beads right off, protecting the dog from chill and briars.",

    coatLength: "Short",

    coatColors: [
      "Brown across every shade from light brown to deep dark brown",
      "Sedge (spanning reddish-gold through bright red-brown)",
      "Deadgrass (from pale tan to dull straw, echoing marsh reeds and ash tones)",
      "Solid self-colour preferred; a small white patch on the chest, belly, toes, or back of the feet is allowed (black coats and white markings elsewhere on the body are disqualified)"
    ],

    sheddingLevel:
      "Moderate; the dense oily double coat drops hair steadily all year and sheds its thick woolly undercoat heavily a couple of times each year",

    droolingLevel:
      "Low; thin, tight, non-pendulous lips keep drooling minimal",

    distinctiveFeatures: [
      "Muscular, sturdy, medium-length large retriever engineered for icy-water endurance—with hindquarters standing as high as or slightly higher than the shoulders",
      "Height at the withers of 23 to 26 inches in males and 21 to 24 inches in females",
      "Working adult weight of 65 to 80 pounds in males and 55 to 70 pounds in females",
      "Body depth reaches at least the elbow (shoulder-to-elbow matches elbow-to-ground), paired with a deep barrel-round chest, short strong back, and well-tucked flanks",
      "Broad, rounded skull with a moderate stop, medium-short nose, tapering non-pointed muzzle matching skull length, thin tight lips, and scissor bite preferred (level bite allowed; overshot or undershot disqualified)",
      "Medium-large, wide-set, strikingly clear yellowish or amber eyes expressing keen intelligence",
      "Small, medium-thick ears placed high on the head and hanging loosely",
      "Muscular neck flowing cleanly into powerful sloping shoulders, straight strong legs, well-bent stifles, and large webbed hare feet with close rounded toes (rear dewclaws must be removed)",
      "Medium-length tail stout at the root, held straight or gently curved without curling over the back or kinking",
      "Signature short, harsh, naturally oily double coat (maximum 1.5 inches long) waving only on the neck, shoulders, back, and loins in brown, sedge, or deadgrass tones (honourable working scars are never faulted)"
    ]
  },

  temperament: {
    traits: [
      "Clever, bold, tireless, and intensely eager to work—especially in cold water and marsh cover",
      "Deeply devoted, sensitive, and fiercely protective of its handler and family",
      "More independent, strong-minded, and self-reliant than more outgoing retriever breeds",
      "Naturally watchful and territorial around home, vehicles, and gear—typically polite yet reserved or neutral with strangers",
      "Settles calmly and quietly indoors once its heavy daily physical and mental exercise needs are met",
      "Generally quiet except when alerting to unusual visitors or activity",
      "Extreme shyness or extreme aggression is untypical, though thorough early socialization is key around unfamiliar people and dogs"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 4,
      independence: 4,
      trainability: 4,
      barking: 2,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a rugged cold-water athlete with remarkable stamina that needs demanding daily outdoor workouts, swimming, and structured retrieving jobs to stay relaxed at home",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Waterfowl hunting, water-retrieve training, and vigorous swimming across safe seasons",
        "Long brisk trail hikes, running, or structured land-and-water fetch sessions",
        "Dog sports such as hunt tests, retrieving competitions, dock diving, obedience, rally, and agility",
        "Supervised energetic play inside a spacious, securely fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Easy routine care—a weekly pass with a rubber curry brush or firm bristle brush lifts loose hair and spreads natural protective oils, with deeper combing during the twice-yearly undercoat sheds.",

      bathing:
        "Use shampoo only rarely when truly dirty—frequent washing strips the natural skin and coat oils that keep the Chessie waterproof and warm in cold water; rinse mud off with plain water instead.",

      notes: [
        "Check and dry the small, loosely hanging drop ears once a week—and carefully after every swim—to clear trapped moisture, wax, and debris and help prevent ear infections.",
        "Inspect the large webbed hare feet and toes after marsh or woodland work for thorns, ice cuts, or ticks, and keep sturdy nails trimmed.",
        "Brush teeth several times a week using a dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright, hard-working, and capable of advanced retrieving and obedience work, yet sensitive and noticeably more independent and strong-willed than softer retrievers—rewarding firm, fair, consistent leadership",

      tips: [
        "Begin upbeat, reward-based training early in puppyhood; Chessies respect calm, unwavering consistency and fair structure rather than harshness or mixed signals.",
        "Keep its sharp mind challenged with real retrieving tasks, marking drills, obedience, or dock diving.",
        "Guide protective watchdog instincts early by teaching polite guest greetings and dependable recall around unfamiliar people and dogs.",
        "Safeguard growing large-breed joints by avoiding repetitive hard jumping or long pavement runs until skeletal maturity."
      ],

      socialization:
        "Consistent, positive early introductions to diverse people, houseguests, well-mannered dogs, children, and busy public places help ensure its natural protective reserve remains steady, polite, and dependable."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, icy, wet, and coastal four-season climates—its oily double coat is tailored for swimming through freezing Atlantic marshes without chilling",
        "Temperate rural areas offering water, woods, and open trails",
        "In hot, humid summers, schedule strenuous retrieves and runs for cool early mornings or evenings with shade, cool swimming access, and indoor air conditioning"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely attached to its people, a Chesapeake Bay Retriever rests quietly indoors when well-exercised and included in daily life, rather than thriving if left alone all day."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for large, high-endurance sporting and working breeds, using a controlled large-breed growth diet during puppyhood.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to roughly six months of age on a controlled large-breed puppy formula to support steady bone and joint growth.",
      adult:
        "Two measured meals per day to sustain cold-water energy and help limit sudden stomach overfilling.",
      senior:
        "Two portion-controlled meals per day tailored for lower calorie needs and joint comfort."
    },

    guidelines:
      "Measure every portion carefully to keep the dog lean and hard-muscled without extra fat stressing its hips and elbows. Working waterfowl retrievers swimming in icy winter water burn far more calories than off-season household dogs and need higher-energy nutrition during hunting season. Split adult food into two daily meals, allow quiet rest around mealtimes, and provide constant fresh drinking water.",

    considerations: [
      "Because this large, barrel-chested retriever is susceptible to gastric dilatation-volvulus (GDV / bloat), split adult daily rations into two smaller meals and avoid vigorous running right before or after eating.",
      "Feed growing puppies a balanced large-breed growth formula with controlled calories and calcium to minimize developmental hip and elbow strain.",
      "Include training treats in the daily calorie count and transition smoothly to any new diet over five to seven days."
    ],

    note:
      "Calorie requirements differ greatly between active waterfowl retrievers and moderately active companions. Consult your veterinarian to determine exact portions."
  },

  health: {
    overview:
      "The Chesapeake Bay Retriever is generally a strong, hardy sporting breed living 10 to 13 years. Responsible breeding programs across North America, Britain, and Scandinavia emphasize thorough pre-breeding screening for both joint and molecularly identified inherited conditions. Top priorities include developmental hip dysplasia (the breed's most frequent joint issue) and elbow dysplasia, hereditary eye disease (Progressive Retinal Atrophy prcd-PRA and cataracts), Degenerative Myelopathy (DM / SOD1), Exercise-Induced Collapse (EIC / DNM1, verified in peer-reviewed research in Chesapeake Bay Retrievers), and the breed-specific autosomal-recessive Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS, linked in 2012 to a PKP1 splice-site mutation). Chondrodystrophy/IVDD screening, cardiac checks, bloat precautions, and post-swim ear care round out preventive health management.",

    commonConditions: [
      "Hip dysplasia (HD) and elbow dysplasia (ED) — developmental joint looseness and malformation that can progress to arthritis; hip dysplasia is documented as the breed's most common orthopaedic concern, and both joints are routinely screened via pre-breeding radiographs",
      "Progressive Retinal Atrophy (prcd-PRA) and hereditary cataracts — progressive retinal loss and lens clouding monitored via pre-breeding prcd-PRA DNA tests and periodic specialist veterinary eye exams",
      "Degenerative Myelopathy (DM, SOD1-related) — a late-onset, progressive, painless spinal cord disease screened by DNA testing in North American and British breeding programs",
      "Exercise-Induced Collapse (EIC, DNM1-related) — an autosomal-recessive neuromuscular condition with incomplete penetrance causing non-painful rear-limb weakness, wobbliness, and collapse after 5 to 20 minutes of intense exercise or excitement (confirmed in peer-reviewed studies in Chesapeake Bay Retrievers); preventable through pre-breeding DNA screening",
      "Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS, PKP1-related) — a severe newborn autosomal-recessive blistering and skin-fragility disorder first identified in any animal species in Chesapeake Bay Retrievers in 2012, caused by a PKP1 splice-site mutation (c.202+1G>C) resulting in missing plakophilin-1; completely preventable via pre-breeding DNA testing",
      "Chondrodystrophy (CDDY) / Intervertebral Disc Disease (IVDD) and Chondrodysplasia (CDPA) — skeletal and spinal-disc genetic risk factors tracked in North American breed health guidance",
      "Gastric dilatation-volvulus (GDV / bloat) and outer ear infections (otitis externa) — anatomy- and lifestyle-linked risks tied to its deep barrel-round chest and frequent cold-water swimming with drop ears"
    ],

    preventiveCare: [
      "Verify documented public pre-breeding health clearances for both parents: official hip and elbow radiographs, periodic board-certified veterinary ophthalmologist exam, and DNA tests for prcd-PRA, Degenerative Myelopathy (DM), Exercise-Induced Collapse (EIC), and Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS / PKP1), plus optional CDDY/IVDD and cardiac checks.",
      "Keep growing puppies lean on a large-breed growth diet and hold off on repetitive hard jumping until bone growth plates close to protect hips and elbows.",
      "Split daily adult food into two meals, keep activity calm before and after eating, and learn emergency signs of bloat (unproductive retching, tight swollen abdomen, restlessness).",
      "Dry the loosely hanging drop ears thoroughly after every swim, avoid over-shampooing the oily waterproof coat, and maintain annual veterinary exams, vaccines, and parasite control."
    ],

    recommendedScreenings: [
      "Pre-breeding hip dysplasia radiographic evaluation and elbow dysplasia radiographic evaluation",
      "Periodic eye examination by a board-certified veterinary ophthalmologist",
      "DNA test for Progressive Retinal Atrophy (prcd-PRA)",
      "DNA test for Degenerative Myelopathy (DM / SOD1)",
      "DNA test for Exercise-Induced Collapse (EIC / DNM1) and DNA test for Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS / PKP1), plus elective CDDY/IVDD and cardiac checks"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the scissor or level bite and gums healthy.",

    earCare:
      "Check and thoroughly dry the small, loosely hanging drop ears once a week—and after every swim or marsh outing—to clear moisture, wax, or debris and help prevent ear infections.",

    skinCare:
      "Protect the coat's natural oils by rinsing mud off with plain water rather than frequent shampooing, and check beneath the thick woolly undercoat after brush outings for ticks, burrs, hot spots, or minor scrapes."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Waterfowl and upland hunters wanting a fearless cold-water retriever built for punishing marsh weather",
      "Experienced, energetic outdoor families in spacious homes with large fenced yards who enjoy daily swimming, hiking, dock diving, or hunt tests",
      "Handlers who value a fiercely loyal, protective, low-grooming retriever and welcome steady, consistent leadership",
      "Country or coastal households seeking both a devoted family companion and a discerning, watchful home guardian"
    ],

    notIdealFor: [
      "First-time dog owners or passive handlers expecting the soft, instant friendliness of less independent retrievers",
      "Apartment dwellers or low-activity households unable to provide 90 to 120 minutes of vigorous daily outdoor exercise",
      "People bothered by an oily coat texture, seasonal undercoat blowing, or muddy marsh outings",
      "Homes that leave a devoted working partner alone all day without mental or physical outlets"
    ]
  },

  funFacts: [
    "Every modern Chesapeake Bay Retriever traces back to an 1807 shipwreck off Maryland, when an American vessel named the Canton rescued two Newfoundland-type water-dog puppies—Sailor and Canton—bought for a single guinea each.",
    "Because nineteenth-century Chesapeake Bay market hunters relied on their dogs to watch over boats, decoys, and the day's duck catch, the breed developed a much stronger protective and independent guarding instinct than other retrievers.",
    "Its short, wavy, naturally oily double coat works much like duck feathers, shedding freezing bay water so effectively that frequent shampooing actually weakens its insulation.",
    "The breed's formal description notes that 'honourable scars are not to be penalized,' honoring its tough working history in frozen marshes and heavy briars.",
    "In 2012, veterinary dermatologists studying Chesapeake Bay Retrievers documented the first animal model of human Ectodermal Dysplasia–Skin Fragility Syndrome, tracing it to a PKP1 gene mutation now readily prevented through DNA testing."
  ],

  faq: [
    {
      question: "What is a Chesapeake Bay Retriever?",
      answer:
        "The Chesapeake Bay Retriever ('Chessie') is a large, rugged, oil-coated American waterfowl dog developed in nineteenth-century Maryland and Virginia to retrieve ducks from freezing coastal waters while guarding hunters' gear and families."
    },
    {
      question: "How tall and heavy is a Chesapeake Bay Retriever?",
      answer:
        "Adult males measure 23 to 26 inches at the withers and weigh 65 to 80 pounds, while adult females measure 21 to 24 inches and weigh 55 to 70 pounds."
    },
    {
      question: "How long does a Chesapeake Bay Retriever live?",
      answer:
        "Generally a durable, hardy working breed, the Chesapeake Bay Retriever typically lives 10 to 13 years with lean feeding, vigorous daily exercise, and regular veterinary care."
    },
    {
      question: "How is a Chesapeake Bay Retriever different from a Labrador Retriever?",
      answer:
        "Though both share distant St. John's Water Dog ancestry, the Chesapeake Bay Retriever is typically more substantial with hindquarters as high as or slightly higher than its shoulders, clear yellow-amber eyes, a wavy oily coat in brown, sedge, or deadgrass (never black), and a more independent, reserved, and protective guarding nature."
    },
    {
      question: "Can a Chesapeake Bay Retriever live in an apartment or with first-time owners?",
      answer:
        "Usually no. Its substantial 55- to 80-pound frame and need for 90 to 120 minutes of vigorous daily exercise and swimming fit a large house with a yard far better than an apartment, and its strong-minded, protective independence suits experienced handlers better than first-time owners."
    },
    {
      question: "How do you care for a Chesapeake Bay Retriever's oily double coat?",
      answer:
        "Upkeep is minimal: brush weekly with a rubber or firm bristle brush (with deeper combing during twice-yearly heavy undercoat sheds), and use shampoo only rarely since frequent baths strip the natural waterproofing oils."
    },
    {
      question: "Are Chesapeake Bay Retrievers good family dogs and easy to train?",
      answer:
        "Yes, in active homes with consistent leadership. They are fiercely loyal, sensitive, affectionate with family and children, and sharp workers—provided they get thorough early socialization and firm, fair, positive training to guide their independent, protective streak."
    },
    {
      question: "What are the main health concerns for a Chesapeake Bay Retriever?",
      answer:
        "Primary documented health priorities include hip dysplasia, elbow dysplasia, hereditary eye disease (prcd-PRA and cataracts), Degenerative Myelopathy (DM), Exercise-Induced Collapse (EIC / DNM1), Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS / PKP1), CDDY/IVDD, bloat (GDV) precautions, and post-swim drop-ear infections."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "akc-chesapeake-bay-retriever-official-standard",
    "akc-chesapeake-bay-retriever-breed-profile",
    "akc-chesapeake-bay-retriever-history-2024",
    "fci-chesapeake-bay-retriever-official-standard",
    "fci-chesapeake-bay-retriever-nomenclature",
    "acc-chesapeake-bay-retriever-health",
    "rkc-retriever-chesapeake-bay-profile",
    "skk-chesapeake-bay-retriever-profile",
    "scc-retriever-de-la-baie-de-chesapeake-profile",
    "pmc-olivry-2012-cbr-pkp1-ed-sfs",
    "boykin-spaniel-eic-dnm1-study-2011",
    "the-dog-api",
    "wikimedia-chesapeake-bay-retriever1-roussk",
    "wikimedia-chesapeake-bay-retriever-snow-thomas"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Standard domestic-dog subspecies taxonomy verified against NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Official Royal Kennel Club designation: Retriever (Chesapeake Bay)"
        },
        {
          id: "fci-chesapeake-bay-retriever-nomenclature",
          role: "verified",
          locator: "Official French name: RETRIEVER DE LA BAIE DE CHESAPEAKE"
        },
        {
          id: "acc-chesapeake-bay-retriever-health",
          role: "verified",
          locator: "Uses common nickname 'Chessie' and official abbreviation 'CBR'"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Chessie"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across The Royal Kennel Club, FCI Nomenclature No. 263, American Chesapeake Club, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chesapeake-bay-retriever-nomenclature",
          role: "verified",
          locator: "Group 8 Retrievers - Flushing Dogs - Water Dogs; Section 1 Retrievers; With working trial"
        },
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "AKC Sporting Group official breed standard"
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification follows FCI Group 8 Retrievers without prohibited registry or trial wording per Rule 5; AKC and The Dog API classify the breed in Sporting."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "ORIGIN: U.S.A."
        },
        {
          id: "akc-chesapeake-bay-retriever-history-2024",
          role: "verified",
          locator: "Chesapeake Bay region (Maryland and Virginia; 1807 Canton rescue of Sailor and Canton)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Maryland, United States"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (United States) and Chesapeake Bay regional heritage (Maryland and Virginia) verified from FCI Standard No. 263, AKC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "General Appearance, Topline (hindquarters as high or trifle higher than shoulders), Eyes (clear yellowish/amber), Coat (thick short <=1.5 in waving only on shoulders/neck/back/loins), Courage/Disposition"
        },
        {
          id: "fci-chesapeake-bay-retriever-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1964-09-15"
        },
        {
          id: "akc-chesapeake-bay-retriever-history-2024",
          role: "verified",
          locator: "1807 Canton shipwreck rescue of Sailor (dingy-red male) and Canton (black female) bought by George Law for a guinea each; Dr. James Stewart of Sparrow's Point; boat/catch guarding shaping protective independence"
        },
        {
          id: "scc-retriever-de-la-baie-de-chesapeake-profile",
          role: "verified",
          locator: "1876 first Baltimore exhibition, 1890 first standard, 1918 parent club founding"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "1973 first Swedish registration; guarding and waterfowl hunting heritage"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description & breed.history: powerful wavy-coated amber-eyed waterfowl retriever developed from Sailor and Canton along Chesapeake Bay"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesized in original prose from AKC Official Standard (1993), FCI Standard No. 263, FCI Nomenclature, AKC history, SCC, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Size/Proportion (body depth to elbow; shoulder-to-elbow = elbow-to-ground), Head (broad round skull, medium stop, tapering non-sharp muzzle, thin non-pendulous lips, scissor preferred / level acceptable; over-/undershot disqualified), Eyes (clear yellowish/amber), Ears (small set well up, hanging loosely), Topline (hindquarters >= shoulders), Barrel-round deep ribcage, Tail (straight/slightly curved), Webbed hare feet (hind dewclaws disqualified), Coat (<=1.5 in, dense woolly undercoat, waving only on neck/shoulders/back/loins; curly all over or feathering >1.75 in disqualified), Colour (brown, sedge, deadgrass; black or white outside breast/belly/toes/back of feet disqualified; honourable scars not penalized)"
        },
        {
          id: "fci-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Identical morphological specifications, coat rules, disqualifications, and approximate measurements in inches"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours includes generic species colours disallowed in the breed (black, blue, brindle, merle, tricolour, white) alongside brown, sedge, and deadgrass"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, clear amber eyes, hindquarters-high topline, webbed hare feet, oily double coat (max 1.5 in), brown/sedge/deadgrass colours, and disqualifications follow the AKC Official Standard (1993) and FCI Standard No. 263 (1999). Disallowed colours from The Dog API's generic species colour list were excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Height: Males should measure 23 to 26 inches; females should measure 21 to 24 inches."
        },
        {
          id: "fci-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Males should measure 23 to 26 inches (58–66 cm). Females should measure 21 to 24 inches (53–61 cm)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: males 58–66 cm, females 53–61 cm (metric equivalents of AKC/FCI inch bounds)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of inches (males 23 to 26 in, females 21 to 24 in) from the country-of-origin AKC Official Standard and first-stated unit in FCI Standard No. 263; The Dog API reports matching metric equivalents (58–66 cm / 53–61 cm)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Weight: Males should weigh 65 to 80 pounds; females should weigh 55 to 70 pounds."
        },
        {
          id: "fci-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Weight: Males should weigh 65 to 80 pounds (29.5–36.5 kg); females should weigh 55 to 70 pounds (25–32 kg)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: males 29–36 kg, females 25–32 kg (rounded metric equivalents of AKC/FCI pound bounds)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of pounds (males 65 to 80 lb, females 55 to 70 lb) from the country-of-origin AKC Official Standard and first-stated unit in FCI Standard No. 263; The Dog API reports rounded metric equivalents (29–36 kg / 25–32 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-13 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-13 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and corroborated by The Dog API; AKC Official Standard and FCI Standard No. 263 omit lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "verified",
          locator: "Shedding: Moderate; Grooming: Weekly."
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "Skötsel: Sheds its undercoat a couple of times a year; minimal coat care."
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming Once a week."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Lips: Thin, not pendulous."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Thin, non-pendulous lips keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Courage, willingness to work, alertness, nose, intelligence, love of water, and disposition primary; extreme shyness or extreme aggression undesirable."
        },
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "verified",
          locator: "Bright, affectionate, sensitive; loyal and relaxed indoors with plenty of exercise; more independent and protective of family than some hunting dogs; occasional barking."
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Strong will to work, enduring, tough, hunting and guarding instincts intact, commonly neutral or reserved with strangers while fiercely loyal to handler and family."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Intelligent, courageous, loyal, protective, confident"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "cited",
          locator: "Affectionate, protective, independent, eager to please, occasional barking, high outdoor activity"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "cited",
          locator: "Reserved/neutral with strangers, loyal to family, high working endurance"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family devotion, guarding protectiveness, stranger reserve, independence, and vigorous working energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "cited",
          locator: "Minimal weekly brushing, comb during twice-yearly sheds, shampoo only rarely to preserve natural waterproofing oils"
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "cited",
          locator: "Over 2 hours daily exercise, large house, weekly grooming"
        },
        {
          id: "scc-retriever-de-la-baie-de-chesapeake-profile",
          role: "cited",
          locator: "Firm, consistent education ('son éducation sera très ferme') and vigorous swimming/hunting exercise"
        }
      ],
      verifiedOn: null,
      note:
        "General cold-water retriever care combining high daily outdoor exercise and firm positive training with oil-preserving minimal bathing and post-swim ear care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day; renowned for strength, stamina, and love of working."
        },
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "verified",
          locator: "Athletic companion requiring plenty of exercise and outdoor activities."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "cited",
          locator: "High daily outdoor exercise benchmark (>2 hours/day for active working adults)"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) suited to a powerhouse waterfowl retriever."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Exercise: More than 2 hours per day."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Short oily water-resistant double coat with dense fine woolly undercoat built for icy water retrieving."
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Strong retriever bred to work in icy Atlantic waters."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-retriever-de-la-baie-de-chesapeake-profile",
          role: "cited",
          locator: "Devoted to its master and thrives when spending substantial time with its human companions"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "General large sporting-retriever veterinary nutrition guidance emphasizing controlled puppy growth, lean working weight, and deep-chested bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "acc-chesapeake-bay-retriever-health",
          role: "verified",
          locator: "ACC Breed Health Statement (approved 2016-09-11): Lists Hip Dysplasia, Elbow Dysplasia, Eyes, Progressive Retinal Atrophy (prcd), Degenerative Myelopathy, Exercise-Induced Collapse, Ectodermal Dysplasia–Skin Fragility Syndrome, Chondrodysplasia, and Chondrodystrophy & IVDD."
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Good Practice tests (BVA/RKC Elbows, BVA/RKC Hips, DM DNA) and Best Practice tests (prcd-PRA DNA, BVA/RKC/ISDS Eye Scheme); Breed Watch Category 1."
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "Hälsa: Hip dysplasia (HD) is the most common health problem; elbow dysplasia (ED), few cataract cases, and rare PRA also noted."
        },
        {
          id: "pmc-olivry-2012-cbr-pkp1-ed-sfs",
          role: "verified",
          locator: "PLoS One 2012;7(2):e32072 (PMID 22384142, PMC3284538): Autosomal-recessive PKP1 splice-site mutation causing Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS) in 9 of 28 CBR puppies across 4 related litters."
        },
        {
          id: "boykin-spaniel-eic-dnm1-study-2011",
          role: "verified",
          locator: "Vet J 2011;189(2):214-219 (PMID 21782486): Confirms DNM1 Exercise-Induced Collapse (EIC) carriers and homozygous affected dogs with collapse phenotype in Chesapeake Bay Retrievers."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes ACC Health Statement, RKC, SKK, and peer-reviewed genetics studies (PKP1 ED-SFS, DNM1 EIC) without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "acc-chesapeake-bay-retriever-health",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, prcd-PRA, eye disease, DM, EIC, ED-SFS, CDPA, and CDDY/IVDD"
        },
        {
          id: "pmc-olivry-2012-cbr-pkp1-ed-sfs",
          role: "verified",
          locator: "PKP1 Ectodermal Dysplasia–Skin Fragility Syndrome (ED-SFS)"
        },
        {
          id: "boykin-spaniel-eic-dnm1-study-2011",
          role: "verified",
          locator: "DNM1 Exercise-Induced Collapse (EIC)"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "HD as most common orthopaedic problem, plus ED, cataracts, and rare PRA"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly stratifies screened orthopaedic/ocular conditions and molecularly characterized recessive disorders (PKP1 ED-SFS, DNM1 EIC, PRCD, SOD1 DM, CDDY/IVDD) from barrel-chested GDV and water-working ear precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "acc-chesapeake-bay-retriever-health",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, prcd-PRA, DM, EIC, and ED-SFS clearances"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "cited",
          locator: "Avoid frequent shampooing to preserve waterproofing oils"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Chesapeake Bay Retrievers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Good Practice tests (Hips, Elbows, DM DNA) and Best Practice tests (prcd-PRA DNA, Eye Scheme)."
        },
        {
          id: "acc-chesapeake-bay-retriever-health",
          role: "verified",
          locator: "ACC Breed Health Statement covering Hips, Elbows, Eyes, prcd-PRA, DM, EIC, ED-SFS, CDPA, and CDDY/IVDD."
        },
        {
          id: "pmc-olivry-2012-cbr-pkp1-ed-sfs",
          role: "verified",
          locator: "DNA screening for PKP1 ED-SFS."
        },
        {
          id: "boykin-spaniel-eic-dnm1-study-2011",
          role: "verified",
          locator: "DNA screening for DNM1 EIC."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes Royal Kennel Club and American Chesapeake Club screening panels alongside peer-reviewed DNA tests without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "cited",
          locator: "Bite: Scissors is preferred, but a level bite is acceptable (overshot or undershot disqualified)."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "cited",
          locator: "Ears: Small, set well up on the head, hanging loosely, and of medium leather."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and thorough post-swim drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "cited",
          locator: "Naturally oily waterproof double coat should be shampooed only rarely so natural oil protection is not disrupted."
        }
      ],
      verifiedOn: null,
      note: "General skin, natural-oil preservation, and woodland-tick inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-history-2024",
          role: "cited",
          locator: "Protective and independent personality makes the breed a less-than-ideal fit for first-time dog owners"
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "cited",
          locator: "Large house requirement, over 2 hours daily exercise, weekly grooming"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing fierce family loyalty and low-maintenance coat against very high exercise needs, strong-minded independence, and protective territoriality."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-history-2024",
          role: "verified",
          locator: "1807 Canton shipwreck rescue of Sailor and Canton (bought for a guinea each) and guarding hunters' catch/gear"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "Naturally oily waterproof coat should be shampooed only rarely"
        },
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "'Honorable scars are not to be penalized'"
        },
        {
          id: "pmc-olivry-2012-cbr-pkp1-ed-sfs",
          role: "verified",
          locator: "2012 first documented animal model of human ED-SFS caused by PKP1 mutation"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, grooming, working-tradition, and veterinary-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-chesapeake-bay-retriever-official-standard",
          role: "verified",
          locator: "Height (23-26 in males / 21-24 in females), weight (65-80 lb males / 55-70 lb females), hindquarters-high topline, clear amber eyes, brown/sedge/deadgrass oily coat (no black)"
        },
        {
          id: "akc-chesapeake-bay-retriever-breed-profile",
          role: "verified",
          locator: "Lifespan (10-13 years), independent/protective vs. affectionate family nature"
        },
        {
          id: "rkc-retriever-chesapeake-bay-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, hips/elbows/eyes/prcd-PRA/DM screenings"
        },
        {
          id: "skk-chesapeake-bay-retriever-profile",
          role: "verified",
          locator: "Rare shampooing to protect natural coat oils"
        },
        {
          id: "pmc-olivry-2012-cbr-pkp1-ed-sfs",
          role: "verified",
          locator: "PKP1 ED-SFS DNA screening"
        },
        {
          id: "boykin-spaniel-eic-dnm1-study-2011",
          role: "verified",
          locator: "DNM1 EIC DNA screening"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize AKC Official Standard, FCI Standard No. 263, ACC, RKC, SKK, SCC, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
