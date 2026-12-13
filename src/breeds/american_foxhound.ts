import type { Breed } from "../schema/breed.types";

export const american_foxhound: Breed = {
  slug: "american-foxhound",
  name: "American Foxhound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Foxhound Américain",
    "Amerikanischer Foxhound",
    "Virginia Hound",
    "American Hound"
  ],

  group: "Scenthounds (Large-sized Hounds)",

  origin: {
    country: "United States",
    region: "Maryland and Virginia"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/American_Foxhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:American_Foxhound.jpg",
      title: "American Foxhound.jpg",
      description:
        "Outdoor photo of an adult tricolour American Foxhound showcasing its lean, long-legged athletic frame, slightly domed skull, gentle dark eyes, broad low-set drop ears, and tight medium-length coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 1787,
      height: 1744,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:American_Foxhound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/AmericanFoxhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:AmericanFoxhound.jpg",
      title: "AmericanFoxhound.jpg",
      description:
        "Outdoor head study of an American Foxhound named Sobe showing its soft, soulful hound expression, clean throat, square-cut straight muzzle, and long, fine-textured hanging ears.",
      creator: "Peepe",
      uploader: "Caronna",
      capturedOn: "2005-10-06",
      uploadedOn: "2005-12-22",
      width: 1932,
      height: 2576,
      licenseId: "public-domain",
      attribution:
        "Photo by Peepe, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:AmericanFoxhound.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A tall, rangy, tireless American scenthound born in colonial Maryland and Virginia, prized for sustained cross-country speed, a ringing musical voice, and a mild, affectionate yet independent household character.",

    description:
      "Taller, leaner, and lighter-boned than its English Foxhound cousin, the American Foxhound was shaped for open-country speed, nimble footwork, and hours of steady pursuit over rough North American ground. Its muscular, long-legged silhouette combines a deep chest—narrower relative to its depth than the English hound's—with a strong, moderately long back, a broad slightly arched loin, and compact foxlike paws built for miles of hard running. The clean, fairly long head has a broad skull lightly domed at the occiput, a moderate stop, a straight square-cut muzzle, a tidy throat free of heavy dewlap, wide-set brown or hazel eyes with a gentle, pleading look, and long, fine, moderately low-set ears that reach nearly to the nose tip. Covered in a dense, hard, weather-shedding medium coat in any hound colour—most commonly bold tricolour—and finished with a lively, gently curved tail carrying a light brush, this pack-bred runner makes an unusually sweet, easygoing companion with kids and fellow dogs indoors, provided its serious daily running needs, booming musical voice, and powerful nose are respected in a secure home.",

    history:
      "Among the oldest homegrown dog breeds in the United States, the American Foxhound began in 1650 when Englishman Robert Brooke brought his family and a pack of British hunting hounds to colonial Maryland, founding lineages that soon spread across Maryland and Virginia. After the American Revolution, George Washington—widely remembered as the father of the breed—recorded detailed hound-breeding notes at Mount Vernon in Virginia; in 1785 he blended his colonial pack with French staghounds sent by the Marquis de Lafayette and later added Irish hounds to develop lighter, swifter, keen-nosed 'Virginia hounds' tailored to American woods and hills. During the 1800s, dedicated hunting families cultivated notable field lines including Walker, Trigg, July, and Birdsong hounds, which also contributed to modern American coonhounds. Officially recognized in the United States in 1886 and named Virginia's official State Dog in 1966, the breed gained full international recognition in November 1979. Today it remains active in mounted hunts and scent-tracking events while living happily as an easy-care companion in athletic households.",

    originalPurpose:
      "Tracking and running foxes—and historically larger game—at high sustained speed across rugged North American country, either solo or in packs, while giving a loud musical cry along the trail.",

    currentRoles: [
      "Working pack-hunting and hunting-competition scenthound",
      "Athletic family companion for distance runners, hikers, and country homes",
      "Dog-sport competitor in tracking, rally, and coursing ability events"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "in",
      male: {
        min: 23,
        max: 28
      },
      female: {
        min: 21,
        max: 26
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 65,
        max: 70
      },
      female: {
        min: 60,
        max: 65
      }
    },

    lifespanYears: {
      min: 11,
      max: 13
    },

    coatType:
      "Tight, hard, dense, weather-protecting medium-length hound coat lying close over a softer undercoat built for brush and woodland work. Overly short, thin, or soft coats are considered faults.",

    coatLength: "Short",

    coatColors: [
      "Any colour is accepted",
      "Classic tricolour (black, tan, and white)",
      "Red and white, lemon and white, black and tan, blue tick, and red tick patterns"
    ],

    sheddingLevel:
      "Moderate; the dense, hard coat drops hair steadily all year with heavier seasonal shedding",

    droolingLevel:
      "Low; a tidy throat free of loose folds or heavy dewlap (only a minor wrinkle beneath the jaw angle is allowed) and neat lips keep slobbering minimal",

    distinctiveFeatures: [
      "Sleek, long-legged, athletic large scenthound standing taller and lighter in bone than the English Foxhound for open-country speed and stamina",
      "Height at the withers of 23 to 28 inches for males and 21 to 26 inches for females",
      "Typical adult weight of 65 to 70 pounds in males and 60 to 65 pounds in females",
      "Deep chest offering ample lung room—narrower relative to depth than the English Foxhound (a 28-inch girth on a 23-inch hound is considered good)—paired with long, well-sprung ribs and a 3-inch springy flank",
      "Fairly long, clean head lightly domed at the occiput with a broad full skull, moderate stop, and straight square-cut muzzle",
      "Large, wide-set brown or hazel eyes giving a notably soft, mild, pleading expression",
      "Moderately low-set, long, fine, fairly broad drop ears reaching nearly or fully to the tip of the nose when drawn forward",
      "Medium-length neck rising cleanly and lightly from muscular sloping shoulders with a smooth, dewlap-free throat",
      "Strong, moderately long muscular back, broad lightly arched loin, and moderately high-set tail carried gaily in a gentle curve with a light brush (never curling forward over the back)",
      "Straight, sturdy forelegs with slightly sloping strong pasterns, muscular hindquarters, and compact foxlike feet with thick hard pads, arched toes, and tough nails"
    ]
  },

  temperament: {
    traits: [
      "Gentle, kind, mild-mannered, and relaxed inside the home once thoroughly exercised",
      "Naturally pack-friendly and warm with children, other dogs, and often indoor cats when raised together",
      "Affectionate and loyal to its family while keeping a self-reliant, independent hound mindset",
      "Driven by a fierce, single-minded nose and chase instinct outdoors that easily overrides casual recall",
      "Famous for a loud, carrying, melodic baying and howling voice audible across long distances",
      "High-stamina and tireless—apt to grow restless, downhearted, or destructive without serious daily workouts",
      "Shows a mild stubborn streak during formal obedience, answering best to upbeat, patient consistency"
    ],

    scores: {
      affection: 4,
      withChildren: 5,
      withDogs: 5,
      withStrangers: 4,
      protectiveness: 2,
      independence: 4,
      trainability: 3,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; bred to run game for hours over open countryside, an adult American Foxhound needs at least one to two hours of vigorous daily running and scent engagement to stay balanced",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Daily distance running, brisk woodland hikes, or leashed cycling outings",
        "Pack hunting, organized hunting competitions, and structured scent-tracking work",
        "Canine sports such as tracking, rally, and coursing ability events",
        "High-speed free play inside a spacious, tall, escape-proof fenced country yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Low-maintenance coat care—a quick weekly pass with a firm bristle brush, rubber mitt, or hound glove clears loose hair and keeps the hard coat sleek.",

      bathing:
        "Bathe only occasionally with a mild dog shampoo after muddy runs or rolling in outdoor odors.",

      notes: [
        "Check the long, broad, low-set drop ears once a week—and after wet woodland outings—to remove wax, moisture, burrs, or grass seeds and prevent infections.",
        "Inspect the compact foxlike paws, hard pads, and toes after trail runs for thorns, cuts, or ticks.",
        "Trim sturdy nails regularly if natural outdoor wear does not keep them short.",
        "Brush teeth several times a week using dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; friendly and clever, yet independent, mildly strong-willed, and ruled by a keen nose—calling for patience, steady routines, and strict leash habits",

      tips: [
        "Start positive, treat-motivated obedience training early with calm patience; harsh corrections trigger resistance without building trust.",
        "Keep an American Foxhound on a leash whenever outside a tall, secure fence—an interesting scent trail can pull it miles away regardless of recall training.",
        "Give its tracking drive constructive outlets like organized nosework, scent tracking, or coursing ability tests alongside daily running.",
        "Practice calm indoor settling and a reliable quiet cue early to help manage its powerful, musical baying."
      ],

      socialization:
        "Positive early exposure to different people, respectful children, friendly dogs, and everyday sounds supports its naturally gentle, confident, easygoing temperament."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Four-season temperate rural climates similar to Maryland, Virginia, and the eastern United States",
        "Cool autumn and winter outings are handled eagerly while moving, though a warm, dry indoor resting spot is needed in freezing temperatures",
        "In hot, humid summers, shift long runs to cooler early mornings or evenings with plenty of shade and fresh water"
      ],

      aloneTimeTolerance:
        "Low to moderate; shaped by generations of pack living, an American Foxhound often does well with friendly canine company and may become vocal, anxious, or destructive if left alone without enough exercise."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for large, high-stamina sporting and hunting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to around six months of age on a controlled large-breed growth diet for steady bone and joint development.",
      adult:
        "Two measured meals per day to fuel sustained endurance and help avoid acute stomach overfilling.",
      senior:
        "Two portion-controlled meals per day adjusted for lower calorie burn and joint comfort."
    },

    guidelines:
      "Measure every meal accurately to keep the American Foxhound lean, hard-muscled, and light on its feet—extra weight cuts stamina and strains hip joints. Working pack hounds and daily running partners need higher protein and fat levels than quieter house pets. Split adult rations into two smaller meals, allow quiet rest before and after eating, and keep clean water available at all times.",

    considerations: [
      "Because this large hound has a deep chest built for lung capacity, split adult daily food into two meals and avoid hard running right before or after eating as a precaution against gastric dilatation-volvulus (GDV / bloat).",
      "Feed growing puppies a balanced large-breed growth formula with controlled energy and calcium to support sound hip development.",
      "Count training treats within the daily calorie budget and transition slowly to any new food across five to seven days."
    ],

    note:
      "Daily calorie requirements vary sharply between active hunting pack hounds and household companions. Consult your veterinarian to set exact portion sizes."
  },

  health: {
    overview:
      "The American Foxhound is generally a durable, athletic breed with a typical lifespan of 11 to 13 years and no mandatory national pre-breeding health test panel currently published. Documented breed health concerns include developmental hip dysplasia, thrombocytopathy (an inherited platelet-function bleeding tendency noted in breed health guidance), and anatomy-linked drop-ear infections. In North American working pack populations, veterinary infectious-disease studies have also documented endemic canine visceral leishmaniasis (Leishmania infantum)—sustained primarily by vertical mother-to-puppy transmission rather than an inherited genetic defect—making Leishmania screening sensible when breeding or adopting pack-origin hounds. Peer-reviewed blood studies have also described the benign inherited Pelger-Huët white-blood-cell anomaly in Foxhounds, which veterinarians should recognize when reading routine blood smears.",

    commonConditions: [
      "Hip dysplasia — developmental looseness and misshaping of the hip joint that can lead to osteoarthritis in active large hounds; assessed through elective pre-breeding radiographs",
      "Thrombocytopathy (platelet function disorder) — an inherited bleeding tendency affecting normal platelet clumping noted in breed health guidance, important to flag for a veterinarian before surgery or after injury",
      "Canine Visceral Leishmaniasis (Leishmania infantum — infectious pack-line concern) — a protozoal infection documented as endemic in certain North American Foxhound hunting packs since a 1999 New York outbreak (with a 2000–2003 survey reporting 8.9% seroprevalence and a 2011 study confirming transplacental mother-to-puppy transmission in 10 of 12 pups from an infected dam); this is an infectious rather than genetic condition, though testing is advisable for breeding or pack-origin Foxhounds",
      "Pelger-Huët anomaly — an inherited, typically benign white-blood-cell nuclear-segmentation trait documented in peer-reviewed Foxhound studies; helpful for veterinarians to distinguish from severe bacterial infection on blood counts",
      "Outer ear infections (otitis externa) — anatomy-linked risk tied to long, broad, low-set drop ears that easily trap moisture, wax, and woodland debris",
      "Gastric dilatation-volvulus (GDV / bloat) and trail injuries — general large deep-chested hunting-hound precautions alongside paw scrapes, bramble scratches, and tick exposure"
    ],

    preventiveCare: [
      "Choose responsible breeders who share parental veterinary wellness records, elective hip radiographs, and—for working pack lines or breeding dogs—serological or PCR testing for Leishmania infantum.",
      "Check and gently dry the long, low-set drop ears weekly—and after wet outdoor outings—to prevent wax buildup and ear infections.",
      "Split daily adult food into two meals, keep activity calm around mealtimes, and learn emergency signs of bloat (unproductive retching, tight swollen belly, sudden restlessness).",
      "Alert your veterinarian to potential thrombocytopathy or benign Pelger-Huët blood-smear traits ahead of surgery or lab interpretation, and maintain strict year-round tick, flea, heartworm, and internal parasite protection."
    ],

    recommendedScreenings: [
      "No mandatory national pre-breeding health test panel is currently established; consider elective baseline hip dysplasia radiographs alongside routine veterinary eye and heart checks for breeding stock",
      "Serological or PCR testing for Leishmania infantum before breeding or adopting from working North American Foxhound pack populations"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental exams to keep teeth and gums in good shape.",

    earCare:
      "Inspect the long, fine, moderately low-set drop ears weekly for wax buildup, trapped moisture, burrs, grass seeds, or redness, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Check the tight, hard medium-length coat after trail runs and woodland outings to spot ticks, burrs, thorns, or minor scrapes promptly."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Distance runners, hikers, and energetic rural families with large, tall, securely fenced yards able to commit 60 to 120 minutes to vigorous daily exercise",
      "Traditional foxhunters, hunting-competition handlers, and scent-tracking enthusiasts",
      "Multi-dog country households seeking a sweet, easygoing, pack-friendly hound that gets along warmly with kids and other dogs",
      "Owners who want an easy-care, low-grooming large dog and appreciate a carrying musical hound bay"
    ],

    notIdealFor: [
      "Apartment or dense-urban households where a booming, musical baying voice and very high exercise needs create daily friction",
      "Low-activity homes unable to offer one to two hours of vigorous daily running",
      "Owners expecting reliable off-leash park walks or instant obedience around tempting outdoor scents",
      "Properties with loose outdoor small prey animals such as rabbits or poultry"
    ]
  },

  funFacts: [
    "George Washington is celebrated as the father of the American Foxhound—he kept detailed breeding journals at Mount Vernon, crossed colonial hounds with French staghounds gifted by the Marquis de Lafayette in 1785, and gave his hounds lively names like Sweet Lips, Truelove, Venus, and Music.",
    "The breed's North American roots reach back to 1650, when English settler Robert Brooke sailed to colonial Maryland with his family and a full pack of hunting hounds.",
    "In 1966—eighty years after its initial national recognition in 1886—Virginia named the American Foxhound its official State Dog.",
    "Compared with the English Foxhound, the American Foxhound stands taller on the leg with a sleeker frame and narrower chest—bred specifically for faster cross-country running over rugged American terrain.",
    "Its carrying, musical baying voice—valued by hunters for echoing miles across woods and hills—inspired traditional American folk songs and hunting lore."
  ],

  faq: [
    {
      question: "What is an American Foxhound?",
      answer:
        "The American Foxhound is a tall, sleek, long-legged large scenthound developed in colonial Maryland and Virginia—shaped closely by George Washington—to pursue foxes at sustained speed, celebrated for its musical baying voice and sweet, easygoing nature."
    },
    {
      question: "How tall and heavy is an American Foxhound?",
      answer:
        "Adult males stand 23 to 28 inches at the withers and typically weigh 65 to 70 pounds, while adult females stand 21 to 26 inches and typically weigh 60 to 65 pounds."
    },
    {
      question: "How long does an American Foxhound live?",
      answer:
        "Generally a hardy, athletic hound, the American Foxhound has a typical lifespan of 11 to 13 years with lean feeding, vigorous daily exercise, and regular veterinary care."
    },
    {
      question: "Can an American Foxhound live in an apartment?",
      answer:
        "No. Although gentle and relaxed indoors after hard exercise, its need for one to two hours of vigorous daily running and its loud, musical baying voice make a rural or spacious home with a tall, securely fenced yard much better suited."
    },
    {
      question: "Are American Foxhounds good with children, other dogs, and cats?",
      answer:
        "Yes. Shaped for harmonious pack life, American Foxhounds raised indoors are notably kind, patient, and sociable with kids and other dogs—and many even live peacefully with indoor cats when raised together—though small wildlife outdoors will trigger intense chasing instincts."
    },
    {
      question: "How much grooming and shedding should I expect from an American Foxhound?",
      answer:
        "Grooming is simple: a quick weekly brush with a bristle brush or rubber hound mitt handles moderate shedding and keeps the tight, hard coat clean, with occasional baths, routine nail trims, toothbrushing, and weekly checks of its long drop ears."
    },
    {
      question: "Are American Foxhounds easy to train?",
      answer:
        "They are friendly and bright, yet independent, mildly stubborn, and led by a strong nose—making patience, consistency, and positive obedience classes important. Outside secure fences, they should always stay leashed because strong scents readily override recall."
    },
    {
      question: "What are the main health concerns for an American Foxhound?",
      answer:
        "Overall a sturdy breed with no mandatory national screening panel, its main documented concerns include hip dysplasia, thrombocytopathy (a platelet bleeding tendency), drop-ear infections, deep-chested bloat precautions, benign Pelger-Huët blood-cell anomaly, and infectious canine visceral leishmaniasis (Leishmania infantum) in certain North American working pack populations."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "akc-american-foxhound-official-standard",
    "akc-american-foxhound-breed-profile",
    "akc-hound-group-health-testing-requirements",
    "akc-george-washington-foxhounds-2020",
    "akc-state-dogs-virginia-2021",
    "fci-american-foxhound-official-standard",
    "fci-american-foxhound-nomenclature",
    "skk-american-foxhound-profile",
    "scc-foxhound-americain-profile",
    "pmc-boggiatto-2011-foxhound-leishmania",
    "pmc-mahachi-2021-foxhound-leishmania",
    "pubmed-foxhound-pelger-huet-1979",
    "the-dog-api",
    "wikimedia-american-foxhound-canarian",
    "wikimedia-americanfoxhound-peepe"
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
          id: "fci-american-foxhound-nomenclature",
          role: "verified",
          locator: "Official multilingual names: AMERICAN FOXHOUND (EN/FR/DE)"
        },
        {
          id: "scc-foxhound-americain-profile",
          role: "verified",
          locator: "Official French Kennel Club name: Foxhound américain"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: American Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 303, SCC, and The Dog API; Amerikanischer Foxhound and historic Virginia Hound are established German and historical American names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-american-foxhound-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds. Section 1.1 Large-sized hounds. With working trial."
        },
        {
          id: "akc-american-foxhound-official-standard",
          role: "verified",
          locator: "AKC Hound Group official breed standard"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification follows FCI Group 6 Large-sized Scenthounds without prohibited registry or trial wording per Rule 5; AKC and The Dog API classify the breed in Hound."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-american-foxhound-official-standard",
          role: "verified",
          locator: "ORIGIN: U.S.A."
        },
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "United States origin associated with Revolutionary heroes and old Virginia"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: United States"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country of origin (United States) verified from FCI Standard No. 303, AKC, and The Dog API."
    },

    "origin.region": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "1650 Robert Brooke Maryland hound arrival and George Washington's Mount Vernon, Virginia breeding program"
        },
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Closely associated with Revolutionary heroes and the estates of old Virginia"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Maryland and Virginia founding regional heritage verified from AKC historical profiles."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-foxhound-official-standard",
          role: "verified",
          locator: "Head, Ears, Neck, Chest (narrower than English Hound), Back/Loins, Tail, Coat, Color, Height"
        },
        {
          id: "fci-american-foxhound-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1979-11-02"
        },
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "1650 Robert Brooke arrival in Maryland; George Washington's Mount Vernon breeding program (1785 Lafayette French staghounds and Irish hounds)"
        },
        {
          id: "akc-state-dogs-virginia-2021",
          role: "verified",
          locator: "1886 AKC recognition and 1966 Virginia State Dog designation"
        },
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Good-natured mild-tempered home companion requiring vigorous exercise; tracking, rally, and coursing ability tests"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description & breed.history: sleek powerful American scenthound from 1650s colonial imports, shaped by George Washington for speed and endurance"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesized in original prose from AKC Official Standard (2011), FCI Standard No. 303, FCI Nomenclature, AKC historical profiles, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-foxhound-official-standard",
          role: "verified",
          locator: "Head (fairly long, slightly domed at occiput, broad full skull, moderate stop, straight square-cut muzzle), Ears (moderately low, long reaching nearly to nose tip, fine broad), Back/Loins, Forelegs/Feet (foxlike, full hard pads, well-arched toes), Hindquarters, Tail (moderately high, gaily carried, slight curve, slight brush), Coat (close hard medium-length hound coat), Color (any color), Height (dogs 23-28 in, bitches 21-26 in)"
        },
        {
          id: "fci-american-foxhound-official-standard",
          role: "verified",
          locator: "Eyes (large, wide apart, soft houndlike, brown or hazel, gentle pleading expression), Neck (clean throat free of folds, slight wrinkle below jaw angle allowable), Chest (28 in girth in a 23 in hound; 3-in flank)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species catalog rather than the official 'Any color' standard wording and classic hound patterns"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All anatomical proportions, chest girth and flank benchmarks, foxlike feet, close hard coat, and any-colour allowance follow the AKC Official Standard (2011) and FCI Standard No. 303. The Dog API's generic 17-colour species list was replaced by the official any-colour allowance and classic hound patterns."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-foxhound-official-standard",
          role: "verified",
          locator: "Height: Dogs should not be under 23 or over 28 inches. Bitches should not be under 21 or over 26 inches measured across the back at the point of the withers."
        },
        {
          id: "fci-american-foxhound-official-standard",
          role: "conflicting",
          locator: "FCI Standard No. 303 (based on the 1979 US standard) and the AKC web summary box still print the older 22-25 inches (males) and 21-24 inches (females) bounds."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: males 56-64 cm, females 53-61 cm (reflecting the older 22-25 in / 21-24 in bounds in metric)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of inches (males 23 to 28 in, females 21 to 26 in) from the current country-of-origin AKC Official Standard (effective 2011-03-01). FCI Standard No. 303 (1979/1998), the AKC web summary box, and The Dog API (56–64 cm / 53–61 cm) still display the earlier 22–25 in / 21–24 in bounds."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Weight: 65-70 pounds (male), 60-65 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 29-32 kg (male), 27-29 kg (female) — metric equivalents of AKC pound ranges"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Neither the AKC Official Standard nor FCI Standard No. 303 publishes weight; preserved verbatim in published unit of pounds (65 to 70 lb males, 60 to 65 lb females) from the AKC breed profile. The Dog API reports metric equivalents (29–32 kg / 27–29 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 11-13 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 11-13 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and corroborated by The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Weekly bristle brush or rubber hound mitt grooming for close short-to-medium hound coat."
        },
        {
          id: "skk-american-foxhound-profile",
          role: "verified",
          locator: "Skötsel: Short hard outer hairs closing tightly over softer undercoat; easy-care coat bathed as needed."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-american-foxhound-official-standard",
          role: "verified",
          locator: "NECK: The throat clean and free from folds of skin, a slight wrinkle below the angle of the jaw allowable; FAULTS: throat showing dewlap and folds of skin ('throatiness')."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Clean, dewlap-free throat and tidy hound lips keep drooling low."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Independent, easy-going, sweet-tempered; good with children, other dogs, and often cats; single-minded prey drive; stubborn and independent in training; destructive if under-exercised."
        },
        {
          id: "skk-american-foxhound-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Energetic, friendly, attentive, strong hunting instinct driving game by barking or howling, affectionate with family, good with children and other dogs, can be stubborn."
        },
        {
          id: "scc-foxhound-americain-profile",
          role: "verified",
          locator: "Comportement: Musical singing voice ('voix chantante'), keen nose, fast and lighter than English Foxhound, excellent companion."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Independent, friendly, gentle, energetic, intelligent"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Sweet-tempered, easygoing, good with children and dogs, independent, self-willed trainability, high energy"
        },
        {
          id: "skk-american-foxhound-profile",
          role: "cited",
          locator: "Vocal barking/howling trailing drive, friendly family character, high activity demands"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented pack sociability with children and dogs, carrying baying voice, independent hunting drive, and high energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Weekly brushing with bristle brush/hound glove, rare baths, regular ear checks and nail trims, toothbrushing, 1–2 hours daily exercise, never off-leash, obedience classes"
        },
        {
          id: "skk-american-foxhound-profile",
          role: "cited",
          locator: "Easy-care coat, strong hunting passion requiring extensive daily exercise and stimulation"
        }
      ],
      verifiedOn: null,
      note:
        "General large-scenthound care combining 1 to 2 hours of vigorous daily exercise and strict leash safety with minimal weekly coat brushing and drop-ear care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Exercise: Needs at least a solid hour or two of exercise every day; bred specifically to spend long hours chasing after prey; bored and destructive if under-exercised."
        },
        {
          id: "skk-american-foxhound-profile",
          role: "verified",
          locator: "Requires abundant exercise, training, and stimulation ('kräver mycket motion, träning och stimulans')."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Needs at least a solid hour or two of exercise every day (60 to 120 minutes)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified directly from AKC breed profile (1 to 2 hours daily)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-american-foxhound-profile",
          role: "verified",
          locator: "Allmänt: Driving hunting hound not suitable solely as a companion dog ('trivs inte enbart som sällskapshund'); built for forest and field hunting."
        },
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Requires 1–2 hours daily exercise and has a loud carrying baying voice."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Active scenthound requiring secure containment and vigorous daily exercise"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural or spacious home with a tall, securely fenced yard suits this breed well."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-american-foxhound-official-standard",
          role: "cited",
          locator: "US origin and close, hard medium-length hound coat"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Mid-Atlantic/Eastern US origin and close hard coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Pack-oriented hound prone to depression or destructiveness when under-exercised or bored"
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
        "General large sporting-hound veterinary nutrition guidance emphasizing lean athletic condition and deep-chested bloat precautions."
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
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Notes hip dysplasia, thrombocytopathy (platelet disorder), and long-eared ear infections."
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "American Foxhound — Recommended Health Tests from the National Breed Club: No recommended health tests."
        },
        {
          id: "pmc-boggiatto-2011-foxhound-leishmania",
          role: "verified",
          locator: "PLoS Negl Trop Dis 2011 (PMC3075227): Documents transplacental (vertical) transmission of Leishmania infantum in US Foxhounds (10 of 12 pups positive by kqPCR; annual qPCR prevalence >20% in at-risk Foxhound population)."
        },
        {
          id: "pmc-mahachi-2021-foxhound-leishmania",
          role: "verified",
          locator: "JVIM (PMC7995368): Summarizes US/Canada Foxhound Leishmania infantum epidemiology (8.9% seroprevalence in 2000–2003 survey; 2006–2019 retrospective cases)."
        },
        {
          id: "pubmed-foxhound-pelger-huet-1979",
          role: "verified",
          locator: "Am J Pathol 1979;96(1):237-248 (PMID 464021): Documents inherited Pelger-Huët neutrophil anomaly in Foxhounds."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes AKC health guidance, peer-reviewed Leishmania infantum infectious-disease studies (explicitly distinguishing pack-line vertical transmission from genetic disease), and Pelger-Huët haematology literature without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, thrombocytopathy, and long-eared ear infections"
        },
        {
          id: "pmc-boggiatto-2011-foxhound-leishmania",
          role: "verified",
          locator: "Endemic canine visceral leishmaniasis (Leishmania infantum) via vertical transmission in US Foxhound packs"
        },
        {
          id: "pmc-mahachi-2021-foxhound-leishmania",
          role: "verified",
          locator: "2000–2003 seroprevalence (8.9%) and 2006–2019 US/Canada surveillance"
        },
        {
          id: "pubmed-foxhound-pelger-huet-1979",
          role: "verified",
          locator: "Pelger-Huët anomaly in Foxhounds"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly stratifies documented breed conditions (hip dysplasia, thrombocytopathy, Pelger-Huët anomaly) and infectious pack-line canine visceral leishmaniasis from general deep-chested GDV and drop-ear precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Regular drop-ear checks, toothbrushing, and nail trimming"
        },
        {
          id: "pmc-mahachi-2021-foxhound-leishmania",
          role: "cited",
          locator: "Leishmania surveillance in US/Canadian hunting Foxhound populations"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to American Foxhounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "Confirms no mandatory national parent-club recommended health tests are currently published."
        },
        {
          id: "pmc-boggiatto-2011-foxhound-leishmania",
          role: "verified",
          locator: "Supports Leishmania infantum screening in breeding or pack-origin North American Foxhounds."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Transparently states that no mandatory national screening panel exists while noting elective baseline orthopaedic/wellness checks and Leishmania testing for pack-origin stock."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Regular brushing keeps the hound's teeth healthy."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Long-eared breeds can develop ear infections; check regularly to remove foreign matter and prevent wax buildup."
        },
        {
          id: "akc-american-foxhound-official-standard",
          role: "cited",
          locator: "Ears set on moderately low, long reaching nearly to nose tip, fine and fairly broad."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-foxhound-official-standard",
          role: "cited",
          locator: "Close, hard hound coat of medium length."
        }
      ],
      verifiedOn: null,
      note: "General skin and woodland-tick inspection guidance after outdoor outings."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-american-foxhound-breed-profile",
          role: "cited",
          locator: "Good with kids, dogs, even cats; requires 1–2 hours daily exercise; never safe off-leash; stubborn independent training"
        },
        {
          id: "skk-american-foxhound-profile",
          role: "cited",
          locator: "Driving hunting hound unsuitable solely as a low-activity companion dog"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing gentle family friendliness and minimal grooming against very high daily running needs, loud baying, and strict on-leash limits."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "1650 Robert Brooke Maryland arrival; George Washington's Mount Vernon breeding diaries, 1785 Lafayette French staghounds, and hound names (Sweet Lips, Truelove, Venus, Music)"
        },
        {
          id: "akc-state-dogs-virginia-2021",
          role: "verified",
          locator: "1886 AKC recognition and 1966 Virginia State Dog designation"
        },
        {
          id: "fci-american-foxhound-official-standard",
          role: "verified",
          locator: "Narrower chest in proportion to depth and longer legs than English Foxhound"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, political, anatomical, and cultural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-foxhound-official-standard",
          role: "verified",
          locator: "Height (23-28 in males / 21-26 in females), coat"
        },
        {
          id: "akc-american-foxhound-breed-profile",
          role: "verified",
          locator: "Weight (65-70 lb males / 60-65 lb females), lifespan (11-13 years), 1–2 hours daily exercise, family/pet friendliness, weekly brushing, off-leash warning, hip dysplasia and thrombocytopathy"
        },
        {
          id: "pmc-boggiatto-2011-foxhound-leishmania",
          role: "verified",
          locator: "Canine visceral leishmaniasis in US Foxhound packs"
        },
        {
          id: "pubmed-foxhound-pelger-huet-1979",
          role: "verified",
          locator: "Benign Pelger-Huët anomaly in Foxhounds"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize AKC Official Standard (2011), AKC breed profile, FCI Standard No. 303, SKK, SCC, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
