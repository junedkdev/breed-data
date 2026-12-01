import type { Breed } from "../schema/breed.types";

export const welsh_springer_spaniel: Breed = {
  slug: "welsh-springer-spaniel",
  name: "Welsh Springer Spaniel",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Welsh Springer",
    "Welshie",
    "Tarfgi",
    "Welsh Spaniel",
    "Welsh Cocker",
    "Welsh Starter"
  ],

  group: "Flushing spaniels and sporting gundogs",

  origin: {
    country: "Great Britain",
    region: "Wales"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Welsh_Springer_Spaniel_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Welsh_Springer_Spaniel_1.jpg",
      title: "Welsh Springer Spaniel 1.jpg",
      description:
        "Full-body outdoor view of an adult male Welsh Springer Spaniel showing its compact athletic build and rich red-and-white flat coat.",
      creator: "Udo Tjalsma",
      uploader: "Udotjalsma",
      capturedOn: "2009-09-12",
      uploadedOn: "2010-01-11",
      width: 2974,
      height: 2205,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by Udo Tjalsma, Wikimedia Commons, CC0 1.0 Universal Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Welsh_Springer_Spaniel_1.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Welsh_Springer_Spaniel.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Welsh_Springer_Spaniel.jpg",
      title: "Welsh Springer Spaniel.jpg",
      description:
        "Side profile of a Welsh Springer Spaniel standing on grass, displaying its feathered legs, drop ears, and red-and-white markings.",
      creator: "Lokal_Profil",
      uploader: "Lokal_Profil",
      capturedOn: "2006-05-22",
      uploadedOn: "2006-05-25",
      width: 1230,
      height: 667,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Lokal_Profil, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Welsh_Springer_Spaniel.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-11-26"
    }
  ],

  overview: {
    summary:
      "An energetic, medium-sized Welsh gundog recognized by its exclusively rich red-and-white flat coat, high field stamina, and deep attachment to its household.",

    description:
      "The Welsh Springer Spaniel is a sturdy, well-proportioned flushing dog bred for sustained work across rugged, wet ground. Its balanced, moderately compact frame combines agility with endurance, avoiding both spindly lightness and heavy bulk. A defining visual trait is its dense, silky, flat-lying coat that appears exclusively in rich red and white, shielding the dog from cold water and dense brambles. The slightly domed skull tapers cleanly beneath hazel or dark eyes that carry a warm, lively look, framed by comparatively small drop ears narrowed toward the tips like vine leaves. Outdoors, this spaniel covers ground with a brisk, ground-eating gait and persistent nose; indoors, it settles into a gentle, deeply people-oriented companion that prefers staying close beside its family.",

    history:
      "Red-and-white hunting spaniels have worked in Wales for centuries, with historical accounts linking them to South Wales estates by the late 1700s. Earlier generations were bred to spring upland birds for falconers and netters before firearms became common, earning the Welsh name 'Tarfgi', meaning a dog that drives or disperses game. Raised for generations in rural Welsh valleys and uplands, the population stayed distinct from the English Springer Spaniel in both outline and color, keeping a slightly trimmer frame, its own head proportions, and a strictly red-and-white coat. Formal recognition as an independent breed arrived in the early 1900s, and today the Welsh Springer Spaniel serves around the world as a versatile field partner, dog-sport competitor, and devoted family pet.",

    originalPurpose:
      "Flushing upland game birds out of dense cover for falconers and hunters across the wet, rugged countryside of Wales.",

    currentRoles: [
      "All-around flushing gundog and water retriever",
      "Competitor in agility, obedience, rally, and tracking",
      "Close-knit family companion",
      "Alert household watchdog"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "in",
      male: {
        min: 18,
        max: 19
      },
      female: {
        min: 17,
        max: 18
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 40,
        max: 55
      },
      female: {
        min: 35,
        max: 50
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Straight, flat, silky-textured double coat that lies dense enough to repel water and protect against thorns. Moderate feathering grows along the chest, underside, forelegs, and upper hind legs, while the ears and tail carry lighter fringes.",

    coatLength: "Medium",

    coatColors: [
      "Rich red and white only (any distribution of markings is accepted, and white areas may show red ticking)"
    ],

    sheddingLevel:
      "Moderate; the dense weather-resistant coat sheds steadily throughout the year and benefits from regular combing to lift loose hair.",

    droolingLevel:
      "Low; well-fitted lips keep saliva minimal.",

    distinctiveFeatures: [
      "Compact, balanced, muscular build suited to long hours of field work",
      "Adult withers height of 18 to 19 inches in males and 17 to 18 inches in females",
      "Typical adult weight of 40 to 55 pounds in males and 35 to 50 pounds in females",
      "Exclusively rich red-and-white flat silky coat that is never wiry, wavy, or curly",
      "Slightly domed skull cleanly chiseled beneath medium-sized hazel or dark eyes",
      "Relatively small, moderately low-set drop ears tapering toward the tip in a vine-leaf shape",
      "Black or brown nose paired with strong jaws and a complete scissor bite",
      "Deep chest, well-sprung ribs, and a muscular, slightly arched loin",
      "Tight, round, cat-like paws with thick pads suited to rough terrain and swimming",
      "Low-set tail carried at or below back level with lively movement when working"
    ]
  },

  temperament: {
    traits: [
      "Deeply loyal and affectionate toward family members, often shadowing owners from room to room",
      "Cheerful, lively, and cooperative with familiar people",
      "Naturally reserved around unfamiliar visitors without showing shyness, timidity, or hostility",
      "High-stamina field worker with strong scenting and flushing instincts",
      "Emotionally sensitive and responsive to calm, encouraging guidance",
      "Watchful and quick to announce arrivals with an alert bark",
      "Generally friendly with other dogs and household pets when properly introduced",
      "Poorly suited to long stretches alone, as isolation can trigger separation distress"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 2,
      protectiveness: 3,
      independence: 2,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic flushing spaniel that needs sustained daily physical and scent-based activity to stay relaxed indoors.",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk trail hikes and long daily walks",
        "Retrieving drills, scent tracking, and upland flushing games",
        "Swimming in safe ponds, lakes, or streams",
        "Dog sports including agility, obedience, and rally",
        "Off-leash running inside a securely fenced area"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush and comb two to three times weekly with a slicker brush and metal comb to clear shed hair and keep leg, chest, and ear feathering free of mats.",

      bathing:
        "Bathe every six to eight weeks or after muddy outings; the dense flat coat naturally sheds dried dirt once brushed.",

      notes: [
        "Trim excess fur between the paw pads regularly to prevent mud buildup and slipping on smooth floors.",
        "Check and dry the drop ears weekly—and after every swim—using a veterinarian-approved cleanser to limit trapped moisture.",
        "Clip nails every two to three weeks so the paws stay tight and comfortable.",
        "Brush teeth several times a week using a dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; quick to learn and eager to work alongside an owner, yet sensitive enough to shut down under harsh corrections.",

      tips: [
        "Rely on upbeat, reward-based sessions with a steady, gentle voice rather than loud reprimands.",
        "Build comfortable alone-time habits early in puppyhood through short, gradual departures to reduce separation distress.",
        "Use scent games, retrieving tasks, and structured obedience to satisfy both mental focus and working drive.",
        "Reinforce a reliable recall early, since bird scents and moving wildlife can easily draw this spaniel off course."
      ],

      socialization:
        "Expose puppies early and calmly to varied people, friendly dogs, everyday noises, and new places. Positive early meetings help ensure their natural reserve around strangers stays polite and confident rather than turning into wariness."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool, damp, and wet climates, where the dense flat coat repels water and insulates well",
        "Warm climates, provided shade, indoor cooling, and fresh drinking water are always available"
      ],

      aloneTimeTolerance:
        "Low; this closely bonded spaniel thrives on regular human company and can become anxious or vocal when left alone for full workdays."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial diet formulated for active medium-sized adult dogs, adjusted for age and workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to six months of age.",
      adult:
        "Two measured meals per day to maintain steady energy.",
      senior:
        "Two portion-controlled meals per day tailored to reduced activity and healthy joint weight."
    },

    guidelines:
      "Portion daily food with a kitchen scale or measuring cup and adjust intake to keep a lean, muscular outline. Extra body weight places avoidable strain on the hips and elbows and dulls field endurance. Split the daily ration into two meals and keep clean drinking water available at all times.",

    considerations: [
      "Keep body condition lean so the ribs are easy to feel beneath a light cover of tissue.",
      "Count training treats toward the daily calorie total to prevent gradual weight gain.",
      "Increase calories and protein moderately during heavy field seasons or intensive sport conditioning.",
      "Switch foods gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Daily calorie needs shift with exercise intensity, age, and weather. Work with a veterinarian to set exact meal portions."
  },

  health: {
    overview:
      "The Welsh Springer Spaniel is generally hardy and athletic, typically living 12 to 15 years. Breed health priorities center on orthopedic soundness of the hips and elbows, autoimmune thyroiditis, and inherited eye disorders—including a documented predisposition to primary angle-closure glaucoma linked to pectinate ligament dysplasia. Careful breeding selection backed by periodic veterinary screening helps reduce these risks.",

    commonConditions: [
      "Hip dysplasia — developmental malformation of the hip joint that can progress to pain and osteoarthritis, monitored through pre-breeding X-ray screening",
      "Elbow dysplasia — developmental joint abnormality of the elbows that may cause forelimb lameness and secondary arthritis",
      "Autoimmune thyroiditis (hypothyroidism) — immune-mediated decline in thyroid function that can lead to lethargy, weight gain, and coat changes, monitored through periodic blood testing",
      "Primary angle-closure glaucoma and pectinate ligament dysplasia (goniodysgenesis) — peer-reviewed veterinary surveys identify the breed as predisposed to primary closed-angle glaucoma associated with abnormal eye drainage angles, though only a fraction of dogs with pectinate ligament dysplasia develop clinical glaucoma",
      "Other hereditary ocular conditions — including cataracts and progressive retinal atrophy, screened through periodic specialist eye examinations",
      "Otitis externa — recurring ear-canal inflammation promoted by pendulous, closely hanging drop ears that limit airflow and hold moisture after water work",
      "Idiopathic epilepsy — reported in some lines as recurring seizures that require veterinary diagnosis and ongoing management"
    ],

    preventiveCare: [
      "Verify that breeding parents have completed hip and elbow X-ray evaluations, thyroid panels, and veterinary ophthalmologist examinations.",
      "Dry the ears carefully after swimming, bathing, or wet trail walks to prevent moisture-related ear infections.",
      "Maintain a lean, fit body weight from puppyhood through senior years to protect hips and elbows.",
      "Keep up year-round parasite protection against ticks, fleas, and heartworm, especially when working in brush or wetlands.",
      "Arrange annual veterinary wellness checkups and prompt eye evaluation if squinting, redness, cloudiness, or sudden vision changes appear."
    ],

    recommendedScreenings: [
      "Hip joint radiographic evaluation prior to breeding",
      "Elbow joint radiographic evaluation prior to breeding",
      "Autoimmune thyroiditis blood panel through an approved laboratory, recommended at ages 2, 3, 5, and 7 years",
      "Ophthalmic examination by a board-certified veterinary ophthalmologist, recommended at ages 2, 3, 5, and 7 years (including gonioscopy where advised for glaucoma risk)"
    ],

    dentalCare:
      "Brush teeth several times each week with canine enzymatic toothpaste and schedule periodic veterinary oral exams to keep gums healthy around the strong scissor bite.",

    earCare:
      "Inspect the vine-leaf shaped drop ears weekly for odor, redness, or wax buildup, cleaning gently with a veterinarian-recommended solution and drying thoroughly.",

    skinCare:
      "Part the dense coat weekly while brushing to check for burrs, ticks, or brush scrapes, keeping baths infrequent so natural protective oils stay intact."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active households wanting an affectionate, athletic, and trainable sporting partner",
      "Families where people are home regularly to meet the breed's strong need for companionship",
      "Handlers interested in agility, obedience, rally, tracking, or upland field work",
      "Homes with a securely fenced yard for safe outdoor exercise",
      "Outdoor enthusiasts who enjoy hiking and water activities in varied weather"
    ],

    notIdealFor: [
      "Low-activity households seeking a quiet, low-exercise indoor companion",
      "Small apartments without reliable daily access to open exercise areas",
      "Owners who leave a dog alone for long workdays, which can trigger separation distress",
      "Trainers who use stern, punitive, or heavy-handed correction methods",
      "People seeking an aloof or territorial guard dog"
    ]
  },

  funFacts: [
    "Historical records tie red-and-white Welsh flushing spaniels to South Wales estates as early as the late eighteenth century, making the breed one of Britain's oldest sporting spaniels.",
    "The breed's relatively small, tapering drop ears are famously likened to the shape of a vine leaf.",
    "Owners frequently nickname this spaniel a 'Velcro dog' because of its habit of staying right beside its favorite people from room to room.",
    "Unlike spaniel breeds seen in many color patterns, the Welsh Springer Spaniel occurs in only one accepted color combination: rich red and white.",
    "Its traditional Welsh name, 'Tarfgi', translates loosely to a dog that scatters or springs game into the air for hunters."
  ],

  faq: [
    {
      question: "What is a Welsh Springer Spaniel?",
      answer:
        "The Welsh Springer Spaniel is a centuries-old, medium-sized flushing dog from Wales known for its exclusively rich red-and-white coat, high field endurance, and deeply devoted family temperament."
    },
    {
      question: "How is a Welsh Springer Spaniel different from an English Springer Spaniel?",
      answer:
        "The Welsh Springer Spaniel is a separate breed with a slightly smaller build, smaller vine-leaf shaped ears, and a coat that appears exclusively in rich red and white."
    },
    {
      question: "How big do Welsh Springer Spaniels get?",
      answer:
        "Adult males typically stand 18 to 19 inches tall at the withers and weigh 40 to 55 pounds, while adult females stand 17 to 18 inches tall and weigh 35 to 50 pounds."
    },
    {
      question: "How long do Welsh Springer Spaniels live?",
      answer:
        "With balanced nutrition, consistent daily activity, and routine veterinary care, Welsh Springer Spaniels commonly live 12 to 15 years."
    },
    {
      question: "Do Welsh Springer Spaniels shed much, and what grooming do they need?",
      answer:
        "They shed moderately year-round. Combing two to three times a week keeps their flat coat and feathering tangle-free, alongside weekly ear checks and regular paw-pad trimming."
    },
    {
      question: "Are Welsh Springer Spaniels suited to apartment living?",
      answer:
        "Usually not. Their high energy, scent-driven outdoor enthusiasm, and alert barking fit much better in a house with a securely fenced yard."
    },
    {
      question: "Are Welsh Springer Spaniels good family dogs?",
      answer:
        "Yes. They are merry, gentle, and strongly bonded with their household, getting along well with respectful children when given adequate daily exercise."
    },
    {
      question: "How much daily exercise does a Welsh Springer Spaniel need?",
      answer:
        "Plan for 60 to 90 minutes of active daily movement, combining brisk walks or hikes with swimming, retrieving, scent games, or dog sports."
    },
    {
      question: "What health tests are recommended for Welsh Springer Spaniels?",
      answer:
        "Pre-breeding screening focuses on radiographic hip and elbow evaluations, autoimmune thyroiditis blood panels, and veterinary ophthalmologist eye exams—with thyroid and eye checks recommended at ages 2, 3, 5, and 7 years."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-welsh-springer-spaniel-official-standard",
    "fci-welsh-springer-spaniel-nomenclature",
    "akc-welsh-springer-spaniel-breed-standard",
    "akc-welsh-springer-spaniel-breed-profile",
    "ofa-welsh-springer-spaniel-chic-requirements",
    "wssca-health-statement",
    "pmc-canine-primary-glaucoma-2016",
    "the-dog-api",
    "wikimedia-welsh-springer-spaniel-1",
    "wikimedia-welsh-springer-spaniel-lokal-profil"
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
      verifiedOn: "2026-11-26",
      note:
        "Catalog-wide taxonomic label verified via NatureServe Explorer; breed standards do not state binomial taxonomy."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "Standard heading: WELSH SPRINGER SPANIEL"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "History: Welshie, Tarfgi, Welsh Spaniel, Welsh Cocker, Welsh Starter"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Welsh Springer"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Verified across FCI Standard No. 126, AKC breed profile history, and The Dog API ('Welsh Springer')."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 8 Retrievers - Flushing Dogs - Water Dogs; Section 2 Flushing Dogs; With working trial"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "verified",
          locator: "Sporting Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Summarized in plain user-facing language without registry or show group labels."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain"
        },
        {
          id: "fci-welsh-springer-spaniel-nomenclature",
          role: "verified",
          locator: "Country of origin: Great Britain; definitive acceptance 1954-12-30"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "History: South Wales landowners and Welsh countryside"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Wales"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "FCI Standard No. 126 lists Great Britain as country of origin, while AKC history and The Dog API specify Wales; represented as country 'Great Britain' and region 'Wales'."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "UTILIZATION, GENERAL APPEARANCE, BEHAVIOUR / TEMPERAMENT"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "About the Breed, History, and Roles"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Rewritten in original prose synthesizing FCI Standard No. 126, AKC breed profile, and The Dog API factual points; unverified early dates omitted from user-facing history."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "HEAD, BODY, TAIL, LIMBS, COAT, COLOUR, SIZE AND WEIGHT"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "verified",
          locator: "General Appearance, Size, Proportion, Substance, Head, Coat, Color, Gait"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (17 species-wide color variants)"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Conformation, vine-leaf ears, and exclusively rich red-and-white coat follow FCI Standard No. 126 and the AKC standard; The Dog API's 16 other species-wide color entries were excluded as incompatible with official breed standards."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Males 18 to 19 inches at the withers; Females 17 to 18 inches at the withers"
        },
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Approximate height at withers: Dogs 48 cm, Bitches 46 cm"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 46–48 cm, females 43–46 cm"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Preserved in exact published inches from the AKC official standard (18 to 19 in males, 17 to 18 in females). FCI Standard No. 126 lists approximate single-value ideals (48 cm / 46 cm), and The Dog API reports metric conversions (46–48 cm / 43–46 cm)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Weight: 40-55 pounds (male), 35-50 pounds (female)"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "cited",
          locator: "Size, Proportion, Substance: Weight in proportion to height (no fixed numeric range published)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 18–25 kg, females 16–23 kg"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Updated male weight range from 40–50 lb to 40–55 lb to match the live AKC breed profile (females 35–50 lb); preserved in published pounds without unit conversion. Both the AKC standard PDF and FCI Standard No. 126 omit fixed numeric weight ranges; The Dog API lists converted metric equivalents (18–25 kg males, 16–23 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Consistent 12–15 year range across AKC breed profile and The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Breed Traits: Shedding Level (3/5)"
        },
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "COAT: Straight or flat, silky texture, dense, never wiry or wavy"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "Muzzle: Of medium length, straight, fairly square"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Breed Traits: Drooling Level (1/5)"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Clean, well-fitted lips keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Strong, merry and very active; kindly disposition; never nervous; aggression unacceptable"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "verified",
          locator: "Temperament: Active, loyal, affectionate; reserved with strangers but not timid, shy, or unfriendly"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Friendly, loyal, energetic, intelligent, affectionate, eager to please"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics ratings"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 scores reflecting strong family devotion, reserve with strangers, and high sporting energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Grooming, Exercise, Training, and Care sections"
        }
      ],
      verifiedOn: null,
      note:
        "Practical daily care combining active gundog exercise with feathered coat and drop-ear maintenance."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Energy Level (4/5); Exercise Needs (4/5)"
        },
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE: Built for endurance and hard work; quick and active mover"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Daily exercise and sporting activity recommendations"
        }
      ],
      verifiedOn: null,
      note:
        "Estimated 60–90 minutes per day reflects the sustained activity needs of an endurance flushing spaniel."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "High energy, sporting drive, and alert barking"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that high daily exercise needs and alert vocalization make apartments generally unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Exercise and fenced-yard recommendations"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "COAT: Dense, weatherproof"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Weather-resistant flat coat suited to wet field conditions"
        }
      ],
      verifiedOn: "2026-11-26",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Close-bonding companion prone to separation distress if isolated"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Nutrition: Complete diet for active medium breeds with portion control"
        }
      ],
      verifiedOn: null,
      note:
        "General feeding guidance for active medium-sized sporting dogs."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Life-stage divided meal recommendations"
        }
      ],
      verifiedOn: null,
      note: "General canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-welsh-springer-spaniel-chic-requirements",
          role: "verified",
          locator: "CHIC required evaluations: Hips, Elbows, Autoimmune Thyroiditis, Eye Examination"
        },
        {
          id: "wssca-health-statement",
          role: "verified",
          locator: "Parent club health testing protocol: hip, elbow, ophthalmic exam (ages 2, 3, 5, 7), autoimmune thyroiditis (ages 2, 3, 5, 7)"
        },
        {
          id: "pmc-canine-primary-glaucoma-2016",
          role: "verified",
          locator: "Clinical Signs of Primary Angle Closure Glaucoma: Welsh springer spaniel listed among predisposed breeds"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Synthesizes OFA CHIC requirements, the WSSCA official health statement, and peer-reviewed primary angle-closure glaucoma literature."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-welsh-springer-spaniel-chic-requirements",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, autoimmune thyroiditis, ocular disease"
        },
        {
          id: "wssca-health-statement",
          role: "verified",
          locator: "Recommended screenings for hips, elbows, eyes, and autoimmune thyroiditis"
        },
        {
          id: "pmc-canine-primary-glaucoma-2016",
          role: "verified",
          locator: "Primary angle closure glaucoma (PACG) and pectinate ligament dysplasia (PLD) predisposition in Welsh Springer Spaniels"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Health section: epilepsy and drop-ear infections"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Distinguishes parent-club screened conditions, peer-reviewed PACG/PLD predisposition (noting that only a fraction of dogs with PLD develop clinical glaucoma), anatomical drop-ear risk, and reported epilepsy."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wssca-health-statement",
          role: "cited",
          locator: "Pre-breeding health clearances for hips, elbows, thyroid, and eyes"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Ear drying after swimming, lean weight maintenance, and routine veterinary care"
        }
      ],
      verifiedOn: null,
      note: "Preventive care tailored to active water-retrieving spaniels."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-welsh-springer-spaniel-chic-requirements",
          role: "verified",
          locator: "CHIC requirements: Hip Dysplasia, Elbow Dysplasia, Autoimmune Thyroiditis, Eye Examination"
        },
        {
          id: "wssca-health-statement",
          role: "verified",
          locator: "Hip (OFA/PennHIP), Elbow (OFA), Ophthalmic Exam (ACVO at ages 2, 3, 5, 7), Autoimmune Thyroiditis (OFA approved lab at ages 2, 3, 5, 7)"
        },
        {
          id: "pmc-canine-primary-glaucoma-2016",
          role: "cited",
          locator: "Gonioscopy and tonometry for evaluating primary angle closure glaucoma risk"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Incorporates exact parent-club re-testing ages (2, 3, 5, and 7 years) for ophthalmic and autoimmune thyroiditis screenings without naming registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Strong jaws with a perfect, regular and complete scissor bite"
        }
      ],
      verifiedOn: null,
      note: "General canine dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "cited",
          locator: "Ears: Set moderately low and hanging close to cheeks; shaped somewhat like a vine leaf"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "Weekly drop-ear inspection and drying"
        }
      ],
      verifiedOn: null,
      note: "Routine ear care for closely hanging drop ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "cited",
          locator: "COAT: Straight or flat, silky, dense, weatherproof"
        }
      ],
      verifiedOn: null,
      note: "General coat and skin inspection guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "cited",
          locator: "About the breed, Temperament, and Family Life traits"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability assessment based on affectionate bonding, energetic flushing instincts, and low tolerance for long isolation."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-welsh-springer-spaniel-official-standard",
          role: "verified",
          locator: "Vine-leaf ear description and rich red-and-white only color"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "South Wales history, Tarfgi name, and close-bonding companion reputation"
        }
      ],
      verifiedOn: "2026-11-26",
      note: "Verified breed traits and historical background."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-welsh-springer-spaniel-breed-standard",
          role: "verified",
          locator: "Height (18–19 in males, 17–18 in females) and rich red-and-white coat"
        },
        {
          id: "akc-welsh-springer-spaniel-breed-profile",
          role: "verified",
          locator: "Weight (40–55 lb males, 35–50 lb females), lifespan (12–15 years), family life, and grooming"
        },
        {
          id: "wssca-health-statement",
          role: "verified",
          locator: "Recommended screenings including age 2, 3, 5, and 7 intervals for eyes and thyroid"
        }
      ],
      verifiedOn: "2026-11-26",
      note:
        "Synthesizes verified measurements, lifespan, care, and screening intervals in original user-facing prose."
    }
  },

  updatedOn: "2026-11-26"
};
