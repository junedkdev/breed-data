import type { Breed } from "../schema/breed.types";

export const boerboel: Breed = {
  slug: "boerboel",
  name: "Boerboel",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "South African Mastiff",
    "South African Boerboel",
    "Boer Mastiff"
  ],

  group:
    "Working Group (Molosser / Mastiff-type guardian; recognized nationally in South Africa and North America)",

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
        "An adult fawn Boerboel (South African Mastiff) displaying its massive blocky square head, dark facial mask, short dense smooth shiny coat, heavy-boned muscular build, and calm, confident guardian stance.",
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
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Boerboel.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Boerboel.jpg",
      title: "Boerboel.jpg",
      description:
        "An adult female Boerboel highlighting the breed's deep well-filled muzzle with black pigmentation, V-shaped ears carried close to the head, powerful muscular neck, and attentive, intelligent expression.",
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
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "South Africa's colossal, agile farm mastiff—a blocky, heavily muscled guardian standing 22 to 27 inches tall and weighing 150 to 200 pounds, prized for buoyant molosser athleticism, fearless property protection, calm family devotion, and discerning judgment strictly for experienced owners.",

    description:
      "The Boerboel (pronounced *'bor-bull'* and also called the South African Mastiff) is a giant, imposing, powerfully muscled molosser forged on remote South African homesteads as a first line of defence against apex predators. Standing 24 to 27 inches at the shoulder in males and 22 to 25 inches in females and weighing 150 to 200 pounds—with marked sexual dimorphism between larger, heavier-boned males and distinctly feminine yet substantial females—it combines a blocky, solid rectangular body (ideally 10:9 length-to-height ratio, brisket descending to elbow level at half its height) with buoyant, supple, unencumbered movement often regarded as the most agile among mastiff breeds. Its unmistakable blocky head features a square, flat, muscular skull with moderate forehead wrinkling when attentive, a gradually sloping stop, a broad deep muzzle measuring slightly over one-third of head length, wide black nostrils, strong deep jaws with a preferred complete scissor bite (up to one-quarter inch underbite accepted in North America; overshot or wry mouth disqualifying), loose fleshy upper lips without excessive pendulous jowls, medium round forward-facing brown eyes framed by tight black-pigmented eyelids (blue eyes, entropion, or ectropion disqualifying), and wide high-set V-shaped ears carried close to the head. Clothed in a short, dense, smooth, shiny coat over thick, well-pigmented skin in red, brown, fawn, cream, or brindle (typically with a desirable black mask; blue/powder coats, long coats, and >33% white are disqualifying, while solid black is accepted by some South African custodian registries but disqualified elsewhere), the Boerboel is calm, bright, and affectionate with its household yet dominant, intensely protective, and demanding of expert lifelong leadership, space, and orthopaedic and cardiac screening.",

    history:
      "Meaning 'farmer's dog' in Afrikaans (*boer* = farmer, *boel* = dog), the Boerboel developed from the seventeenth century onward as a rugged all-purpose homestead guardian and wounded-game tracker for European pioneers settling southern Africa, blending tough European mastiff and bulldog types with hardy indigenous African dogs—and later influenced by purebred British Bullmastiffs imported by De Beers in the late 1920s–1930s to guard South African diamond mines. Only the strongest, bravest, and most agile dogs survived the harsh southern African frontier, defending farms against lions, leopards, hyenas, and baboons. Modern breed rehabilitation and formal selection began in South Africa in 1983, later gaining statutory recognition under South Africa's Animal Improvement Act of 1998 as an indigenous protected breed alongside national South African registration. Achieving full North American Working Group recognition in 2015 (following its American parent society's establishment in February 2014), the Boerboel remains without a European international federation standard yet enjoys devoted global followings—while also facing breed-specific ownership restrictions in several countries.",

    originalPurpose:
      "South African frontier farm and homestead guardian built to protect families and livestock from large predators (including lions, leopards, hyenas, and baboons) and to track and hold wounded big game.",

    currentRoles: [
      "Devoted, discerning rural homestead and family guardian strictly for experienced giant-breed owners",
      "Powerful, agile canine-sport participant in obedience, agility, weight-pulling, tracking, and stock work",
      "Imposing, functional conformation show mastiff in South African and North American rings"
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
      "Short, dense, smooth, and shiny single-looking tight coat lying cleanly over thick, loose yet smooth-fitting, richly black-pigmented skin, with moderate forehead wrinkling when attentive and a small dewlap disappearing toward the sternum (long coats are disqualifying).",

    coatLength: "Short",

    coatColors: [
      "All shades of red, brown, reddish brown, fawn/yellow, and cream—with or without a black mask (black mask desirable)—plus brindle (irregular vertical black stripes over any accepted base colour) and Irish markings",
      "Limited clear white on forechest/legs or piebald up to 33% white is allowed in North American rings (white >33%, ticking/spots in white, blue/powder coat, or non-black nose leather are disqualifying; solid black is accepted by some South African custodian registries but disqualified under other South African and North American show rules)"
    ],

    sheddingLevel:
      "Moderate; the short, dense smooth coat sheds steadily year-round and stays tidy with weekly brushing",

    droolingLevel:
      "Moderate to high; loose, fleshy upper lips produce noticeable drool—especially after drinking, eating, or in heat—requiring routine facial wiping",

    distinctiveFeatures: [
      "Giant, blocky, heavily boned, powerfully muscled South African molosser displaying distinct sexual dimorphism and buoyant agility unmatched among heavy mastiff breeds",
      "Preferred height at the shoulder of 24 to 27 inches for males and 22 to 25 inches for females",
      "Massive adult weight of 150 to 200 pounds in solid, fit athletic condition",
      "Impressive blocky square head with flat muscular skull, moderate forehead wrinkles when attentive, gradual stop, broad deep muzzle (>1/3 of head length), large black nostrils, strong deep jaws, and preferred complete scissor bite (up to 1/4 inch underbite allowed in North America; overshot, >1/4 inch underbite, or wry mouth disqualifying)",
      "Medium-sized, round, forward-facing brown eyes framed by tight black-pigmented eyelids (blue eyes, entropion, or ectropion disqualifying) and wide high-set V-shaped drop ears carried close to the head (prick ears disqualifying)",
      "Rectangular solid body (10:9 length-to-height ratio), elbow-deep broad chest (half its withers height), firm level back, muscular arched neck, parallel strong-boned limbs on large round black-padded feet, and thick high-set tail (either natural reaching hocks or traditionally docked where legal)",
      "Short, dense, glossy coat over thoroughly black-pigmented skin in red, brown, fawn, cream, or brindle (blue/powder coat, long coat, and excessive >33% white disqualifying)"
    ]
  },

  temperament: {
    traits: [
      "Calm, steadfast, self-assured, and deeply devoted to its family—forming an intense protective bond and staying attentive, affectionate, and gentle with trusted household members",
      "Discerning, fearless guardian with razor-sharp territorial instincts capable of assessing threats accurately while displaying calm, self-assured aloofness or suspicion toward unfamiliar strangers",
      "Dominant, intelligent, and willing to please—quick to learn under confident, fair leadership yet independent-minded enough to overwhelm passive or novice owners",
      "Frequently assertive or aggressive toward unfamiliar dogs (especially same-sex dogs), requiring careful early socialization, secure leashed management, and controlled introductions",
      "Surprising athletic agility and strength for a 150-to-200-pound mastiff—demanding firm impulse control from puppyhood because an untrained giant jumping or lunging poses real physical risk"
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
        "Moderate; noticeably more agile and active than heavier mastiffs, mature adults need 45 to 60 minutes daily of structured leashed walks, yard play, and mental training to stay fit and prevent bored chewing—while growing giant puppies must strictly avoid high-impact jumping to protect developing hips and elbows",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Structured daily leashed walks and controlled countryside outings (always on a sturdy leash in public given massive strength and possible dog-assertiveness)",
        "Brain-engaging obedience, tracking, rally, weight-pulling (mature X-ray-cleared adults only), and low-impact agility",
        "Supervised play and scent exploration inside a tall, heavy-duty fenced yard",
        "Stock work or property patrolling on rural estates where appropriate"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple weekly brushing with a rubber hound mitt or soft bristle brush removes loose hair and keeps the short, glossy coat gleaming.",

      bathing:
        "Bathe roughly once a month or as needed using a mild canine shampoo.",

      notes: [
        "Wipe the loose upper lips, muzzle, and forehead wrinkles regularly with a damp cloth or pet-safe wipe to clear drool and food debris and prevent skin irritation.",
        "Inspect and clean the V-shaped drop ears routinely with a veterinarian-approved ear cleanser—especially after bathing or swimming.",
        "Wipe eye corners gently, watch closely for squinting, tearing, or rolling eyelids (entropion/ectropion), trim strong black nails regularly, and brush teeth several times weekly."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; intelligent, responsive, and eager to engage with a respected leader, yet physically immense, dominant, and naturally suspicious of strangers—requiring an experienced, calm, consistent handler from week one",

      tips: [
        "Start puppy socialization and consistent positive-reinforcement training immediately—impeccable loose-leash manners, door boundaries, and calm greetings are non-negotiable before a pup hits 150 to 200 pounds.",
        "Set clear, unwavering, cruelty-free household boundaries; harsh physical conflict damages trust with a dominant giant mastiff, while permissive handling invites dangerous control issues.",
        "Expose puppies early and calmly to varied neutral strangers, sounds, veterinary exams, and controlled canine environments so protective instinct remains discerning rather than reactive.",
        "Never leave a giant Boerboel unsupervised with young children or unfamiliar dogs, and verify local breed laws and insurance rules before acquiring one."
      ],

      socialization:
        "Early, structured, positive socialization with varied people, calm environments, and veterinary handling is indispensable to build steady, self-assured adult judgment."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, and temperate climates—forged on the South African veld with a short glossy coat and thorough black skin pigmentation, Boerboels handle moderate warmth well (always pace midday exercise and provide shade and cool water in intense heat, and provide indoor warmth in freezing winters)",
        "Requires a spacious house with a large, tall, heavy-duty fenced yard—cramped apartments are unsuitable for a 150-to-200-pound territorial guardian",
        "Thrives indoors closely bonded to its household rather than isolated outside, and prospective owners must verify local regulations as ownership is restricted in several countries"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply family-oriented and strong-jawed, an under-stimulated Boerboel left bored for long stretches can become powerfully destructive."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced large- or giant-breed dog food matched strictly to life stage (controlled giant-breed puppy growth formula, adult maintenance, or senior joint-support diet).",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily on a controlled large/giant-breed puppy formula to promote slow, steady bone growth and protect developing hips and elbows.",
      adult:
        "Two to three smaller measured meals daily (often totaling up to ~10 cups/day for a 150-to-200-pound adult) to fuel lean muscle and minimize deep-chested bloat (GDV) risk.",
      senior:
        "Two smaller portion-controlled meals daily calibrated for lower senior activity and joint/heart wellness."
    },

    guidelines:
      "Budget carefully for giant-breed food volume while keeping adults strictly lean and muscular—excess body weight severely accelerates hip and elbow arthritis. Because this deep-chested giant faces acute, life-threatening gastric dilatation-volvulus (GDV / bloat), divide daily food into two or three smaller meals, serve from floor level rather than elevated bowls, avoid vigorous exercise before and after eating, and keep clean fresh water continuously available. Ask your veterinarian about omega-3 fatty acids or glucosamine/chondroitin joint support when clinically appropriate.",

    considerations: [
      "Never feed giant Boerboel puppies high-calcium or rapid-growth rations—controlled large/giant-breed growth nutrition is vital for elbow and hip development.",
      "Never use elevated food bowls or feed one massive daily meal, as both factors increase deep-chested GDV/bloat risk.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Daily food quantities vary widely across a 150-to-200-pound adult range and activity level. Consult a veterinarian to establish exact daily rations."
  },

  health: {
    overview:
      "Like other 150-to-200-pound giant molossers, the Boerboel has a relatively modest average lifespan of 9 to 11 years, making proactive pre-breeding screening and careful giant-breed management vital. Six clearly documented clinical and genetic priorities stand out across veterinary and scientific literature: (1) Elbow Dysplasia (`ED`) & Hip Dysplasia (`HD`) — both are core North American radiographic pre-breeding requirements; notably, a 2007 University of Pretoria radiographic survey of 1,827 South African elbow evaluations (1999–2006) placed the Boerboel among the highest-affected breeds with elbow dysplasia incidence exceeding 38% (males significantly more affected than females); (2) Cardiac Disease & Dilated Cardiomyopathy (`DCM`) — cardiac evaluation is a core North American pre-breeding requirement, and veterinarians highlight genetic susceptibility to dilated cardiomyopathy (weakened heart-muscle pumping); (3) Eyelid Conformational Disorders (`Entropion` & `Ectropion`) — inward-rolling (`entropion`) or outward-drooping (`ectropion`) eyelids causing corneal irritation or chronic exposure are well-recognized clinical concerns and explicit show-ring disqualifications; (4) Gastric Dilatation-Volvulus (`GDV` / Bloat) — a sudden, life-threatening stomach-twisting emergency in deep-chested giant breeds warranting split floor-level meals and discussion of prophylactic gastropexy; (5) Hereditary Juvenile Focal Epilepsy with Ictal Fear — a 2018–2019 Utrecht University neurology study characterized a novel (presumed autosomal-recessive) juvenile focal epilepsy in five Boerboel littermates starting at 3 months of age, presenting primarily as sudden severe fear-related 'panic attacks' (loud howling, terrified expression, trembling) with distinctive cerebral cortical neuronal vacuoles on histopathology; and (6) Pedigree Inbreeding & Loss of Genetic Diversity — a 2024 South African study of 87,755 Boerboel pedigree records (1971–2019) found 91.2% of dogs were inbred (mean inbreeding 7.5%, max 50%, effective population size 83.1), with just 10 influential ancestors explaining over 50% of the population's genetic diversity, highlighting the urgency of avoiding close matings and popular-sire overuse.",

    commonConditions: [
      "Elbow dysplasia (`ED`) and hip dysplasia (`HD`) — major hereditary orthopaedic concerns and core radiographic pre-breeding screenings (a 2007 South African study of 1,827 elbow evaluations recorded >38% incidence in Boerboels, with males more affected)",
      "Cardiac disease including Dilated Cardiomyopathy (`DCM`) — core North American pre-breeding cardiac screening target; watch for lethargy, coughing, weakness, or exercise intolerance",
      "Eyelid disorders (`entropion` and `ectropion`) — recognized conformational eye issues causing irritation or tearing, often surgically correctable when symptomatic",
      "Gastric dilatation-volvulus (`GDV` / bloat) — sudden, life-threatening deep-chested giant-breed emergency requiring immediate veterinary surgery",
      "Juvenile-onset focal epilepsy with ictal fear — hereditary (suspected autosomal-recessive) neurological disorder documented in Boerboel littermates in a 2018–2019 Dutch study (onset at 3 months, severe paroxysmal fear/howling episodes with cortical neuronal vacuoles)",
      "Reduced genetic diversity / unequal founder contribution (91.2% inbred across 87,755 South African pedigree records in a 2024 study; 10 ancestors explaining >50% of diversity)"
    ],

    preventiveCare: [
      "Demand verifiable public pre-breeding health clearances for both parents across all three core evaluations—radiographic hip dysplasia, radiographic elbow dysplasia, and cardiac evaluation—plus tight, healthy eyelids free of entropion/ectropion, clear family seizure history, and low-inbreeding pedigree pairing.",
      "Protect developing giant-breed joints with slow-growth large/giant-breed puppy food, strictly lean lifelong conditioning, and zero repetitive high-impact jumping until full skeletal maturity (~18–24 months).",
      "Practice strict GDV/bloat prevention: feed 2 to 3 smaller meals daily from floor level (never elevated bowls), enforce calm rest before and after eating, know emergency signs (distended belly, unproductive retching, sudden drooling), and discuss prophylactic gastropexy with your veterinarian.",
      "Wipe drool from facial folds daily, clean V-shaped drop ears routinely, brush teeth regularly, and schedule annual veterinary wellness, cardiac, and joint evaluations."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (`HD`) evaluation prior to breeding (core North American screening)",
      "Radiographic elbow dysplasia (`ED`) evaluation prior to breeding (core North American screening; >38% historical South African incidence documented)",
      "Specialist veterinary cardiac evaluation prior to breeding (core North American screening for DCM and congenital/acquired heart disease)",
      "Veterinary ophthalmic / eyelid conformation check (screening against entropion and ectropion) and careful pedigree inbreeding review prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the massive jaws and strong scissor bite healthy.",

    earCare:
      "Clean the wide, high-set V-shaped drop ears routinely with a veterinarian-approved ear cleanser—especially after bathing or swimming—watching for redness, wax, or odour.",

    skinCare:
      "Brush the short, dense smooth coat weekly, bathe monthly as needed, and wipe drool and food debris from loose upper lips, muzzle, and forehead wrinkles regularly to keep skin clean and rash-free."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, calm, physically capable giant-breed handlers living in a spacious house or rural property with a tall, heavy-duty fenced yard",
      "Families with older, dog-savvy children (who understand respectful boundaries around a 150-to-200-pound dog) seeking a loyal, discerning home guardian",
      "Committed owners prepared for giant-breed food and veterinary budgets, thorough puppy socialization, and lifelong structured obedience"
    ],

    notIdealFor: [
      "First-time, timid, or inconsistent dog owners, or small apartments and unfenced yards",
      "Households with toddlers easily knocked over by a 150-to-200-pound mastiff, or owners expecting an off-leash dog-park socialite friendly with every strange dog",
      "Prospective owners living in countries, municipalities, or rental housing where Boerboel ownership is legally restricted or banned"
    ]
  },

  funFacts: [
    "In Afrikaans, *Boerboel* translates directly to 'farmer's dog' (*boer* = farmer, *boel* = dog)—honouring the towering homestead guardians that defended seventeenth-century South African frontier families against lions, leopards, hyenas, and baboons.",
    "Often described as the most agile of all molosser breeds, a fit 150-to-200-pound Boerboel moves with buoyant, springy athleticism rather than a lumbering heavy-mastiff plod.",
    "Purebred British Bullmastiffs imported by the De Beers mining company in the late 1920s–1930s to guard South African diamond mines helped shape the modern Boerboel's blocky head and formidable substance before formal rehabilitation began in 1983.",
    "Recognized under South Africa's Animal Improvement Act of 1998 as an indigenous protected breed, a 2024 analysis of 87,755 South African Boerboel pedigrees (1971–2019) revealed that just 10 influential ancestors account for over 50% of the breed's entire genetic diversity.",
    "In 2018–2019, veterinary neurologists in the Netherlands identified a unique juvenile-onset focal epilepsy in Boerboel littermates whose seizures look remarkably like sudden severe 'panic attacks'—marked by loud howling, trembling, and terrified expressions starting around 3 months of age."
  ],

  faq: [
    {
      question: "What is a Boerboel (South African Mastiff)?",
      answer:
        "The Boerboel—meaning 'farmer's dog' in Afrikaans and also called the South African Mastiff—is a giant, heavily muscled, remarkably agile working mastiff from South Africa, originally bred to protect frontier homesteads from large predators and valued today as a calm, devoted, discerning guardian strictly for experienced owners."
    },
    {
      question: "How tall and heavy is a Boerboel?",
      answer:
        "Preferred shoulder height is 24 to 27 inches for males and 22 to 25 inches for females, with mature adults typically weighing 150 to 200 pounds in lean, powerfully muscled condition."
    },
    {
      question: "How long does a Boerboel live?",
      answer:
        "Like other giant mastiff breeds, the Boerboel has a typical life expectancy of 9 to 11 years with lean giant-breed nutrition, joint protection, and preventive cardiac and veterinary care."
    },
    {
      question:
        "Can a Boerboel live in an apartment or with first-time owners?",
      answer:
        "No. Its immense 150-to-200-pound stature, dominant guardian instincts, high food and space needs, and potential assertiveness toward strangers and unfamiliar dogs make it poorly suited to apartments or novice owners—it thrives with an experienced, consistent handler in a spacious house with a sturdy fenced yard (and check local breed restrictions first)."
    },
    {
      question:
        "How much grooming, shedding, and drooling should I expect from a Boerboel?",
      answer:
        "Coat grooming is low maintenance: its short, dense glossy coat sheds moderately and needs only weekly brushing and monthly baths. However, expect noticeable drool from its loose fleshy upper lips, requiring regular wiping of the muzzle and forehead wrinkles plus routine cleaning of its V-shaped drop ears."
    },
    {
      question:
        "Are Boerboels good with children, other pets, and training?",
      answer:
        "With early socialization and firm, positive boundaries, Boerboels are calm, loving, and protective with their own family and gentle with older, dog-savvy children (always supervise around small kids due to sheer 150-to-200-pound bulk). They are smart and trainable, can live peacefully with pets raised alongside them, but are frequently aloof with strangers and assertive toward unfamiliar dogs."
    },
    {
      question:
        "How is a Boerboel different from a Cane Corso or Bullmastiff?",
      answer:
        "The Boerboel is substantially heavier than both—typically weighing 150 to 200 pounds compared with much lighter Cane Corsi and Bullmastiffs—and blends immense mastiff bone with standout buoyant agility, an Afrikaans South African frontier heritage, and intense territorial discernment."
    },
    {
      question: "What are the main health concerns for a Boerboel?",
      answer:
        "Key documented priorities include elbow dysplasia (>38% incidence in a 2007 South African radiographic study) and hip dysplasia, heart disease including dilated cardiomyopathy (`DCM`), eyelid conformational disorders (`entropion` and `ectropion`), life-threatening deep-chested bloat (`GDV`), rare hereditary juvenile focal epilepsy with ictal fear (documented in 2018–2019), and managing pedigree inbreeding (91.2% inbred across 87,755 South African records in a 2024 study)."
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
    "wikimedia-boerboel-fawn-border-jln115",
    "wikimedia-boerboel-josie-fee-jeff-vier"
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
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Title & overview: 'Boerboel (South African Mastiff)' and 'South African Boerboel'."
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Introduction: Notes alternate name 'Boer mastiff'."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified from veterinarian-authored PetMD guide and peer-reviewed Mabunda et al. (2024)."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "WORKING GROUP: Boerboel; explicitly notes 'There is no FCI standard for this breed.'"
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "AKC Working Group; described as a South African-developed molosser/mastiff."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "ORIGIN: South Africa; developed as a general farm dog for pioneers since the 17th century."
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "South African developed mastiff for frontier pioneers since the 17th century."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (South Africa) and frontier-farm origin verified directly from KUSA and AKC official standards."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "17th-century South African pioneer farm guarding & wounded-game tracking, blocky muscular symmetrical build, sexual dimorphism, buoyant movement, black pigmentation, short glossy coat, red/brown/fawn/brindle colours (black disqualified in KUSA)."
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Preferred height (24–27 in males, 22–25 in females), 10:9 ratio, 'most agile of the molosser breeds', scissor bite (up to 1/4 in underbite allowed), disqualifications (blue eyes, entropion/ectropion, blue coat, >33% white, long coat)."
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Weight (150–200 lb), lifespan (9–11 yr), AKC recognition 2015, American Boerboel Club Feb 2014, pronunciation 'Bor-Bull'."
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "De Beers Bullmastiff imports, 1983 SABBA rehabilitation, Animal Improvement Act 62 of 1998 indigenous protected status, SABBS vs. KUSA black-coat divergence."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesized in original prose from KUSA Standard (2008), AKC Standard (2020), AKC Profile, PetMD, and Mabunda et al. (2024)."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Preferred height (24–27 in dogs, 22–25 in bitches), 10:9 ratio, elbow-deep chest (~50% height), blocky square muscular head with moderate forehead wrinkling, gradual stop, broad deep muzzle (>1/3 head length), black nostrils, complete scissor bite (<=1/4 in underbite allowed; overbite/wry DQ), loose fleshy upper lip without excessive jowls, medium round brown eyes with tight black eyelids (blue/entropion/ectropion DQ), V-shaped drop ears (prick DQ), natural or docked tail, short dense smooth shiny coat, accepted colours (red/brown/fawn/cream/brindle/Irish/piebald <=33% white; blue/long/non-black nose DQ)."
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "Corroborates blocky muscular build, sexual dimorphism, black eumelanin pigmentation, short glossy coat, and buoyant unencumbered movement."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, disqualifications, coat/colour rules, and imperial height range follow AKC Official Standard (2020) and KUSA Standard (2008)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: The preferred height for Dogs - 24 to 27 inches. Bitches - 22 to 25 inches."
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "cited",
          locator: "KUSA publishes metric ideals and minimums without an upper maximum: Males ideal 66 cm (min 60 cm); Females ideal 61 cm (min 55 cm)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published whole-number unit of inches (males 24 to 27 in, females 22 to 25 in) from AKC Official Standard (2020) without conversion."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Average sizes and life expectancy: Weight: 150-200 pounds."
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Confirms full-grown Boerboels typically weigh 150–200 pounds."
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "cited",
          locator: "KUSA Standard omits numeric weight."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "KUSA and AKC official standards omit numeric weight; preserved verbatim in published whole-number unit of pounds (150 to 200 lb) from AKC Breed Profile and veterinarian-authored PetMD without conversion."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Average sizes and life expectancy: Life Expectancy: 9-11 years."
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Boerboel Health Issues: Average lifespan of 9–11 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across both AKC Breed Profile and veterinarian-authored PetMD (9–11 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Coat Care: Short, dense coat and moderate shedders; weekly brushing reduces shedding."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Skin Care: Explicitly notes Boerboels can drool a lot and drool/food can collect in facial wrinkles."
        },
        {
          id: "kusa-boerboel-official-standard",
          role: "cited",
          locator: "Upper lip is loose and fleshy."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "TEMPERAMENT: Intelligent, trainable, manageable, strong protective instinct, loyal to family, steadfast, calm, balanced, confident, fearless when threatened, requires early training and firm handling."
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Dominant, intelligent, strong protective instincts, willing to please, calm/stable/confident with self-assured aloofness, loving with children and family, aggressive/belligerent attitude toward other dogs not faulted."
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Suspicious of strangers, gentle with dog-savvy children, independent thinking unsuited to first-time owners."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "cited",
          locator: "Dominant, maximum protective instinct, self-assured aloofness with strangers, dog-assertiveness not faulted"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Calm indoors, affectionate with family, best with older dog-savvy kids, experienced handlers needed"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting maximum territorial protectiveness, low dog/stranger openness, strong independent confidence, loyal family affection, and moderate mastiff energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Daily long leashed walks/fenced yard play, weekly brushing, monthly baths, facial wrinkle wiping, routine ear cleaning, consistent positive training, experienced owners"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "cited",
          locator: "Early training and socialization before reaching dominant adulthood; not for novice owners"
        }
      ],
      verifiedOn: null,
      note:
        "General giant guardian mastiff care emphasizing early manners, joint-safe puppy exercise, drool/wrinkle hygiene, and secure fenced containment."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Behavior: Quite agile for a mastiff; needs daily long leashed walks or fenced-yard playtime plus mental stimulation to avoid destructive chewing."
        },
        {
          id: "akc-boerboel-official-standard",
          role: "cited",
          locator: "Described as the most agile of the molosser breeds."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Daily long leashed walks and fenced-yard activity for an agile giant mastiff"
        }
      ],
      verifiedOn: null,
      note: "Editorial mature-adult daily activity range (45 to 60 minutes) balancing agile molosser needs with giant-breed joint preservation."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Considerations for Pet Parents: Explicitly notes 200-lb size won't do well crammed into a small apartment and prefers a fenced yard."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Prefers a spacious home with a securely fenced yard to sniff and roam."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "South African frontier origin; short dense smooth coat with thorough black skin pigmentation."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Notes Boerboels can become destructive chewers if physical and mental needs are unmet."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "What To Feed: Large-breed life-stage diet, up to ~10 cups/day for 150–200 lb adults split into 2–3 smaller meals, NO elevated bowls, avoid vigorous exercise around meals (GDV prevention), optional vet-guided glucosamine/chondroitin and omega-3s."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in veterinarian-authored PetMD giant-breed and GDV feeding guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "How To Feed: Feed multiple smaller meals (2 or 3) throughout the day to help prevent bloat/GDV."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in veterinarian-authored PetMD feeding frequency guidance."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Life expectancy 9–11 yr; responsible breeders screen for hip dysplasia, elbow dysplasia, heart disease, and eyelid disorders (ectropion and entropion)."
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Lifespan 9–11 yr; hip & elbow dysplasia, dilated cardiomyopathy (DCM), entropion/ectropion, and GDV/bloat (prophylactic gastropexy)."
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: "J S Afr Vet Assoc 2007 (PMID 17941595): 1,827 South African radiographic elbow evaluations (1999–2006) found >38% elbow dysplasia incidence in Boerboels (males significantly more affected)."
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "JVIM 2019 (PMC6430876, PMID 30580458): Novel hereditary (suspected autosomal-recessive) juvenile focal epilepsy in 5 Boerboel littermates (onset 3 months; ictal fear 'panic attacks', howling, trembling, cortical neuronal vacuoles)."
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Animals 2024 (PMC10967628, PMID 38540072): 87,755 South African Boerboel pedigree records (1971–2019) — 91.2% inbred (mean 7.5%, max 50%, Ne = 83.1), 10 ancestors explaining >50% of genetic diversity."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes AKC, PetMD, Kirberger & Stander (2007) elbow dysplasia data, Stassen et al. (2018/2019) focal epilepsy study, and Mabunda et al. (2024) pedigree diversity analysis without naming clubs or registries in user-facing prose."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: "Elbow dysplasia >38% incidence in South African radiographic survey"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, heart disease, ectropion, entropion"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Hip/elbow dysplasia, dilated cardiomyopathy (DCM), entropion/ectropion, GDV/bloat"
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "Hereditary juvenile focal epilepsy with ictal fear"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Reduced genetic diversity / 91.2% inbred pedigree records"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Stratifies documented orthopaedic (>38% SA elbow dysplasia), cardiac (DCM), ophthalmic (entropion/ectropion), acute GDV, juvenile focal epilepsy, and pedigree inbreeding risks."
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
          locator: "Split floor-level meals, no elevated bowls, prophylactic gastropexy discussion, facial fold wiping, ear cleaning"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "cited",
          locator: "Avoid closely related matings and popular-sire overuse"
        }
      ],
      verifiedOn: null,
      note: "General giant-breed preventive veterinary care protocol tailored to Boerboels."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Health: Screen breeding stock for hip dysplasia, elbow dysplasia, heart disease, and eyelid disorders (ectropion/entropion)."
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: "Reinforces critical radiographic elbow dysplasia screening (>38% SA incidence)."
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "Supports pedigree inbreeding monitoring to preserve genetic diversity."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes core North American hip, elbow, and cardiac evaluations plus eyelid and pedigree-diversity checks without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "cited",
          locator: "Strong deep jaws with complete dentition and preferred scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Ear Care: Routine cleaning with vet-approved ear cleanser, especially after swimming or bathing."
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Ears should be checked regularly."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in PetMD and AKC ear-care guidance."
    },

    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "Skin & Coat Care: Weekly brushing, monthly baths, and wiping drool/food bits from facial wrinkles with a damp cloth or pet wipe."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in veterinarian-authored PetMD skin and facial-fold hygiene guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "petmd-boerboel-health-care-2023",
          role: "cited",
          locator: "Experienced owners only, fenced yard needed (not small apartments), best without toddlers, large food/space budget"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "cited",
          locator: "Too much dog for novice owners; dominant confident guardian"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing calm family devotion and low coat upkeep against 150–200 lb size, dominance, dog-assertiveness, and legal restrictions in some jurisdictions."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "kusa-boerboel-official-standard",
          role: "verified",
          locator: "17th-century South African pioneer farm guardian protecting against predators."
        },
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Explicitly described as 'the most agile of the molosser breeds'."
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "De Beers Bullmastiff diamond-mine guard imports, 1983 rehabilitation, Animal Improvement Act of 1998 indigenous protected status, 2024 87,755-pedigree study showing 10 ancestors explain >50% of genetic diversity."
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "2018–2019 Utrecht study identifying juvenile focal epilepsy with ictal fear 'panic attacks' starting at 3 months."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified etymological, historical, athletic, pedigree-diversity, and veterinary-neurology facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-boerboel-official-standard",
          role: "verified",
          locator: "Height (24–27 in males, 22–25 in females), agile molosser build, dominant protective temperament"
        },
        {
          id: "akc-boerboel-breed-profile",
          role: "verified",
          locator: "Weight (150–200 lb), lifespan (9–11 yr), hip/elbow/cardiac/eyelid screenings, not for novice owners"
        },
        {
          id: "petmd-boerboel-health-care-2023",
          role: "verified",
          locator: "South African Mastiff name, apartment unsuitability, drooling/wrinkle wiping, comparison with Cane Corso, DCM/GDV/entropion/ectropion"
        },
        {
          id: "pubmed-kirberger-2007-south-africa-elbow-dysplasia",
          role: "verified",
          locator: ">38% South African elbow dysplasia incidence"
        },
        {
          id: "pmc-stassen-2019-boerboel-focal-epilepsy",
          role: "verified",
          locator: "Juvenile focal epilepsy with ictal fear"
        },
        {
          id: "pmc-mabunda-2024-boerboel-genetic-diversity",
          role: "verified",
          locator: "91.2% inbred across 87,755 South African pedigree records"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize KUSA Standard, AKC Standard & Profile, PetMD, Kirberger & Stander (2007), Stassen et al. (2018/2019), and Mabunda et al. (2024) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
