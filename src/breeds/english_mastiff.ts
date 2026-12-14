import type { Breed } from "../schema/breed.types";

export const english_mastiff: Breed = {
  slug: "english-mastiff",
  name: "English Mastiff",
  scientificName: "Canis lupus familiaris",

  alternateNames: ["Mastiff", "Old English Mastiff", "British Mastiff"],

  group: "Molossoid Guardians and Working Giant Breeds",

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
        "A mature fawn male English Mastiff showing a heavy-boned rectangular silhouette, broad square head with a dark facial mask and black eye rims, small high-set flat-lying dark ears, deep brisket, and quiet, composed bearing.",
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
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English_Mastiff_brindle_male_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:English_Mastiff_brindle_male_1.jpg",
      title: "English Mastiff brindle male 1.jpg",
      description:
        "A grown brindle male English Mastiff displaying dark vertical striping over a warm base coat, a blunt square black muzzle, thick arched neck, broad stance, and sleek short double coat.",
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
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "An ancient British giant guardian—among the heaviest dog breeds on earth—blending monumental heavy-boned power and steadfast courage with a serene, tender, and dignified home temperament.",

    description:
      "Often referred to simply as the Mastiff in Britain and North America, the English Mastiff is a massive, well-balanced giant molossoid known for calm majesty, immense strength, and steady good nature. Its broad, deep, rectangular frame measures longer from shoulder to buttock than tall at the withers—standing at least 30 inches for males and 27.5 inches for females, with stature built on deep body substance rather than long legs—supported by thick straight limbs, large tight black-nailed feet, powerful hindquarters, and a high-set tapering tail reaching the hocks that moves with smooth, ground-covering rear drive. The signature square head (2:3 breadth to length) combines a wide flat skull that creases when alert, mildly raised brows, a deep blunt muzzle meeting the forehead at a right angle (one-third of head length and 3:5 muzzle-to-skull circumference), a wide flat black nose, slightly hanging lips, a strong level, scissor, or mildly undershot bite with teeth hidden when closed, dark hazel-brown eyes free of loose lids or exposed haw, and small thin dark ears set high and resting flat against the cheeks. Wearing a short, tight double coat in fawn, apricot, or brindle set off by a black mask, nose, ears, and eye rims, this gentle giant is peaceful and devoted inside the house—yet calls for generous living space, realistic giant-breed budgets, careful slow-growth joint care, and thorough early socialization.",

    history:
      "Rooted deep in British antiquity, mastiff-type dogs already guarded Britain when Roman troops landed around 55 BCE, impressing Roman observers enough that British hounds were shipped back to Rome for arena spectacles. Over subsequent centuries, the Old English Mastiff served as an estate guardian, wolf hunter, gamekeeper's defender, and war dog long before the 1415 Battle of Agincourt. The word 'mastiff' entered written English in 1251 from the Anglo-Saxon 'masty', meaning solid and powerful, while Norman-era usage helped bring 'dogue' into English. After Britain banned bull- and bear-baiting in 1835, numbers shrank dramatically, and wartime rationing during World War II nearly wiped out the British population—leaving only one breeding female, Nydia of Frithend, alive in Britain when fighting ended. Returning stock bred from earlier North American exports rebuilt the breed in its homeland, where it is still safeguarded as a Vulnerable Native Breed. Recognized in the United States in 1885 (with its American parent club organized in 1929) and granted full international recognition in November 1964, the English Mastiff is treasured today as a calm, steadfast family guardian.",

    originalPurpose:
      "Protecting British estates, manor properties, and rural homes; historically also working as a gamekeeper's partner, wolf hunter, war dog, and baiting hound before Britain outlawed blood sports in 1835.",

    currentRoles: [
      "Calm, devoted, and formidable family companion and property guardian",
      "Therapy visitor, gentle drafting and carting partner, and relaxed obedience or rally teammate",
      "Conserved British heritage guardian breed"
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
      "Short, straight, tight-fitting double coat with slightly coarser outer hair over the neck and shoulders above a dense, short undercoat; wavy, long, or feathered hair on the belly, tail, or hind legs is undesirable.",

    coatLength: "Short",

    coatColors: [
      "Fawn paired with a black muzzle, nose, ears, and dark shading around and rising between the eyes",
      "Apricot paired with a black facial mask, nose, ears, and dark eye rims",
      "Brindle (deep dark striping over a fawn or apricot base) with a black mask, nose, ears, and eye rims; a small touch of white on the chest is allowed, while heavy white on the chest, body, or feet is undesirable"
    ],

    sheddingLevel:
      "Moderate; the short, dense double coat sheds steadily all year and heavier during seasonal changes, staying tidy with weekly rubber-mitt brushing",

    droolingLevel:
      "High; broad, slightly hanging square lips produce regular drool and water slinging after eating, drinking, or warm-weather walks—keep a clean cloth within reach",

    distinctiveFeatures: [
      "Monumental, heavy-boned, balanced giant molossoid with a rectangular body longer from shoulder to buttock than tall at the withers, pairing immense substance with fluent rear movement",
      "Minimum shoulder height of 30 inches for males and 27.5 inches for females, with stature built on deep body mass rather than legginess",
      "Massive adult weight of 160 to 230 pounds in males and 120 to 170 pounds in females",
      "Wide, square-proportioned head (2:3 breadth to total length) with a flat forehead that wrinkles when attentive, central furrow, clear stop, and strong cheek muscles, without heavy loose skin at rest in mature adults",
      "Short, deep, squarely cut blunt muzzle (one-third of head length; 3:5 muzzle-to-skull circumference), broad flat black nose with open nostrils, and slightly pendulous lips forming a square outline",
      "Wide-set heavy canine teeth with a level, scissor, or slightly undershot bite where lower incisors remain hidden when the mouth is closed",
      "Medium-sized, wide-set dark hazel-brown eyes with tight eyelids showing no haw and expressing calm dignity",
      "Small, thin, dark V-shaped ears placed high and wide on the skull, lying flat against the cheeks when relaxed",
      "Moderately long, muscular, gently arched neck, wide deep chest set well down between heavy straight forelegs, large compact black-nailed feet, and high-set tapering tail reaching the hocks",
      "Short tight double coat in fawn, apricot, or brindle always finished with a jet-black mask, nose, ears, and eye rims"
    ]
  },

  temperament: {
    traits: [
      "Quiet, dignified, mellow, and good-natured indoors—radiating steady calm rather than hyperactive energy",
      "Deeply loving, patient, and gentle with its household and children under supervision, though its 120 to 230 pound weight can accidentally topple young toddlers",
      "Naturally brave, alert, and protective of home and family—generally aloof or calmly cautious with unfamiliar visitors rather than recklessly aggressive",
      "Sensitive to harsh scolding; flourishes under calm, patient, reward-based guidance",
      "Slow to mature physically and emotionally, preferring unhurried yard strolls and close family lounging over intense endurance workouts",
      "Because an under-socialized or nervous giant is difficult to handle safely, early puppy socialization and polite leash skills are essential"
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
        "Low to moderate; relaxed indoors, grown adults do well on roughly 45 to 60 minutes daily of easy walks and yard time, while growing puppies need strictly gentle, low-impact activity to protect heavy developing joints",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Relaxed daily leashed walks in cool parts of the day",
        "Unhurried strolling and resting in a large, securely fenced yard",
        "Low-impact engagement such as gentle obedience, rally, therapy visits, or light drafting/carting once fully grown",
        "Avoiding forced running, frequent stairs, or repetitive jumping throughout the 18- to 24-month giant growth window"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Go over the short double coat once or twice weekly with a rubber curry brush or grooming mitt to remove loose hair, increasing sessions during seasonal sheds.",

      bathing:
        "Bathe occasionally as needed with a gentle dog shampoo, making sure every facial fold is dried completely afterward.",

      notes: [
        "Wipe drool off the broad muzzle and clean and dry facial folds daily to prevent damp skin irritation and odour.",
        "Check the small, flat-lying dark ears every week for wax or redness, and trim thick black nails regularly so tight feet carry heavy weight comfortably.",
        "Offer thick, supportive orthopaedic beds wherever the dog rests to help avoid elbow hygromas (fluid-filled cushions from lying on hard floors; never drain uncomplicated hygromas without a veterinarian's advice).",
        "Brush teeth several times a week with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; intelligent and willing for gentle owners, yet slow-paced, sensitive, and occasionally stubborn—polite leash walking and calm greetings must be built while the puppy is still easy to guide",

      tips: [
        "Start loose-leash manners, calm sit-stays, and polite greetings from 8 weeks old—steering an untrained 200-pound adult on leash is impractical.",
        "Use warm, patient, food-rewarded lessons; loud voices or heavy corrections cause this sensitive giant to shut down or dig in.",
        "Keep training sessions short, relaxed, and low-impact to protect both focus and growing joints.",
        "Build early comfort with paw handling, mouth wiping, ear checks, and veterinary visits."
      ],

      socialization:
        "Broad, calm, positive puppy exposure to friendly people, children, well-mannered dogs, and new surroundings ensures adult guardian reserve stays composed and reliable."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, mild, and temperate weather—heavy body mass and a short blunt muzzle make overheating a real hazard in hot, humid conditions",
        "Spacious country or large suburban homes with ground-floor living (minimal stairs) and a large securely fenced yard",
        "Indoor family life with thick orthopaedic bedding and reliable summer air conditioning—never meant to live isolated outdoors"
      ],

      aloneTimeTolerance:
        "Moderate; peaceful and content to nap indoors as an adult, yet closely attached to its family and happiest with regular human company rather than long daily solitude."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced giant-breed dog food formulated with controlled calories, calcium, and phosphorus to support slow, steady skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three measured meals a day until roughly six months old on a giant-breed puppy diet, keeping growth steady and lean.",
      adult:
        "Two to three smaller measured meals daily—never one huge single meal—to help lower bloat (GDV) risk.",
      senior:
        "Two smaller measured meals daily tailored for senior giant-breed joint and heart support."
    },

    guidelines:
      "Keeping an English Mastiff lean rather than heavy is the best daily habit for protecting hips, elbows, and knees across its 120 to 230 pound build. Feed a giant-breed growth formula during prolonged puppyhood so bone growth stays balanced, split adult rations into two or three smaller meals in a slow-feeder bowl, keep the dog calm for at least an hour before and after eating to help reduce gastric dilatation-volvulus (GDV) risk, and maintain cool fresh water at all times.",

    considerations: [
      "Because deep-chested giants face serious risk of gastric dilatation-volvulus (GDV / bloat), divide daily food into smaller meals, avoid raised bowls unless advised by a veterinarian, and ask about preventive gastropexy during spay or neuter surgery.",
      "Extra body weight puts heavy stress on hips, elbows, cruciate ligaments, and heat tolerance—measure every meal accurately.",
      "Plan realistically for large giant-breed food bills and weight-scaled veterinary medications, and switch diets gradually over five to seven days."
    ],

    note:
      "Food volume for a 120 to 230 pound giant is substantial and depends heavily on age and lean frame; work with a veterinarian to set exact daily portions and growth nutrition."
  },

  health: {
    overview:
      "As one of the heaviest giant breeds (120 to 230 pounds), the English Mastiff has a shorter typical lifespan of 6 to 10 years and benefits from careful pre-breeding screening, genetic diversity awareness (especially as a conserved British native breed), and attentive giant-breed veterinary care. Four primary health areas make up the main pre-breeding screening panel: hip dysplasia and elbow dysplasia (radiographic evaluations at 24 months or older in North America and formal scoring programs in Britain), inherited eye disease (specialist veterinary ophthalmologist exams at 24 months or older, alongside DNA tests for two well-documented retinal mutations—autosomal-dominant Progressive Retinal Atrophy from the RHO Thr4Arg variant identified in English Mastiffs in 2002, where a single copy causes blindness, and autosomal-recessive Canine Multifocal Retinopathy Type 1 from BEST1 c.73C>T), and heart disease (basic or specialist echocardiographic cardiac exams). Other important breed concerns include androgen-dependent Type III cystinuria (predisposing intact adult males to cystine kidney and bladder stones, monitored via DNA susceptibility testing and yearly nitroprusside urine checks from 18 months—and clinically eased by castration in affected males), acute life-threatening bloat (GDV), cancers such as osteosarcoma and lymphoma, cruciate-ligament injuries, patellar luxation, autoimmune thyroiditis, degenerative myelopathy, loose eyelid structure (entropion/ectropion), facial-fold dermatitis, and benign elbow hygromas.",

    commonConditions: [
      "Hip dysplasia (HD), elbow dysplasia (ED), and stifle/cruciate-ligament injuries — leading orthopaedic priorities in this slow-growing 120 to 230 pound giant; hip and elbow radiographs form core pre-breeding checks in both Britain and North America, alongside optional patellar luxation exams",
      "Gastric dilatation-volvulus (GDV / bloat) — a rapid, life-threatening twisting of the stomach seen in deep-chested giants requiring immediate emergency care and proactive meal and preventive-gastropexy planning",
      "Inherited retinal and eyelid conditions (Dominant PRA [RHO Thr4Arg], Canine Multifocal Retinopathy Type 1 [BEST1 c.73C>T], and entropion/ectropion) — English Mastiffs carry a well-studied autosomal-dominant rhodopsin mutation causing Progressive Retinal Atrophy (discovered in 2002; one copy causes blindness) and autosomal-recessive CMR1 retinal lesions, alongside loose-eyelid anatomy awareness",
      "Type III cystinuria (androgen-dependent cystine stones) — an inherited urinary amino-acid transport disorder causing painful or dangerous blockages mainly in intact adult males; monitored via DNA susceptibility-marker testing and annual nitroprusside urine screening from 18 months, with castration reducing recurrence in affected males",
      "Heart disease (dilated cardiomyopathy and congenital defects) and cancers (osteosarcoma, lymphoma) — core cardiac screening priorities and major factors behind shorter giant-breed lifespans",
      "Autoimmune thyroiditis, degenerative myelopathy (DM), von Willebrand disease, epilepsy, allergies, facial-fold skin irritation, and elbow hygromas — optional DNA or blood screenings and practical giant-breed care points (hygromas are protective elbow cushions managed with thick bedding rather than routine drainage)"
    ],

    preventiveCare: [
      "Verify documented health clearances for both parents: official hip and elbow radiographs (at 24 months or older), a specialist veterinary eye exam (plus DNA clearance for Dominant PRA [RHO] and CMR1 [BEST1]), a veterinary cardiologist exam, and optional thyroid, DM, and Type III cystinuria testing (including annual nitroprusside urine checks in intact breeding males).",
      "Feed a balanced giant-breed puppy diet, limit stairs and jumping during prolonged skeletal growth, and keep adults strictly lean to ease strain on hips, elbows, and knees.",
      "Feed two or three smaller daily meals with quiet rest before and after eating, recognize acute bloat (GDV) emergency signs, and discuss preventive gastropexy with your veterinarian.",
      "Use thick orthopaedic beds to help prevent elbow hygromas, clean and dry facial folds daily, guard against summer heatstroke, and schedule twice-yearly senior vet exams starting around age five."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation at 24 months or older before breeding (core priority in both North America and Great Britain)",
      "Radiographic elbow dysplasia (ED) evaluation at 24 months or older before breeding (core priority in both North America and Great Britain)",
      "Ophthalmic exam by a board-certified veterinary ophthalmologist (minimum 24 months in North America; recommended in Britain) plus DNA tests for Dominant PRA (RHO Thr4Arg) and Canine Multifocal Retinopathy Type 1 (CMR1; BEST1)",
      "Veterinary cardiologist heart examination (basic or advanced echocardiographic exam) before breeding",
      "Optional recommended screenings: Type III cystinuria DNA susceptibility marker and annual nitroprusside urine test for intact males (from 18 months), autoimmune thyroiditis panel, patellar luxation exam, Degenerative Myelopathy (SOD1) DNA test, and genetic-diversity planning"
    ],

    dentalCare:
      "Brush teeth several times weekly with enzymatic dog toothpaste and book routine veterinary dental checks to keep the heavy jaws and gums healthy.",

    earCare:
      "Check the small, flat-hanging dark ears weekly for wax, dampness, or redness, cleaning gently with a veterinarian-approved ear cleanser when needed.",

    skinCare:
      "Brush weekly with a rubber grooming mitt, wipe and dry facial folds daily to prevent irritation, and provide thick cushioned beds to protect elbows from calluses and hygromas."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: false,
    apartmentLiving: false,

    idealFor: [
      "Experienced or well-prepared owners living in roomy, ground-floor country or suburban houses with a large, securely fenced yard",
      "Calm, loving families looking for a peaceful, low-energy indoor companion and steady, imposing home guardian",
      "Households ready for generous giant-breed food, veterinary, and transport costs—plus daily drool wiping, careful puppy joint stewardship, and gentle positive training"
    ],

    notIdealFor: [
      "Apartments, narrow stairs, small vehicles, or households working with tight food and medical budgets",
      "Very tidy households bothered by heavy drool, water slinging, and steady shedding",
      "Distance runners, owners seeking a hot-weather hiking partner, or people unable to invest in early puppy socialization and leash training",
      "Homes with unsupervised toddlers who could easily be bumped over by a 160 to 230 pound giant"
    ]
  },

  funFacts: [
    "By the close of World War II, wartime rationing left only a single breeding female—Nydia of Frithend—alive in Britain; the breed was restored in its homeland using Mastiffs descended from earlier North American exports.",
    "The word 'mastiff' first appeared in English records in 1251, growing out of the Anglo-Saxon 'masty' (meaning solid and powerful), while Norman-era usage helped bring 'dogue' into English.",
    "In 2002, genetic researchers studying English Mastiffs uncovered the first naturally occurring canine rhodopsin mutation (RHO Thr4Arg) behind autosomal-dominant Progressive Retinal Atrophy—yielding both a vital breed DNA test and a medical model for human dominant retinitis pigmentosa.",
    "Roman troops landing in Britain around 55 BCE were so struck by the size and bravery of native mastiff-type hounds that they shipped them back to Rome—and the breed's courage was already celebrated centuries later before the 1415 Battle of Agincourt.",
    "Even though it is one of the best-known giant breeds worldwide, annual puppy numbers in its native Great Britain stay low enough that the English Mastiff is actively safeguarded as a Vulnerable Native Breed."
  ],

  faq: [
    {
      question: "What is an English Mastiff?",
      answer:
        "Often called simply the Mastiff, the English Mastiff is an ancient British giant guardian—one of the heaviest dogs in the world—recognized for its broad square black-masked head, short fawn, apricot, or brindle coat, calm indoor gentleness, and steadfast protective courage."
    },
    {
      question: "How big is an English Mastiff?",
      answer:
        "Adult males stand at least 30 inches at the shoulder and typically weigh 160 to 230 pounds, while adult females stand at least 27.5 inches and typically weigh 120 to 170 pounds."
    },
    {
      question: "How long does an English Mastiff live?",
      answer:
        "Like other monumental giant breeds, the English Mastiff has a typical lifespan of 6 to 10 years, making lean body weight, health-tested parentage, and proactive veterinary care especially valuable."
    },
    {
      question: "Is an English Mastiff a good fit for apartments or first-time owners?",
      answer:
        "Usually no. Although calm and quiet indoors, its 120 to 230 pound frame, stair-sensitive giant joints, heavy drooling, high care costs, and need for early socialization and leash control fit best in a spacious ground-floor house with a large fenced yard and an experienced or thoroughly prepared owner."
    },
    {
      question: "How much grooming, shedding, and drooling do English Mastiffs have?",
      answer:
        "Coat upkeep is straightforward—weekly brushing with a rubber mitt handles moderate shedding and occasional baths keep the short double coat clean. Plan on heavy drooling and water slinging, daily facial-fold wiping, weekly ear checks, and thick orthopaedic beds to help prevent elbow hygromas."
    },
    {
      question: "Are English Mastiffs good with children, strangers, and training?",
      answer:
        "They are warm, patient, and gentle with family children (always supervised around toddlers because of sheer weight) and respond well to gentle, food-rewarded training rather than harshness. Because they are naturally aloof or cautious with unfamiliar people, early socialization keeps their guardian instincts calm and trustworthy."
    },
    {
      question: "How does an English Mastiff differ from a Bullmastiff?",
      answer:
        "The English Mastiff is taller, heavier (120 to 230 pounds compared with roughly 100 to 130 pounds), and longer-bodied in a rectangular outline, while the Bullmastiff—developed in 19th-century Britain from Mastiff and Bulldog lines—is a more compact, square, agile gamekeeper's dog."
    },
    {
      question: "What health problems should English Mastiff owners know about?",
      answer:
        "Major documented priorities include hip and elbow dysplasia, cruciate-ligament injuries, acute life-threatening bloat (GDV), heart disease, cancers, autosomal-dominant Progressive Retinal Atrophy (RHO Thr4Arg), Canine Multifocal Retinopathy Type 1 (CMR1), androgen-dependent Type III cystinuria (cystine urinary stones in intact males), autoimmune thyroiditis, loose eyelids (entropion/ectropion), and elbow hygromas."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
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
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Scientific Name: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Domestic dog taxonomic name verified via NatureServe Explorer."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Mastiff, Old English Mastiff."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified across Royal Kennel Club, FCI No. 264, AKC, and The Dog API (also widely referred to as British Mastiff)."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Working."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group label kept free of registry, section, and trial terms per Rule 5."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: England."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (United Kingdom / Great Britain) and regional origin (England) verified from FCI Standard No. 264, The Royal Kennel Club, and The Dog API."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description / breed.history: Massive gentle giant with black mask, ancient British guardian/war/big-game heritage, and post-WWII revival."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Rewritten in original prose from RKC Standard (2024), FCI Standard No. 264 (2026), AKC Standard (1991), RKC Profile, AKC Profile, SKK, and The Dog API."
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
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 18 generic species-wide colours (including Black, Blue, Cream, Merle, White, etc.) that conflict with official standards accepting only fawn, apricot, and brindle with black mask."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, square head ratios, black-masked coat colours, bite tolerance, and excess-wrinkle welfare wording follow RKC Standard (2024), FCI Standard No. 264 (2026), and AKC Standard (1991); generic species-wide colours from The Dog API are excluded."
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
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists capped metric ranges (76-86 cm males, 70-81 cm females) rather than the open-ended official inch minimums."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "RKC and FCI standards omit numeric height; preserved verbatim in published inches (males 30 in minimum, females 27.5 in minimum, no upper cap) from the Official AKC Standard (1991) over The Dog API's capped metric ranges."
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
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric lists rounded metric equivalents (73-104 kg males, 54-77 kg females)."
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
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published pounds (males 160 to 230 lb, females 120 to 170 lb) from the official AKC Breed Profile."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 6-10 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified from AKC breed profile (6–10 years), corroborated by The Royal Kennel Club ('Under 10 years') and The Dog API (6–10 years)."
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, loyal, protective, calm, courageous."
        }
      ],
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
      note:
        "Distinguishes core screened orthopaedic/cardiac/ocular diseases, peer-reviewed genetic conditions (RHO D-PRA, BEST1 CMR1, Type III cystinuria), GDV emergency risk, cancers, and practical elbow-hygroma / fold care."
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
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
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize RKC Standard, FCI Standard No. 264, AKC Standard & Profile, MCOA, SKK, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
