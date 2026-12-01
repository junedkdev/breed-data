import type { Breed } from "../schema/breed.types";

export const fox_terrier_wire: Breed = {
  slug: "fox-terrier-wire",
  name: "Fox Terrier (Wire)",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Wire Fox Terrier",
    "Wirehaired Fox Terrier",
    "Fox-Terrier à poil dur",
    "Fox Terrier (Drahthaar)",
    "Fox Terrier de pelo alambre"
  ],

  group: "Terriers",

  origin: {
    country: "Great Britain",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/01_Wire_Fox_terrier.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:01_Wire_Fox_terrier.jpg",
      title: "01 Wire Fox terrier.jpg",
      description:
        "Portrait of a Wire Fox Terrier with a crisp white, black, and tan wire coat and neatly folded ears",
      creator: "State Farm",
      uploader: "Frei sein",
      capturedOn: "2013-02-23",
      uploadedOn: "2014-03-08",
      width: 2307,
      height: 1656,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by State Farm, via Wikimedia Commons (originally posted to Flickr), CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:01_Wire_Fox_terrier.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Fox_Terrier_Wire_R_01.JPG",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Fox_Terrier_Wire_R_01.JPG",
      title: "Fox Terrier Wire R 01.JPG",
      description:
        "Adult Wire Fox Terrier standing outdoors in profile in Racibórz, showing its square build and bearded muzzle",
      creator: "Małgorzata Miłaszewska (Lilly M)",
      uploader: "Lilly M",
      capturedOn: "2007-06-10",
      uploadedOn: "2007-06-27",
      width: 2710,
      height: 1814,
      licenseId: "cc-by-sa-2.5",
      attribution:
        "Photo by Małgorzata Miłaszewska (Lilly M), via Wikimedia Commons, CC BY-SA 2.5. Source: https://commons.wikimedia.org/wiki/File:Fox_Terrier_Wire_R_01.JPG. License: https://creativecommons.org/licenses/by-sa/2.5/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "A lively, square-built British terrier wrapped in a dense, wiry, mostly white coat with dark patches, known for quick reflexes, bold curiosity, and high energy.",

    description:
      "The Fox Terrier (Wire) is a small, sturdy earth-working terrier that combines solid bone and athletic power inside a compact, short-backed silhouette. In profile, its shoulder height closely matches its body length, giving it a balanced, poised stance. Its defining hallmark is a thick, twisted, harsh-textured outer jacket layered over a shorter, softer undercoat. The hair lies shortest across the shoulders and grows longer along the withers, back, ribs, and hindquarters, while stiff whiskers along the jaws frame a strong, bearded muzzle. Predominantly white, the coat carries patches of black, tan, or black and tan. Small V-shaped ears fold neatly forward toward the cheeks, framing dark, bright eyes and a nearly flat skull, while a high-set tail stands upright. Indoors, this terrier is upbeat, sociable, and playful, yet it retains the sharp alertness, nerve, and quick reactions shaped by generations of field work.",

    history:
      "The breed developed from rough-coated hunt terriers in Great Britain that ran alongside foxhounds to flush foxes from underground dens. During the earliest organized canine exhibitions, smooth-coated and wire-coated fox terriers competed together in the same rings. Separate classes for wire-coated dogs appeared in the 1870s, after which breeders stopped routinely crossing the two coat types—an earlier practice once used to introduce cleaner head lines and a greater proportion of white into wire lines. Smooth-coated fox terriers were established earlier and remained more numerous until roughly 1920, when the Wire overtook them in popularity. In the 1930s, a Wire Fox Terrier cast as Asta in the Thin Man cinema series sparked a surge of interest in the breed as a household companion. International definitive recognition arrived in 1955, and in the United States the Wire and Smooth varieties were formally separated into distinct breeds in 1985. Although the upkeep required to maintain a crisp wire jacket has made the breed rarer than in its mid-century heyday, it remains a charismatic companion and a celebrated competitor in canine events.",

    originalPurpose:
      "Accompanying British foxhounds on hunts and entering underground dens to bolt foxes.",

    currentRoles: [
      "Active family companion",
      "Alert household watchdog",
      "Competitor in agility, rally, and earthdog-style tunnel sports",
      "Participant in conformation events"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: null,
        max: 39
      },
      female: null
    },

    weight: {
      unit: "kg",
      male: {
        min: 8.25,
        max: 8.25
      },
      female: null
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Dense, harsh, broken wire outer coat layered over a shorter, softer undercoat, with coarser texture along the back and hindquarters than along the flanks",

    coatLength: "Medium",

    coatColors: [
      "White with black markings",
      "White with tan markings",
      "White with black and tan markings"
    ],

    sheddingLevel: "Sheds",

    droolingLevel: null,

    distinctiveFeatures: [
      "Male shoulder height does not exceed 39 cm, with females slightly smaller",
      "Compact, short-backed, square-proportioned body with sturdy bone",
      "Harsh wire coat measuring about 2 cm across the shoulders and lengthening to roughly 4 cm over the withers, back, ribs, and hindquarters",
      "Crisp facial hair along the muzzle that creates a strong bearded outline",
      "Nearly flat skull topline tapering smoothly toward the eyes",
      "Small, dark eyes with an eager, sharp expression",
      "Small V-shaped ears folding forward close to the cheeks",
      "Powerful jaws closing in a complete scissor bite",
      "High-set tail carried erect rather than curled over the back",
      "Small, round, tightly knit feet with firm, thick pads"
    ]
  },

  temperament: {
    traits: [
      "Alert",
      "Quick to react",
      "Confident",
      "Friendly",
      "Outgoing",
      "Fearless",
      "Playful",
      "Energetic"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 3,
      protectiveness: 3,
      independence: 4,
      trainability: 3,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High for a small dog; thrives on brisk daily outings paired with structured mental challenges",

      minutesPerDay: {
        min: null,
        max: 60
      },

      activities: [
        "Brisk leashed walks with plenty of scent exploration",
        "Fetch and tug play inside a securely fenced yard",
        "Agility, rally obedience, or trick sessions",
        "Nose-work searches and interactive food puzzles",
        "Tunnel or earthdog-style games that channel hunting drive",
        "Supervised digging in a designated garden sand pit"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Brush and comb through the coat more than once each week, paying special attention to the beard and leg furnishings where mats gather.",

      bathing:
        "Bathe only when genuinely dirty, because frequent washing softens the harsh outer hair; wipe the beard clean after meals.",

      notes: [
        "Hand-stripping removes dead outer hair by hand so fresh, coarse, richly colored wire hair grows back.",
        "Clipping with shears or clippers is quicker, but it softens the coat and gradually dulls its color.",
        "Many owners book a groomer experienced in terrier hand-stripping to maintain a crisp, neat silhouette.",
        "Clip nails every few weeks and inspect the paw pads after active outdoor sessions.",
        "Check inside the folded ears weekly for wax buildup, debris, or redness."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; sharp and fast to learn, yet independent, easily triggered by darting movement, and quick to test inconsistent rules",

      tips: [
        "Keep lessons short, upbeat, and varied using food rewards and toys instead of repetitive drills.",
        "Build recall early, while still relying on a leash or solid fencing around roads, open parks, and wildlife.",
        "Pair an alert-barking routine with a reliable 'quiet' cue from puppyhood.",
        "Redirect digging and chasing instincts into approved outlets like tunnel runs or scent games.",
        "Maintain steady household boundaries so the dog cannot exploit mixed signals.",
        "Skip harsh corrections, which tend to provoke stubbornness rather than cooperation."
      ],

      socialization:
        "Expose puppies early to diverse people, calm well-mannered dogs, everyday sounds, and routine grooming touch. Structured, positive introductions to unfamiliar dogs help curb the feisty reactivity that terriers can show toward strange canines."
    },

    livingEnvironment: {
      apartmentSuitable: null,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool weather, with indoor housing and a warm coat right after heavy stripping or clipping",
        "Warm weather, with shade, fresh water, and walks timed for cooler parts of the day"
      ],

      aloneTimeTolerance:
        "Moderate once exercise needs are met; long stretches without company often trigger barking, digging, or chewing."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial or veterinarian-formulated food tailored for a small, energetic dog and adjusted by life stage.",

    feedingFrequency: {
      puppy:
        "Three to four small meals daily until roughly six months of age, then transition to two meals a day.",
      adult: "Two measured meals each day.",
      senior:
        "Two modest daily meals tuned to slower metabolism and body condition."
    },

    guidelines:
      "Portion every meal carefully so the dog stays lean with ribs easily felt under a light covering of flesh. Count training rewards within the daily calorie allowance and provide fresh water continuously.",

    considerations: [
      "Skip greasy table scraps and rich treats that can upset digestion or provoke pancreatic irritation.",
      "If chronic itching, recurring ear flare-ups, or soft stools persist, consult a veterinarian about a structured diet trial instead of rotating foods randomly.",
      "Switch diets gradually over seven days to protect gut comfort.",
      "Keeping body weight lean reduces mechanical stress on the knee joints."
    ],

    note:
      "Exact calorie targets depend on age, activity level, and spay or neuter status; a veterinarian can help set an ideal target weight."
  },

  health: {
    overview:
      "The Fox Terrier (Wire) is generally a resilient, long-lived small breed with a typical life expectancy of 12 to 15 years. Large-scale owner health surveys in Great Britain found that skin, coat, and ear disorders—chiefly allergic skin disease—were the most commonly reported concerns, followed by lumps and tumors, digestive upsets, and eye problems. Cancer was the leading reported cause of death in those surveys, alongside degenerative myelopathy, a late-onset, painless spinal cord disease linked to a testable SOD1 gene variant. Scientifically confirmed breed-specific inherited disorders include van den Ende-Gupta syndrome, a recessive congenital skeletal condition caused by a SCARF2 deletion, and primary lens luxation, an ocular disorder that can cause secondary glaucoma. Pre-breeding health checks typically include patella, cardiac, and ophthalmic evaluations together with targeted DNA screening.",

    commonConditions: [
      "Allergic skin disease (atopic dermatitis): pruritic, inflamed skin often paired with recurrent ear flare-ups; the most frequently reported health category in UK owner surveys",
      "Outer ear inflammation (otitis externa), commonly secondary to underlying skin allergies",
      "Lumps and tumors, spanning benign fatty growths (lipomas) and malignant cancers; cancer ranked as the top reported cause of death in UK survey data, with the bladder the most frequently noted site",
      "Degenerative myelopathy: a painless, late-onset (typically 8–14 years) progressive spinal cord disorder causing hind-limb incoordination and weakness; linked to the SOD1 risk variant, though not every genetically at-risk dog develops clinical signs",
      "Van den Ende-Gupta syndrome (VDEGS): a scientifically established autosomal recessive congenital skeletal disorder caused by a 2-bp deletion in SCARF2, presenting in puppies with severe mandibular prognathia (pronounced underbite) and severe patellar luxation",
      "Patellar luxation: slipping of the kneecap out of its normal groove, causing intermittent skipping or lameness",
      "Primary lens luxation (PLL): an inherited eye disorder in which weakened lens fibers allow the lens to shift out of position and trigger painful glaucoma; DNA testing is available and recent screening suggests low occurrence",
      "Digestive sensitivities, including food intolerance and pancreatitis",
      "Age-related osteoarthritis in senior dogs",
      "Periodontal and dental disease"
    ],

    preventiveCare: [
      "Request parental health clearances for kneecaps, heart, and eyes, along with DNA test results for van den Ende-Gupta syndrome, primary lens luxation, and degenerative myelopathy risk.",
      "Seek emergency veterinary care immediately if an eye suddenly turns red, cloudy, or painful, as these can be early signs of lens dislocation.",
      "Address persistent scratching, paw licking, or ear irritation early with a veterinarian to pinpoint allergy triggers.",
      "Feel through the coat routinely for new skin masses and have any new or changing lump checked promptly.",
      "Maintain a lean, muscular weight to minimize strain on the kneecaps and joints.",
      "Brush teeth several times weekly and schedule routine veterinary dental exams.",
      "Stay current on annual wellness checkups, vaccinations, and parasite prevention."
    ],

    recommendedScreenings: [
      "Patella (kneecap) evaluation",
      "Cardiac examination",
      "Comprehensive eye examination by a veterinary ophthalmologist",
      "DNA test for van den Ende-Gupta syndrome (SCARF2)",
      "DNA test for primary lens luxation (ADAMTS17)",
      "DNA test for degenerative myelopathy risk (SOD1)"
    ],

    dentalCare:
      "Brush the teeth several times per week with canine toothpaste and have the mouth inspected at every routine checkup. Have a veterinarian evaluate any puppy whose lower jaw projects noticeably beyond the upper jaw.",

    earCare:
      "Inspect the folded ears weekly for excess wax, odor, or redness and clean gently with a veterinarian-approved solution only when needed. Recurring ear infections frequently point to an underlying skin allergy.",

    skinCare:
      "Part the dense wire coat during weekly brushing to check for redness, scratch marks, parasites, or lumps. Ongoing itching, paw chewing, or repeat hot spots warrant a veterinary allergy workup."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: null,
    activeOwners: true,
    apartmentLiving: null,

    idealFor: [
      "Energetic owners who enjoy brisk daily walks, play, and active training",
      "Families with older children who handle dogs respectfully",
      "Owners willing to learn hand-stripping or budget for an experienced terrier groomer",
      "People keen on canine sports such as agility, rally, or scent work"
    ],

    notIdealFor: [
      "Households keeping pet rodents, rabbits, or other small prey animals",
      "People seeking a quiet dog that rarely vocalizes",
      "Owners expecting dependable off-leash reliability in unfenced areas",
      "Anyone wanting a wash-and-wear, minimal-grooming coat",
      "Homes where the dog will be left alone for most of the workday"
    ]
  },

  funFacts: [
    "The Wire Fox Terrier has captured top honors at Westminster 15 times—more than any other breed—starting with Ch. Matford Vic in 1915.",
    "King Edward VII's beloved Wire Fox Terrier, Caesar, walked in the British monarch's funeral procession in 1910.",
    "A Wire Fox Terrier portraying Asta in the 1930s Thin Man movies sparked a wave of popularity for the breed as a family pet.",
    "In post-war Britain, wheeled wooden Wire Fox Terrier push-toys were a favorite aid for toddlers learning to walk.",
    "In the United States, Wire and Smooth Fox Terriers were registered together as a single breed for a century before gaining separate breed status in 1985."
  ],

  faq: [
    {
      question: "How big does a Fox Terrier (Wire) get?",
      answer:
        "Males should not exceed 39 cm at the withers, with females slightly smaller. The ideal adult weight for a male is 8.25 kg, and females weigh slightly less."
    },
    {
      question: "How long do Wire Fox Terriers usually live?",
      answer:
        "With sound preventive care and a lean weight, most live between 12 and 15 years."
    },
    {
      question: "How does a Wire Fox Terrier differ from a Smooth Fox Terrier?",
      answer:
        "Both share the same compact frame, proportions, and bold terrier spirit. The key difference is the coat: the Wire carries a dense, harsh, broken jacket with facial furnishings that requires regular hand-stripping, whereas the Smooth has a flat, short coat that needs minimal upkeep."
    },
    {
      question: "Does the wire coat need professional grooming?",
      answer:
        "Plan to comb and brush the coat more than once a week, along with periodic hand-stripping to clear dead hair and preserve the crisp wire texture. Many owners rely on a terrier-savvy groomer; clipping is easier, though it softens the hair and can mute its colors."
    },
    {
      question: "Do Wire Fox Terriers shed?",
      answer:
        "Yes, they shed, though routine brushing and hand-stripping pull out loose dead coat before it collects around the home."
    },
    {
      question: "Are Wire Fox Terriers a good match for children?",
      answer:
        "They are upbeat, friendly companions that often thrive with considerate older children. Because they are fast-moving and high-energy, interactions with toddlers should always be supervised."
    },
    {
      question: "Can a Wire Fox Terrier live safely with cats or small pets?",
      answer:
        "Strong hunting instincts mean most have a keen chase drive. Some adapt to a resident cat when raised together carefully, but they are not dependable around pet rodents, rabbits, or birds."
    },
    {
      question: "How much daily exercise does a Wire Fox Terrier require?",
      answer:
        "Aim for up to an hour of active daily exercise paired with mental outlets like scent games, puzzle feeders, or short training sessions."
    },
    {
      question: "Which health screenings should responsible breeders perform?",
      answer:
        "Look for patella, cardiac, and veterinary eye clearances on parent dogs, alongside DNA testing for van den Ende-Gupta syndrome, primary lens luxation, and degenerative myelopathy risk."
    },
    {
      question: "What health issues appear most frequently in the breed?",
      answer:
        "Owner health surveys report itchy allergic skin disease and ear inflammation most often, followed by lumps and tumors, digestive upsets, eye disorders, and late-onset degenerative myelopathy."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-fox-terrier-wire-official-standard",
    "fci-fox-terrier-wire-nomenclature",
    "royal-kennel-club-fox-terrier-wire-breed-standard",
    "royal-kennel-club-fox-terrier-wire-breed-information",
    "akc-wire-fox-terrier-breed-standard",
    "akc-wire-fox-terrier-breed-profile",
    "akc-wire-fox-terrier-health-testing",
    "wire-fox-terrier-breed-health-conservation-plan-2020",
    "hytonen-2016-canine-rare-bone-diseases-vdegs",
    "omia-wire-fox-terrier-vdegs",
    "ofa-degenerative-myelopathy",
    "american-fox-terrier-club-breed-standards-history",
    "akc-westminster-fun-facts",
    "wikimedia-fox-terrier-wire-state-farm-01",
    "wikimedia-fox-terrier-wire-lilly-m-r01",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Domestic dog subspecies classification verified via NatureServe Explorer / ITIS."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-nomenclature",
          role: "verified",
          locator: "Official names: FOX-TERRIER A POIL DUR; FOX TERRIER (DRAHTHAAR); FOX TERRIER DE PELO ALAMBRE"
        },
        {
          id: "akc-wire-fox-terrier-breed-standard",
          role: "verified",
          locator: "Title: Official Standard of the Wire Fox Terrier"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Wire Fox Terrier; Wirehaired Fox Terrier"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI official names rendered in standard title case; Wirehaired Fox Terrier cross-checked via The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers, Section 1 Large and medium-sized Terriers"
        },
        {
          id: "fci-fox-terrier-wire-nomenclature",
          role: "verified",
          locator: "Group n°3 Terriers; Section: Large and medium sized Terriers"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Terrier"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI Group 3, Section 1 (working trial only for countries that have applied for it); displayed simply as Terriers."
    },

    "origin.country": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain"
        },
        {
          id: "fci-fox-terrier-wire-nomenclature",
          role: "verified",
          locator: "Country of origin: Great Britain"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.origin: England"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Retained Great Britain per FCI Standard No. 169; The Dog API lists England."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "No official standard specifies a single region of origin; historical parent-club accounts cite Wales, Derbyshire, and Durham as probable ancestral sources rather than established fact."
    },

    "overview.summary": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; COAT; COLOUR; BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Characteristics; Temperament; Coat; Colour"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; HEAD; EYES; EARS; TAIL; COAT; COLOUR; BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "General Appearance; Coat; Colour; Ears; Tail; Temperament"
        },
        {
          id: "akc-wire-fox-terrier-breed-standard",
          role: "cited",
          locator: "Coat; Temperament"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Freshly written in original prose grounded in official breed standards."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "About this breed: early mixed classes; separate Wire classes in 1870s; Smooth more popular until 1920; trimming demands"
        },
        {
          id: "american-fox-terrier-club-breed-standards-history",
          role: "verified",
          locator: "History: early Smooth crosses; Thin Man / Asta in 1930s; separate AKC recognition in 1985"
        },
        {
          id: "fci-fox-terrier-wire-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1955-05-13"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.history"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "overview.originalPurpose": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "About this breed: hunt terrier ancestry"
        },
        {
          id: "american-fox-terrier-club-breed-standards-history",
          role: "verified",
          locator: "History: bolting foxes alongside foxhounds"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "overview.currentRoles": {
      reliability: "estimate",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "About this breed: companion and exhibition history"
        },
        {
          id: "akc-westminster-fun-facts",
          role: "cited",
          locator: "Wire Fox Terrier Westminster Best in Show record"
        }
      ],
      verifiedOn: null,
      note: "Editorial summary of modern companion and sport roles."
    },

    "physical.sizeCategory": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Size: Small"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers not exceeding 39 cm in dogs, females slightly less"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Size: Height at withers not exceeding 39 cms (15½ ins) in dogs, bitches slightly less"
        },
        {
          id: "akc-wire-fox-terrier-breed-standard",
          role: "cited",
          locator: "Size, Proportion, Substance: should not exceed 15½ inches at the withers"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: 38–39 cm (male), 36–39 cm (female)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Retained exact FCI male maximum (39 cm) without a minimum; The Dog API gives 38–39 cm for males and 36–39 cm for females."
    },

    "physical.height.female.max": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "FCI and Royal Kennel Club standards state only that females are slightly smaller than 39 cm; no official numeric limit is published."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Ideal weight in show condition 8,25 kg for males, females slightly less"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "conflicting",
          locator: "Size: Ideal weight in show condition 8 kgs (18 lbs) for dogs, bitches slightly less"
        },
        {
          id: "akc-wire-fox-terrier-breed-profile",
          role: "cited",
          locator: "Weight: 18 pounds (male); 15-17 (female)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 7.7–8.6 kg (male), 6.8–7.7 kg (female)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Retained exact FCI male ideal weight (8.25 kg as both min and max); RKC publishes 8 kg, AKC publishes 18 lb (male) and 15–17 lb (female), and The Dog API gives 7.7–8.6 kg (male) and 6.8–7.7 kg (female)."
    },

    "physical.weight.female.max": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "FCI and Royal Kennel Club standards state only that females are slightly lighter than males without publishing a kilogram value."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-wire-fox-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years"
        },
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "cited",
          locator: "2020 survey average age at death 11.3 years (range 2–18); 2004 survey median 13 years 2 months"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Updated upper bound to 15 years per AKC breed profile and The Dog API, consistent with RKC ('Over 12 years')."
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "HAIR: dense, very wiry texture; short, softer undercoat; back and quarters harsher than sides"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Coat"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.coatLength": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Coat length: Medium"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "COLOUR: White predominates with black, black and tan or tan markings; brindle, red, liver or slate-blue undesirable"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Colour: White predominates with black, tan, or black and tan markings"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (includes non-standard species-wide variants such as merle, blue, liver, cream)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Retained only official breed colors; non-standard species-wide colors from The Dog API excluded."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Sheds: Yes"
        },
        {
          id: "akc-wire-fox-terrier-breed-profile",
          role: "cited",
          locator: "About the Breed: described as low-shedding"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "RKC notes that the breed sheds; AKC describes the coat as low-shedding."
    },

    "physical.droolingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No official standard or kennel-club profile checked publishes a drooling rating for this breed."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; HEAD; EYES; EARS; JAWS/TEETH; TAIL; FEET; HAIR; SIZE AND WEIGHT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Ears; Tail; Coat; Size"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-standard",
          role: "verified",
          locator: "Characteristics; Temperament"
        },
        {
          id: "akc-wire-fox-terrier-breed-standard",
          role: "verified",
          locator: "Temperament"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Alert, confident, energetic, intelligent, playful"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Paraphrased in original wording from official standards and cross-checked with The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "Breed characteristics: exercise"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates derived from documented breed temperament and energy descriptions."
    },

    "care.exercise.level": {
      reliability: "estimate",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day"
        }
      ],
      verifiedOn: null,
      note: "Editorial summary of daily exercise requirements."
    },

    "care.exercise.minutesPerDay": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Recorded as a 60-minute upper bound matching RKC; no lower bound is published."
    },

    "care.exercise.activities": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Practical activity ideas suited to an energetic small hunting terrier."
    },

    "care.grooming.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Grooming: More than once a week"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Rated High due to multiple weekly brushings plus periodic hand-stripping."
    },

    "care.grooming.brushing": {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "Breed characteristics: Grooming: More than once a week"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.grooming.bathing": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General bathing guidance for harsh wire coats."
    },

    "care.grooming.notes": {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "About this breed: demands of trimming and presentation"
        }
      ],
      verifiedOn: null,
      note: "Standard wire-coat grooming practice contrasting hand-stripping with clipping."
    },

    "care.training": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT"
        }
      ],
      verifiedOn: null,
      note: "General positive-reinforcement training guidance for an independent hunting terrier."
    },

    "care.training.difficulty": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No verified kennel-club source explicitly rates apartment suitability; RKC lists a small house as the minimum home size."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: Size of home: Small house; Size of garden: Small/medium garden"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General seasonal care guidance for a small, wire-coated dog."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General nutrition guidance for small, active dogs."
    },

    "nutrition.considerations": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "cited",
          locator: "2020 survey: digestive conditions (food intolerance, pancreatitis) and musculoskeletal (patellar luxation)"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "verified",
          locator: "2020 breed health survey (1,070 dogs): condition categories, causes of death, and available DNA tests"
        },
        {
          id: "akc-wire-fox-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "hytonen-2016-canine-rare-bone-diseases-vdegs",
          role: "verified",
          locator: "SCARF2 2-bp deletion causing van den Ende-Gupta syndrome in Wire Fox Terriers"
        },
        {
          id: "omia-wire-fox-terrier-vdegs",
          role: "verified",
          locator: "OMIA:002016-9615 Van den Ende-Gupta syndrome in Wire Fox Terrier (c.865_866delTC)"
        },
        {
          id: "ofa-degenerative-myelopathy",
          role: "verified",
          locator: "Breed Testing list includes Wire Fox Terrier; SOD1 risk variant and late onset (8–14 years)"
        },
        {
          id: "akc-wire-fox-terrier-health-testing",
          role: "verified",
          locator: "Wire Fox Terrier: Patella Evaluation; Cardiac Exam"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "verified",
          locator: "2020 survey (1,070 dogs) and 2014 survey findings; causes of death; DNA testing data for VDEGS, DM, and PLL"
        },
        {
          id: "hytonen-2016-canine-rare-bone-diseases-vdegs",
          role: "verified",
          locator: "SCARF2 deletion c.865_866delTC; severe mandibular prognathia and patellar luxation; 22% carrier frequency in 45 controls"
        },
        {
          id: "omia-wire-fox-terrier-vdegs",
          role: "verified",
          locator: "OMIA:002016-9615 molecular basis (c.865_866delTC, p.S289Gfs*15)"
        },
        {
          id: "ofa-degenerative-myelopathy",
          role: "verified",
          locator: "Degenerative Myelopathy clinical course (8–14 years), SOD1 testing, Wire Fox Terrier listed"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "UK survey figures are owner-reported; inherited single-gene disorders (VDEGS, PLL) are distinguished from survey-reported conditions and risk-factor diseases (DM)."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "cited",
          locator: "Health priorities and DNA testing"
        },
        {
          id: "ofa-degenerative-myelopathy",
          role: "cited",
          locator: "SOD1 breeding guidance"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-wire-fox-terrier-health-testing",
          role: "verified",
          locator: "Wire Fox Terrier: Patella Evaluation; Cardiac Exam"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Pre-breeding health screening: BVA/KC/ISDS Eye Scheme"
        },
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "verified",
          locator: "Available DNA tests: VDEGS (SCARF2), PLL (ADAMTS17), DM (SOD1)"
        },
        {
          id: "ofa-degenerative-myelopathy",
          role: "verified",
          locator: "Wire Fox Terrier listed for SOD1 DNA testing"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Patella and cardiac checks are recommended by the US parent club; eye testing by RKC; VDEGS, PLL, and DM DNA tests are available through veterinary genetics laboratories."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hytonen-2016-canine-rare-bone-diseases-vdegs",
          role: "cited",
          locator: "Pronounced underbite (mandibular prognathia) as an early congenital feature of VDEGS"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "cited",
          locator: "Survey findings linking otitis externa and allergic skin disease"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "cited",
          locator: "Allergic skin disease as top reported concern"
        }
      ],
      verifiedOn: null,
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "cited",
          locator: "Breed characteristics: exercise, grooming, home size"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    "suitability.seniorOwners": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Suitability depends on the individual owner's activity level; no kennel-club rating checked."
    },

    "suitability.apartmentLiving": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No kennel-club source checked publishes an apartment suitability rating."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-westminster-fun-facts",
          role: "verified",
          locator: "Wire Fox Terriers have won Best in Show at Westminster 15 times; first winner Ch. Matford Vic (1915)"
        },
        {
          id: "american-fox-terrier-club-breed-standards-history",
          role: "verified",
          locator: "Caesar in King Edward VII's 1910 funeral procession; Thin Man / Asta (1930s); 1885 first registration; 1985 separate recognition"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Post-war Britain wheeled Wire Fox Terrier toddler walking toy"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "AKC's 2026 Westminster article confirms 15 wins (superseding AFTC's older count of 13)."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-fox-terrier-wire-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT; HAIR"
        },
        {
          id: "akc-wire-fox-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "royal-kennel-club-fox-terrier-wire-breed-information",
          role: "verified",
          locator: "Breed characteristics: exercise, grooming, sheds"
        },
        {
          id: "akc-wire-fox-terrier-health-testing",
          role: "verified",
          locator: "Patella Evaluation; Cardiac Exam"
        },
        {
          id: "wire-fox-terrier-breed-health-conservation-plan-2020",
          role: "verified",
          locator: "Survey findings and DNA tests"
        },
        {
          id: "ofa-degenerative-myelopathy",
          role: "verified",
          locator: "Degenerative Myelopathy testing for Wire Fox Terrier"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Practical care answers pair verified breed facts with general terrier management guidance."
    }
  },

  updatedOn: "2026-12-01"
};
