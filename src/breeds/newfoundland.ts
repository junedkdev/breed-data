import type { Breed } from "../schema/breed.types";

export const newfoundland: Breed = {
  slug: "newfoundland",
  name: "Newfoundland",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Newf",
    "Newfie",
    "Chien de Terre-Neuve",
    "Neufundländer",
    "Terranova"
  ],

  group: "Working",

  origin: {
    country: "Canada",
    region: "Newfoundland"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Newfoundland_dog_001.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Newfoundland_dog_001.jpg",
      title: "Newfoundland dog 001.jpg",
      description:
        "A mature Newfoundland outdoors, showing its broad massive head, calm benevolent gaze, small close-lying triangular ears, and dense water-resistant double coat.",
      creator: "illryion",
      uploader: "Ltshears",
      capturedOn: "2008-09-28",
      uploadedOn: "2008-11-02",
      width: 3292,
      height: 2466,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by illryion, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Newfoundland_dog_001.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Newfoundland_brown_2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Newfoundland_brown_2.jpg",
      title: "Newfoundland brown 2.jpg",
      description:
        "A mature brown male Newfoundland posed in side profile outside, highlighting its heavy-boned deep-bodied build, feathered muscular legs, and sturdy rudder-like tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-09-13",
      uploadedOn: "2020-09-15",
      width: 1615,
      height: 1351,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Newfoundland_brown_2.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "A massive, heavy-boned, and extraordinarily gentle working water dog from Newfoundland, Canada, famed for its oily water-resistant double coat, webbed feet, natural lifesaving swimming skill, and patient devotion to children.",

    description:
      "Combining immense bone, deep muscular strength, and a warm, benevolent gaze with effortless agility on land and in icy seas, the Newfoundland is one of the world's iconic giant working dogs. Slightly longer than tall with a level back, broad well-sprung ribs, and heavily feathered legs, it carries a wide, massive head with a gently arched crown, clean square muzzle, small deep-set dark brown eyes, and small rounded triangular ears lying close against the cheeks. Every physical trait reflects centuries of coastal work: a flat, oily, water-resistant double coat that springs back smoothly when brushed against the grain, large webbed cat-like feet driving a strong breaststroke rather than a choppy dog paddle, and a thick tail acting as an underwater rudder. Moving smoothly with a subtle roll of the skin, the Newfoundland is prized above all for sweetness of temperament—serene, dignified, quiet, and wonderfully patient with children, yet ready for fearless water rescues and heavy carting.",

    history:
      "Shaped on the rugged North Atlantic island of Newfoundland in eastern Canada, the breed worked beside coastal fishermen who relied on a hardy cold-water partner to haul fishing nets, retrieve gear from the sea, pull timber carts ashore, and rescue sailors from freezing swells. Although its distant origins remain debated—likely blending indigenous island dogs with large European mastiffs and maritime working dogs brought by early fishermen and seafarers—the breed matured in relative island isolation before gaining wide fame across nineteenth-century Europe. In Britain, the striking white-and-black variety earned the name Landseer after Victorian painter Sir Edwin Landseer featured it in celebrated canvases such as A Distinguished Member of the Humane Society. Newfoundlands even helped restore the St. Bernard alpine rescue line after a distemper outbreak decimated hospice kennels. Recognized internationally in the mid-twentieth century, the breed remains a cherished water-rescue athlete, draught dog, and gentle giant family companion.",

    originalPurpose:
      "Working alongside Newfoundland coastal fishermen to haul nets, pull heavy carts on land, and execute lifesaving rescues in frigid North Atlantic waters.",

    currentRoles: [
      "Devoted, gentle family companion",
      "Water-rescue and maritime-lifesaving working dog",
      "Draught-work and carting competitor",
      "Therapy dog and search-and-rescue partner"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "in",
      male: {
        min: 28,
        max: 28
      },
      female: {
        min: 26,
        max: 26
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 130,
        max: 150
      },
      female: {
        min: 100,
        max: 120
      }
    },

    lifespanYears: {
      min: 9,
      max: 10
    },

    coatType:
      "Flat, dense, oily, water-resistant double coat that falls back cleanly into place when rubbed against the nap. The moderately long, coarse outer hair is straight or gently wavy (never curly) over a soft, thick undercoat that grows denser in winter and lighter in summer. Hair on the face, muzzle, and ears stays short and fine, while full feathering lines the backs of the legs and dense long hair covers the tail.",

    coatLength: "Medium",

    coatColors: [
      "Solid black (classic color; faint sun-bronze shading and small white touches on the chest, toes, and tail tip are permitted)",
      "Brown (ranging from chocolate to rich bronze, paired with matching brown nose pigment)",
      "White and black (historically called Landseer: white base with a black head—ideally with a white blaze—black saddle, and black croup and upper tail, with minimal ticking)",
      "Solid grey (recognized in North America; lighter brown eyes are accepted in brown and grey dogs)"
    ],

    sheddingLevel:
      "High; the heavy double coat sheds steadily year-round and blows its dense soft undercoat profusely in spring and autumn",

    droolingLevel:
      "High; soft flews and deep jowls produce generous drool and slobber—especially after drinking, eating, excitement, or warm weather—making a drool cloth part of daily life",

    distinctiveFeatures: [
      "Massive, heavy-boned, deep-bodied giant outline slightly longer from shoulder point to buttock than tall at the withers, projecting smooth power rather than heaviness",
      "Average mature withers height of 28 inches in males and 26 inches in females",
      "Approximate mature weight of 130 to 150 pounds in males and 100 to 120 pounds in females",
      "Broad massive head (lighter in females) with a gently arched crown, clear occiput, gradual stop, square deep wrinkle-free muzzle, soft flews, and a scissor or level bite",
      "Relatively small, wide-set, moderately deep dark brown eyes showing no haw (lighter brown allowed on brown and grey dogs) conveying softness and kindness",
      "Small, rounded-tip triangular drop ears set level with or slightly above the brow, lying close to the head and reaching the inner eye corner when drawn forward",
      "Broad, deep chest with well-sprung ribs reaching at least to the elbow (elbow-to-ground roughly half of height) and a nearly level underline never tucked up",
      "Large, rounded, compact webbed cat feet built for strong swimming propulsion",
      "Broad-based, powerful tail reaching to or just below the hock that acts as a swimming rudder—hanging gently curved at rest and extending out in motion without curling over the back",
      "Smooth, rhythmic single-tracking gait accompanied by a signature slight roll of the skin"
    ]
  },

  temperament: {
    traits: [
      "Exceptionally sweet-natured, gentle, calm, and benevolent—sweetness of temperament is the breed's foremost hallmark",
      "Famously patient, watchful, and loving with children, earning a long reputation as a gentle family guardian",
      "Serene, dignified, and relaxed indoors yet playful, cheerful, and creative when engaged",
      "Naturally friendly toward polite visitors while staying calmly watchful over its household without unprovoked aggression",
      "Deeply loyal, sensitive to human voice tone, and eager to please its family",
      "Driven by a strong, natural swimming and water-retrieving instinct that makes lakes, pools, and shorelines irresistible",
      "Usually quiet indoors, barking primarily when genuinely excited or alerting the household"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 4,
      barking: 2,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; an easygoing giant indoors that thrives on steady daily walks, draught work, and low-impact swimming—while growing puppies need strict exercise moderation to protect developing giant bones and ligaments",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Swimming, water retrieving, and structured water-rescue training (ideal low-impact giant-breed conditioning)",
        "Steady daily leash walks during cool morning or evening hours",
        "Carting, wagon pulling, and organized draught-work exercises for fully mature adults",
        "Calm obedience, rally, therapy visits, and cool-weather yard time"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Line-brush and comb down to the skin several times per week—and daily during spring and autumn coat blows—using a long-pin slicker brush, undercoat rake, and wide-toothed metal comb, focusing behind the ears, chest, armpits, belly, and hindquarter feathering to prevent felted mats.",

      bathing:
        "Bathe every four to eight weeks (or after muddy swims) with a mild dog shampoo; comb out every tangle beforehand and dry completely down to the skin with a high-velocity dryer so trapped moisture does not trigger hot spots.",

      notes: [
        "Never shave the oily water-resistant double coat short; clipping harms coat texture, strips sun and insect protection, and disrupts temperature regulation. Limit neatening trims to excess hair around the webbed feet, hocks, and sanitary zones.",
        "Keep clean towels handy to wipe the soft flews, chin, and chest after drinking and meals.",
        "Check and thoroughly dry the close-lying triangular drop ears weekly—and after every swim—to prevent moisture-driven ear infections.",
        "Keep nails trimmed regularly and brush teeth several times per week using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, willing, and eager to please under gentle positive training—though early leash manners are vital because puppies grow rapidly toward 100 to 150 pounds",

      tips: [
        "Teach loose-leash walking, calm greetings, and dependable recall from early puppyhood before adult giant strength makes pulling hazardous.",
        "Use warm, calm, reward-based training with praise and measured treats; harsh corrections crush confidence in this sensitive gentle giant.",
        "Build steady self-control around lakes, pools, and streams so its strong water-rescue instinct stays safe and responsive to cues.",
        "Introduce grooming tables, high-velocity dryers, paw handling, and vehicle ramps early while the puppy is easy to guide."
      ],

      socialization:
        "Calm, upbeat early exposure to diverse people, friendly dogs, slick indoor flooring, veterinary clinics, and grooming sessions reinforces its famously serene, confident character."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and cool maritime climates, matching the freezing North Atlantic winters and icy waters where the breed developed",
        "Four-season temperate climates with reliable air-conditioned indoor shelter in summer",
        "Hot, humid climates carry a serious overheating risk; keep the dog indoors in cool air conditioning during midday heat, offer constant cold water, and walk only at dawn or dusk"
      ],

      aloneTimeTolerance:
        "Low to moderate; calm and happy napping indoors once exercised, yet deeply family-bonded and unhappy if isolated outside in a yard or left alone for long workdays."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial giant-breed dog food, strictly using a controlled-calcium, moderate-calorie large/giant-breed puppy diet throughout skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily during rapid first-year growth on a controlled giant-breed puppy formula built to keep growth slow, steady, and lean.",
      adult:
        "Two measured meals daily to sustain condition and help lower acute stomach fullness.",
      senior:
        "Two carefully portioned meals daily tailored for slower giant-breed metabolism, heart support, and joint comfort."
    },

    guidelines:
      "Weigh or measure every meal accurately and feel beneath the thick double coat weekly to verify that the ribs remain easy to feel without excess fat. Because even 10 to 15 extra pounds sharply accelerates hip dysplasia, elbow arthritis, and cruciate ligament tears in a 100- to 150-pound dog, strict weight management matters from puppyhood onward. Split adult rations into two smaller meals, enforce calm rest around mealtimes, and keep cool fresh water continuously available.",

    considerations: [
      "Feed growing puppies a balanced giant-breed growth diet with controlled energy and calcium—never add unprescribed calcium supplements, which can worsen developmental bone and elbow disorders.",
      "Because this broad, deep-chested giant is vulnerable to life-threatening gastric dilatation-volvulus (GDV / bloat), feed two smaller daily meals, avoid hard exertion for at least an hour around meals, and discuss preventive gastropexy with a veterinarian.",
      "Count all training rewards inside the daily calorie budget.",
      "Switch diet formulas gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Giant-breed puppy growth nutrition and adult joint or cardiac feeding plans should always be individualized with a veterinarian."
  },

  health: {
    overview:
      "The Newfoundland is a beloved giant working breed with a typical life expectancy of 9 to 10 years, carrying several well-established hereditary cardiac, metabolic, and orthopedic priorities that conscientious breeders screen for closely. Chief among these are congenital Subvalvular Aortic Stenosis (SAS), autosomal-recessive Type I-A Cystinuria caused by a nonsense mutation (C663T) in the SLC3A1 gene—fully preventable via DNA testing—and high giant-breed susceptibility to hip dysplasia, elbow dysplasia, and heritable cranial cruciate ligament rupture (CCLR). Additional breed concerns include Dilated Cardiomyopathy (DCM), acute gastric dilatation-volvulus (bloat), eyelid conformation faults (entropion/ectropion), heatstroke vulnerability, and moist dermatitis beneath its thick double coat.",

    commonConditions: [
      "Subvalvular Aortic Stenosis (SAS) — an inherited congenital narrowing of the left ventricular outflow tract below the aortic valve that strains the heart and risks arrhythmias, exercise intolerance, congestive heart failure, or early-adulthood sudden death; requires cardiologist auscultation and Doppler echocardiography (a 14-year French screening study of 921 Newfoundlands showed that disciplined echocardiographic screening kept screened-cohort prevalence below 1%)",
      "Cystinuria Type I-A (SLC3A1-related) — an autosomal-recessive kidney amino-acid reabsorption defect caused by a nonsense mutation (C663T) in exon 2 of the SLC3A1 gene, leading to urinary cystine stones and potentially fatal urinary blockage (especially in males); completely preventable via pre-breeding DNA screening",
      "Hip dysplasia and elbow dysplasia — developmental joint malformation leading to painful osteoarthritis in heavy-boned giant breeds; monitored through mandatory pre-breeding radiographic evaluations",
      "Cranial Cruciate Ligament Rupture (CCLR) — partial or complete tearing of the stabilizing knee ligament causing hind-leg lameness and arthritis; peer-reviewed pedigree research in Newfoundlands confirmed a clear genetic basis alongside weight and mechanical load",
      "Gastric dilatation-volvulus (GDV / bloat) — sudden, life-threatening stomach gas distension and twisting demanding immediate emergency surgery, a major deep-chested giant-breed hazard",
      "Dilated Cardiomyopathy (DCM) and eyelid conformation disorders (entropion / ectropion) — acquired heart-muscle weakening and inward- or outward-rolling eyelids warranting veterinary cardiac and ophthalmic monitoring",
      "Otitis externa (ear infections), acute moist dermatitis (hot spots), and heatstroke — conformation- and coat-linked risks tied to close-lying drop ears, moisture trapped in dense fur after swimming, and heavy double-coat insulation in warm weather"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding clearances for both parents: radiographic hip and elbow evaluations, board-certified veterinary cardiologist clearance (ideally including Doppler echocardiography), DNA clearance for SLC3A1 cystinuria, and veterinary ophthalmologist eye examination.",
      "Protect developing giant joints by avoiding forced running, high jumping, and repetitive stairs until growth plates close around 18 to 24 months, and use non-slip rugs and vehicle ramps.",
      "Keep body weight strictly lean throughout life, feed two divided adult meals with calm post-meal rest, and recognize emergency signs of bloat (unproductive retching, tight swollen belly), heatstroke, and urinary blockage in males.",
      "Dry the close-lying drop ears and thick undercoat thoroughly down to the skin after every swim to prevent ear infections and moist hot spots.",
      "Schedule yearly veterinary wellness exams (including cardiac auscultation) and keep core vaccinations and year-round parasite prevention current."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation",
      "Pre-breeding radiographic elbow dysplasia evaluation",
      "Congenital cardiac evaluation by a board-certified veterinary cardiologist (echocardiogram recommended for breeding stock to screen for SAS)",
      "DNA test for Cystinuria Type I-A (SLC3A1 C663T nonsense mutation)",
      "Board-certified veterinary ophthalmologist eye examination"
    ],

    dentalCare:
      "Brush teeth several times per week using enzymatic dog toothpaste and book routine veterinary dental checks to keep the strong jaws and scissor or level bite healthy.",

    earCare:
      "Inspect and thoroughly dry the small, close-lying triangular drop ears weekly—and after every swim—to clear trapped moisture, wax, or debris and prevent ear infections.",

    skinCare:
      "Dry the dense double coat completely to the skin after swimming or bathing and part the fur weekly during line-brushing to spot mats, ticks, or moist dermatitis (hot spots) early."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Families with spacious homes and fenced yards wanting a serene, famously patient, child-loving gentle giant",
      "Owners in cool or temperate climates with safe access to lakes, beaches, or trails for swimming and steady walks",
      "People ready to embrace heavy seasonal shedding, generous drool, thorough weekly line-brushing, and giant-breed food and veterinary budgets",
      "Handlers interested in water-rescue training, draught carting, or therapy-dog work"
    ],

    notIdealFor: [
      "Small apartments, homes with steep unavoidable stairs, or households with compact cars unable to transport a 100- to 150-pound dog",
      "Fastidious housekeepers bothered by drool on walls and furniture or abundant drifting fur",
      "Hot, humid outdoor lifestyles lacking reliable air-conditioned indoor refuge",
      "Owners unable to commit to early leash training, slow-growth puppy joint care, and giant-breed healthcare costs"
    ]
  },

  funFacts: [
    "Newfoundlands do not swim with a frantic dog paddle—aided by large webbed feet, deep lung capacity, and a broad rudder tail, they swim using a strong, rhythmic down-and-out breaststroke capable of towing people or small boats ashore.",
    "The black-and-white Newfoundland variety gained the name Landseer after nineteenth-century British painter Sir Edwin Landseer portrayed them repeatedly—most famously in his 1838 painting A Distinguished Member of the Humane Society.",
    "A Newfoundland named Seaman traveled with Meriwether Lewis and William Clark throughout their 1804–1806 Corps of Discovery expedition across North America, hunting game and guarding camp.",
    "In 1919, a heroic Newfoundland aboard the wrecked coastal steamer SS Ethie off Newfoundland swam through pounding surf to carry a lifeline ashore, helping rescue 92 passengers and crew.",
    "During the nineteenth century, Newfoundlands were brought to the Great St. Bernard Hospice in the Swiss Alps to help rebuild the St. Bernard alpine rescue line after a devastating distemper outbreak."
  ],

  faq: [
    {
      question: "What is a Newfoundland dog?",
      answer:
        "The Newfoundland is a giant, heavy-boned working water dog native to the Canadian island of Newfoundland, prized for its oily water-resistant double coat, webbed feet, natural lifesaving instincts, and famously sweet, serene family temperament."
    },
    {
      question: "How tall and heavy is a Newfoundland?",
      answer:
        "Adult males average 28 inches at the withers and typically weigh 130 to 150 pounds, while adult females average 26 inches and typically weigh 100 to 120 pounds."
    },
    {
      question: "How long does a Newfoundland live?",
      answer:
        "Like most giant breeds, the Newfoundland has an average life expectancy of 9 to 10 years, supported by lean weight control, joint protection, and preventive veterinary care."
    },
    {
      question: "Do Newfoundlands shed and drool a lot?",
      answer:
        "Yes—both shedding and drooling are high. Their thick double coat sheds year-round with heavy seasonal blows requiring thorough line-brushing several times a week, and their soft flews produce generous drool after drinking, eating, or warm activity."
    },
    {
      question: "Can a Newfoundland live in an apartment?",
      answer:
        "No. Even though it is calm, quiet, and relaxed indoors, its massive 100- to 150-pound frame, giant-breed stair limits, and love of cool outdoor space make a spacious house with a fenced yard far more practical."
    },
    {
      question: "Are Newfoundlands good with children and first-time owners?",
      answer:
        "They are widely known as one of the gentlest, most patient family dogs around children (with adult supervision so toddlers are not accidentally bumped). Committed first-time owners can succeed with one if they start positive leash training early and are ready for giant-breed grooming, drool, and medical costs."
    },
    {
      question: "How much exercise does a Newfoundland need?",
      answer:
        "Adults have moderate exercise needs—roughly 45 to 60 minutes daily of steady cool-weather walks, swimming, or draught work. Growing puppies must avoid forced running and jumping until 18 to 24 months old to protect developing hips, elbows, and knees."
    },
    {
      question: "What are the main health priorities for a Newfoundland?",
      answer:
        "Key breed-linked health priorities include Subvalvular Aortic Stenosis (SAS, a congenital heart defect screened by cardiologist echocardiography), autosomal-recessive SLC3A1 Cystinuria (urinary stones, preventable via DNA testing), hip and elbow dysplasia, cranial cruciate ligament rupture, bloat (GDV), Dilated Cardiomyopathy (DCM), and ear or skin infections after swimming."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-newfoundland-official-standard",
    "fci-newfoundland-nomenclature",
    "akc-newfoundland-official-standard",
    "akc-newfoundland-breed-profile",
    "ckc-newfoundland-profile",
    "rkc-newfoundland-breed-standard",
    "rkc-newfoundland-breed-profile",
    "nca-newfoundland-clearances",
    "pubmed-newfoundland-cystinuria-slc3a1-2006",
    "pubmed-reist-marti-2012-newfoundland-sas",
    "pmc-chetboul-2025-newfoundland-cardiac-screening",
    "pubmed-wilke-2006-newfoundland-cclr",
    "the-dog-api",
    "wikimedia-newfoundland-dog-001-illryion",
    "wikimedia-newfoundland-brown-2-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Verified domestic dog subspecies taxonomy via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-newfoundland-nomenclature",
          role: "verified",
          locator: "Official multilingual names: NEWFOUNDLAND (EN), CHIEN DE TERRE-NEUVE (FR), NEUFUNDLÄNDER (DE), TERRANOVA (ES)"
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Uses common short name 'Newf' and French name 'Terre-Neuve'"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Newfie"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 50, CKC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "AKC Working Group official standard"
        },
        {
          id: "rkc-newfoundland-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Working Group breed standard"
        },
        {
          id: "fci-newfoundland-nomenclature",
          role: "verified",
          locator: "Group 2 Pinscher and Schnauzer - Molossoid and Swiss Mountain and Cattledogs; Section 2.2 Molossian type, Mountain type; Not subject to a working trial"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Working"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group simplified to 'Working' matching AKC, RKC, CKC, and The Dog API (FCI classifies in Group 2) without section numbers, registry names, or working-trial qualifiers per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-newfoundland-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: CANADA"
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Canadian island province of Newfoundland heritage"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Newfoundland, Canada"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (Canada) and island province (Newfoundland) verified across FCI Nomenclature No. 50, CKC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "General Appearance (sweet-dispositioned, multipurpose land/water, draft work, natural lifesaving abilities), Coat, Gait (slight roll of skin)"
        },
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "BEHAVIOUR AND TEMPERAMENT, HEAD, TAIL (rudder), COAT, COLOUR"
        },
        {
          id: "fci-newfoundland-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-08-04"
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Origin and history (fishermen's helper, water rescues, Landseer painting by Sir Edwin Landseer, St. Bernard hospice revival)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: water rescue, hauling nets, cart pulling, gentle giant, webbed feet"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Rewritten in original prose from AKC Official Standard, FCI Standard No. 50, FCI Nomenclature, CKC profile, and cross-checked with The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "Head, Eyes, Ears (reach inner eye corner), Teeth (scissor/level), Neck/Topline/Body, Tail, Forequarters (elbow-to-ground ~1/2 height, webbed cat feet), Hindquarters, Coat (falls back when rubbed against nap), Color (black, brown, gray, white and black), Gait"
        },
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "Croup angle (~30°), soft flews, webbing between toes, tail as rudder, water-resistant double coat, FCI colour definitions (black, white and black, brown)"
        },
        {
          id: "rkc-newfoundland-breed-standard",
          role: "verified",
          locator: "Oily water-resistant outer coat, well-sprung ribs, level underline never tucked up"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All anatomical proportions, webbed cat feet, rudder tail, oily flat double coat, and colour varieties follow AKC, FCI Standard No. 50, and RKC standards; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "Average height for adult dogs is 28 inches, for adult bitches 26 inches."
        },
        {
          id: "fci-newfoundland-official-standard",
          role: "cited",
          locator: "Separately publishes average height in metric first: 71 cm (28 inches) for adult males, 66 cm (26 inches) for adult bitches."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: Males 71–76 cm, Females 66–71 cm"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published inches (28 in average male, 26 in average female) from the AKC Official Standard per Rule 9, consistent with CKC's 26–28 in range; FCI lists 71 cm / 66 cm and The Dog API lists 71–76 cm / 66–71 cm."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "Approximate weight of adult dogs ranges from 130 to 150 pounds, adult bitches from 100 to 120 pounds."
        },
        {
          id: "fci-newfoundland-official-standard",
          role: "cited",
          locator: "Separately states average weights of approximately 68 kg for males and approximately 54 kg for bitches."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: Males 59–68 kg, Females 45–54 kg"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published pounds (130 to 150 lb males, 100 to 120 lb females) from the AKC Official Standard per Rule 9; The Dog API reports corresponding metric values (59–68 kg males, 45–54 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-newfoundland-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 9-10 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 9–10 years"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified identically across AKC breed profile and The Dog API (9–10 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-newfoundland-breed-profile",
          role: "verified",
          locator: "Heavy double-coat shedding throughout the year with seasonal blows"
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; daily grooming recommended"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "Flews: Soft; corners of the mouth evident."
        },
        {
          id: "akc-newfoundland-breed-profile",
          role: "verified",
          locator: "High drooling level characteristic of soft-flewed giant water dogs"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "BEHAVIOUR AND TEMPERAMENT: Expression reflects benevolence and softness. Dignified, joyful and creative, known for sterling gentleness and serenity."
        },
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "General Appearance: Sweet-dispositioned dog, acts neither dull nor ill-tempered, devoted companion, natural lifesaving abilities."
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Friendly around strangers, barks mainly when excited, excellent with children."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, loyal, devoted, calm, intelligent"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "ckc-newfoundland-profile",
          role: "cited",
          locator: "Friendly, intelligent, loyal, gentle with children, barking mainly when excited"
        },
        {
          id: "akc-newfoundland-breed-profile",
          role: "cited",
          locator: "Sweet, patient, devoted family traits and moderate indoor energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented sterling gentleness, high child compatibility, low barking, and moderate daily energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "ckc-newfoundland-profile",
          role: "cited",
          locator: "Fast-growing breed needing early training, regular coat raking/brushing, water access"
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "cited",
          locator: "Daily grooming guidance, large house requirement, up to 1 hour daily exercise"
        }
      ],
      verifiedOn: null,
      note:
        "General giant water-dog care combining joint-friendly moderate exercise with intensive double-coat line-brushing, drool management, and heat precautions."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise up to 1 hour per day."
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Activity Level: Excellent swimmer, draught work, up to 1-2 hours daily outdoor activity depending on age and conditioning."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-newfoundland-breed-profile",
          role: "cited",
          locator: "Up to 1 hour daily baseline for mature adults"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (45 to 60 minutes) for mature adults; growing giant-breed puppies require strictly moderated low-impact activity."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Loves the outdoors and country living, especially near water."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-newfoundland-breed-standard",
          role: "verified",
          locator: "Characteristics: Evolved to withstand the rigours of extreme climate and the sea's adversity."
        },
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "Water-resistant double coat with soft, dense undercoat thicker in winter than summer."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "cited",
          locator: "Devoted companion deeply bonded to its family"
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
        "General giant-breed veterinary nutrition guidance emphasizing slow controlled puppy growth, lean adult body condition, and bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard giant-breed life-stage feeding schedule dividing adult rations into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nca-newfoundland-clearances",
          role: "verified",
          locator: "CHIC screening panel: Hip Dysplasia (OFA/PennHIP), Elbow Dysplasia (OFA), Congenital Cardiac Clearance (cardiologist echocardiogram recommended), and Cystinuria DNA test."
        },
        {
          id: "pubmed-newfoundland-cystinuria-slc3a1-2006",
          role: "verified",
          locator: "J Vet Diagn Invest 2006;18(1):102-105 (PMID 16566266): Autosomal-recessive cystinuria-related C663T SLC3A1 nonsense mutation in Newfoundland dogs."
        },
        {
          id: "pubmed-reist-marti-2012-newfoundland-sas",
          role: "verified",
          locator: "Vet Rec 2012;170(23):597 (PMID 22645160): Genetic evidence of inherited subaortic stenosis (SAS) in Newfoundland dogs."
        },
        {
          id: "pmc-chetboul-2025-newfoundland-cardiac-screening",
          role: "verified",
          locator: "PMC11781725 (2025): 14-year French cardiovascular screening program of 921 adult Newfoundlands documenting 0.9% AS and 0.2% PS in screened dogs and emphasizing ongoing screening."
        },
        {
          id: "pubmed-wilke-2006-newfoundland-cclr",
          role: "verified",
          locator: "JAVMA 2006;228(1):61-64 (PMID 16426167): Genetic basis of naturally occurring cranial cruciate ligament rupture (CCLR) in Newfoundlands."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes parent-club/kennel-club screening protocols and peer-reviewed genetics and cardiology research without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-reist-marti-2012-newfoundland-sas",
          role: "verified",
          locator: "Inherited subvalvular aortic stenosis (SAS) in Newfoundlands"
        },
        {
          id: "pmc-chetboul-2025-newfoundland-cardiac-screening",
          role: "verified",
          locator: "14-year echocardiographic screening results in 921 adult Newfoundlands (0.9% AS, 0.2% PS)"
        },
        {
          id: "pubmed-newfoundland-cystinuria-slc3a1-2006",
          role: "verified",
          locator: "C663T SLC3A1 nonsense mutation causing Type I-A cystinuria in Newfoundlands"
        },
        {
          id: "pubmed-wilke-2006-newfoundland-cclr",
          role: "verified",
          locator: "Inherited cranial cruciate ligament rupture (CCLR) in Newfoundlands"
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Significant breed health concerns: cystinuria, hip dysplasia, elbow dysplasia, and ocular checks (Breed Watch Category 2)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies molecularly characterized SLC3A1 cystinuria, peer-reviewed inherited SAS and CCLR, and screened hip/elbow dysplasia from giant-breed bloat, DCM, and moisture-linked ear/skin precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nca-newfoundland-clearances",
          role: "cited",
          locator: "Pre-breeding hip, elbow, cardiologist cardiac, and cystinuria DNA screening"
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "cited",
          locator: "Pre-breeding cystinuria DNA, hip, elbow, and eye testing"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Newfoundlands."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nca-newfoundland-clearances",
          role: "verified",
          locator: "Required CHIC screenings: Hip Dysplasia (OFA or PennHIP), Elbow Dysplasia (OFA), Congenital Cardiac Clearance (cardiologist echocardiogram recommended), and Cystinuria DNA test."
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Good Practice tests (Cystinuria DNA, BVA/KC Hips, BVA/KC Elbows) and Best Practice test (BVA/KC/ISDS Eye Scheme)."
        },
        {
          id: "pmc-chetboul-2025-newfoundland-cardiac-screening",
          role: "verified",
          locator: "Supports continued transthoracic echocardiographic screening for congenital aortic and pulmonic stenosis in breeding Newfoundlands."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes NCA/OFA CHIC and Royal Kennel Club health screening panels without naming registries or clubs in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "cited",
          locator: "Teeth meet in a scissors or level bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "cited",
          locator: "Ears: Relatively small and triangular with rounded tips, lying close to the head."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear drying and inspection protocol for swimming dogs."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-newfoundland-breed-standard",
          role: "cited",
          locator: "Double, flat, dense oily outer coat over soft dense undercoat."
        }
      ],
      verifiedOn: null,
      note: "General skin drying and hot-spot prevention guidance for heavy double-coated water dogs."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-newfoundland-breed-profile",
          role: "cited",
          locator: "Large house requirement, daily grooming, shedding, gentle loyal family companion"
        },
        {
          id: "ckc-newfoundland-profile",
          role: "cited",
          locator: "Excellent with children, loves outdoors and water, fast-growing giant needing early training"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene, child-friendly gentle-giant temperament against massive space needs, drool, heavy shedding, heat sensitivity, and giant-breed expenses."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-newfoundland-official-standard",
          role: "verified",
          locator: "Webbed toes and broad tail acting as a swimming rudder"
        },
        {
          id: "ckc-newfoundland-profile",
          role: "verified",
          locator: "Sir Edwin Landseer painting 'A Distinguished Member of the Humane Society' and St. Bernard hospice revival"
        },
        {
          id: "akc-newfoundland-breed-profile",
          role: "verified",
          locator: "Historic water-rescue heritage including Seaman (Lewis and Clark) and SS Ethie rescue lore"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified anatomical, artistic, and historical breed facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-newfoundland-official-standard",
          role: "verified",
          locator: "Average height (28 in males / 26 in females), weight (130-150 lb males / 100-120 lb females), coat, sweet temperament"
        },
        {
          id: "akc-newfoundland-breed-profile",
          role: "verified",
          locator: "Lifespan (9-10 years), shedding, drooling, training"
        },
        {
          id: "rkc-newfoundland-breed-profile",
          role: "verified",
          locator: "Large house requirement, daily grooming, exercise guidance, hip/elbow/cystinuria/eye screening"
        },
        {
          id: "nca-newfoundland-clearances",
          role: "verified",
          locator: "SAS cardiac echocardiogram, SLC3A1 cystinuria DNA, hip and elbow screening"
        },
        {
          id: "pubmed-wilke-2006-newfoundland-cclr",
          role: "verified",
          locator: "Cranial cruciate ligament rupture predisposition"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize AKC Official Standard, FCI Standard No. 50, CKC, RKC, NCA, and peer-reviewed veterinary research without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
