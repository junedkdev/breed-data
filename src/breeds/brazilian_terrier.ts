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

  group:
    "Terriers; Section 1 — Large and medium-sized Terriers (without working trial)",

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
        "An adult tricolour Brazilian Terrier standing in profile at an exhibition, clearly showing its slender square outline with softly curved lines, smooth close-lying white coat with dark brown and tan markings, triangular head, and half-pricked folded ears.",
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
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Terrier_brasileiro.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Terrier_brasileiro.jpg",
      title: "Terrier brasileiro.jpg",
      description:
        "A black-and-tan tricolour Brazilian Terrier photographed outdoors, showcasing its keen alert expression, dark rounded eyes, classic tan eyebrow and muzzle markings, triangular half-pricked ears, and sleek white body coat.",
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
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A slender, energetic, and always-tricolour native Brazilian terrier fondly nicknamed the 'Fox Paulistinha,' blending crisp farm-ratting agility and alert watchdog vigilance with playful, gentle devotion to its family and a wash-and-wear smooth coat.",

    description:
      "The Brazilian Terrier—known in its homeland as the Terrier Brasileiro or Fox Paulistinha—is a medium-sized, slender, and remarkably agile terrier whose square outline is softened by gracefully curved body lines rather than blocky angles. Standing 35 to 40 cm for males and 33 to 38 cm for females on thin dry forelegs and strongly muscled wider-set hindquarters, it covers ground with quick, short, elegant strides. Its signature triangular head narrows cleanly from wide-set ears toward a truncated-cone muzzle, featuring a rounded skull with a well-developed frontal groove, a marked stop, tight dry lips, a complete 42-tooth scissor bite, large rounded forward-looking eyes brimming with alertness, and triangular half-pricked ears folding neatly toward the outer eye corners. Always tricolour beneath a short, smooth, close-lying rat-like coat—predominantly white with black, blue, brown, or isabella patches accented by mandatory rich tan points above the eyes, along the muzzle sides, and on the ear edges—it may be born with either a long gently curved tail or a natural short bobtail. Restless, quick-witted, loving with its own circle, and naturally wary of unfamiliar strangers, it excels as an alarm watchdog, nimble dog-sports competitor, and spirited family companion.",

    history:
      "One of only two internationally recognized native dog breeds of Brazil, the Brazilian Terrier took shape across Brazilian estates during the nineteenth and early twentieth centuries. According to traditional breed history, young Brazilians studying at European universities—especially in France and England—often returned home married with small European terrier-type companions (including Smooth Fox Terrier-type ratters, while maritime history also points to small shipboard ratting terriers brought by earlier navigators). Settling on rural Brazilian farms and coffee estates, these nimble dogs interbred with small local farm dogs, fixing a distinct, hardy, fast-moving tricolour phenotype within just a few generations. As Brazil urbanized, rural families and estate workers brought their prized 'Fox Paulistinhas' into burgeoning cities, where the breed adapted seamlessly to household companion life and even earned fame as an agile circus performer thanks to its rapid learning ability. Provisional international recognition followed in March 1995, definitive recognition was granted in May 2007, and early recognition in the United States began in May 2023. Outside Brazil, the breed has built a dedicated following in Scandinavia—especially Finland—where enthusiasts treasure it for agility, obedience, and rally sports.",

    originalPurpose:
      "Hunting rats and small game, sounding the alarm as an estate watchdog, and serving as an adaptable farmstead and urban family companion across Brazil.",

    currentRoles: [
      "Playful, closely bonded urban or rural family companion",
      "Alert, vocal household alarm watchdog",
      "Agile canine-sports athlete (agility, obedience, rally, barn hunt, earthdog, canicross, and tracking)",
      "Small-game ratter and occasional farmstead helper in Brazil"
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

    lifespanYears: null,

    coatType:
      "Short, smooth, fine (yet not soft), and tightly close-lying single coat with no undercoat—dense enough that the skin never shows through, growing slightly finer over the head, ears, throat, inner forelegs, and backs of the thighs (thinning, long, or atypical hair is faulted).",

    coatLength: "Short",

    coatColors: [
      "Predominantly white ground with black markings and mandatory tan points above the eyes, on both sides of the muzzle, and inside/along the edges of the ears (black tricolour)",
      "Predominantly white ground with brown (liver) markings and mandatory tan points (brown tricolour)",
      "Predominantly white ground with blue markings and mandatory tan points (blue tricolour)",
      "Predominantly white ground with isabella (fawn) markings and mandatory tan points (isabella tricolour); the head must always display dark markings on the frontal region and ears, with optional harmonious white blaze"
    ],

    sheddingLevel:
      "Moderate seasonally; the sleek, short single coat needs minimal brushing most of the year while shedding more noticeably twice annually",

    droolingLevel:
      "Low; dry, firm, close-fitting lips that seal cleanly over the teeth keep drooling virtually absent",

    distinctiveFeatures: [
      "Slender, balanced, square-proportioned terrier (shoulder-to-iliac length matching height at the withers) defined by gracefully curved body lines rather than sharp blocky angles",
      "Height at the withers of 35 to 40 cm for males and 33 to 38 cm for females",
      "Adult weight of approximately 7 to 10 kg for males and 6 to 8 kg for females (overall approximately 10 kg maximum)",
      "Firm straight topline rising slightly from the pronounced withers to a slightly sloping croup (downward topline is a severe fault; flat croup disqualified)",
      "Distinctive triangular head viewed from above—broad between wide-set ears and tapering sharply from the eyes to a truncated-cone muzzle—with a well-developed medial frontal groove, marked stop, dry cheeks, and complete 42-tooth scissor bite (over-/undershot bite disqualified)",
      "Large, rounded, moderately prominent forward-looking eyes positioned halfway between occiput and nose tip, dark as possible for the coat (bluish grey permitted in blue dogs; brown, green, or blue in brown dogs; light-to-dark amber also permitted in isabella dogs)",
      "Lateral eye-level triangular pointed ears carried half-pricked with the folded tip pointing toward the outer eye corner (fully erect ears disqualified)",
      "Low-set vigorous tail that is either naturally short (bobtail) or long (never reaching below the hock), carried happily in a gentle curve without curling over the back",
      "Straight thin dry forelegs (~110-degree shoulder-to-upper-arm angle) paired with strongly muscled wider-set hindquarters and tight feet whose two middle toes are longer (hind toes longer than front toes)",
      "Short smooth rat-like single coat that is always tricolour—predominantly white with black, blue, brown, or isabella markings plus tan points above the eyes, muzzle sides, and ear edges"
    ]
  },

  temperament: {
    traits: [
      "Restless, alert, active, keen, and bubbling with classic terrier curiosity and lifelong playfulness",
      "Deeply loving, affectionate, gentle, and closely attached to its immediate family and familiar friends—thriving on human closeness",
      "Naturally suspicious, cautious, or reserved around unfamiliar strangers, making calm early puppy socialization essential",
      "Vigilant and vocal alarm watchdog, promptly barking to announce unfamiliar footsteps, visitors, or unusual sounds",
      "Highly intelligent, quick-learning, and eager to work alongside its owner in agility, tricks, rally, or scent games",
      "Retains strong small-game and ratting prey drive, requiring careful supervision around household pet rodents, rabbits, or birds",
      "Dislikes prolonged solitary isolation and thrives best as an active participant in daily family life"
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
        "High; an energetic, quick-footed working terrier needing consistent daily brisk walks, vigorous play, and structured canine sports or brain work to channel its lively energy constructively",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk daily walks, trail hikes, or canicross on a secure leash",
        "High-speed canine sports including agility, obedience, rally, barn hunt, earthdog, and game tracking",
        "Energetic fetch, trick training, and interactive food-puzzle scent games",
        "Supervised free running inside a tightly secured, escape-proof fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Extremely simple wash-and-wear single coat—requires little brushing during most of the year, stepping up to two or three sessions a week with a rubber hound mitt or soft bristle brush during the twice-yearly shedding seasons.",

      bathing:
        "Bathe infrequently—only when genuinely dirty—using a mild canine shampoo.",

      notes: [
        "Inspect the triangular half-pricked ears regularly—especially during baths—for wax buildup, dirt, or redness.",
        "Trim nails regularly so the tight, elongated middle toes maintain proper alignment and traction.",
        "Provide a well-fitted warm winter dog coat during long outdoor walks in cold or freezing climates, as its thin short coat lacks an insulating undercoat.",
        "Brush teeth several times weekly using canine enzymatic toothpaste to keep the 42-tooth scissor bite clean and healthy."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; extraordinarily bright and quick to master complex tricks and sports (historically a celebrated circus dog), yet sensitive and terrier-spirited—requiring gentle, upbeat, consistent training from early puppyhood",

      tips: [
        "Start gentle, positive, reward-based puppy training and handling early; keep lessons fun, varied, and free of harshness.",
        "Teach a reliable 'quiet' cue early to channel its natural alert watchdog barking politely in apartments or urban neighbourhoods.",
        "Always walk on a secure leash or exercise inside securely fenced grounds, as a fast-moving squirrel or rodent can trigger instant chase.",
        "Channel keen intelligence into structured sports such as agility, rally, nosework, or barn hunt."
      ],

      socialization:
        "Broad, calm, positive early exposure to unfamiliar people, friendly dogs, children, and noisy city environments is essential so its natural stranger wariness matures into steady, confident poise."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Warm, tropical, and temperate climates—originating in Brazil, its thin close-lying single coat handles warm weather gracefully with shade and water",
        "Adaptable to both city apartments and country farms when given consistent daily walks, sports, and mental engagement",
        "Cold winter climates require a snug insulated dog jacket for extended outdoor walks and warm indoor bedding, as its short single coat provides minimal cold insulation"
      ],

      aloneTimeTolerance:
        "Low; strongly attached to its family and thriving on attention and closeness, a Brazilian Terrier dislikes long periods alone and may bark or grow restless if left isolated."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced dog food formulated for active small-to-medium sporting and terrier breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age to support steady, lean skeletal development.",
      adult:
        "Two measured meals daily to sustain active terrier energy and lean athletic muscle.",
      senior:
        "Two portion-controlled meals daily tailored for reduced caloric needs and joint comfort."
    },

    guidelines:
      "Measure every meal accurately to keep this slender 6 to 10 kg terrier trim, agile, and well-muscled—excess weight places avoidable strain on its kneecaps (patellas) and quick-turning athletic joints. Divide daily adult food into two portions, count all training treats within the daily calorie budget, and provide clean fresh water continuously.",

    considerations: [
      "Keep adults strictly lean to help protect stifle joints and lower mechanical stress in dogs susceptible to patellar luxation.",
      "Count tiny, low-calorie training rewards inside the daily ration during frequent trick or agility sessions.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Caloric needs differ between competitive agility or working farm terriers and quieter apartment companions. Consult a veterinarian to establish exact daily portions."
  },

  health: {
    overview:
      "The Brazilian Terrier is widely regarded as a hardy, rustic breed with relatively few established breed-specific diseases, yet peer-reviewed canine genetics has identified two crucial DNA-testable conditions that responsible breeders must manage strictly. First is Mucopolysaccharidosis Type VII (MPS VII / Sly Syndrome), a fatal autosomal-recessive lysosomal storage disorder mapped in 2012 to a Brazilian Terrier-specific missense mutation in the beta-glucuronidase gene (GUSB:c.866C>T; p.P289L): affected puppies develop severe spondyloepiphyseal skeletal dysplasia, crooked forelimb joints, hind-limb hyperlaxity, dwarfism, and 35% growth retardation by 3 to 4 weeks of age—and nearly one-third of 202 tested dogs carried the mutation at discovery, making pre-breeding DNA screening indispensable to prevent affected litters. Second is the autosomal-dominant T-box (TBXT:c.189C>G) natural bobtail variant, which is embryonic lethal when homozygous; Nordic breeding regulations therefore explicitly prohibit mating two bobtailed dogs together. Clinical screening for patellar luxation, periodic veterinary eye checks, and maintaining a broad genetic base outside Brazil complete prudent breed health management.",

    commonConditions: [
      "Mucopolysaccharidosis Type VII (MPS VII, GUSB-related) — a severe, fatal autosomal-recessive lysosomal storage disease caused by a breed-specific missense mutation in GUSB (c.866C>T; p.P289L) mapped in 2012; affected puppies present within the first 4 weeks with severe spondyloepiphyseal dysplasia, dwarfism, brachycephalic facial features, crooked radiocarpal joints, and hind-limb hyperlaxity (with nearly one-third of 202 tested Brazilian Terriers carrying the allele at discovery); completely preventable via pre-breeding DNA testing",
      "Homozygous bobtail embryonic lethality (TBXT-related) — natural short tails in Brazilian Terriers are caused by the autosomal-dominant ancestral T-box mutation (TBXT:c.189C>G), which is lethal in utero when inherited from both parents; bobtail-to-bobtail matings are prohibited in Nordic breeding regulations",
      "Patellar luxation — intermittent or permanent kneecap slipping documented as a low-frequency breed concern screened clinically by veterinarians prior to breeding",
      "Hereditary eye disorders — monitored prudently via periodic veterinary ophthalmologist examinations in European breeding programmes",
      "Small-population genetic-diversity considerations outside Brazil — limited registered populations in Europe and North America underscore avoiding overuse of popular sires to maintain low inbreeding",
      "Cold sensitivity and periodontal tartar — practical coat- and size-linked considerations stemming from its short undercoat-free single coat and compact jaws"
    ],

    preventiveCare: [
      "Verify documented pre-breeding health clearances for both parents: DNA test for Mucopolysaccharidosis Type VII (MPS VII / GUSB c.866C>T) ensuring two carriers are never mated together, natural bobtail status/TBXT DNA verification ensuring two bobtails are never bred together, clinical veterinary patellar luxation evaluation, and periodic specialist veterinary ophthalmologist eye examination.",
      "Keep the dog strictly lean on measured meals divided into two daily portions to protect its stifle joints and agile movement.",
      "Dress the dog in a warm coat during extended winter walks in freezing climates, brush teeth several times weekly, and check ears and nails regularly.",
      "Schedule annual veterinary wellness examinations and maintain core vaccinations and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "DNA test for Mucopolysaccharidosis Type VII (MPS VII / GUSB c.866C>T) prior to breeding",
      "Clinical veterinary patellar luxation evaluation prior to breeding",
      "Bobtail (TBXT:c.189C>G) DNA testing / strict avoidance of bobtail-to-bobtail matings",
      "Periodic ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the 42-tooth scissor bite and gums healthy.",

    earCare:
      "Inspect the triangular half-pricked ears weekly—and during occasional baths—for wax buildup, dirt, odour, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Brush the sleek, short single coat with a rubber mitt during seasonal moults and check the dry, close-fitting skin for ticks, minor scratches, or cold-weather dryness."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active singles, couples, and families wanting a portable 6 to 10 kg, wash-and-wear, deeply loving, playful companion",
      "Apartment or house dwellers committed to 60 to 90 minutes of daily brisk walks, play, and early barking guidance",
      "Canine-sports enthusiasts looking for a nimble, fast-learning partner for agility, rally, obedience, barn hunt, earthdog, or canicross",
      "Committed first-time owners willing to provide gentle positive training, broad puppy socialization, and plenty of daily company"
    ],

    notIdealFor: [
      "Households expecting a silent dog or leaving a closely bonded terrier alone indoors for long workdays",
      "Homes with free-roaming pet rodents, rabbits, or small cage pets given its keen ratting and small-game instincts",
      "Sedentary owners unwilling to meet high daily terrier energy and mental stimulation needs",
      "Unfenced outdoor lifestyles where prey chasing could pull the dog into traffic"
    ]
  },

  funFacts: [
    "In Brazil, the Brazilian Terrier is affectionately nicknamed the 'Fox Paulistinha'—honouring the state of São Paulo—and is one of only two native Brazilian dog breeds recognized internationally.",
    "Thanks to its sharp intelligence, springy agility, and eagerness to master complex tricks, the Brazilian Terrier was famously used for many years as a circus performing dog.",
    "Brazil's national postal service honoured the Brazilian Terrier's cultural popularity by featuring the breed on an official postage stamp.",
    "Unlike the sharper, straight-lined Smooth Fox Terrier, a true Brazilian Terrier has a square body framed by gracefully curved outlines, a topline rising gently toward the croup, and is always tricolour with mandatory tan points.",
    "Some Brazilian Terriers are born naturally short-tailed due to an ancestral T-box gene mutation; because inheriting two copies is lethal before birth, responsible breeders never mate two natural bobtails together."
  ],

  faq: [
    {
      question: "What is a Brazilian Terrier?",
      answer:
        "The Brazilian Terrier (Terrier Brasileiro or Fox Paulistinha) is a slender, square-built, always-tricolour native Brazilian terrier developed from European ratting terriers and local farm dogs, celebrated for its smooth coat, keen alertness, quick trainability, and playful family affection."
    },
    {
      question: "How tall and heavy is a Brazilian Terrier?",
      answer:
        "Adult males stand 35 to 40 cm at the withers and weigh roughly 7 to 10 kg, while adult females stand 33 to 38 cm and weigh roughly 6 to 8 kg."
    },
    {
      question: "How long does a Brazilian Terrier live?",
      answer:
        "No single official lifespan range is published in primary international breed blueprints, though lean nutrition, dental care, active exercise, and preventive veterinary screening support healthy longevity typical of hardy small-to-medium terriers."
    },
    {
      question: "Can a Brazilian Terrier live in an apartment?",
      answer:
        "Yes—its compact 6 to 10 kg size and sleek low-maintenance coat adapt smoothly to city apartments as well as country homes, provided it receives 60 to 90 minutes of daily brisk walks and play, regular family company, and early guidance for its alert watchdog barking."
    },
    {
      question: "How much grooming and shedding should I expect from a Brazilian Terrier?",
      answer:
        "Coat care is effortless: its short, smooth, close-lying single coat needs minimal brushing most of the year, increasing to two or three times weekly during its twice-yearly shedding periods, with baths only when genuinely dirty plus regular nail trims, ear checks, and toothbrushing."
    },
    {
      question: "Are Brazilian Terriers good with families, strangers, and other pets?",
      answer:
        "They are deeply affectionate, gentle, and playfully devoted to their own family and familiar friends, while tending to be cautious or suspicious of unfamiliar strangers unless well socialized from puppyhood. Because of strong ratting and small-game instincts, they require careful supervision around small household pets."
    },
    {
      question: "Are Brazilian Terriers easy to train?",
      answer:
        "Yes—they are remarkably intelligent and learn new cues and sports (such as agility, obedience, rally, barn hunt, and tricks) very quickly when taught gently with upbeat, reward-based consistency starting early."
    },
    {
      question: "What are the main health concerns for a Brazilian Terrier?",
      answer:
        "Generally a rustic, hardy breed, its primary documented health priorities are DNA-testable Mucopolysaccharidosis Type VII (MPS VII / GUSB mutation—preventable by screening parents before breeding), avoiding bobtail-to-bobtail matings due to homozygous TBXT lethality, clinical screening for patellar luxation, and periodic veterinary eye exams."
    }
  ],

  references: [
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
      reliability: "unverified",
      sources: [],
      verifiedOn: null,
      note:
        "Canis lupus familiaris is used as the standard domestic-dog taxonomic label across the catalog; it is not stated in breed standards."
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
          id: "wikimedia-terrier-brasileiro-svenska-massan",
          role: "cited",
          locator: "Common Brazilian popular name 'Fox Paulistinha'"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Nomenclature No. 341 and Finnish Kennel Club records; Fox Paulistinha is the established Brazilian nickname."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country of origin (Brazil) verified directly from FCI Standard No. 341 and FCI Nomenclature No. 341."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 341, FCI Nomenclature No. 341, AKC, SKK, and SCC specify Brazil as a whole without restricting official breed origin to a single Brazilian state."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 341 (2022), FCI Nomenclature No. 341, AKC, SKK, and peer-reviewed literature."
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
      verifiedOn: "2026-12-02",
      note:
        "All proportions, triangular head, eye-colour variety rules, half-pricked ears, rising topline, natural bobtail/long tail, rat-like single coat, mandatory tricolour markings, and disqualifications follow FCI Standard No. 341 (2022)."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of centimetres (males 35 to 40 cm, females 33 to 38 cm) from FCI Standard No. 341, SKK, and SCC."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of kilograms (males 7 to 10 kg, females 6 to 8 kg) from the Swedish Kennel Club (SKK), aligning with FCI Standard No. 341's ~10 kg benchmark."
    },

    "physical.lifespanYears": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 341, AKC, SKK, SCC, nor peer-reviewed longevity studies publish an official consensus lifespan range for the Brazilian Terrier."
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
        }
      ],
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesizes peer-reviewed molecular genetics (GUSB MPS VII and TBXT bobtail lethality), Finnish Kennel Club breeding rules, and AKC health overview without naming clubs or registries in user-facing text."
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize FCI Standard No. 341, AKC, SKK, SCC, Finnish Kennel Club rules, and peer-reviewed genetics, transparently noting unavailable official lifespan without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-02"
};
