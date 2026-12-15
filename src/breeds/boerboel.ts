import type { Breed } from "../schema/breed.types";

export const boerboel: Breed = {
  slug: "boerboel",
  name: "Boerboel",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "South African Mastiff",
    "South African Boerboel",
    "Boer Mastiff",
    "African Mastiff"
  ],

  group: "Working",

  origin: {
    country: "South Africa",
    region: "Frontier homesteads and farms of South Africa"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Boerboel_fawn_border.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Boerboel_fawn_border.jpg",
      title: "Boerboel fawn border.jpg",
      description:
        "Adult fawn Boerboel showing its massive blocky head, dark facial mask, short glossy coat, heavy-boned muscular frame, and calm guardian stance.",
      creator: "Jln115",
      uploader: "Jln115",
      capturedOn: "2020-10-08",
      uploadedOn: "2020-10-08",
      width: 2650,
      height: 1285,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Jln115, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Boerboel_fawn_border.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Boerboel.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Boerboel.jpg",
      title: "Boerboel.jpg",
      description:
        "Adult female Boerboel highlighting the deep well-filled muzzle with black pigmentation, V-shaped drop ears carried close to the head, powerful neck, and attentive expression.",
      creator: "Jeff Vier",
      uploader: "Caronna (transferred from en.wikipedia)",
      capturedOn: "2006-03-02",
      uploadedOn: "2006-03-18",
      width: 1197,
      height: 1062,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Jeff Vier, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Boerboel.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "A giant, agile South African farm mastiff—blocky, heavily muscled, and standing 22 to 27 inches tall at 150 to 200 pounds—prized for fearless property protection, buoyant athleticism, and calm family loyalty.",

    description:
      "The Boerboel, also known as the South African Mastiff, is an imposing, powerfully built guardian forged on remote South African homesteads to confront apex predators. Males stand 24 to 27 inches at the shoulder and females 22 to 25 inches, with mature adults weighing 150 to 200 pounds. Beneath a rectangular, heavily boned frame (ideally 10:9 body-length-to-height ratio, with a deep chest reaching elbow level), it moves with supple, buoyant athleticism unmatched among heavy molossers. Its blocky square head pairs a flat muscular skull and gradual stop with a broad, deep muzzle, wide black nostrils, strong jaws with a preferred scissor bite (up to one-quarter inch underbite accepted in North America), loose fleshy upper lips, brown eyes set in tight black-pigmented eyelids, and wide high-set V-shaped drop ears. Clad in a short, dense, glossy coat in red, brown, fawn, cream, or brindle (typically with a black mask), the Boerboel is calm, bright, and devoted to its household yet dominant and strongly protective—requiring experienced leadership, space, and proactive joint and cardiac screening.",

    history:
      "Meaning 'farmer's dog' in Afrikaans, the Boerboel evolved from the seventeenth century onward as an all-purpose homestead defender and wounded-game tracker for European settlers in southern Africa, combining European mastiff and bulldog stock with hardy local African dogs, and later absorbing influence from British Bullmastiffs brought in by De Beers during the late 1920s and 1930s to guard diamond mines. Harsh frontier survival against lions, leopards, hyenas, and baboons favoured only the strongest, bravest, and most agile dogs. Formal breed rehabilitation began in South Africa in 1983, later earning statutory protection under South Africa's Animal Improvement Act of 1998 as an indigenous breed. Full North American recognition arrived in 2015, and while the breed enjoys a dedicated international following, it also faces breed-specific ownership restrictions in several countries.",

    originalPurpose:
      "South African frontier homestead guardian bred to defend families and livestock against large predators such as lions, leopards, hyenas, and baboons, and to track and hold wounded big game.",

    currentRoles: [
      "Devoted, discerning rural homestead and family guardian strictly for experienced giant-breed owners",
      "Powerful, agile canine-sport partner in obedience, agility, weight-pulling, tracking, and stock work",
      "Imposing working and companion mastiff"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "in",
      male: {
        min: 24,
        max: 27
      },
      female: {
        min: 22,
        max: 25
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 150,
        max: 200
      },
      female: {
        min: 150,
        max: 200
      }
    },

    lifespanYears: {
      min: 9,
      max: 11
    },

    coatType:
      "Short, dense, smooth, glossy coat lying closely over thick, supple, richly black-pigmented skin, with moderate forehead wrinkling when attentive and a small dewlap fading toward the sternum (long coats are unacceptable).",

    coatLength: "Short",

    coatColors: [
      "Shades of red, brown, reddish brown, fawn/yellow, and cream—with or without a black facial mask—plus brindle (irregular vertical black stripes over an accepted base colour) and Irish markings",
      "Limited clear white on the forechest or legs, or piebald up to 33% white, is permitted in North America (excessive white over 33%, ticking in white areas, blue/powder coats, or non-black nose leather are unacceptable; solid black is accepted by some South African groups but disallowed elsewhere)"
    ],

    sheddingLevel:
      "Moderate; the short, dense coat sheds steadily year-round and stays tidy with weekly brushing",

    droolingLevel:
      "Moderate to high; loose, fleshy upper lips produce noticeable drool, especially after eating, drinking, or during warm weather",

    distinctiveFeatures: [
      "Giant, blocky, heavily boned, powerfully muscled South African molosser combining clear sexual dimorphism with buoyant agility",
      "Preferred shoulder height of 24 to 27 inches for males and 22 to 25 inches for females, with mature weights of 150 to 200 pounds",
      "Impressive square head with a flat muscular skull, moderate forehead wrinkles when alert, gradual stop, broad deep muzzle, large black nostrils, strong jaws, and preferred complete scissor bite (up to 1/4 inch underbite accepted in North America)",
      "Medium round forward-facing brown eyes framed by tight black-pigmented eyelids and wide, high-set V-shaped drop ears carried close to the head",
      "Rectangular solid body (10:9 length-to-height ratio), elbow-deep broad chest, firm level back, muscular arched neck, straight strong-boned limbs on large round black-padded feet, and a thick high-set tail (natural or docked where legal)",
      "Short, dense, shiny coat over dark-pigmented skin in red, brown, fawn, cream, or brindle"
    ]
  },

  temperament: {
    traits: [
      "Calm, steadfast, self-assured, and deeply devoted to its family, staying affectionate and attentive with trusted household members",
      "Fearless, discerning guardian with strong territorial instincts that assess threats accurately while remaining aloof or wary toward uninvited strangers",
      "Dominant, intelligent, and eager to engage under confident, fair leadership, yet independent enough to overwhelm passive or novice owners",
      "Often assertive or intolerant toward unfamiliar dogs (particularly same-sex dogs), requiring early socialization, sturdy leashed control, and careful introductions",
      "Remarkably agile and powerful for a 150 to 200 pound mastiff, making early impulse control essential"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 2,
      protectiveness: 5,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; noticeably more agile than heavier mastiffs, mature adults need 45 to 60 minutes daily of structured leashed walks, yard activity, and mental engagement, while growing giant puppies must avoid high-impact jumping to protect developing joints",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Structured daily leashed walks and controlled outdoor outings on a heavy-duty leash",
        "Mentally engaging obedience, tracking, rally, weight-pulling (mature X-ray-cleared adults only), and low-impact agility",
        "Supervised play and scent exploration inside a tall, heavy-duty fenced yard",
        "Stock work or property patrolling on rural homesteads where appropriate"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Weekly brushing with a rubber hound mitt or soft bristle brush removes loose hair and keeps the short, glossy coat clean.",

      bathing:
        "Bathe roughly once a month or as needed with a mild canine shampoo.",

      notes: [
        "Wipe loose upper lips, muzzle, and forehead wrinkles regularly with a damp cloth or pet wipe to remove drool and food debris.",
        "Clean the V-shaped drop ears routinely with a veterinarian-approved ear cleanser, especially after swimming or bathing.",
        "Gently wipe eye corners, monitor for squinting or eyelid rolling, trim strong black nails regularly, and brush teeth several times weekly."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; intelligent and responsive with a respected leader, yet physically immense, dominant, and naturally wary of strangers—demanding an experienced, calm, consistent handler from puppyhood",

      tips: [
        "Begin positive-reinforcement training and loose-leash manners immediately, before a puppy approaches 150 to 200 pounds.",
        "Maintain firm, clear, cruelty-free household boundaries; harsh conflict undermines trust, while permissiveness creates serious control risks.",
        "Expose puppies calmly to varied neutral strangers, everyday sounds, and veterinary handling so guarding instincts remain measured and reliable.",
        "Never leave a giant Boerboel unsupervised with young children or unfamiliar dogs, and check local breed laws and housing rules before bringing one home."
      ],

      socialization:
        "Early, structured, positive socialization with varied people, calm settings, and veterinary handling is essential for steady adult judgment."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, and temperate climates—forged in South Africa with a short glossy coat and dark skin pigmentation, it tolerates moderate warmth well (pace midday exercise with shade and cool water in high heat, and provide indoor warmth in freezing winters)",
        "Needs a spacious house with a tall, heavy-duty fenced yard; small apartments are unsuitable for a 150 to 200 pound territorial guardian",
        "Thrives indoors closely bonded to its household rather than isolated outside, and prospective owners must verify local breed regulations"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply bonded to its family and powerful-jawed, an under-stimulated Boerboel left bored for long periods can become destructive."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large- or giant-breed dog food matched strictly to life stage (controlled giant-breed puppy growth formula, adult maintenance, or senior joint-support diet).",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily on a controlled large- or giant-breed puppy formula to support slow, steady bone and joint development.",
      adult:
        "Two to three smaller measured meals daily (often up to roughly 10 cups per day for a 150 to 200 pound adult) to sustain muscle and help reduce bloat (GDV) risk.",
      senior:
        "Two smaller portion-controlled meals daily tailored for slower senior metabolism and joint health."
    },

    guidelines:
      "Measure portions carefully to keep mature adults lean and muscular, as excess weight strains hips and elbows. Because this deep-chested giant is susceptible to life-threatening gastric dilatation-volvulus (GDV / bloat), split daily food into two or three smaller meals served from floor level rather than elevated bowls, avoid vigorous exercise before and after meals, and keep fresh water available at all times. Discuss omega-3 fatty acids or glucosamine/chondroitin joint support with your veterinarian if appropriate.",

    considerations: [
      "Avoid high-calcium or rapid-growth puppy diets; controlled large- or giant-breed growth formulas protect developing hips and elbows.",
      "Avoid elevated bowls and single massive daily meals, both of which increase deep-chested GDV/bloat risk.",
      "Transition gradually between foods over five to seven days."
    ],

    note:
      "Daily food requirements vary widely across a 150 to 200 pound adult range and activity level; consult a veterinarian for exact portions."
  },

  health: {
    overview:
      "Like other 150 to 200 pound giant mastiff breeds, the Boerboel has a relatively modest average lifespan of 9 to 11 years, making proactive pre-breeding screening and giant-breed preventive care vital. Six documented clinical and genetic priorities stand out in veterinary and scientific literature: (1) Elbow Dysplasia and Hip Dysplasia — core radiographic pre-breeding screening targets; a 2007 South African radiographic survey of 1,827 elbow evaluations recorded elbow dysplasia incidence exceeding 38% in Boerboels, with males significantly more affected than females; (2) Heart Disease and Dilated Cardiomyopathy (DCM) — cardiac evaluation is a core pre-breeding priority, and veterinarians note a genetic predisposition to dilated cardiomyopathy; (3) Eyelid Structural Disorders (Entropion and Ectropion) — inward-rolling or outward-drooping eyelids causing corneal irritation or chronic tearing are well-recognized clinical concerns; (4) Gastric Dilatation-Volvulus (GDV / Bloat) — a sudden, life-threatening stomach-twisting emergency in deep-chested giant breeds requiring immediate surgery; (5) Hereditary Juvenile Focal Epilepsy with Ictal Fear — a 2018–2019 Dutch veterinary neurology study documented a novel (suspected autosomal-recessive) juvenile focal epilepsy in five Boerboel littermates starting at 3 months of age, presenting primarily as sudden severe fear-related 'panic attacks' (loud howling, terrified expression, trembling) with cortical neuronal vacuoles on histopathology; and (6) Pedigree Inbreeding and Loss of Genetic Diversity — a 2024 analysis of 87,755 South African Boerboel pedigree records (1971–2019) found 91.2% of dogs were inbred (mean inbreeding 7.5%, effective population size 83.1), with just 10 influential ancestors accounting for over 50% of the breed's genetic diversity.",

    commonConditions: [
      "Elbow dysplasia and hip dysplasia — major hereditary orthopaedic concerns and core radiographic screening priorities (a 2007 South African survey recorded >38% elbow dysplasia incidence in Boerboels)",
      "Heart disease including dilated cardiomyopathy (DCM) — core pre-breeding cardiac screening target; monitor for lethargy, coughing, weakness, or exercise intolerance",
      "Eyelid disorders (entropion and ectropion) — recognized structural eye conditions causing ocular irritation or tearing",
      "Gastric dilatation-volvulus (GDV / bloat) — acute, life-threatening deep-chested giant-breed emergency requiring immediate veterinary intervention",
      "Juvenile-onset focal epilepsy with ictal fear — rare hereditary (suspected autosomal-recessive) neurological disorder documented in Boerboel littermates in a 2018–2019 study (onset at 3 months, paroxysmal fear and howling episodes)",
      "Reduced genetic diversity — scientifically documented in a 2024 analysis of 87,755 South African pedigree records showing 91.2% inbred dogs and 10 ancestors explaining >50% of diversity"
    ],

    preventiveCare: [
      "Verify documented parent health clearances before acquiring a puppy: radiographic hip and elbow evaluations, specialist cardiac evaluation, healthy eyelids free of entropion/ectropion, clear family seizure history, and low-inbreeding pedigree pairing.",
      "Protect developing giant-breed joints with slow-growth puppy nutrition, lean adult conditioning, and zero repetitive high-impact jumping until skeletal maturity.",
      "Follow strict GDV/bloat precautions: feed 2 to 3 smaller meals daily from floor level (never elevated bowls), enforce calm rest around mealtimes, know emergency bloat signs, and discuss prophylactic gastropexy with a veterinarian.",
      "Wipe drool from facial wrinkles daily, clean V-shaped drop ears routinely, brush teeth regularly, and schedule annual veterinary wellness, cardiac, and joint exams."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia evaluation prior to breeding",
      "Radiographic elbow dysplasia evaluation prior to breeding (critical given >38% historical South African incidence)",
      "Specialist veterinary cardiac evaluation prior to breeding (screening for DCM and congenital/acquired heart disease)",
      "Veterinary eyelid exam (screening against entropion and ectropion) and pedigree inbreeding review prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain healthy gums and powerful jaws.",

    earCare:
      "Clean the wide, high-set V-shaped drop ears routinely with a veterinarian-approved ear cleanser, especially after swimming or bathing, watching for redness, wax, or odour.",

    skinCare:
      "Brush the short, dense glossy coat weekly, bathe monthly as needed, and wipe drool and food debris from loose upper lips, muzzle, and forehead wrinkles regularly to prevent skin irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, calm, physically capable giant-breed handlers living in a spacious house or rural property with a tall, heavy-duty fenced yard",
      "Families with older, dog-savvy children who respect boundaries around a 150 to 200 pound dog and want a loyal home guardian",
      "Committed owners prepared for giant-breed food and veterinary budgets, thorough puppy socialization, and lifelong structured training"
    ],

    notIdealFor: [
      "First-time, timid, or inconsistent owners, or small apartments and unfenced yards",
      "Households with toddlers easily knocked over by a 150 to 200 pound mastiff, or owners seeking an off-leash dog-park companion",
      "Prospective owners living in regions or rental properties where Boerboel ownership is legally restricted"
    ]
  },

  funFacts: [
    "In Afrikaans, 'Boerboel' translates directly to 'farmer's dog'—honouring the towering homestead guardians that defended seventeenth-century southern African farms against lions, leopards, hyenas, and baboons.",
    "Often described as the most agile of the molosser breeds, a fit 150 to 200 pound Boerboel moves with buoyant, supple athleticism rather than a heavy, lumbering plod.",
    "British Bullmastiffs imported by the De Beers mining company in the late 1920s and 1930s to guard South African diamond mines contributed to the modern Boerboel's blocky head and substance before formal breed rehabilitation began in 1983.",
    "A 2024 analysis of 87,755 South African Boerboel pedigrees (1971–2019) revealed that 91.2% of dogs were inbred and just 10 influential ancestors accounted for over 50% of the breed's entire genetic diversity.",
    "In 2018–2019, veterinary neurologists in the Netherlands documented a distinctive juvenile-onset focal epilepsy in Boerboel littermates whose seizures resemble sudden severe 'panic attacks' with loud howling and trembling starting around 3 months of age."
  ],

  faq: [
    {
      question: "What is a Boerboel (South African Mastiff)?",
      answer:
        "The Boerboel—meaning 'farmer's dog' in Afrikaans and also called the South African Mastiff—is a giant, heavily muscled, agile working mastiff from South Africa, originally bred to protect frontier homesteads from large predators and valued today as a calm, devoted guardian strictly for experienced owners."
    },
    {
      question: "How tall and heavy is a Boerboel?",
      answer:
        "Preferred shoulder height is 24 to 27 inches for males and 22 to 25 inches for females, with mature adults typically weighing 150 to 200 pounds in lean, muscular condition."
    },
    {
      question: "How long does a Boerboel live?",
      answer:
        "Like other giant mastiff breeds, the Boerboel has an average life expectancy of 9 to 11 years with lean giant-breed nutrition, joint protection, and preventive cardiac and veterinary care."
    },
    {
      question:
        "Can a Boerboel live in an apartment or with first-time owners?",
      answer:
        "No. Its 150 to 200 pound size, dominant guardian instincts, high space and food requirements, and potential assertiveness toward strangers and unfamiliar dogs make it poorly suited to apartments or novice owners; it needs an experienced handler and a spacious home with a sturdy fenced yard."
    },
    {
      question:
        "How much grooming, shedding, and drooling should I expect from a Boerboel?",
      answer:
        "Coat care is low maintenance: its short, glossy coat sheds moderately and needs only weekly brushing and monthly baths. Expect noticeable drooling from its loose upper lips, requiring regular wiping of the muzzle and forehead wrinkles plus routine cleaning of its V-shaped drop ears."
    },
    {
      question:
        "Are Boerboels good with children, other pets, and training?",
      answer:
        "With early socialization and clear boundaries, Boerboels are calm, affectionate, and protective with their family and gentle with older, dog-savvy children (always supervise around young kids due to their 150 to 200 pound size). They are intelligent and trainable, can live with pets raised alongside them, but are often aloof with strangers and assertive toward unfamiliar dogs."
    },
    {
      question:
        "How is a Boerboel different from a Cane Corso or Bullmastiff?",
      answer:
        "The Boerboel is substantially heavier than both—typically 150 to 200 pounds—and combines massive mastiff bone with standout buoyant agility, a South African frontier heritage, and intense territorial discernment."
    },
    {
      question: "What are the main health concerns for a Boerboel?",
      answer:
        "Documented priorities include elbow dysplasia (>38% incidence in a 2007 South African radiographic survey) and hip dysplasia, heart disease including dilated cardiomyopathy (DCM), eyelid disorders (entropion and ectropion), life-threatening deep-chested bloat (GDV), rare hereditary juvenile focal epilepsy with ictal fear, and managing pedigree inbreeding."
    }
  ],

  references: [
    "kusa-boerboel-official-standard",
    "akc-boerboel-official-standard",
    "akc-boerboel-breed-profile",
    "petmd-boerboel-health-care-2023",
    "pmc-stassen-2019-boerboel-focal-epilepsy",
    "pmc-mabunda-2024-boerboel-genetic-diversity",
    "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-boerboel-fawn-border-jln115",
    "wikimedia-boerboel-josie-fee-jeff-vier"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon: Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified domestic dog scientific taxonomy via NatureServe Explorer / ITIS."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Title & overview: South African Mastiff, South African Boerboel"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Introduction: Boer mastiff"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: South African Mastiff, African Mastiff"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified across PetMD, Mabunda et al. (2024), and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Working Group: Boerboel"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Working Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Working"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Origin: South Africa"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "South African developed frontier mastiff"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: South Africa"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Origin, General Appearance, Movement, Coat, Colour"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance, Head, Movement, Disqualifications"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Weight (150–200 lb), Lifespan (9–11 yr), 2015 recognition"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "De Beers Bullmastiff imports, 1983 rehabilitation, Animal Improvement Act of 1998"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Head, Body, Forequarters, Hindquarters, Coat, Colour, Disqualifications"
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "General Appearance, Pigmentation, Coat, Movement"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Dogs 24 to 27 inches; Bitches 22 to 25 inches"
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "cited",
          locator: "Males ideal 66 cm (min 60 cm); Females ideal 61 cm (min 55 cm)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 61–69 cm male, 56–64 cm female"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Preserved verbatim in published inches (24–27 in males, 22–25 in females) per AKC Official Standard without conversion."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Weight: 150–200 pounds"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "150–200 pounds"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 68–91 kg male, 50–68 kg female"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Preserved verbatim in published pounds (150–200 lb) per AKC Breed Profile and PetMD; The Dog API lists separate metric ranges (68–91 kg male, 50–68 kg female)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 9–11 years"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Average lifespan: 9–11 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 9–11 years"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Corroborated across AKC, PetMD, and The Dog API."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Color & Disqualifications (<=33% white; blue/powder DQ)"
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Colour (red, brown, fawn, brindle; black DQ in KUSA)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Excluded The Dog API's generic 17-colour species list (which includes disqualified blue/merle/solid white)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Coat Care: moderate shedders; weekly brushing"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Skin Care: Boerboels can drool a lot"
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "cited",
          locator: "Upper lip is loose and fleshy"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Temperament"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Temperament"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Behavior and Training"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament"
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Corroborated across KUSA, AKC, PetMD, and The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "cited",
          locator: "Dominant, strong protective instincts, self-assured aloofness"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Devoted to family, gentle with dog-savvy children, suspicious of strangers"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 scores reflecting strong territorial protectiveness, low dog/stranger openness, and moderate mastiff energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Daily walks/yard play, weekly brushing, monthly baths, wrinkle wiping, ear cleaning"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "cited",
          locator: "Early training and socialization"
        }
      ],
      verifiedOn: null,
      note: "General giant guardian mastiff care guidance."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Behavior: agile for a mastiff; needs daily long leashed walks or yard playtime"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Daily leashed walks and yard activity"
        }
      ],
      verifiedOn: null,
      note: "Editorial mature-adult daily exercise estimate (45–60 minutes) balancing agility with giant-breed joint protection."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Considerations for Pet Parents: unsuitable for small apartments"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Prefers a spacious home with a fenced yard"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "South African origin; short glossy coat and dark skin pigmentation"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Can become destructive chewers if physical and mental needs are unmet"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "What To Feed & How To Feed (up to ~10 cups/day, 2–3 smaller meals, no elevated bowls, GDV precautions)"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "nutrition.feedingFrequency": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "How To Feed: 2 or 3 smaller meals throughout the day"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, heart disease, ectropion, entropion"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Lifespan 9–11 yr; hip/elbow dysplasia, DCM, entropion/ectropion, GDV/bloat"
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: "J S Afr Vet Assoc 2007 (PMID 17941595): >38% elbow dysplasia incidence in Boerboels"
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "JVIM 2019 (PMC6430876): juvenile focal epilepsy with ictal fear in 5 littermates"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Animals 2024 (PMC10967628): 91.2% inbred across 87,755 records; Ne = 83.1"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: ">38% South African elbow dysplasia incidence"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, heart disease, ectropion, entropion"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Hip/elbow dysplasia, DCM, entropion/ectropion, GDV/bloat"
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "Juvenile focal epilepsy with ictal fear"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "91.2% inbred pedigree records"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "cited",
          locator: "Hip, elbow, cardiac, and eyelid screening"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Split floor-level meals, no elevated bowls, prophylactic gastropexy, wrinkle wiping, ear cleaning"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "cited",
          locator: "Low-inbreeding pedigree pairing"
        }
      ],
      verifiedOn: null,
      note: "General giant-breed preventive veterinary care tailored to Boerboels."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Hip, elbow, cardiac, and eyelid screenings"
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: ">38% elbow dysplasia incidence"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Pedigree inbreeding monitoring"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "cited",
          locator: "Strong deep jaws with complete dentition"
        }
      ],
      verifiedOn: null,
      note: "General canine dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Ear Care: routine cleaning with vet-approved ear cleanser"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Regular ear checks"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Skin & Coat Care: weekly brushing, monthly baths, facial wrinkle wiping"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Experienced owners, fenced yard, best without toddlers"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "cited",
          locator: "Not for novice owners"
        }
      ],
      verifiedOn: null,
      note: "Editorial household suitability assessment."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "17th-century South African frontier guardian"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Most agile of the molosser breeds"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "De Beers imports, 1983 rehabilitation, 87,755-pedigree study"
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "Juvenile focal epilepsy with ictal fear"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Height (24–27 in / 22–25 in)"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Weight (150–200 lb), Lifespan (9–11 yr)"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Apartment unsuitability, drool/wrinkle care, Cane Corso comparison, DCM/GDV"
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: ">38% elbow dysplasia incidence"
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    }
  },

  updatedOn: "2026-12-15"
};
