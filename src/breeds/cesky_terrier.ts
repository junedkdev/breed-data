import type { Breed } from "../schema/breed.types";

export const cesky_terrier: Breed = {
  slug: "cesky-terrier",
  name: "Cesky Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Český teriér",
    "Czech Terrier",
    "Bohemian Terrier",
    "Terrier Tchèque",
    "Tschechischer Terrier",
    "Terrier Checo",
    "Ceskyterrier"
  ],

  group:
    "Terriers; Section 2 — Small-sized Terriers (without working trial)",

  origin: {
    country: "Czech Republic",
    region: "Klánovice (Prague, Bohemia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cesky-terrier-144741_640.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Cesky-terrier-144741_640.jpg",
      title: "Cesky-terrier-144741 640.jpg",
      description:
        "An adult grey-blue Cesky Terrier outdoors, displaying its clipped silky coat with long facial eyebrows and beard, triangular drop ears folded neatly along the cheeks, dark nose, and friendly calm expression.",
      creator: "ceskyfreund36",
      uploader: "Frei sein",
      capturedOn: "2013-04-29",
      uploadedOn: "2014-02-22",
      width: 3264,
      height: 2448,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by ceskyfreund36, Wikimedia Commons, Creative Commons CC0 1.0 Universal Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Cesky-terrier-144741_640.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cesky-Terier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Cesky-Terier.jpg",
      title: "Cesky-Terier.jpg",
      description:
        "An adult Cesky Terrier photographed outdoors in profile at an agility event, showcasing its short-legged rectangular frame, slightly arched muscular loin, clipped back transitioning smoothly into feathered legs and belly skirt, and natural sabre tail.",
      creator: "Steffen Heinz",
      uploader: "Caronna",
      capturedOn: "2005-04-24",
      uploadedOn: "2005-04-24",
      width: 1582,
      height: 1125,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Steffen Heinz (Caronna), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Cesky-Terier.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "The rare national dog of the Czech Republic—a short-legged, rectangular, silky-coated hunting terrier crafted in 1949 from Sealyham and Scottish Terriers, prized for its clipped Continental silhouette, low-shedding wavy coat, gentle calm family devotion, and noticeably mellower trainability than typical earthdogs.",

    description:
      "The Cesky Terrier—known natively as the Český teriér and historically called the Bohemian Terrier—is a compact, well-muscled, short-legged small terrier built on a sleek rectangular outline rather than a heavy boxy frame. Unlike straight-backed terriers, its firm topline rises gently over a long, muscular, moderately arched loin and strongly developed rump (with hip bones often slightly higher than the withers), balanced by a cylindrical ribcage designed to slip through narrow burrows (chest circumference never exceeding 50 cm), straight well-boned forelegs, large arched forefeet, and a natural 18 to 20 cm sabre tail. Its long, blunt, moderately narrow wedge head features a slight but distinct stop, strong jaws with a complete scissor or level bite, slightly deep-set kindly eyes shaded by prominent eyebrows, and high-set triangular drop ears falling flat beside the cheeks. Distinctively groomed by clipping and scissoring rather than hand-stripping—leaving long, fine, slightly wavy silky furnishings forming eyebrows, a beard, lower-leg fringes, and an underbody skirt—the breed appears in grey-blue (born black) or rare light-coffee-brown (born chocolate brown), combining determined earthdog grit outdoors with calm, cheerful, affectionate poise indoors.",

    history:
      "One of the few modern dog breeds whose exact creation is thoroughly documented, the Cesky Terrier was developed by Czech geneticist and huntsman František Horák in Klánovice near Prague. Beginning in 1949, Horák deliberately crossed a male Sealyham Terrier with a female Scottish Terrier to forge a lighter-framed, narrower-chested, well-pigmented pack hunting terrier with practical drop ears to keep soil out of the ear canal, a clipped low-maintenance coat, and a calmer, more tractable temperament for working fox and badger earths in Bohemian forests. After a decade of careful selection fixing breed type, the dogs made their public exhibition debut in 1959 and earned definitive international recognition in May 1963. British recognition followed in 1990, early U.S. recording began in 1996, and full American sporting/terrier recognition arrived in 2011. Honoured on Czech postage stamps as the national dog of the Czech Republic, the Cesky Terrier remains notably scarce worldwide (with roughly 600 living in the United States), cherished today primarily as a devoted family companion and versatile canine-sports partner.",

    originalPurpose:
      "Hunting foxes, badgers, and vermin in narrow underground burrows and Bohemian woodlands as a lighter, more cooperative, drop-eared pack earthdog.",

    currentRoles: [
      "Gentle, adventurous, closely bonded family and household companion",
      "Alert yet non-yappy household watchdog",
      "Nimble canine-sports competitor (agility, obedience, rally, earthdog, barn hunt, and tracking)"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 25,
        max: 32
      },
      female: {
        min: 25,
        max: 32
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 6,
        max: 10
      },
      female: {
        min: 6,
        max: 10
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Long, fine yet firm, slightly wavy, silky-glossed coat that is never overly profuse, coarse, or cotton-woolly. Uniquely among traditional British-descended terriers, it is groomed by clipping and scissoring rather than hand-stripping: trimmed to 1 to 1.5 cm along the upper neck, shoulders, and back (shorter on the sides, ears, cheeks, throat, thighs, and tail) while left long in a smooth, gradual blend across the eyebrows, beard, lower legs, chest, and belly.",

    coatLength: "Medium",

    coatColors: [
      "Grey-blue (ranging from charcoal to platinum silver-grey as an adult; puppies are born solid black and lighten gradually up to two years of age)",
      "Light-coffee-brown (very rare; puppies are born chocolate brown)",
      "In both varieties, yellow, grey, or white markings are permitted on the beard, cheeks, neck, chest, belly, limbs, and around the vent, plus an optional white collar or white tail tip—base colour must predominate; white exceeding 20%, a white blaze on the head, or brindling past 2 years of age are disqualified"
    ],

    sheddingLevel:
      "Low; the fine, silky clipped coat sheds minimally compared with double-coated terriers, though it traps trail dirt more readily than harsh wire coats and requires regular combing and periodic baths",

    droolingLevel:
      "Low; relatively thick, neatly fitting lips and firm, wrinkle-free throat skin free of dewlap keep drooling minimal",

    distinctiveFeatures: [
      "Short-legged, well-muscled, rectangular small hunting terrier with a sleek lean outline (ideal body length 43 cm for males and 40 cm for females)",
      "Height at the withers of 25 to 32 cm (ideal 29 cm for males and 27 cm for females)",
      "Adult weight strictly between 6 and 10 kg (under 6 kg or over 10 kg is disqualifying)",
      "Unique rising topline—never level—arching moderately over the long muscular loins and well-developed rump, where hip bones often sit slightly higher than the withers",
      "Cylindrical, well-sprung ribcage engineered for underground earthwork (ideal thorax girth 45 cm males / 44 cm females; chest circumference over 50 cm disqualified)",
      "Long, blunt, moderately narrow wedge head (ideal skull length 21 cm males / 20 cm females) with distinct yet unexaggerated stop, straight nasal bridge, black nose in grey-blue dogs (liver in coffee-brown), and strong jaws carrying a complete scissor or level bite (absence of lower M3 not penalized; missing >4 teeth or >=2 incisors disqualified)",
      "Medium-sized, slightly deep-set friendly eyes shaded by overhanging eyebrows—dark brown with black rims in grey-blue dogs, light brown with liver rims in coffee-brown dogs (entropion and ectropion disqualified)",
      "Medium-sized, high-set triangular drop ears falling flat along the cheeks and neatly covering the ear opening",
      "Natural low-set tail ideally 18 to 20 cm long—hanging downward with a slight tip curve at rest and carried sabre-shaped horizontally or higher when alert (curled or carried over the back disqualified)",
      "Large, arched, thick-padded forefeet noticeably larger than the hindfeet, paired with a clipped silky coat left long across eyebrows, beard, lower legs, and belly"
    ]
  },

  temperament: {
    traits: [
      "Balanced, calm, kind, cheerful, and non-aggressive—noticeably more laid-back, softer, and less stubborn than most traditional terriers",
      "Deeply devoted, playful, and family-oriented, enjoying close companionship with children and adults alike",
      "Alert and watchful around its home and naturally somewhat reserved on first meetings with unfamiliar strangers—yet neither yappy, nervous, nor overly shy",
      "Generally sociable and cooperative with other dogs (originally designed to hunt in packs and expressly never sparred in the conformation ring)",
      "Clever, sensible, and responsive to gentle positive training, yet sensitive enough to shut down under harsh or heavy-handed corrections",
      "Retains a determined small-game and vermin-hunting prey drive outdoors, requiring secure fencing or a leash near unprotected wildlife and supervision around pet rodents"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; an agile, enduring walking companion easily satisfied by brisk daily neighbourhood or trail walks, interactive play, and occasional canine sports (up to an hour a day for fit adults)",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily walks and countryside hikes on a secure leash",
        "Interactive backyard fetch and puzzle play inside a securely fenced yard",
        "Terrier and companion sports including agility, obedience, rally, earthdog, barn hunt, and scent tracking",
        "Gentle trick training and indoor scent-search games"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Brush and comb the silky coat and long furnishings (eyebrows, facial beard, lower legs, chest, and belly skirt) two to three times weekly—daily if long—using a pin brush and metal comb to prevent mats and clear twigs or burrs. Clip and scissor the body coat neatly every 6 to 12 weeks (roughly four times a year for pet trims); never hand-strip.",

      bathing:
        "Bathe regularly every few weeks using a gentle canine shampoo and conditioner, because the soft silky coat holds trail dirt more readily than harsh wiry coats; wipe the beard clean after meals.",

      notes: [
        "Keep excess hair gently removed from inside the ear canals during grooming appointments and clean the triangular drop ears regularly to prevent trapped wax and ear infections.",
        "Trim strong nails regularly and check the large, arched forefeet and thick pads after outdoor walks.",
        "Brush teeth several times weekly using canine enzymatic toothpaste to keep the complete scissor or level bite healthy."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; clever, eager to please, and noticeably less headstrong than many earthdogs, thriving on gentle, upbeat, reward-based consistency ('firm hand in a kid glove')",

      tips: [
        "Use exclusively positive, reward-based training methods—Cesky Terriers are sensitive and quickly shut down if faced with harsh or negative corrections.",
        "Begin early recall and impulse-control training around distracting outdoor scents, while always using a leash or secure fencing near roads and wildlife.",
        "Encourage calm confidence around visitors during puppyhood so natural stranger reserve remains polite and relaxed.",
        "Take advantage of its intelligence and endurance in beginner-friendly agility, rally, or earthdog classes."
      ],

      socialization:
        "Early, positive exposure to varied visitors, polite dogs, children, and regular clipping/grooming table handling builds relaxed confidence and effortless lifelong grooming cooperation."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate four-season climates across apartments, small urban houses, and suburban or rural homes",
        "Handles brisk cool walks comfortably thanks to firm thick skin and a protective clipped coat, though freshly clipped dogs appreciate a light sweater in freezing winter winds",
        "Warm summer outings should be scheduled during cooler morning or evening hours with shade and fresh drinking water"
      ],

      aloneTimeTolerance:
        "Moderate; calmer indoors than high-strung terriers once walked, though strongly attached to its family and happiest sharing daily household life rather than being isolated for long workdays."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced small-breed dog food formulated to maintain lean athletic muscle within the breed's 6 to 10 kg working frame.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age to support steady musculoskeletal development.",
      adult:
        "Two measured meals daily on a consistent schedule to curb enthusiastic appetite and maintain lean conditioning.",
      senior:
        "Two portion-controlled meals daily tailored for slower metabolism, dental wellness, and joint comfort."
    },

    guidelines:
      "Measure every meal accurately—Cesky Terriers genuinely love to eat and gain excess weight quickly if free-fed or over-treated. Keeping an adult trim within 6 to 10 kg protects its short-legged spine, kneecaps (patellas), and agile movement. Count all training treats inside the daily calorie allowance and provide clean fresh water continuously.",

    considerations: [
      "Watch portion sizes closely in food-motivated adults to prevent obesity-driven strain on the patellas and back.",
      "Avoid high-calorie table scraps and keep the facial beard wiped dry and clean after moist meals.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Caloric needs differ between active agility or earthdog Ceskys and quieter household companions. Consult a veterinarian to establish exact daily portions."
  },

  health: {
    overview:
      "The Cesky Terrier is widely regarded as a hardy, long-lived small terrier with a typical life expectancy of 12 to 15 years and no widespread, high-prevalence breed-unique genetic catastrophe—though its small global gene pool (especially in North America, with roughly 600 dogs) makes disciplined pre-breeding screening vital. Its most distinctive documented inherited neurological concern is Scottie Cramp, a non-fatal paroxysmal non-kinesigenic dyskinesia inherited from its Scottish Terrier foundation: triggered by excitement, stress, or exercise (typically beginning between 6 weeks and 18 months), it causes temporary hind-limb hypertonicity, arched back, or spasmodic skipping episodes lasting 5 to 20 minutes while the dog stays fully conscious, and irregular spasmodic gait is explicitly a disqualifying fault. Pre-breeding health protocols focus on clinical patellar luxation exams, cardiac auscultation/exams, full dentition certification, and optional specialist veterinary ophthalmologist eye exams (monitoring for cataracts and progressive retinal atrophy), hip evaluations, autoimmune thyroiditis panels, and Primary Lens Luxation (PLL) DNA testing, alongside routine drop-ear hygiene.",

    commonConditions: [
      "Scottie Cramp (Canine Paroxysmal Non-Kinesigenic Dyskinesia) — an inherited, non-painful, non-fatal episodic movement disorder shared with its Scottish Terrier ancestry (explicitly listed as a disqualifying movement fault); triggered by excitement, stress, or exercise—often appearing between 6 weeks and 18 months—it causes brief episodes (5 to 20 minutes) of hind-limb spasticity, skipping, or generalized cramping without loss of consciousness, often improving with age, trigger management, or veterinary medication when severe",
      "Patellar luxation (slipped stifles) — intermittent or permanent kneecap displacement typical of small terriers, actively screened via mandatory pre-breeding veterinary orthopaedic evaluations in North American health protocols",
      "Cardiac conditions — congenital or acquired heart murmurs and valve abnormalities screened via mandatory pre-breeding basic or advanced veterinary cardiac evaluations",
      "Hereditary eye disorders (cataracts, progressive retinal atrophy, Primary Lens Luxation / PLL, and eyelid faults) — ocular risks monitored through board-certified veterinary ophthalmologist examinations and optional PLL DNA testing (entropion and ectropion are disqualifying conformation faults)",
      "Dental crowding and missing teeth — closely monitored via mandatory pre-breeding full-dentition veterinary certification (missing more than four teeth or two or more incisors is disqualifying)",
      "Small-population genetic-diversity risk and drop-ear otitis externa — limited global breeding numbers require careful pedigree diversity planning, while hair growth inside the folded triangular drop ears predisposes neglected ears to wax buildup and infection"
    ],

    preventiveCare: [
      "Request documented public pre-breeding health clearances for both parents: veterinary patellar luxation evaluation, cardiac examination (basic or advanced), certified full-dentition check, plus optional specialist veterinary ophthalmologist eye exam, hip evaluation, autoimmune thyroiditis panel, and Primary Lens Luxation (PLL) DNA test.",
      "Keep the dog strictly lean within 6 to 10 kg on measured meals to protect kneecaps and spinal joints, and avoid breeding any individual exhibiting Scottie Cramp episodes.",
      "Have excess hair gently cleared from inside the ear canals at grooming appointments, clean drop ears regularly, and brush teeth several times weekly.",
      "Schedule annual veterinary wellness examinations (semi-annually in senior years) and maintain core vaccinations and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Clinical veterinary patellar luxation evaluation prior to breeding",
      "Cardiac examination (basic/congenital or advanced veterinary cardiac evaluation) prior to breeding",
      "Veterinary full-dentition examination prior to breeding",
      "Optional/recommended ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding",
      "Optional pre-breeding hip dysplasia radiographic evaluation, autoimmune thyroiditis laboratory panel, and Primary Lens Luxation (PLL) DNA test"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental cleanings to keep the complete scissor or level bite and gums healthy.",

    earCare:
      "Have excess ear-canal hair removed gently during regular grooming appointments and inspect and clean the triangular drop ears weekly to prevent wax buildup, trapped moisture, and ear infections.",

    skinCare:
      "Comb the fine silky coat and long furnishings two to three times weekly to prevent skin-pulling mats, bathe periodically with gentle shampoo, and inspect the thick, pigmented, wrinkle-free skin for ticks or irritation."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: false,
    apartmentLiving: true,

    idealFor: [
      "Committed first-time owners, active seniors, singles, and families with respectful children wanting a mellower, gentler, less yappy small terrier",
      "Apartment or small-house dwellers able to provide 45 to 60 minutes of daily leashed walks, interactive play, and regular coat brushing and clipping",
      "Dog lovers wanting a portable 6 to 10 kg low-shedding companion with distinctive Continental charm who still enjoys agility, rally, or earthdog fun",
      "Multi-dog households seeking a pack-bred terrier that generally gets along far better with fellow dogs than sparringly bred terriers"
    ],

    notIdealFor: [
      "Owners unwilling to maintain regular grooming—two to three weekly brushings, periodic baths, ear-hair maintenance, and clipping every 6 to 12 weeks",
      "Households with free-roaming pet rodents or small cage prey animals given its persistent small-game hunting instinct",
      "People expecting an off-leash dog near unfenced roads or wildlife without thorough recall management",
      "Impatient buyers unwilling to wait for a reputable breeder—the Cesky Terrier is one of the world's scarcest recognized terrier breeds"
    ]
  },

  funFacts: [
    "Czech geneticist František Horák created the Cesky Terrier in 1949 in Klánovice near Prague by crossing a Sealyham Terrier and a Scottish Terrier—specifically aiming for a narrower chest that could fit inside Bohemian fox and badger dens and drop ears that kept dirt out.",
    "Unlike almost all rough-coated British terriers that require labour-intensive hand-stripping, the Cesky Terrier's fine silky coat is uniquely meant to be clipped and scissored into its signature streamlined silhouette.",
    "Cesky Terrier puppies undergo a dramatic colour transformation: grey-blue adults are born jet black and gradually lighten over up to two years into shades ranging from charcoal to shimmering platinum grey.",
    "Because František Horák designed the breed to work cooperatively in hunting packs, Cesky Terriers are famously less quarrelsome with other dogs—and are expressly prohibited from being sparred face-to-face in conformation rings.",
    "As the beloved national dog of the Czech Republic, the Cesky Terrier has been commemorated on official Czech postage stamps—yet remains one of the rarest recognized terrier breeds worldwide, with only around 600 living in the United States."
  ],

  faq: [
    {
      question: "What is a Cesky Terrier?",
      answer:
        "The Cesky Terrier (Český teriér or Bohemian Terrier) is the rare national dog of the Czech Republic—a short-legged, rectangular, silky-coated small terrier created in 1949 from Sealyham and Scottish Terriers, prized for its clipped Continental coat, calm friendly disposition, and easier trainability."
    },
    {
      question: "How tall and heavy is a Cesky Terrier?",
      answer:
        "Adults stand 25 to 32 cm at the withers (ideally 29 cm for males and 27 cm for females) and weigh strictly between 6 and 10 kg."
    },
    {
      question: "How long does a Cesky Terrier live?",
      answer:
        "Generally a hardy small terrier, the Cesky Terrier has a typical life expectancy of 12 to 15 years with portion-controlled nutrition, regular dental and ear care, and preventive veterinary checks."
    },
    {
      question: "Can a Cesky Terrier live in an apartment and with first-time owners?",
      answer:
        "Yes—its compact 6 to 10 kg size, moderate daily exercise needs (45 to 60 minutes), quieter watchdog habits, and mellower, eager-to-please nature make it well suited to apartments, small homes, active seniors, and committed first-time owners."
    },
    {
      question: "Do Cesky Terriers shed, and how should their coat be groomed?",
      answer:
        "They shed minimally, making coat clean-up easy around the home, but require regular upkeep: brush and comb the silky furnishings two to three times weekly, bathe periodically (as the soft coat collects dirt more easily than wire coats), keep ear canals clear of hair, and clip and scissor the coat every 6 to 12 weeks rather than hand-stripping."
    },
    {
      question: "Are Cesky Terriers good with children, other dogs, and strangers?",
      answer:
        "They are affectionate, playful, and gentle with family and respectful children, and—having been bred to work in packs—generally socialize well with other dogs. Around unfamiliar strangers they are typically polite yet slightly reserved, while their strong hunting instinct demands supervision around small pets and a leash near wildlife."
    },
    {
      question: "What coat colours do Cesky Terriers come in?",
      answer:
        "Only two base varieties exist: grey-blue (puppies are born solid black and lighten gradually into charcoal through platinum grey) and very rare light-coffee-brown (born chocolate brown), both allowing modest yellow, grey, or white markings (white must never exceed 20% or form a blaze on the head)."
    },
    {
      question: "What are the main health concerns for a Cesky Terrier?",
      answer:
        "Overall a sturdy small breed, its primary documented screening and clinical priorities are Scottie Cramp (a non-fatal episodic movement disorder inherited from Scottish Terrier ancestry), patellar luxation, cardiac evaluations, full dentition checks, hereditary eye conditions (cataracts, PRA, and optional PLL DNA screening), ear-canal hair infections, and weight management."
    }
  ],

  references: [
    "fci-cesky-terrier-official-standard",
    "fci-cesky-terrier-nomenclature",
    "rkc-cesky-terrier-breed-standard",
    "rkc-cesky-terrier-breed-profile",
    "akc-cesky-terrier-official-standard",
    "akc-cesky-terrier-breed-profile",
    "actfa-cesky-terrier-health-statement-2021",
    "skk-ceskyterrier-profile",
    "pubmed-scottie-cramp-2015",
    "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
    "wikimedia-cesky-terrier-144741-ceskyfreund36",
    "wikimedia-cesky-terier-steffen-heinz"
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
          id: "fci-cesky-terrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: CESKÝ TERIER (CS), CZECH TERRIER (EN), TERRIER TCHEQUE (FR), TSCHECHISCHER TERRIER (DE), TERRIER CHECO (ES)"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Notes alternate English names 'Czech Terrier' and 'Bohemian Terrier'"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Ceskyterrier"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified directly across FCI Nomenclature No. 246, AKC, and SKK."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "CLASSIFICATION FCI: Group 3 Terriers. Section 2 Small sized Terriers. Without working trial."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "AKC Terrier Group"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Terrier Group"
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
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Czech Republic; BRIEF HISTORICAL SUMMARY: In 1949 Mr. František Horák from Klánovice near Prague started to improve the breed."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tjeckien; František Horák från Klánovice i närheten av Prag (1949)."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (Czech Republic) and locality (Klánovice near Prague, Bohemia) verified directly from FCI Standard No. 246 and SKK."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION (formerly fox/badger hunting terrier, today house and companion dog), BRIEF HISTORICAL SUMMARY (Sealyham Terrier male x Scottish Terrier female; 1949 František Horák in Klánovice near Prague; 1959 first shown; 1963 FCI recognition), GENERAL APPEARANCE, BODY, COAT, COLOUR"
        },
        {
          id: "fci-cesky-terrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-05-24"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Recognised by The Kennel Club in 1990; gentle national dog of the Czech Republic"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "AKC FSS since 1996, full AKC recognition 2011 (172nd breed); roughly 600 living in the US; featured on Czech postage stamps"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 246, FCI Nomenclature No. 246, RKC, AKC, and SKK."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "IDEAL MEASURES (height 29/27 cm, skull length 21/20 cm, skull width 10/9 cm, thorax girth 45/44 cm, body length 43/40 cm), HEAD (long blunt wedge, slight stop, black nose grey-blue / liver coffee-brown, scissor or level complete bite allowing missing lower M3; >4 missing teeth or >=2 incisors disqualified), EYES (medium slightly deep-set shaded by brows; entropion/ectropion disqualified), EARS (medium triangular high-set flat drop), BODY (oblong, moderately arched loin/rump, hip bones often higher than withers, cylindrical chest <=50 cm girth), TAIL (ideal 18-20 cm, low-set sabre; curled/over back disqualified), LIMBS/FEET (straight parallel forelegs, large arched forefeet larger than hindfeet), COAT (long fine firm slightly wavy silky gloss, clipped/scissored to 1-1.5 cm on neck/back/shoulders with long brows, beard, lower legs, chest, belly; coarse/cottony disqualified), COLOUR (grey-blue born black, light-coffee-brown born chocolate; white >20%, head blaze, or brindling >2 yr disqualified)"
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Confirms coffee variety is extremely rare, charcoal-to-platinum grey range, clipped not hand-stripped coat, and not to be sparred in the show ring"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "All proportions, ideal measurements, rising topline, cylindrical chest limit (50 cm), clipped silky coat, colour varieties, and disqualifications follow FCI Standard No. 246 (1998), RKC Standard (2025), and AKC Standard (2018)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "HEIGHT AND WEIGHT: Height at withers between 25 - 32 cm. Ideal size for a dog = 29 cm, for a bitch = 27 cm."
        },
        {
          id: "rkc-cesky-terrier-breed-standard",
          role: "verified",
          locator: "Size: Height 25-32 cms (9¾-12½ ins). Ideal height: dogs 29 cms (11½ ins); bitches 27 cms (10½ ins)."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 10-13 inches."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of centimetres (25 to 32 cm; ideal 29 cm males, 27 cm females) from country-of-origin FCI Standard No. 246 and RKC Standard."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "HEIGHT AND WEIGHT: The weight must not be less than 6 kg and more than 10 kg. (Weight above 10 kg or less than 6 kg is a disqualifying fault.)"
        },
        {
          id: "rkc-cesky-terrier-breed-standard",
          role: "verified",
          locator: "Weight 6-10 kgs (13¼-22 lbs)."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Vikten är 6–10 kg."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 14-24 pounds."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of kilograms (6 to 10 kg) from country-of-origin FCI Standard No. 246, RKC Standard, and SKK."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Notes lifespan around 11-13 years is not uncommon."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified from AKC breed profile and corroborated by The Royal Kennel Club."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Skötsel: Coat does not shed heavily ('Pälsen fäller inte') but requires regular combing, brushing, and clipping ~4 times per year."
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Lists Sheds Yes; Grooming More than once a week."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Low-shedding clipped silky coat requiring routine combing and clipping."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Lips: Relatively thick, fitting neatly; NECK/SKIN: without forming a dewlap."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Neatly fitting lips and dewlap-free throat keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Balanced, non-aggressive, pleasant and cheerful companion, easy to train; somewhat reserved towards strangers; calm and kind disposition; aggressive or overly shy disqualified."
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Temperament: Not to be sparred in the show ring; balanced, non-aggressive, somewhat reserved with strangers."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Clever, adventurous, family-oriented; mellower and less stubborn than typical terriers; shuts down under harsh training; good non-yappy watchdog; strong prey drive."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Social, biddable, enjoys living with other dogs as a pack member; prioritises family closely."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Affectionate with family, good with kids and other dogs, reserved with strangers, not yappy, more trainable than typical terriers"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Social, pack-friendly, biddable, enjoys walks"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented calm family devotion, pack sociability, mild stranger reserve, moderate vocalization, and gentler terrier trainability."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Clipped not hand-stripped, regular baths since silky coat holds dirt, ear-canal hair removal and ear cleaning, positive reward-based training, leash/fenced yard for prey drive"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Regular combing/brushing and clipping roughly four times per year"
        }
      ],
      verifiedOn: null,
      note:
        "General companion-terrier care combining moderate daily walks and positive training with routine silky-coat combing, periodic clipping (never hand-stripping), and ear-canal hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Enjoys daily walks and play sessions with its owner on a leash or in a fenced yard."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day benchmark"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (45 to 60 minutes) matching a compact, moderately active companion terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Mellower than typical terriers and good watchdog without being particularly yappy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that compact 6 to 10 kg size, moderate exercise needs, and calmer indoor manners suit apartments well when walked daily."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Size of home: Small house; Size of garden: Small/medium garden."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Recommends a securely fenced yard due to prey drive."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Central European (Bohemian) origin, firm thick skin, and clipped medium silky coat."
        }
      ],
      verifiedOn: null,
      note: "General indoor-companion climate guidance for a clipped silky-coated small terrier."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Strong desire to stay close to its family and pack-oriented nature"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Nutrition: Loves to eat, so monitor food intake carefully to maintain healthy weight."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Portion-controlled feeding guidance grounded in documented strong food enthusiasm and strict 6 to 10 kg weight bounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "ACTFA/OFA CHIC health testing statement (Sept 14, 2021): Required Cardiac Evaluation (Basic/Congenital or Advanced), OFA Patellar Luxation, and Certified Full Dentition; Optional ACVO Eye Exam, Hip Dysplasia (OFA/PennHIP), Autoimmune Thyroiditis, and Primary Lens Luxation (PLL) DNA test."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Health: Small U.S. gene pool (~600 dogs); documents patellar luxation, cardiac issues, PRA, cataracts, and Scottie Cramp (non-life-threatening spasmodic movement disorder)."
        },
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: Irregular, jerky, spasmodic movements ('Scottie cramp'), entropion, ectropion, and missing >4 teeth or >=2 incisors."
        },
        {
          id: "pubmed-scottie-cramp-2015",
          role: "verified",
          locator: "J Small Anim Pract 2015 (PMID 25599802): Characterizes Scottie Cramp (hind-limb spasticity and generalized cramping, typically improving over time without specific treatment)."
        },
        {
          id: "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
          role: "verified",
          locator: "Front Vet Sci 2024 (PMC11308868, PMID 39119350): Classifies Scottie Cramp as a presumed hereditary paroxysmal non-kinesigenic dyskinesia (PNKD), onset typically 6 weeks to 18 months, triggered by excitement/stress/exercise, episodes 5-20 minutes without loss of consciousness."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesizes ACTFA/OFA CHIC health testing statement (2021), FCI Standard No. 246, AKC, SKK, and peer-reviewed Scottie Cramp / paroxysmal dyskinesia literature without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Scottie cramp, entropion/ectropion, and missing teeth disqualifications"
        },
        {
          id: "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
          role: "verified",
          locator: "Clinical phenomenology and trigger profile of Scottie Cramp (PNKD)"
        },
        {
          id: "pubmed-scottie-cramp-2015",
          role: "verified",
          locator: "Clinical characteristics and prognosis of Scottie Cramp"
        },
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Patellar luxation, cardiac disease, dentition, eyes, hips, thyroid, and PLL"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Patellar luxation, cardiac problems, PRA, cataracts, Scottie Cramp, small gene pool, and ear-canal hair infection risk"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Explicitly distinguishes documented neurological Scottie Cramp, CHIC-screened orthopaedic/cardiac/dental/ocular priorities, small-population genetic management, and conformation-linked ear-canal care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "cited",
          locator: "Pre-breeding patella, cardiac, dentition, and optional eye/hip/thyroid/PLL clearances"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Ear-canal hair removal, regular ear cleaning, and portion control"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Cesky Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Required CHIC screenings: Cardiac Evaluation (Basic/Congenital or Advanced), OFA Patellar Luxation, and Full Dentition Database; Optional ACVO Eye Exam, Hip Dysplasia (OFA/PennHIP), Autoimmune Thyroiditis, and Primary Lens Luxation (PLL) DNA test."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes ACTFA/OFA CHIC pre-breeding health testing requirements (September 14, 2021) without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "cited",
          locator: "Full-dentition veterinary certification prior to breeding."
        },
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Strong jaws with complete scissor or level bite."
        }
      ],
      verifiedOn: null,
      note: "Standard small-terrier home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Grooming: Tend to grow abundant hair inside the ears that should be removed during grooming appointments to prevent ear infections, alongside regular ear cleaning."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Directly grounded in AKC Cesky Terrier ear-hair grooming guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Firm, thick, wrinkle-free pigmented skin beneath fine silky coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, and regular bathing guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Wonderful family dog, mellower and more trainable than typical terriers, good non-yappy watchdog, scarce (~600 in US), strong prey drive"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise, grooming more than once weekly"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Thrives with other dogs and family closeness"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, apartment adaptability, mellower temperament, and low shedding against regular clipping/combing needs, prey drive, and breed rarity."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "1949 František Horák creation in Klánovice (Sealyham x Scottish Terrier), clipped not hand-stripped coat, grey-blue adults born black"
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Expressly not to be sparred in the show ring"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "National dog of the Czech Republic, featured on Czech postage stamps, and scarce (~600 in the US)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified historical, grooming, coat-development, cultural, and behavioural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Origin (Czech Republic), height (25-32 cm; ideal 29/27 cm), weight (6-10 kg), clipped silky coat, grey-blue and light-coffee-brown colours, Scottie cramp disqualification"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), mellower temperament, non-yappy watchdog, ear-canal hair care, patellar luxation/cardiac/eye/Scottie Cramp health overview"
        },
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Patella, cardiac, dentition, and optional eye/hip/thyroid/PLL screenings"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Low shedding, clipping ~4x/year, and pack-friendly dog sociability"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize FCI Standard No. 246, RKC, AKC, ACTFA, SKK, and peer-reviewed Scottie Cramp studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-02"
};
