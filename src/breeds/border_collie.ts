import type { Breed } from "../schema/breed.types";

export const border_collie: Breed = {
  slug: "border-collie",
  name: "Border Collie",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Scottish Sheepdog",
    "Working Collie",
    "Farm Collie"
  ],

  group: "Herding",

  origin: {
    country: "Great Britain",
    region: "Anglo-Scottish border"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Border-Collie-tri-colour-face-1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Border-Collie-tri-colour-face-1.jpg",
      title: "Border-Collie-tri-colour-face-1.jpg",
      description:
        "Close-up portrait of a seven-year-old tri-colored male Border Collie outdoors, showing its alert gaze and semi-erect ears",
      creator: "Kreuzschnabel",
      uploader: "Kreuzschnabel",
      capturedOn: "2013-04-16",
      uploadedOn: "2013-04-16",
      width: 4632,
      height: 3464,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo: Kreuzschnabel/Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Border-Collie-tri-colour-face-1.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Border_Collie_(purebred)_female.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Border_Collie_(purebred)_female.jpg",
      title: "Border Collie (purebred) female.jpg",
      description:
        "Outdoor portrait of a blue merle female Border Collie displaying its double coat and keen expression",
      creator: "Atlawhorne",
      uploader: "Atlawhorne",
      capturedOn: "2021-11-13",
      uploadedOn: "2022-10-13",
      width: 2172,
      height: 2308,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Atlawhorne, via Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Border_Collie_(purebred)_female.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "A nimble, intensely driven British sheepdog famous for controlling flocks with a crouched, hypnotic stare, prized worldwide for unmatched herding skill and canine-sport agility.",

    description:
      "The Border Collie is a finely balanced, medium-sized herder built for speed, sharp pivots, and all-day endurance. Lean and athletic without appearing frail or heavy, it moves in a smooth, low-lifting stride that conveys stealth and sudden burst power. Its signature working trait is an intense, unwavering gaze—known as 'the eye'—paired with a low crouch to gather and steer sheep quietly across open hills. Two weather-resistant double-coat types exist: a moderately long rough coat with mane, breeches, and tail plume, and a short, sleek smooth coat. While black and white is the classic look, a wide spectrum of colors and merle or tricolor patterns occurs, provided white never dominates. Deeply observant, quick-thinking, and eager to partner with its handler, the breed thrives when given meaningful daily work and struggles if left idle.",

    history:
      "The Border Collie took shape in the rugged hill country straddling Scotland and England, where shepherds needed tireless, sharp-witted dogs capable of gathering flocks across vast, unfenced moorlands. Working performance guided selection for generations, keeping the dog focused on speed, stamina, and responsiveness rather than cosmetic fads. Modern working lines frequently trace back to Old Hemp, a quiet, intensely focused Northumberland dog born in 1893 whose crouching, eye-driven herding style transformed sheepdog work. Definitive international recognition followed in 1977 and US recognition in 1995. Today, the Border Collie continues to work livestock globally while standing out in agility, obedience, flyball, rally, and detection roles.",

    originalPurpose:
      "Gathering, steering, and moving flocks of sheep across rugged hill terrain using stealthy movement and an intense controlling gaze.",

    currentRoles: [
      "Working livestock herder",
      "Competitor in agility, flyball, herding trials, rally, and obedience",
      "Search, rescue, and scent-detection partner",
      "Companion for highly active households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "in",
      male: {
        min: 19,
        max: 22
      },
      female: {
        min: 18,
        max: 21
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 30,
        max: 55
      },
      female: {
        min: 30,
        max: 55
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Two double-coated varieties: Rough (moderately long with mane, leg feathering, breeches, and brush tail) and Smooth (short and sleek), both backed by a soft, dense, weather-resistant undercoat",

    coatLength: "Varies",

    coatColors: [
      "Black and white",
      "Red (brown/chocolate) and white",
      "Blue merle",
      "Red merle",
      "Sable",
      "Tricolor (black, white, and tan)",
      "Wide variety of solid, bicolor, tricolor, and merle patterns (white should never predominate)"
    ],

    sheddingLevel:
      "Moderate; the dense double coat sheds steadily year-round with heavier seasonal undercoat blowouts",

    droolingLevel:
      "Low; tight-fitting lips keep drooling minimal",

    distinctiveFeatures: [
      "Slightly rectangular, athletic frame whose length exceeds height at the withers",
      "Male height ranges from 19 to 22 inches and female height from 18 to 21 inches",
      "Lean working weight typically falls between 30 and 55 pounds",
      "Fairly broad skull with a distinct stop and strong, tapering muzzle",
      "Strong jaws closing in a complete, regular scissor bite",
      "Wide-set, oval, moderate-sized eyes (brown, or blue/part-blue in merles) with a keen, alert gaze",
      "Medium-sized, expressive ears carried erect or semi-erect",
      "Deep, well-sprung chest providing lung room for sustained stamina",
      "Low-set, moderately long tail curving upward at the tip and never carried over the back",
      "Free, smooth, low-lifting stride built for stealth and quick acceleration"
    ]
  },

  temperament: {
    traits: [
      "Intensely intelligent and work-driven",
      "Alert and highly responsive",
      "Energetic with remarkable stamina",
      "Affectionate and loyal with family",
      "Sensibly reserved with strangers",
      "Strong innate herding instinct",
      "Highly tuned to motion, sound, and handler cues"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 5,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a driven working herder that needs vigorous daily physical exercise paired with structured mental challenges",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Trail running, brisk hikes, or structured endurance outings",
        "Agility, flyball, rally, or competitive obedience training",
        "Herding lessons and livestock trials",
        "Flying-disc and structured fetch games in a secure open space",
        "Scent tracking, puzzle feeders, and advanced trick chains"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush two to three times weekly with a slicker brush and metal comb—and more often during seasonal sheds—to clear dead undercoat and prevent tangles in rough-coat feathering.",

      bathing:
        "Bathe only when soiled; the weather-resistant coat sheds dried mud readily after brushing.",

      notes: [
        "Comb carefully behind the ears, along the leg feathering, belly, and tail plume on rough-coated dogs to stop mats from tightening.",
        "Inspect the ears weekly for debris, wax, or redness.",
        "Trim nails every couple of weeks so quick pivots and landings stay comfortable.",
        "Brush teeth several times per week with dog-safe toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; absorbs complex cues rapidly, yet learns unintended habits just as fast and needs an engaged, consistent handler",

      tips: [
        "Assign a structured daily 'job'—such as obedience drills, agility, or scent searches—to keep boredom and repetitive habits at bay.",
        "Use upbeat, reward-based training with toys, play, or food.",
        "Teach strong impulse control early so motion does not trigger chasing bicycles, cars, or running children.",
        "Build a reliable 'settle' cue indoors so the dog learns to switch off after active work."
      ],

      socialization:
        "Early, ongoing positive exposure to diverse people, calm dogs, traffic, and household noises helps prevent sound sensitivity, shyness, or motion-triggered reactivity."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool weather, well insulated by the dense double coat",
        "Warm climates, with shade, cool water, and vigorous work scheduled for early morning or evening"
      ],

      aloneTimeTolerance:
        "Low; closely bonded to its handler and mentally driven, so long stretches alone without stimulation often lead to barking, chewing, or obsessive habits."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for active medium-sized working dogs, matched to age and daily workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until about six months of age.",
      adult:
        "Two measured daily meals to fuel steady energy and comfortable digestion.",
      senior:
        "Two portion-controlled daily meals adjusted for lower activity and joint health."
    },

    guidelines:
      "Measure daily rations with a kitchen scale or calibrated scoop and adjust intake to match workload—high-output working or sport dogs need noticeably more calories than typical household companions. Keep fresh water available at all times.",

    considerations: [
      "Preserve a lean, muscular frame to reduce joint wear during tight turns and jumping.",
      "Count training treats within the daily calorie allowance.",
      "Active sport dogs may benefit from diets rich in omega-3 fatty acids for coat and joint support.",
      "Avoid feeding a heavy meal right before intense running."
    ],

    note:
      "Calorie needs shift significantly with training volume, age, and spay or neuter status; a veterinarian can help tailor daily portions."
  },

  health: {
    overview:
      "The Border Collie is an athletic, generally long-lived medium breed with a typical life expectancy of 12 to 15 years. Scientifically established inherited conditions in the breed include Collie Eye Anomaly (a congenital NHEJ1 deletion affecting ocular development), Trapped Neutrophil Syndrome (an autosomal recessive VPS13B deletion causing severe immune dysfunction), Multidrug Resistance 1 (ABCB1-1Δ) drug sensitivity, and hip dysplasia. Idiopathic epilepsy, congenital deafness (especially in heavily white or merle lines), goniodysgenesis/glaucoma, neuronal ceroid lipofuscinosis, and Imerslund-Gräsbeck syndrome are also documented in breeding lines and targeted by modern screening panels.",

    commonConditions: [
      "Collie Eye Anomaly (CEA) — a scientifically established congenital eye disorder caused by an NHEJ1 deletion leading to choroidal hypoplasia and, in severe cases, retinal detachment or vision loss; screenable by DNA test and puppy ophthalmic exam at 6–8 weeks",
      "Hip dysplasia — developmental malformation of the hip joint that can lead to osteoarthritis; monitored via pre-breeding hip radiography",
      "Trapped Neutrophil Syndrome (TNS) — a serious autosomal recessive disorder caused by a 4-bp VPS13B deletion in which bone marrow fails to release neutrophils into the bloodstream, leaving puppies vulnerable to severe infections; preventable via DNA testing",
      "Multidrug Resistance 1 (MDR1 / ABCB1-1Δ) sensitivity — an inherited P-glycoprotein defect that causes severe neurotoxicity with certain common veterinary drugs (such as ivermectin and specific chemotherapy or antidiarrheal agents); identifiable via DNA test",
      "Idiopathic epilepsy — recurrent seizures without an identifiable structural brain lesion, reported at elevated rates in the breed and requiring veterinary management",
      "Congenital deafness and early-onset adult deafness — congenital sensorineural deafness occurs occasionally (especially with excessive white or merle markings) and is evaluated via BAER hearing tests",
      "Other testable inherited conditions documented in breeding lines: goniodysgenesis/glaucoma, neuronal ceroid lipofuscinosis (NCL), Imerslund-Gräsbeck syndrome (cobalamin malabsorption), sensory neuropathy, and elbow dysplasia"
    ],

    preventiveCare: [
      "Verify parental hip and veterinary eye clearances alongside DNA results for CEA, TNS, and MDR1 (and other relevant panel tests such as NCL, IGS, and glaucoma risk).",
      "Share your dog's MDR1 DNA status with your veterinarian before administering antiparasitic drugs, sedatives, or other P-glycoprotein substrate medications.",
      "Keep body weight lean to protect hips and elbows during agility, herding, and high-speed turns.",
      "Maintain year-round parasite prevention, vaccinations, and annual veterinary checkups.",
      "Monitor for sudden eye redness, seizures, or exercise-induced wobbliness and seek veterinary evaluation promptly."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia evaluation prior to breeding",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist (plus puppy eye exam at 6–8 weeks)",
      "DNA test for Collie Eye Anomaly (CEA / NHEJ1)",
      "DNA test for Trapped Neutrophil Syndrome (TNS / VPS13B)",
      "DNA test for MDR1 (ABCB1) drug sensitivity",
      "BAER hearing evaluation (especially for puppies and merle/heavily white lines)",
      "Additional breed-panel DNA tests where relevant (goniodysgenesis/glaucoma, NCL, IGS, early-onset adult deafness) and elbow evaluation"
    ],

    dentalCare:
      "Brush teeth several times a week with canine toothpaste and schedule routine veterinary oral checks to protect the strong jaws and scissor bite.",

    earCare:
      "Check the erect or semi-erect ears weekly for wax, dirt, or redness, cleaning gently with a veterinarian-approved ear cleanser when needed.",

    skinCare:
      "Part the dense double coat weekly during brushing to inspect for ticks, burrs, skin irritation, or hidden mats after outdoor work."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Highly active runners, hikers, and outdoorsy handlers ready for daily vigorous exercise",
      "Experienced owners comfortable channeling intense drive and sharp problem-solving skills",
      "Canine-sport enthusiasts participating in agility, herding, flyball, rally, or obedience",
      "Rural homes, farms, or properties with spacious, securely fenced grounds"
    ],

    notIdealFor: [
      "First-time dog owners or laid-back handlers seeking an easygoing house pet",
      "Apartments or tight urban spaces with limited room for daily vigorous running",
      "Households looking for a calm, low-energy indoor companion",
      "Families with toddlers who may be startled by instinctive herding chases or heel-nipping"
    ]
  },

  funFacts: [
    "In a peer-reviewed 2011 study, a Border Collie named Chaser learned and retained the proper-noun names of 1,022 distinct objects over three years of training.",
    "Rather than barking and lunging at sheep, the Border Collie uses a crouched stalk and a fixed, silent stare called 'the eye' to steer livestock.",
    "Most modern working Border Collies trace back to Old Hemp, a Northumberland sheepdog born in 1893 whose quiet, intense herding style reshaped the breed.",
    "Because their herding reflex is strongly triggered by motion, under-exercised Border Collies may try to round up bicycles, joggers, or passing shadows.",
    "Border Collies come in two distinct coat lengths—rough and smooth—and appear in dozens of colors, though white should never be the dominant shade."
  ],

  faq: [
    {
      question: "What kind of dog is a Border Collie?",
      answer:
        "The Border Collie is a medium-sized, deeply athletic sheepdog from the Anglo-Scottish border, prized for its razor-sharp intelligence, boundless stamina, and intense herding gaze."
    },
    {
      question: "How tall and heavy does a Border Collie get?",
      answer:
        "Adult males stand 19 to 22 inches at the withers and females stand 18 to 21 inches, with lean working weights generally between 30 and 55 pounds."
    },
    {
      question: "How long do Border Collies typically live?",
      answer:
        "With balanced nutrition, plenty of daily activity, and preventive veterinary care, most live 12 to 15 years."
    },
    {
      question: "Do Border Collies shed heavily, and what grooming do they need?",
      answer:
        "They shed moderately year-round with heavier seasonal undercoat sheds. Brushing two to three times a week keeps the dense double coat healthy and prevents tangles in rough-coat feathering."
    },
    {
      question: "Are Border Collies suited to apartment life?",
      answer:
        "Generally no. Their high energy, sensitivity to noise and motion, and need for daily vigorous running make small apartments a poor fit without extraordinary daily exercise commitments."
    },
    {
      question: "Are Border Collies good with children?",
      answer:
        "They can bond closely with respectful older children, but their strong herding instincts often prompt chasing or heel-nipping around fast-moving toddlers, so young children require careful supervision."
    },
    {
      question: "Are Border Collies easy to train?",
      answer:
        "They master complex tasks and commands remarkably fast, but their sharp minds also pick up unwanted habits quickly, making consistent, active handling essential."
    },
    {
      question: "What are the main health concerns in Border Collies?",
      answer:
        "Key documented concerns include Collie Eye Anomaly (CEA), Trapped Neutrophil Syndrome (TNS), MDR1 drug sensitivity, hip dysplasia, idiopathic epilepsy, and congenital or early-onset deafness."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-border-collie-official-standard",
    "fci-border-collie-nomenclature",
    "royal-kennel-club-border-collie-breed-information",
    "akc-border-collie-breed-standard",
    "akc-border-collie-breed-profile",
    "ofa-border-collie-chic-requirements",
    "ofa-collie-eye-anomaly",
    "bcsa-border-collie-health",
    "pmc-border-collie-tns-vps13b-2023",
    "pmc-mealey-2023-pglycoprotein-abcb1",
    "pubmed-pilley-reid-2011-chaser",
    "wikimedia-border-collie-tri-colour-kreuzschnabel",
    "wikimedia-border-collie-blue-merle-atlawhorne",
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
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "History: Scottish Sheepdog, Working Collie"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Scottish Sheepdog; Working Collie; Farm Collie"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Excluded 'Welsh Sheepdog' from The Dog API list because it refers to a distinct herding breed."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 1 Sheepdogs and Cattle Dogs (except Swiss Cattle Dogs); Section 1 Sheepdogs; With working trial"
        },
        {
          id: "akc-border-collie-breed-standard",
          role: "verified",
          locator: "Herding Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Herding"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI Group 1, Section 1 (with working trial); AKC Herding Group; RKC Pastoral Group; displayed as Herding."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain"
        },
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "History: Anglo-Scottish border"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Anglo-Scottish border region"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "UTILIZATION; GENERAL APPEARANCE; BEHAVIOUR/TEMPERAMENT; COAT; COLOUR"
        },
        {
          id: "fci-border-collie-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis: 1977-09-28"
        },
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "About the Breed; History (Old Hemp 1893); Roles"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description; breed.history"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Freshly written in original prose grounded in FCI Standard No. 297 and AKC breed records."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS; HEAD; BODY; TAIL; LIMBS; COAT; COLOUR; SIZE AND WEIGHT"
        },
        {
          id: "akc-border-collie-breed-standard",
          role: "verified",
          locator: "General Appearance; Size, Proportion, Substance; Head; Coat; Color; Gait"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-border-collie-breed-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: 19 to 22 inches for males, 18 to 21 inches for females"
        },
        {
          id: "fci-border-collie-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Ideal height at withers: Males 53 cm (21 ins), Females slightly less"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 48–56 cm (male), 46–53 cm (female)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Preserved exact AKC published inches (19–22 in males; 18–21 in females); FCI lists an ideal male height of 53 cm (females slightly less), and The Dog API gives 48–56 cm / 46–53 cm."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Weight: 30-55 pounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 14–25 kg (male and female combined)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Preserved exact AKC published pounds (30–55 lb); consistent with The Dog API (14–25 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Shedding: Moderate"
        },
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "COAT: soft, dense and weather-resisting undercoat"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "Lips: Tight, fitting, with dark pigmentation"
        },
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Breed Traits: Low drooling"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Tenacious, hard-working, of great tractability. Keen, alert, responsive and intelligent. Neither nervous nor aggressive."
        },
        {
          id: "akc-border-collie-breed-standard",
          role: "verified",
          locator: "Temperament: Intelligent, alert, and highly responsive; affectionate towards friends, sensibly reserved towards strangers"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Intelligent, energetic, alert, work-focused, loyal, eager to please"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics ratings (including Barking Level 4)"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates informed by kennel-club temperament ratings."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "Exercise, Grooming, Training, and Nutrition sections"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Energy Level: Needs Lots of Activity; vigorous daily exercise required"
        },
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "UTILIZATION: Sheepdog"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "Vigorous daily exercise and working-job recommendations"
        }
      ],
      verifiedOn: null,
      note: "Estimated 90–120 minutes daily reflecting high-drive working sheepdog activity needs."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "High energy, space to run, and vigorous daily exercise needs"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Space to run and active outdoor exercise guidance"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "COAT: weather-resisting undercoat"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "Not suited for owners away from home frequently"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "Active medium-breed nutrition guidance"
        }
      ],
      verifiedOn: null,
      note: "General nutrition guidance for highly active working breeds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-border-collie-chic-requirements",
          role: "verified",
          locator: "CHIC requirements: Hips, Eyes, CEA DNA test"
        },
        {
          id: "ofa-collie-eye-anomaly",
          role: "verified",
          locator: "Border Collie listed; NHEJ1 7.8-kb deletion; choroidal hypoplasia; 6–8 week puppy exam"
        },
        {
          id: "bcsa-border-collie-health",
          role: "verified",
          locator: "DNA testable diseases: CEA, TNS, BCG/Glaucoma, EOAD, MDR1"
        },
        {
          id: "royal-kennel-club-border-collie-breed-information",
          role: "verified",
          locator: "Best Practice tests: CEA/CH, CL, IGS, MDR1, TNS, SN, GGD, Raine's syndrome, hips, elbows, BAER"
        },
        {
          id: "pmc-border-collie-tns-vps13b-2023",
          role: "verified",
          locator: "TNS caused by 4-bp VPS13B deletion in Border Collies (4% carrier rate in 100 tested)"
        },
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "ABCB1-1Δ (MDR1) P-glycoprotein drug sensitivity review"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-collie-eye-anomaly",
          role: "verified",
          locator: "CEA clinical signs, NHEJ1 deletion, Border Collie affected"
        },
        {
          id: "bcsa-border-collie-health",
          role: "verified",
          locator: "CEA, TNS, BCG/Glaucoma, EOAD, MDR1"
        },
        {
          id: "royal-kennel-club-border-collie-breed-information",
          role: "verified",
          locator: "Best Practice schemes: CEA/CH, CL, IGS, MDR1, TNS, SN, GGD, hips, elbows, BAER"
        },
        {
          id: "pmc-border-collie-tns-vps13b-2023",
          role: "verified",
          locator: "Autosomal recessive TNS (4-bp VPS13B deletion) in Border Collies"
        },
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "MDR1 (ABCB1) P-glycoprotein drug sensitivity"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Distinguishes scientifically established single-gene disorders (CEA, TNS, MDR1) from orthopedic/neurological predispositions and broader breed-panel risks."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "bcsa-border-collie-health",
          role: "cited",
          locator: "DNA screening and health management"
        },
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "cited",
          locator: "MDR1 drug-safety precautions"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-border-collie-chic-requirements",
          role: "verified",
          locator: "CHIC requirements: Hip Dysplasia evaluation, Eye examination, CEA DNA test"
        },
        {
          id: "bcsa-border-collie-health",
          role: "verified",
          locator: "DNA testable diseases: CEA, TNS, BCG/Glaucoma, EOAD, MDR1"
        },
        {
          id: "royal-kennel-club-border-collie-breed-information",
          role: "verified",
          locator: "Best Practice schemes: CEA/CH, CL, IGS, MDR1, TNS, SN, GGD, Raine's syndrome, hips, elbows, BAER"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "cited",
          locator: "Jaws/teeth: strong jaws with complete scissor bite"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "cited",
          locator: "Ears: medium size, carried erect or semi-erect"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-border-collie-official-standard",
          role: "cited",
          locator: "Coat: dense, weather-resisting undercoat"
        }
      ],
      verifiedOn: null,
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-border-collie-breed-profile",
          role: "cited",
          locator: "About the Breed; Exercise; Good with Children (With Supervision)"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-pilley-reid-2011-chaser",
          role: "verified",
          locator: "Experiment 1: Chaser learned and retained proper-noun names of 1,022 objects over 3 years"
        },
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Old Hemp (1893), herding eye, rough and smooth coats"
        },
        {
          id: "fci-border-collie-official-standard",
          role: "verified",
          locator: "Two coat varieties; white should never predominate"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-collie-breed-standard",
          role: "verified",
          locator: "Height (19–22 in males; 18–21 in females)"
        },
        {
          id: "akc-border-collie-breed-profile",
          role: "verified",
          locator: "Weight (30–55 lb), lifespan (12–15 years), moderate shedding, exercise"
        },
        {
          id: "bcsa-border-collie-health",
          role: "verified",
          locator: "CEA, TNS, MDR1, EOAD, BCG"
        },
        {
          id: "royal-kennel-club-border-collie-breed-information",
          role: "verified",
          locator: "Best Practice health tests"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Practical living and training answers pair verified breed facts with general herding-dog guidance."
    }
  },

  updatedOn: "2026-12-01"
};
