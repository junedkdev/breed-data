import type { Breed } from "../schema/breed.types";

export const german_shorthaired_pointer: Breed = {
  slug: "german-shorthaired-pointer",
  name: "German Shorthaired Pointer",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Deutsch Kurzhaar",
    "Deutscher Kurzhaariger Vorstehhund",
    "GSP",
    "Kurzhaar"
  ],

  group: "Sporting",

  origin: {
    country: "Germany",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/German_Shorthaired_Pointer_(Deutsch_Kurzhaar)_in_field.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:German_Shorthaired_Pointer_(Deutsch_Kurzhaar)_in_field.jpg",
      title: "German Shorthaired Pointer (Deutsch Kurzhaar) in field.jpg",
      description:
        "A liver-and-white ticked German Shorthaired Pointer standing attentively in a grassy meadow, highlighting its lean, athletic frame and broad drop ears.",
      creator: "~riley",
      uploader: "~riley",
      capturedOn: "2014-09-09",
      uploadedOn: "2016-05-10",
      width: 5184,
      height: 3456,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by ~riley, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:German_Shorthaired_Pointer_(Deutsch_Kurzhaar)_in_field.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "An energetic, all-purpose sporting dog from Germany prized for its sleek, weather-resistant coat, tireless field stamina, and affectionate, people-focused temperament.",

    description:
      "The German Shorthaired Pointer is a lean, powerful, medium-to-large sporting breed shaped for speed, agility, and long days outdoors. Its short, dense coat lies flat against muscular contours in solid liver, liver-and-white patterns, solid black, or black-and-white ticking and roaning. A cleanly sculpted head with dark almond eyes and broad, flat-lying drop ears gives the breed an alert, approachable look. Built to transition seamlessly from upland fields to cold water, it combines deep lung capacity, springy stride, and compact, webbed feet for strong swimming. At home, this bright, affectionate dog bonds closely with its family and loves staying near its people, though its intense drive and high energy demand substantial daily exercise and purposeful mental work.",

    history:
      "During the mid-to-late nineteenth century, German sportsmen set out to develop a single multi-purpose hunting partner rather than maintaining separate specialists for trailing, pointing, and retrieving. Breeders combined old Spanish pointers, local German tracking hounds, and versatile regional bird dogs—later introducing English Pointers to refine speed, scenting reach, and elegance. Aristocratic sportsman Prince Albrecht zu Solms-Braunfels played a pivotal role in shaping the breed's direction, emphasizing practical hunting performance and functional structure over ornament. The resulting all-terrain gundog spread rapidly across Europe and North America, earning lasting popularity both in the field and in active family homes.",

    originalPurpose:
      "All-purpose hunting dog bred to locate, point, track, and retrieve feathered and furred game across land and water.",

    currentRoles: [
      "Versatile upland and waterfowl hunting dog",
      "Competitor in field trials, agility, dock diving, and scent work",
      "Search-and-rescue and detection partner",
      "Energetic companion for outdoor-oriented households"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "in",
      male: {
        min: 23,
        max: 25
      },
      female: {
        min: 21,
        max: 23
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 55,
        max: 70
      },
      female: {
        min: 45,
        max: 60
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Short, dense, flat-lying single coat that feels firm and protective to the touch, with slightly longer hair along the underside of the tail and back of the thighs and finer, softer hair on the head and ears.",

    coatLength: "Short",

    coatColors: [
      "Solid liver (brown)",
      "Liver and white (patched, ticked, or roan)",
      "Solid black",
      "Black and white (patched, ticked, or roan)"
    ],

    sheddingLevel:
      "Moderate; the short, stiff hairs shed steadily year-round and can cling stubbornly to fabrics and car upholstery",

    droolingLevel:
      "Low; taut, well-pigmented lips without heavy flews keep drooling minimal",

    distinctiveFeatures: [
      "Balanced, athletic silhouette built for effortless ground-covering movement and stamina",
      "Shoulder height of 23 to 25 inches for males and 21 to 23 inches for females",
      "Working weight of 55 to 70 pounds for males and 45 to 60 pounds for females",
      "Clean-cut head with a gradual stop, strong muzzle, and well-pigmented nose",
      "Medium-sized, dark brown almond eyes with an eager, intelligent expression",
      "Broad, fairly high-set drop ears hanging flat and close to the cheeks",
      "Deep chest extending to the elbows to support strong cardiovascular endurance",
      "Compact, close-knit, webbed feet with tough pads suited to rough terrain and swimming",
      "High-set tail thick at the root, carried horizontally when active (left natural or traditionally docked where permitted by law)"
    ]
  },

  temperament: {
    traits: [
      "Remarkably energetic with high stamina and enthusiasm for outdoor work",
      "Quick-minded, responsive, and eager to cooperate with an engaged handler",
      "Warm, affectionate, and people-oriented, often shadowing family members from room to room",
      "Sociable and outgoing with invited visitors while remaining alert enough to announce arrivals",
      "Strong instinctive drive to locate and pursue birds and small running wildlife",
      "Happiest when given structured daily tasks, sports, or scent-based challenges",
      "Prone to restlessness, chewing, or nuisance habits if under-exercised or left idle",
      "Playful and friendly with children, though exuberant juveniles can easily bump small toddlers"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an athletic working gundog that needs vigorous daily physical output paired with mental engagement to settle calmly indoors",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Trail running, brisk hikes, or bikejoring with a conditioned adult dog",
        "Pointing, upland fieldwork, and structured scent-tracking games",
        "Swimming, water retrieves, and dock diving",
        "Organized sports such as agility, rally obedience, and flyball",
        "Supervised off-leash sprinting in a large, securely fenced area"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Go over the coat once or twice weekly with a rubber grooming mitt or firm bristle brush to lift loose hair and keep skin oils evenly distributed.",

      bathing:
        "Bathe only when visibly dirty or muddy using a mild canine shampoo so the coat's natural weather resistance stays intact.",

      notes: [
        "Dried mud brushes out easily from the short, dense coat.",
        "Check and dry the broad drop ears weekly—and after every swim—to help prevent moisture-related ear infections.",
        "Keep sturdy nails trimmed every couple of weeks to protect toes during fast running and turns.",
        "Brush teeth several times a week with veterinary enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright and eager to learn, yet young dogs especially can be distractible and boisterous without consistent, active guidance",

      tips: [
        "Use upbeat, reward-based methods with food, toys, or retrieve games; harsh handling can make sensitive dogs anxious.",
        "Start recall, leash manners, and impulse-control drills early to channel intense wildlife chasing safely.",
        "Expect a demanding adolescent phase from roughly six months to three years of age, and keep training sessions varied and purposeful.",
        "Introduce crate training positively so this high-drive breed learns to unwind and rest calmly indoors."
      ],

      socialization:
        "Begin gentle, varied socialization early with new people, well-mannered dogs, urban noises, and outdoor settings so boundless curiosity matures into steady, polite confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate climates year-round",
        "Handles warm weather when provided shade, fresh water, and cooler morning or evening exercise windows",
        "Tolerates cool conditions while actively moving, but needs a warm dog coat and indoor shelter during prolonged freezing or sedentary cold"
      ],

      aloneTimeTolerance:
        "Low; this closely bonded companion dislikes long stretches of isolation and may bark, dig, or chew destructively if left alone without adequate exercise."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for large, high-activity sporting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until about six months of age to support steady skeletal development.",
      adult:
        "Two measured meals daily—morning and evening—to fuel activity and help reduce bloat risk.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint maintenance."
    },

    guidelines:
      "Measure every meal with a kitchen scale or calibrated measuring cup, scaling portions up during heavy hunting or sport seasons and back during quieter weeks compared with a typical household pet. Keep cool, fresh water available at all times.",

    considerations: [
      "Keep the dog lean and athletic so extra weight does not overload hips, elbows, or cruciate ligaments.",
      "Because deep-chested dogs are vulnerable to gastric dilatation-volvulus (bloat), avoid feeding right after vigorous exercise and enforce at least an hour of calm rest after meals.",
      "Count training treats within the daily calorie allowance.",
      "Switch food formulas gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie needs vary widely between active field dogs and companion pets; consult a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "A generally hardy, energetic sporting breed with a typical lifespan of 10 to 12 years. Deep-chested anatomy brings an acute risk of gastric dilatation-volvulus (bloat), while responsible breeding programs routinely screen for hip and elbow dysplasia, inherited eye disorders, and cardiac anomalies. Two scientifically established autosomal recessive genetic conditions with dedicated DNA tests occur in the breed: cone degeneration (day blindness) and the rare autoimmune skin disease exfoliative cutaneous lupus erythematosus (lupoid dermatosis).",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — a life-threatening emergency in which the stomach fills with gas and twists, a recognized anatomical risk in deep-chested large breeds",
      "Hip dysplasia and elbow dysplasia — developmental joint conditions that can lead to lameness and arthritis, monitored through pre-breeding radiographic screening",
      "Cone degeneration (day blindness / achromatopsia) — a scientifically established autosomal recessive retinal disorder (CNGB3 mutation) that impairs daylight vision while sparing night vision; preventable via DNA testing of breeding stock",
      "Exfoliative cutaneous lupus erythematosus (lupoid dermatosis) — a rare, scientifically established autosomal recessive autoimmune skin disorder (UNC93B1 mutation) causing progressive scaling, crusting, and potential joint or systemic involvement in young dogs; detectable via DNA testing",
      "Inherited eye conditions — including progressive retinal atrophy and other ocular abnormalities monitored via periodic specialist eye exams",
      "Cardiac conditions — structural heart disorders evaluated through routine pre-breeding veterinary cardiac exams"
    ],

    preventiveCare: [
      "Split daily rations into two meals and keep the dog calm for at least an hour before and after vigorous exercise to lower bloat risk, while learning emergency bloat warning signs.",
      "Verify pre-breeding orthopedic, eye, cardiac, and cone degeneration DNA clearances (plus lupoid dermatosis DNA status where relevant) before choosing a puppy.",
      "Keep adult weight lean and muscular to reduce joint strain during high-impact running and jumping.",
      "Maintain year-round flea, tick, and heartworm prevention, especially for dogs working in brush, tall grass, and wetlands.",
      "Schedule annual veterinary wellness exams, core vaccinations, and age-appropriate bloodwork."
    ],

    recommendedScreenings: [
      "Radiographic hip evaluation prior to breeding",
      "Radiographic elbow evaluation prior to breeding",
      "Periodic eye examination by a board-certified veterinary ophthalmologist",
      "Veterinary cardiac examination prior to breeding",
      "DNA test for Cone Degeneration (CD), with optional DNA testing for Exfoliative Cutaneous Lupus Erythematosus (ECLE) in breeding programs"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain healthy gums and the strong scissor bite.",

    earCare:
      "Inspect the broad drop ears weekly and dry them thoroughly after swimming or bathing, cleaning gently with a vet-approved ear solution when wax or debris appears.",

    skinCare:
      "Check the short coat and skin during weekly brushing for ticks, burrs, thorns, or brush scrapes collected during outdoor runs."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Runners, hikers, and outdoorsy households ready to provide vigorous daily physical and mental exercise",
      "Hunters seeking a biddable, all-terrain pointing and retrieving partner on land and water",
      "Canine sport enthusiasts interested in agility, dock diving, field events, or scent tracking",
      "Homes with a spacious, securely fenced yard and active family involvement"
    ],

    notIdealFor: [
      "First-time dog owners or laid-back handlers unprepared for intense stamina and a lively adolescent stage",
      "Apartments or small urban residences without convenient, safe outlets for daily off-leash running",
      "Households looking for a low-energy indoor companion",
      "Busy schedules that leave a dog alone for long hours without company or structured activity"
    ]
  },

  funFacts: [
    "Compact, webbed feet help make the German Shorthaired Pointer a strong, efficient swimmer when retrieving waterfowl from lakes and rivers.",
    "Nineteenth-century German sportsman Prince Albrecht zu Solms-Braunfels helped shape the breed around the principle that functional hunting ability must guide physical form.",
    "At faster speeds, the breed's stride naturally converges toward a single line beneath the body—a smooth, energy-saving gait suited to covering miles of rough terrain.",
    "Although the coat looks sleek and effortless to maintain, its stiff short hairs shed steadily and tend to weave tightly into car upholstery and wool clothing.",
    "Few sporting breeds match its versatility: a single well-trained dog can locate and point upland birds, trail wounded game through brush, and retrieve ducks from cold water."
  ],

  faq: [
    {
      question: "What kind of dog is a German Shorthaired Pointer?",
      answer:
        "It is a large, athletic, and people-friendly sporting breed developed in Germany to handle pointing, tracking, and retrieving across both land and water."
    },
    {
      question: "How tall and heavy do German Shorthaired Pointers get?",
      answer:
        "Adult males typically stand 23 to 25 inches at the shoulder and weigh 55 to 70 pounds, while females stand 21 to 23 inches and weigh 45 to 60 pounds."
    },
    {
      question: "How long do German Shorthaired Pointers live?",
      answer:
        "With good nutrition, regular exercise, and preventive veterinary care, the breed typically lives 10 to 12 years."
    },
    {
      question: "Do German Shorthaired Pointers shed, and how much grooming do they need?",
      answer:
        "They shed moderately throughout the year—their short, stiff hairs can stick to fabrics—but grooming itself is easy, needing only a weekly pass with a rubber grooming mitt and occasional baths."
    },
    {
      question: "Are German Shorthaired Pointers suited to apartment life?",
      answer:
        "Usually no. Their high stamina, athleticism, and strong hunting drive fit far better in a home with a securely fenced yard and extensive daily outdoor exercise."
    },
    {
      question: "Are German Shorthaired Pointers good family dogs with kids?",
      answer:
        "Yes, they are affectionate, playful, and eager to be part of family life. Supervision is still important around toddlers because energetic young dogs can easily bump smaller children."
    },
    {
      question: "How difficult are German Shorthaired Pointers to train?",
      answer:
        "They are smart and eager to please, so they pick up cues quickly with positive reinforcement. The main challenge is channeling their high energy and wildlife-chasing drive consistently, especially during adolescence."
    },
    {
      question: "What are the main health concerns in German Shorthaired Pointers?",
      answer:
        "Key concerns include bloat (gastric dilatation-volvulus) due to their deep chest, hip and elbow dysplasia, heart and eye conditions, and inherited cone degeneration (day blindness), plus a rare recessive skin disorder called exfoliative cutaneous lupus erythematosus."
    }
  ],

  references: [
    "fci-german-shorthaired-pointer-official-standard",
    "fci-german-shorthaired-pointer-nomenclature",
    "akc-german-shorthaired-pointer-breed-standard",
    "akc-german-shorthaired-pointer-breed-profile",
    "ofa-german-shorthaired-pointer-chic-requirements",
    "wikimedia-german-shorthaired-pointer-riley",
    "natureserve-canis-lupus-familiaris",
    "alaskan-malamute-cone-degeneration-cngb3-study-2006",
    "canine-ecle-unc93b1-study",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification (Canis lupus familiaris, ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified domestic dog taxonomic classification from NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "Standard heading: DEUTSCH KURZHAAR (German Shorthaired Pointing Dog)"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Common abbreviation GSP and Kurzhaar"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (GSP, Deutscher Kurzhaariger Vorstehhund)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Standard No. 119, AKC profile, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Sporting Group"
        },
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 7 Pointing Dogs; Section 1.1 Continental Pointing Dogs, type Braque; With working trial"
        },
        {
          id: "fci-german-shorthaired-pointer-nomenclature",
          role: "verified",
          locator: "Group 7 Section 1.1 Pointing Dogs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group (Sporting)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Uses clean Sporting group label without prohibited registry or section numbers."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany"
        },
        {
          id: "fci-german-shorthaired-pointer-nomenclature",
          role: "verified",
          locator: "Country of origin: Germany"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (Germany)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country of origin verified across FCI and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No single founding region within Germany is specified in official standards."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "UTILIZATION, BRIEF HISTORICAL SUMMARY, GENERAL APPEARANCE, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "About the Breed, History (Prince Albrecht zu Solms-Braunfels), and Roles"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (cross-checked)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Rewritten in original prose synthesizing FCI Standard No. 119, AKC records, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance, Head, Coat, Color (solid liver, liver & white, solid black, black & white; disqualifications for red, orange, lemon, tan, or solid white), Gait (single tracking)"
        },
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS, HEAD, BODY, TAIL, LIMBS, COAT, COLOUR, SIZE"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide color list filtered strictly to verified liver and black variants)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Corrected coatColors to reflect that both AKC and FCI standards permit solid black and black-and-white alongside solid liver and liver-and-white; non-standard colors from The Dog API were excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: height of dogs, measured at the withers, 23 to 25 inches; height of bitches, 21 to 23 inches."
        },
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "cited",
          locator: "SIZE: Height at the withers: Dogs 62 to 66 cm, Bitches 58 to 63 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric (males 58-64 cm, females 53-58 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Kept in inches (23-25 in males, 21-23 in females) as published in the official AKC standard. Note: FCI Standard No. 119 specifies 62-66 cm for males and 58-63 cm for females, while The Dog API lists 58-64 cm for males and 53-58 cm for females."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Weight of dogs 55 to 70 pounds; weight of bitches 45 to 60 pounds."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric (males 25-32 kg, females 20-27 kg)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Kept in pounds (55-70 lb males, 45-60 lb females) as published in the official AKC standard (FCI Standard No. 119 omits numerical weight limits; The Dog API lists 25-32 kg males and 20-27 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-12 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (10-12 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "AKC breed profile and The Dog API agree on 10-12 years."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Breed Traits: Shedding Level (moderate)"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Coat: The hair is short and thick and feels tough to the hand."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "Lips: Taut, well pigmented, not too deep."
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Breed Traits: Drooling Level (low)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Taut lips limit drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Temperament: friendly, intelligent, and willing to please; keen enthusiasm for work without nervous or flighty character."
        },
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Firm, balanced, reliable, restrained temperament, neither nervous nor shy or aggressive."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament (friendly, intelligent, energetic, eager to please, athletic)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics ratings"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1-5 scores reflecting high energy, trainability, affection, and low independence."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Exercise, Training, Grooming, and Nutrition sections (including challenging 6-month to 3-year adolescence)"
        }
      ],
      verifiedOn: null,
      note:
        "Practical daily care guidance tailored to an athletic, short-coated gundog."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Exercise section and Energy Level rating (high energy, twice-daily vigorous activity)"
        },
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "UTILIZATION: Versatile pointing dog."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Daily exercise and canine sports recommendations"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate of 90-120 minutes daily for an athletic sporting dog."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "High energy and vigorous outdoor exercise needs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that high stamina and running needs make apartment living generally unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Exercise section (running and playing in a securely fenced area)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-german-shorthaired-pointer-official-standard",
          role: "verified",
          locator: "COAT: Short and dense, feels rough and hard to the touch."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Short single coat offers modest cold insulation during sedentary freezing weather."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Close family bonding and risk of destructive behavior when under-stimulated"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Nutrition section (age- and activity-appropriate food, bloat feeding precautions)"
        }
      ],
      verifiedOn: null,
      note:
        "General nutritional guidance emphasizing portion control and bloat-safe meal timing."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Nutrition section (more than twice daily under 6 months; morning and evening meals for adults; 1-hour rest around meals)"
        }
      ],
      verifiedOn: null,
      note: "Life-stage feeding schedule supporting bloat risk reduction."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Health section (hip dysplasia, eye conditions including PRA, heart disease, bloat, recommended tests)"
        },
        {
          id: "ofa-german-shorthaired-pointer-chic-requirements",
          role: "verified",
          locator: "CHIC screening panel: Hip, Elbow, Eye, Cardiac, Cone Degeneration DNA test"
        },
        {
          id: "alaskan-malamute-cone-degeneration-cngb3-study-2006",
          role: "verified",
          locator: "Sidjanin et al. (2002, PMID 12140185): autosomal recessive CNGB3 missense mutation causing cone degeneration in German Shorthaired Pointers"
        },
        {
          id: "canine-ecle-unc93b1-study",
          role: "verified",
          locator: "Leeb et al. (2020, PMID 32028618): autosomal recessive UNC93B1 missense variant (c.1438C>A; p.Pro480Thr) causing ECLE in German Shorthaired Pointers"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Distinguishes peer-reviewed autosomal recessive genetic disorders (CD, ECLE) from conformational bloat risk and orthopedic/ocular/cardiac screening targets."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Health section (bloat/GDV, hip dysplasia, eye conditions, heart disease)"
        },
        {
          id: "alaskan-malamute-cone-degeneration-cngb3-study-2006",
          role: "verified",
          locator: "CNGB3-related cone degeneration (day blindness) in German Shorthaired Pointers"
        },
        {
          id: "canine-ecle-unc93b1-study",
          role: "verified",
          locator: "UNC93B1-related exfoliative cutaneous lupus erythematosus (lupoid dermatosis) in German Shorthaired Pointers"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Clearly marks ECLE as rare and scientifically established, CD as scientifically established and DNA-screenable, and GDV/dysplasia/eye/cardiac issues as key breed health concerns."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "Bloat feeding/rest precautions and pre-breeding health screening guidance"
        }
      ],
      verifiedOn: null,
      note: "Preventive care tailored to deep-chested, active sporting dogs."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-german-shorthaired-pointer-chic-requirements",
          role: "verified",
          locator: "CHIC required tests: Hip Evaluation, Elbow Evaluation, Cardiac Exam, Ophthalmologist Evaluation, Cone Degeneration (CD) DNA test"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests From the National Breed Club"
        },
        {
          id: "canine-ecle-unc93b1-study",
          role: "cited",
          locator: "Optional UNC93B1 DNA screening for ECLE in breeding programs"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes national breed club and health registry screening protocols without naming registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "cited",
          locator: "Teeth: strong and healthy; true scissors bite."
        }
      ],
      verifiedOn: null,
      note: "General canine dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "cited",
          locator: "Ears: Broad and set fairly high, lie flat and never hang away from the head."
        }
      ],
      verifiedOn: null,
      note: "Routine ear care for drop-eared swimming breeds."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "cited",
          locator: "Coat: short and thick and feels tough to the hand."
        }
      ],
      verifiedOn: null,
      note: "Routine skin and coat checks for field-active dogs."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "cited",
          locator: "About the Breed, Temperament, Exercise, and Training sections"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability assessment based on high energy, strong prey drive, and need for close human engagement."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Single-tracking gait, coat texture, and versatile field structure"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Webbed feet, Prince Albrecht zu Solms-Braunfels history, and land-and-water versatility"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified heritage, gait, and anatomical facts (removed dog-show reference per Rule 5)."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-german-shorthaired-pointer-breed-standard",
          role: "verified",
          locator: "Height (23-25 in / 21-23 in), weight (55-70 lb / 45-60 lb), coat, and colors"
        },
        {
          id: "akc-german-shorthaired-pointer-breed-profile",
          role: "verified",
          locator: "Lifespan (10-12 years), exercise, family suitability, training, and health"
        },
        {
          id: "alaskan-malamute-cone-degeneration-cngb3-study-2006",
          role: "verified",
          locator: "Inherited cone degeneration (day blindness)"
        },
        {
          id: "canine-ecle-unc93b1-study",
          role: "verified",
          locator: "Rare recessive exfoliative cutaneous lupus erythematosus (ECLE)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Original Q&A grounded in official breed standards, kennel club profiles, and peer-reviewed genetics studies."
    }
  },

  updatedOn: "2026-12-02"
};
