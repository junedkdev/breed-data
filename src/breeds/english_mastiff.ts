import type { Breed } from "../schema/breed.types";

export const english_mastiff: Breed = {
  slug: "english-mastiff",
  name: "English Mastiff",
  scientificName: "Canis lupus familiaris",

  alternateNames: ["Mastiff", "Old English Mastiff", "British Mastiff"],

  group:
    "Pinscher and Schnauzer, Molossoid Breeds, and Swiss Mountain and Cattle Dogs; Section 2.1 — Molossoid breeds, Mastiff type (without working trial; also classified in the Working group)",

  origin: {
    country: "United Kingdom (Great Britain)",
    region: "England"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English_Mastiff_fawn_male_4.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:English_Mastiff_fawn_male_4.jpg",
      title: "English Mastiff fawn male 4.jpg",
      description:
        "An adult fawn male English Mastiff showcasing its massive rectangular frame, heavy bone, broad square head with black facial mask and dark eye rims, small high-set close-hanging black ears, deep chest, and calm, dignified presence.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-15",
      uploadedOn: "2020-08-15",
      width: 1627,
      height: 1302,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:English_Mastiff_fawn_male_4.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-10"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English_Mastiff_brindle_male_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:English_Mastiff_brindle_male_1.jpg",
      title: "English Mastiff brindle male 1.jpg",
      description:
        "An adult brindle male English Mastiff displaying dark brindle striping over a warm base coat, a deep truncated black muzzle, muscular arched neck, wide stance, and short close-lying double coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-15",
      uploadedOn: "2020-08-15",
      width: 2017,
      height: 1442,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:English_Mastiff_brindle_male_1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-10"
    }
  ],

  overview: {
    summary:
      "Britain's monumental, black-masked gentle giant—one of the heaviest dog breeds on earth, pairing prodigious heavy-boned grandeur and formidable estate-guarding courage with a calm, dignified, and deeply affectionate nature at home.",

    description:
      "The English Mastiff—known officially in Britain and North America simply as the Mastiff—is a colossal, symmetrical, heavy-boned giant molossoid embodying quiet grandeur, immense power, and unshakable good nature. Built on a broad, deep, rectangular frame longer from shoulder to buttock than tall at the withers (standing at least 30 inches in males and 27.5 inches in females, with height derived from deep body substance rather than legginess), it stands wide and square on massive straight limbs, large compact black-nailed feet, muscular hindquarters, and a high-set tapering tail reaching the hocks—moving with fluent, ground-covering rear drive rather than lumbering stiffness. Its unmistakable square head (breadth to total length 2:3) pairs a broad flat skull that wrinkles when attentive, slightly raised brows, a deep truncated blunt muzzle forming a right angle with the forehead (one-third of head length, 3:5 muzzle-to-skull circumference), broad flat black nose, slightly pendulous lips, powerful level, scissor, or slightly undershot bite (teeth never visible when closed), dark hazel-brown medium eyes free of loose lids or haw, and small thin wide-set dark ears lying flat against the cheeks. Cloaked in a short, close-lying double coat of fawn, apricot, or brindle accented by a jet-black mask, nose, ears, and eye rims, the English Mastiff is mellow, patient, and deeply devoted indoors—yet demands serious space, substantial care budgets, careful slow-growth stewardship, and confident early socialization.",

    history:
      "An ancient British colossus whose forebears already guarded Britain when Roman forces arrived around 55 BCE—impressing Roman chroniclers so deeply that British mastiff-type dogs were transported to Rome for arena combat—the Mastiff (historically called the Old English Mastiff) evolved over centuries as an estate protector, wolf hunter, gamekeeper's partner, and courage-tested guardian long before the Battle of Agincourt in 1415. The English word 'mastiff' first appeared in print in 1251 (rooted in Anglo-Saxon 'masty', meaning solid and powerful), while Norman-era popularity helped bring the word 'dogue' into English. After bull- and bear-baiting were outlawed in Britain in 1835, numbers declined sharply, and World War II rationing drove the breed to the brink of British extinction—leaving only a single breeding bitch, Nydia of Frithend, alive in Britain at war's end. Thanks to dogs exported earlier to North America, returning North American stock revived the breed in its homeland, where it remains protected as a Vulnerable Native Breed today. Recognized in the United States in 1885 (with its American national society founded in 1929) and definitively recognized internationally in November 1964, the English Mastiff is cherished worldwide as a serene, courageous family guardian.",

    originalPurpose:
      "Guarding British estates, manor grounds, and homesteads; historically also serving as a gamekeeper's protector, big-game wolf hunter, war dog, and baiting/arena hound prior to the 1835 British ban.",

    currentRoles: [
      "Serene, devoted, formidable family companion and home guardian",
      "Therapy dog, drafting/carting participant, and calm obedience or rally partner",
      "Conformation show dog and conserved British Vulnerable Native Breed"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "in",
      male: {
        min: 30,
        max: null
      },
      female: {
        min: 27.5,
        max: null
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 160,
        max: 230
      },
      female: {
        min: 120,
        max: 170
      }
    },

    lifespanYears: {
      min: 6,
      max: 10
    },

    coatType:
      "Short, straight, close-lying double coat with a coarser outer coat over the neck and shoulders layered over a dense, short, close-lying undercoat; long, wavy, or fringed coats on the belly, tail, or hind legs are faulted.",

    coatLength: "Short",

    coatColors: [
      "Fawn with black muzzle, ears, nose, and black around and extending upward between the eyes",
      "Apricot with black mask, ears, nose, and dark eye rims",
      "Brindle (very dark stripes covering a fawn or apricot background) with black mask, ears, nose, and eye rims (a small patch of white on the chest is permitted; excessive white on body, chest, or feet is highly undesirable)"
    ],

    sheddingLevel:
      "Moderate; the short, dense double coat sheds continuously at a steady rate with heavier seasonal sheds, easily managed with weekly rubber-mitt brushing",

    droolingLevel:
      "High; broad, slightly pendulous lips forming the classic square muzzle profile mean frequent drool and wet slinging after drinking, eating, or warm-weather exertion—keep a hand towel nearby",

    distinctiveFeatures: [
      "Colossal, heavy-boned, symmetrical giant molossoid with a rectangular body longer from shoulder to buttock than tall at the withers, combining sheer bulk with fluent, sound rear drive",
      "Minimum height at the withers of 30 inches for males and 27.5 inches for females (height should come from deep body substance rather than long legs)",
      "Monumental adult weight of 160 to 230 pounds for males and 120 to 170 pounds for females",
      "Broad, massive square-outlined head (breadth to total length 2:3) with flat forehead wrinkling when alert, central forehead depression, well-marked stop, and powerful temporal/cheek muscles (excessive loose skin or heavy wrinkling in repose unacceptable in mature adults)",
      "Short, deep, squarely truncated blunt muzzle (one-third of whole head length; 3:5 muzzle-to-head circumference), broad flat black nose with widely spread nostrils, and slightly pendulous lips forming a square profile",
      "Wide-set powerful canine teeth with a level, scissor, or slightly undershot bite (lower incisors never visible when mouth is closed)",
      "Wide-set, medium-sized dark hazel-brown eyes with tight lids showing no haw and projecting calm, kindly dignity (loose eyelids highly undesirable)",
      "Small, thin, wide-set V-shaped dark ears placed at the highest sides of the skull and lying flat against the cheeks in repose",
      "Moderately long, slightly arched, very muscular neck, wide deep chest well let down between wide-set straight massive legs, large round tight black-nailed feet, and high-set tapering tail reaching the hocks",
      "Short close-lying double coat in fawn, apricot, or brindle always paired with a dark black facial mask, nose, ears, and eye rims"
    ]
  },

  temperament: {
    traits: [
      "Calm, dignified, docile, and deeply good-natured indoors—radiating serene grandeur rather than bouncy excitability",
      "Warmly affectionate, gentle, and patient with its own household and children when supervised, though sheer 120- to 230-pound size can accidentally knock over small toddlers",
      "Naturally courageous, watchful, and protective of family and property—typically indifferent or calmly wary toward unfamiliar strangers rather than aggressively confrontational",
      "Emotionally sensitive to harsh scolding; responds best to calm, gentle, consistent, reward-based leadership",
      "Slow to mature physically and mentally, enjoying relaxed yard strolling and close indoor companionship over frantic endurance exercise",
      "Because an unsocialized or timid giant is dangerous to manage, thorough early puppy socialization and polite leash training are mandatory"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 5,
      independence: 3,
      trainability: 3,
      barking: 2,
      energy: 2
    }
  },

  care: {
    exercise: {
      level:
        "Low to moderate; calm and easygoing indoors, mature adults thrive on roughly 45 to 60 minutes daily of unhurried walks and yard strolling, while growing puppies require strictly low-impact, sparse exercise to protect massive developing joints",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Unhurried daily leashed neighbourhood or countryside walks in cool weather",
        "Relaxed patrolling and lounging inside a large, securely fenced yard",
        "Low-impact mental activities including gentle obedience, rally, therapy-dog visiting, or calm drafting/carting once fully skeletally mature",
        "Strict avoidance of forced jogging, stairs, or repetitive jumping during prolonged giant-breed growth (first 18 to 24 months)"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Brush once or twice a week with a rubber grooming brush or hound mitt to lift loose short hairs and keep the sleek double coat clean, brushing more frequently during seasonal sheds.",

      bathing:
        "Bathe occasionally as needed using a mild canine shampoo—taking care to dry all skin folds thoroughly afterward.",

      notes: [
        "Wipe drool from the broad muzzle and gently clean and dry facial folds daily to prevent moisture-driven skin irritation and odour.",
        "Inspect the small, close-hanging dark ears weekly for wax buildup or redness, and trim strong thick black nails regularly so tight feet bear massive weight cleanly.",
        "Provide thick, supportive orthopaedic bedding on every sleeping spot to help prevent elbow hygromas (fluid-filled elbow cushions caused by lying on hard floors; never drain uncomplicated hygromas unless specifically directed by a veterinarian).",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; willing, smart, and eager to please gentle handlers, yet unhurried, sensitive, and occasionally stubborn—requiring polite leash manners and calm visitor habits to be mastered while the puppy is still small enough to steer easily",

      tips: [
        "Teach loose-leash walking, calm sit-stays, and polite greetings from 8 weeks old—controlling an untrained 200-pound adult on leash is physically impossible.",
        "Use gentle, upbeat, patient, food-motivated training; harsh tones or heavy-handed corrections make this dignified giant shut down or grow stubborn.",
        "Keep practice sessions brief, calm, and low-impact so neither joints nor attention span are overtaxed.",
        "Condition calm acceptance of paw handling, ear cleaning, mouth wiping, and veterinary exams early."
      ],

      socialization:
        "Extensive, calm, positive puppy socialization with diverse friendly strangers, children, dogs, and everyday environments is essential so natural adult guardian reserve stays steady and confident rather than timid or reactive."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, temperate, and mild climates—its massive body mass and short truncated muzzle increase vulnerability to heat exhaustion and overheating in hot humid weather",
        "Large country or spacious suburban houses with ground-floor access (minimizing stairs) and a large securely fenced yard",
        "Indoor family living with thick orthopaedic beds and strong summer air conditioning—never an outdoor kennel dog"
      ],

      aloneTimeTolerance:
        "Moderate; calm and sleepy indoors once mature, though deeply devoted to its family and happiest with regular human companionship rather than prolonged daily isolation."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced giant-breed dog food specifically formulated with controlled calories, calcium, and phosphorus for slow, healthy skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three measured meals daily until roughly six months of age on a giant-breed puppy formula—strictly avoiding rapid growth or excess weight.",
      adult:
        "Two to three smaller measured meals daily (never one single massive meal) to reduce life-threatening bloat (GDV) risk.",
      senior:
        "Two smaller measured meals daily calibrated for senior giant-breed mobility and cardiac wellness."
    },

    guidelines:
      "Keeping an English Mastiff strictly lean—never overweight—is the single most important daily measure for protecting hip, elbow, and stifle joints across its 120- to 230-pound frame. Feed a scientifically balanced giant-breed growth diet during prolonged puppyhood so bones do not outpace joint cartilage, divide adult rations into two or three smaller meals using a slow-feeder bowl, enforce calm rest for at least an hour before and after meals to help lower gastric dilatation-volvulus (GDV) risk, and keep cool fresh water continuously available.",

    considerations: [
      "Because this massive, deep-chested giant carries high susceptibility to gastric dilatation-volvulus (GDV / bloat), split daily food into multiple smaller meals, avoid elevated bowls unless specifically advised by a veterinarian, and discuss preventive gastropexy during spay/neuter surgery.",
      "Excess weight dramatically worsens hip dysplasia, elbow dysplasia, cruciate-ligament strain, and heat intolerance—measure every meal accurately.",
      "Budget realistically for substantial giant-breed food and weight-scaled veterinary medication costs, and transition gradually between formulas over five to seven days."
    ],

    note:
      "Daily food volume is substantial for a 120- to 230-pound giant yet varies sharply with lean build and age. Consult a veterinarian to establish exact daily portions and optimal giant-breed growth nutrition."
  },

  health: {
    overview:
      "As one of the world's heaviest giant breeds (120 to 230 pounds), the English Mastiff has a shorter typical life expectancy of 6 to 10 years and demands rigorous pre-breeding health screening, genetic diversity stewardship (especially as a British Vulnerable Native Breed), and attentive giant-breed veterinary care. Four core health domains form the breed's primary pre-breeding screening panel: Hip Dysplasia and Elbow Dysplasia (radiographic evaluations at 24 months or older in North America and formal scoring schemes in Britain), Hereditary Eye Disorders (specialist veterinary ophthalmologist exams at 24 months or older, complemented by DNA screening for two landmark peer-reviewed retinal mutations—autosomal-dominant Progressive Retinal Atrophy caused by the RHO Thr4Arg mutation discovered in English Mastiffs in 2002, where a single copy causes blindness, and autosomal-recessive Canine Multifocal Retinopathy Type 1 caused by BEST1 c.73C>T), and Cardiac Disease (basic or cardiologist echocardiographic exams). Additional breed-specific priorities include androgen-dependent Type III Cystinuria (predisposing intact adult males to dangerous cystine kidney and bladder stones, monitored via DNA susceptibility testing and annual nitroprusside urine screening from 18 months—and clinically mitigated by castration in affected males), Gastric Dilatation-Volvulus (GDV / acute life-threatening bloat), cancers (such as osteosarcoma and lymphoma), stifle/cruciate-ligament injuries, patellar luxation, autoimmune thyroiditis, degenerative myelopathy, loose eyelid conformation (entropion/ectropion), facial-fold dermatitis, and benign elbow hygromas.",

    commonConditions: [
      "Hip dysplasia (HD), elbow dysplasia (ED), and stifle/cruciate-ligament injuries — major orthopaedic priorities in this 120- to 230-pound slow-maturing giant; hips and elbows form core mandatory/recommended pre-breeding radiographic screenings in both Britain and North America, alongside optional patellar luxation screening",
      "Gastric dilatation-volvulus (GDV / bloat) — an acute, rapidly life-threatening twisting of the stomach common in giant, deep-chested breeds requiring immediate emergency surgery and proactive meal/prophylactic-gastropexy precautions",
      "Hereditary retinal and eyelid disorders (Dominant PRA [RHO Thr4Arg], Canine Multifocal Retinopathy Type 1 [BEST1 c.73C>T], and entropion/ectropion) — English Mastiffs famously carry a unique autosomal-dominant RHO rhodopsin mutation causing Progressive Retinal Atrophy (discovered in 2002; only one copy needed to cause blindness) and autosomal-recessive CMR1 retinal lesions, alongside loose-eyelid conformation vigilance",
      "Type III Cystinuria (androgen-dependent cystine urolithiasis) — an inherited renal amino-acid transport defect causing painful or fatal urinary blockages primarily in intact adult males; screened via DNA susceptibility-marker testing and annual urine nitroprusside testing from 18 months (castration significantly reduces stone recurrence in affected males)",
      "Cardiac disease (dilated cardiomyopathy and congenital defects) and cancers (osteosarcoma, lymphoma) — core pre-breeding cardiologist screening targets and leading causes of reduced giant-breed longevity",
      "Autoimmune thyroiditis / hypothyroidism, degenerative myelopathy (DM), von Willebrand disease, epilepsy, seasonal allergies, skin-fold irritation, and elbow hygromas — optional DNA/laboratory screenings and practical giant-breed clinical awareness (hygromas are protective elbow cushions managed conservatively with thick bedding rather than routine drainage)"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip and elbow dysplasia evaluations (at 24 months or older), a specialist veterinary ophthalmologist eye exam (plus DNA clearance for Dominant PRA [RHO] and CMR1 [BEST1]), a veterinary cardiologist cardiac exam, and optional thyroid, DM, and Type III cystinuria screening (plus annual urine nitroprusside testing in intact breeding males).",
      "Feed a controlled giant-breed puppy diet, restrict stairs and high-impact jumping during prolonged growth, and keep adults strictly lean to protect hips, elbows, and knees.",
      "Split adult food into two or three smaller daily meals with calm post-meal rest, learn acute bloat (GDV) emergency signs, and discuss prophylactic gastropexy with your veterinarian.",
      "Provide thick orthopaedic bedding to prevent elbow hygromas, wipe muzzle and facial folds daily, protect against summer heatstroke, and schedule twice-yearly senior veterinary checkups starting around age five."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation at 24 months or older prior to breeding (core requirement in both North America and Great Britain)",
      "Radiographic elbow dysplasia (ED) evaluation at 24 months or older prior to breeding (core requirement in both North America and Great Britain)",
      "Ophthalmic examination by a board-certified veterinary ophthalmologist (minimum 24 months in North America; recommended in Britain) plus DNA tests for Dominant PRA (RHO Thr4Arg) and Canine Multifocal Retinopathy Type 1 (CMR1; BEST1)",
      "Veterinary cardiologist cardiac evaluation (basic or advanced echocardiographic exam) prior to breeding",
      "Recommended optional screenings: Type III Cystinuria DNA susceptibility marker and annual nitroprusside urine testing for intact males (from 18 months), autoimmune thyroiditis panel, patellar luxation exam, Degenerative Myelopathy (SOD1) DNA test, and inbreeding/genetic-diversity monitoring"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the broad powerful jaws and healthy gums.",

    earCare:
      "Inspect the small, thin, close-hanging dark ears weekly for wax buildup, moisture, or irritation, cleaning gently with a veterinarian-approved solution as needed.",

    skinCare:
      "Brush weekly with a rubber mitt, clean and dry facial folds daily to prevent moisture-driven dermatitis, and use thick cushioned beds to protect bony elbows from calluses and hygromas."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: false,
    apartmentLiving: false,

    idealFor: [
      "Experienced or thoroughly prepared households living in spacious, ground-floor country or large suburban homes with a large securely fenced yard",
      "Calm, affectionate families seeking a serene, dignified, low-energy indoor companion and formidable, steady home guardian",
      "Owners comfortable with generous giant-breed food, veterinary, and travel budgets—plus daily drool towels, slow puppy joint care, and gentle positive training"
    ],

    notIdealFor: [
      "Apartments, tight urban stairs, compact cars, or households on tight food and veterinary budgets",
      "Fastidious housekeepers bothered by heavy drooling, water slinging, and steady shedding",
      "Distance runners, hikers wanting a hot-weather athletic partner, or busy owners unwilling to invest in early puppy socialization and leash manners",
      "Homes with unsupervised toddlers who could be accidentally bumped by a 160- to 230-pound giant"
    ]
  },

  funFacts: [
    "By the end of World War II, wartime food rationing had driven the English Mastiff so close to extinction in Britain that only a single breeding female—Nydia of Frithend—remained alive in its homeland; the breed was saved by re-importing Mastiffs bred from earlier exports to North America.",
    "The English word 'mastiff' first appeared in historical English records in 1251, tracing back to the Anglo-Saxon word 'masty'—meaning solid and powerful—while Norman-era Mastiffs helped introduce the word 'dogue' into English.",
    "In 2002, geneticists studying English Mastiffs identified the very first naturally occurring canine rhodopsin (RHO Thr4Arg) mutation causing autosomal-dominant Progressive Retinal Atrophy—creating both a crucial breed DNA test and a vital medical model for human dominant retinitis pigmentosa.",
    "Roman invaders arriving in Britain around 55 BCE were so awed by the strength and courage of native British mastiff-type dogs that they shipped them back to Rome—and centuries later, the breed's legendary bravery was already famous before the Battle of Agincourt in 1415.",
    "Despite remaining one of the world's most recognizable giant breeds, annual registrations in its native Great Britain remain low enough that the English Mastiff is actively conserved as a Vulnerable Native Breed."
  ],

  faq: [
    {
      question: "What is an English Mastiff?",
      answer:
        "The English Mastiff (officially known simply as the Mastiff) is an ancient British giant guardian breed—one of the heaviest dogs in the world—famed for its massive square black-masked head, fawn, apricot, or brindle short coat, serene indoor docility, and fearless protective courage."
    },
    {
      question: "How tall and heavy is an English Mastiff?",
      answer:
        "Adult males stand at least 30 inches at the shoulder and typically weigh 160 to 230 pounds, while adult females stand at least 27.5 inches and typically weigh 120 to 170 pounds."
    },
    {
      question: "How long does an English Mastiff live?",
      answer:
        "Like other monumental giant breeds, the English Mastiff has a relatively short typical life expectancy of 6 to 10 years, making lean weight control, health-screened parentage, and proactive veterinary care especially important."
    },
    {
      question: "Can an English Mastiff live in an apartment or with first-time owners?",
      answer:
        "Generally no. Although calm and low-energy indoors, its 120- to 230-pound size, stair-unfriendly giant joints, drooling, substantial care expenses, and need for confident early socialization and leash training suit a spacious ground-floor house with a large fenced yard and an experienced or thoroughly prepared owner."
    },
    {
      question: "How much grooming, shedding, and drooling should I expect from an English Mastiff?",
      answer:
        "Coat care is simple—weekly brushing with a rubber mitt manages moderate shedding and occasional baths keep its short double coat clean. However, expect heavy drooling and water slinging from its broad square lips, daily facial-fold wiping, weekly ear checks, and thick orthopaedic bedding to prevent elbow hygromas."
    },
    {
      question: "Are English Mastiffs good with children, strangers, and training?",
      answer:
        "They are famously gentle, patient, and devoted with family children (always supervised around small toddlers due to sheer weight) and learn well with gentle, food-motivated training—never harshness. Naturally indifferent or wary with unfamiliar strangers, thorough early socialization keeps their guardian instincts calm and trustworthy."
    },
    {
      question: "How is an English Mastiff different from a Bullmastiff?",
      answer:
        "The English Mastiff is considerably taller, heavier (120 to 230 pounds vs. roughly 100 to 130 pounds), and longer-bodied in a rectangular outline, whereas the Bullmastiff—created in nineteenth-century Britain by crossing Mastiffs with Bulldogs—is a more compact, square, agile gamekeeper's dog."
    },
    {
      question: "What are the main health concerns for an English Mastiff?",
      answer:
        "Key documented breed priorities include hip and elbow dysplasia, cruciate-ligament injuries, acute life-threatening bloat (GDV), cardiac disease, cancers, autosomal-dominant Progressive Retinal Atrophy (RHO Thr4Arg), Canine Multifocal Retinopathy Type 1 (CMR1), androgen-dependent Type III Cystinuria (cystine urinary stones in intact males), autoimmune thyroiditis, loose eyelids (entropion/ectropion), and elbow hygromas."
    }
  ],

  references: [
    "rkc-mastiff-breed-standard",
    "rkc-mastiff-breed-profile",
    "fci-mastiff-official-standard",
    "fci-mastiff-nomenclature",
    "akc-mastiff-official-standard",
    "akc-mastiff-breed-profile",
    "mcoa-mastiff-health-testing",
    "skk-mastiff-profile",
    "pubmed-kijas-2002-mastiff-rho-dominant-pra",
    "pubmed-guziewicz-2011-cmr1-best1",
    "uc-davis-vgl-canine-multifocal-retinopathy-1",
    "pmc-kovarikova-2021-canine-cystinuria-review",
    "pubmed-great-dane-gdv-risk-factors-2000",
    "wikimedia-english-mastiff-fawn-male-4-canarian",
    "wikimedia-english-mastiff-brindle-male-1-canarian"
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
          id: "rkc-mastiff-breed-standard",
          role: "verified",
          locator: "Official British name: Mastiff."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Notes historical name 'Old English Mastiff'."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Verified across Royal Kennel Club, FCI No. 264, and AKC (also widely referred to as British Mastiff)."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-mastiff-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 2 Pinscher and Schnauzer – Molossoid breeds - Swiss Mountain and Cattle Dogs; Section 2.1 Molossoid breeds, Mastiff Type; Without working trial."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Working Group."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "AKC Working Group."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-mastiff-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Ancient British breed historically known as Old English Mastiff; Vulnerable Native Breed in Great Britain."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Country (United Kingdom / Great Britain) and regional origin (England) verified from FCI Standard No. 264 and The Royal Kennel Club."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "verified",
          locator: "General appearance (square head 2:3, rectangular broad deep body), Characteristics, Temperament, Head (truncated muzzle 1:3, 3:5 circumference), Coat, Colour"
        },
        {
          id: "fci-mastiff-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (pre-Agincourt, Roman invasion & arenas, Norman 'dogue' etymology, post-WWII near-extinction and re-importation)"
        },
        {
          id: "fci-mastiff-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1964-11-05"
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "1835 baiting ban, single surviving British bitch Nydia of Frithend post-WWII, North American re-importation revival, Vulnerable Native Breed status."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "AKC recognition 1885; Mastiff Club of America established 1929."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "55 BCE Roman Britain encounters; 1251 first English record of 'mastiff' from Anglo-Saxon 'masty'."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Synthesized in original prose from RKC Standard (2024), FCI Standard No. 264 (2026), AKC Standard (1991), RKC Profile, AKC Profile, and SKK."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "verified",
          locator: "Square head outline (breadth:length 2:3), flat wrinkled-when-alert skull, truncated muzzle (1:3 head length, 3:5 circumference), broad flat black nose, slightly pendulous lips, level or slightly undershot bite (teeth hidden when closed), dark hazel-brown eyes without haw or loose lids, small wide-set high thin ears, rectangular deep broad body, high-set tapering tail to hocks, large tight black-nailed feet, short close-lying coat coarser over neck/shoulders, apricot/fawn/brindle colours with black mask, ears, nose, and eye rims; excessive white highly undesirable; excess wrinkle/loose skin in repose unacceptable."
        },
        {
          id: "akc-mastiff-official-standard",
          role: "verified",
          locator: "Confirms scissor bite preferred (moderately undershot acceptable if hidden), short coarse outer coat with dense close-lying undercoat, small white chest patch permitted, and depth of body over legginess."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "All anatomical proportions, square head ratios, black-masked coat colours, bite tolerance, and excess-wrinkle welfare wording follow RKC Standard (2024), FCI Standard No. 264 (2026), and AKC Standard (1991)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-mastiff-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Dogs, minimum, 30 inches at the shoulder. Bitches, minimum, 27½ inches at the shoulder."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Height: 30 inches & up (male), 27.5 inches & up (female)."
        },
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "RKC Standard and FCI Standard No. 264 omit numeric height bounds, emphasizing balanced height, substance, and absolute soundness."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "RKC and FCI standards omit numeric height; preserved verbatim in published unit of inches (males 30 in minimum, females 27.5 in minimum) from the Official AKC Standard (1991)."
    },

    "physical.height.male.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "akc-mastiff-official-standard",
          role: "cited",
          locator: "Specifies 30 inches minimum without an upper height limit."
        }
      ],
      verifiedOn: null,
      note: "Neither AKC Official Standard, RKC Standard, nor FCI Standard No. 264 specifies a maximum height for males."
    },

    "physical.height.female.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "akc-mastiff-official-standard",
          role: "cited",
          locator: "Specifies 27.5 inches minimum without an upper height limit."
        }
      ],
      verifiedOn: null,
      note: "Neither AKC Official Standard, RKC Standard, nor FCI Standard No. 264 specifies a maximum height for females."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Average sizes: Weight: 160-230 pounds (male), 120-170 pounds (female)."
        },
        {
          id: "skk-mastiff-profile",
          role: "cited",
          locator: "Swedish Kennel Club separately notes typical European weights around 90–110 kg (males) and 75–90 kg (females)."
        },
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "RKC, FCI, and AKC official standards omit numeric weight bounds."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Preserved verbatim in published unit of pounds (males 160 to 230 lb, females 120 to 170 lb) from the official AKC Breed Profile."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 6-10 years."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Under 10 years."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Verified from AKC breed profile (6–10 years) and corroborated by The Royal Kennel Club ('Under 10 years')."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming Once a week."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Skötsel: Short close-lying coat requiring regular brushing and bathing as needed."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "verified",
          locator: "Head and skull: Lips diverging at obtuse angles with septum and slightly pendulous so as to show a square profile."
        },
        {
          id: "akc-mastiff-official-standard",
          role: "verified",
          locator: "Lips sufficiently pendulous to show a modified square profile."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Broad, slightly pendulous square-profile lips make heavy drooling a hallmark practical trait."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "verified",
          locator: "Temperament: Calm, affectionate to owners, capable of guarding; usually indifferent with strangers; timidity unacceptable."
        },
        {
          id: "akc-mastiff-official-standard",
          role: "verified",
          locator: "Temperament: Combination of grandeur and good nature, courage and docility; dignity rather than gaiety."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Patient, lovable companions and guardians taking best to gentle training; natural wariness of strangers makes early socialization essential."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Calm companion enjoying yard strolling; requires thorough puppy socialization to prevent adult reserve."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "Calm, affectionate, guarding capable, indifferent with strangers"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "cited",
          locator: "Dignified, good-natured, courageous, protective, low-to-moderate energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting intense family affection and protectiveness, calm low energy, low barking, and stranger reserve."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "cited",
          locator: "Up to 1 hour daily exercise, large house, large garden, country living, weekly grooming"
        },
        {
          id: "skk-mastiff-profile",
          role: "cited",
          locator: "Sparse controlled exercise during prolonged puppy growth; regular brushing; skin-fold and eyelid care; extensive puppy socialization"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "cited",
          locator: "Gentle training, early socialization, and padded bedding for elbow hygroma prevention"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-molossoid care emphasizing slow-growth joint protection, thick orthopaedic bedding, daily drool/fold hygiene, and gentle early leash/socialization training."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Relatively calm dog requiring sparse exercise especially during prolonged puppy growth; enjoys strolling around the yard."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day adult baseline"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range (45 to 60 minutes) matching a calm giant-breed adult."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Town or country: Country; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "Massive heavy body mass and short truncated muzzle increase hot-weather heatstroke sensitivity."
        }
      ],
      verifiedOn: null,
      note: "General giant-breed climate guidance favouring cool/temperate settings and indoor air conditioning during summer heat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "Calm, affectionate indoor companion"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment balancing serene adult indoor calmness with strong family attachment."
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Explicitly stresses avoiding overweight, prolonged skeletal growth needs, and gastric torsion (GDV) awareness."
        },
        {
          id: "pubmed-great-dane-gdv-risk-factors-2000",
          role: "verified",
          locator: "Giant-breed GDV risk factors supporting multiple smaller daily meals and calm post-meal rest."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Grounded in SKK overweight/GDV guidance and giant-breed GDV epidemiology."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard giant deep-chested breed life-stage feeding schedule dividing adult rations into two to three smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "mcoa-mastiff-health-testing",
          role: "verified",
          locator: "OFA-CHIC required (Hip Dysplasia >=24 mo, Elbow Dysplasia >=24 mo, ACVO Ophthalmologist Eye Exam >=24 mo, Basic or Advanced Cardiac Exam) plus optional recommended (Autoimmune Thyroiditis, Type III Cystinuria DNA marker & annual UPenn nitroprusside urine testing in intact males from 18 mo, Patellar Luxation, CMR1 DNA, DM DNA, D-PRA DNA)."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Good Practice (Prioritising genetic diversity, BVA/KC Hip & Elbow Dysplasia schemes), Best Practice (BVA/KC/ISDS Eye Scheme), Breed Watch Category 3 conformational vigilance, Vulnerable Native Breed."
        },
        {
          id: "pubmed-kijas-2002-mastiff-rho-dominant-pra",
          role: "verified",
          locator: "PNAS 2002 (PMID 11972042): Autosomal-dominant RHO (Thr4Arg) point mutation causing Dominant PRA in English Mastiffs."
        },
        {
          id: "pubmed-guziewicz-2011-cmr1-best1",
          role: "verified",
          locator: "IOVS 2011 (PMID 21498618): Molecular loss-of-function of BEST1 c.73C>T (p.Arg25*) in Canine Multifocal Retinopathy Type 1 (CMR1)."
        },
        {
          id: "pmc-kovarikova-2021-canine-cystinuria-review",
          role: "verified",
          locator: "Animals 2021 (PMC8388795, PMID 34438894): Androgen-dependent Type III cystinuria in Mastiffs and related breeds; castration mitigates recurrence."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Notes HD, ED, knee/stifle problems, GDV/gastric torsion, loose eyelids, irritated skin, and BSI attention to breathing, hindquarters, and eyelids."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Notes allergies, heart disease, cancer, vWD, DM, epilepsy, and benign elbow hygromas."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Synthesizes MCOA Health Testing, Royal Kennel Club, SKK, AKC, and peer-reviewed RHO D-PRA, BEST1 CMR1, and Type III cystinuria publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "mcoa-mastiff-health-testing",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, cardiac disease, hereditary eye disease, Type III cystinuria, autoimmune thyroiditis, patellar luxation, CMR1, DM, Dominant PRA"
        },
        {
          id: "pubmed-kijas-2002-mastiff-rho-dominant-pra",
          role: "verified",
          locator: "Autosomal-dominant RHO Thr4Arg Progressive Retinal Atrophy"
        },
        {
          id: "pubmed-guziewicz-2011-cmr1-best1",
          role: "verified",
          locator: "BEST1 c.73C>T Canine Multifocal Retinopathy Type 1 (CMR1)"
        },
        {
          id: "uc-davis-vgl-canine-multifocal-retinopathy-1",
          role: "cited",
          locator: "CMR1 DNA test overview"
        },
        {
          id: "pmc-kovarikova-2021-canine-cystinuria-review",
          role: "verified",
          locator: "Androgen-dependent Type III cystinuria in Mastiff breeds"
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "HD, ED, stifle/knee issues, GDV/gastric torsion, loose eyelids, skin-fold irritation"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Cancer, heart disease, vWD, epilepsy, allergies, elbow hygromas"
        },
        {
          id: "pubmed-great-dane-gdv-risk-factors-2000",
          role: "verified",
          locator: "Giant-breed GDV risk factors"
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Explicitly stratifies core screened orthopaedic/cardiac/ocular diseases, peer-reviewed genetic conditions (RHO D-PRA, BEST1 CMR1, Type III cystinuria), GDV emergency risk, cancers, and practical elbow-hygroma / fold care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "mcoa-mastiff-health-testing",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, cardiac, D-PRA, CMR1, and cystinuria clearances"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "cited",
          locator: "Padded bedding for elbow hygromas; avoid unnecessary drainage"
        },
        {
          id: "skk-mastiff-profile",
          role: "cited",
          locator: "Lean growth, sparse puppy exercise, GDV precautions"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to giant English Mastiffs."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "mcoa-mastiff-health-testing",
          role: "verified",
          locator: "OFA-CHIC required (Hip Dysplasia >=24 mo, Elbow Dysplasia >=24 mo, ACVO Ophthalmologist Eye Exam >=24 mo, Cardiac Exam) plus optional recommended (Type III Cystinuria DNA & annual intact-male urine nitroprusside from 18 mo, Autoimmune Thyroiditis, Patellar Luxation, CMR1 DNA, DM DNA, D-PRA DNA)."
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Good Practice (Prioritising genetic diversity, BVA/KC Hip & Elbow Dysplasia schemes) and Best Practice (BVA/KC/ISDS Eye Scheme)."
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "Summarizes MCOA CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "Powerful jaws with wide-set healthy canines and level or slightly undershot incisors."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-mastiff-breed-standard",
          role: "cited",
          locator: "Small, thin, close-hanging dark ears."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "Hälsa: Increased risk of irritated and discoloured skin in folds."
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Health: Common elbow hygromas when lying on hard surfaces; soft supportive bedding recommended."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Directly grounded in SKK fold-dermatitis awareness and AKC elbow-hygroma care."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "cited",
          locator: "Large house, large garden, country living, up to 1 hour daily exercise"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "cited",
          locator: "Colossal 120-230 lb giant requiring gentle early training, socialization, and serious commitment"
        },
        {
          id: "skk-mastiff-profile",
          role: "cited",
          locator: "Higher giant-breed costs, prolonged growth, essential early socialization"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene indoor gentleness and low exercise needs against monumental 120–230 lb size, heavy drool, high giant-breed expenses, and mandatory early socialization."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Only a single bitch, Nydia of Frithend, remained in Britain after WWII; revived via North American stock; Vulnerable Native Breed."
        },
        {
          id: "skk-mastiff-profile",
          role: "verified",
          locator: "55 BCE Roman Britain encounters; first English record of word 'mastiff' in 1251 from Anglo-Saxon 'masty' (solid and powerful)."
        },
        {
          id: "fci-mastiff-official-standard",
          role: "verified",
          locator: "Roman invasion & arenas, pre-Agincourt history, and Norman 'dogue' etymology."
        },
        {
          id: "pubmed-kijas-2002-mastiff-rho-dominant-pra",
          role: "verified",
          locator: "2002 discovery of the first naturally occurring canine RHO Thr4Arg dominant PRA mutation in English Mastiffs."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Verified historical, etymological, conservation, and biomedical facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-mastiff-official-standard",
          role: "verified",
          locator: "Minimum height (30 in male / 27.5 in female), fawn/apricot/brindle with dark mask"
        },
        {
          id: "akc-mastiff-breed-profile",
          role: "verified",
          locator: "Weight (160-230 lb male / 120-170 lb female), lifespan (6-10 yr), elbow hygromas, gentle training"
        },
        {
          id: "rkc-mastiff-breed-profile",
          role: "verified",
          locator: "Large house/garden, weekly grooming, under 10 yr lifespan, Vulnerable Native Breed"
        },
        {
          id: "mcoa-mastiff-health-testing",
          role: "verified",
          locator: "Hip/elbow/eye/cardiac screenings, D-PRA, CMR1, Type III cystinuria, thyroid"
        },
        {
          id: "pubmed-kijas-2002-mastiff-rho-dominant-pra",
          role: "verified",
          locator: "Autosomal-dominant RHO Thr4Arg PRA"
        },
        {
          id: "pmc-kovarikova-2021-canine-cystinuria-review",
          role: "verified",
          locator: "Androgen-dependent Type III cystinuria"
        }
      ],
      verifiedOn: "2026-12-10",
      note:
        "FAQ answers synthesize RKC Standard, FCI Standard No. 264, AKC Standard & Profile, MCOA, SKK, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-10"
};
