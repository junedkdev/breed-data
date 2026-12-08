import type { Breed } from "../schema/breed.types";

export const labradoodle: Breed = {
  slug: "labradoodle",
  name: "Labradoodle",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Australian Labradoodle",
    "Labrador-Poodle Cross"
  ],

  group: "Crossbreed / Developing companion and assistance dog",

  origin: {
    country: "Australia",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labradoodle-Brown-Male-Side.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labradoodle-Brown-Male-Side.jpg",
      title: "Labradoodle-Brown-Male-Side.jpg",
      description:
        "Side profile of an adult brown male Labradoodle standing outdoors, highlighting its compact, athletic proportions, wavy fleece coat, and flat-hanging drop ears.",
      creator: "Anton Porsche",
      uploader: "Superanton",
      capturedOn: "2022-05-15",
      uploadedOn: "2022-05-16",
      width: 2571,
      height: 2111,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Anton Porsche (Superanton), Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Labradoodle-Brown-Male-Side.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labradoodle.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labradoodle.jpg",
      title: "Labradoodle.jpg",
      description:
        "A cream-coated Australian Labradoodle sitting outdoors, showing its soft wavy coat, expressive facial furnishings, and bright, friendly demeanor.",
      creator: "Johlum",
      uploader: "Johlum",
      capturedOn: "2008-12-07",
      uploadedOn: "2011-02-20",
      width: 400,
      height: 375,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by Johlum, Wikimedia Commons, CC0 1.0 Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Labradoodle.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A friendly, clever, and athletic Australian cross between the Labrador Retriever and Poodle, bred across Miniature, Medium, and Standard sizes as a lively family pet, therapy dog, and assistance partner.",

    description:
      "The Labradoodle pairs the warm, water-loving sociability of the Labrador Retriever with the quick mind and low-shedding coat traits of the Poodle. Multi-generational lines aim for a balanced, athletic, nearly square frame with medium bone, a clean-cut head, expressive dark brown or hazel eyes shaded by soft brows, and pendant ears set just above eye level. Because dogs sold as Labradoodles span direct first-generation crosses as well as multi-generational Australian lines, appearance and coat type vary noticeably: heights fall into Miniature, Medium, and Standard tiers, while coats range from silky wavy fleece and tightly spiraled wool to straighter shedding hair. Bouncy and joyful when running free yet gentle and attentive during calm handling, this people-centered dog thrives in active homes ready for daily exercise and regular coat maintenance.",

    history:
      "The Labradoodle was created in Australia in 1989 when breeding manager Wally Conron crossed a Labrador Retriever with a Standard Poodle to help a blind woman in Hawaii whose husband had dog allergies. One puppy from that litter, Sultan, was tolerated by the household and served as a guide dog for ten years. When the remaining puppies struggled to find homes as unnamed mixed breeds, Conron invented the name 'Labradoodle,' sparking rapid international demand for Poodle crosses. Australian breeders later developed multi-generational Australian Labradoodle lines—incorporating occasional infusions of spaniel breeds alongside Labrador and Poodle—to make coat texture and temperament more consistent. Genomic research confirms that modern multi-generational Australian Labradoodles carry a notably higher share of Poodle ancestry than first-generation crosses. Today, Labradoodles are popular worldwide as family companions, therapy dogs, and service partners.",

    originalPurpose:
      "Combining the gentle guide-dog trainability of the Labrador Retriever with the lower-shedding coat of the Poodle to assist visually impaired people living with dog allergies.",

    currentRoles: [
      "Outgoing family and household companion",
      "Therapy and emotional-support dog",
      "Guide and specialized assistance dog",
      "Active dog-sport partner (agility, obedience, rally, and dock diving)"
    ]
  },

  physical: {
    sizeCategory: "Small to large",

    height: {
      unit: "cm",
      male: {
        min: 35,
        max: 63
      },
      female: {
        min: 35,
        max: 63
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 7,
        max: 30
      },
      female: {
        min: 7,
        max: 30
      }
    },

    lifespanYears: {
      min: 12,
      max: 14
    },

    coatType:
      "Single coat whose texture depends on generation and inherited coat genes: wavy or softly curling silky fleece (low-shedding), dense spiraled lamb-like wool (very low-shedding), or straighter hair coats (moderate to heavy shedding, most frequent in first-generation crosses). Multi-generational lines are bred for fleece or wool coats without a dense undercoat.",

    coatLength: "Medium",

    coatColors: [
      "Chalk, cream, apricot, gold, and red",
      "Black, blue, and silver",
      "Caramel, caramel cream, caramel ice, and caramel red",
      "Chocolate, lavender, café, and parchment",
      "Patterns including parti, tuxedo, sable, phantom, tri-phantom, and roan (merle is generally excluded from responsible breeding due to genetic health concerns)"
    ],

    sheddingLevel:
      "Variable (low to high); multi-generational wool and fleece coats shed very little and hold loose hair inside the coat, whereas early-generation hair coats shed moderately to heavily. Direct allergen studies confirm that no dog coat is scientifically proven to be allergy-free.",

    droolingLevel:
      "Low; clean-cut jaws without loose, heavy flews keep drooling minimal, though longer beard and muzzle hair often drips water after drinking",

    distinctiveFeatures: [
      "Bred in three established size tiers: Miniature (35 to 42 cm; 7 to 13 kg), Medium (43 to 52 cm; 13 to 20 kg), and Standard (53 to 63 cm; 21 to 30 kg), while first-generation crosses can fall outside these spans",
      "Compact, athletic, medium-boned build with a deep, well-sprung chest and strong muscular loins",
      "Moderately broad, clean-cut head free of fleshy cheeks, softened by defined eyebrows and facial furnishings",
      "Large, expressive, slightly rounded eyes in dark brown, honey, or hazel tones",
      "Medium-thickness pendant drop ears set just above eye level and lying flat against the head, not reaching below the lower lip line",
      "Complete scissor bite",
      "Variable single coat—silky wavy fleece, dense curly wool, or shedding hair—depending on inherited coat-trait genes",
      "Full, medium-to-long tail following the topline at rest and lifted cheerfully in motion without curling tightly over the back",
      "Round, medium-sized paws with arched toes and thick, resilient pads supporting a light, effortless trot"
    ]
  },

  temperament: {
    traits: [
      "Warm, joyful, playful, and enthusiastically welcoming toward both family and guests",
      "Sharp, alert, and notably perceptive of human moods",
      "Athletic and lively outdoors, often keeping bouncy adolescent energy well into young adulthood",
      "Soft, gentle, and responsive when handled calmly",
      "Eager to learn and generally biddable, though temperament is more variable in first-generation crosses",
      "Natural love of swimming and carrying objects inherited from both parent breeds",
      "Poor watchdog or guard dog because of its typically friendly greeting toward strangers"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 5,
      protectiveness: 1,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic, water-loving sporting cross that needs brisk daily physical activity plus mental games to prevent boredom and restless chewing",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk daily walks, trail hikes, or running once skeletal growth finishes",
        "Swimming and water retrieving in safe lakes or calm beaches",
        "Interactive fetch, nose-work games, and puzzle feeders",
        "Canine sports such as agility, obedience, rally, and dock diving"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Brush and line-comb wavy fleece and curly wool coats down to the skin two to three times a week—and daily during the puppy-to-adult coat change—using a long-pin slicker brush and metal comb to prevent tight mats. Straighter hair coats need weekly brushing to manage shedding.",

      bathing:
        "Bathe every four to six weeks with mild dog shampoo and conditioner; remove all tangles before wetting the coat, since water tightens existing mats.",

      notes: [
        "Wavy fleece and curly wool coats grow continuously and need professional clipping every six to eight weeks.",
        "Because Labradoodles have a documented elevated risk of outer ear infections, check and gently dry the drop ears weekly and after every swim or bath.",
        "Trim hair around the eyes and muzzle neatly to keep vision clear and prevent food or moisture buildup.",
        "Clip nails every two to three weeks and brush teeth several times a week with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy; quick-witted, food-motivated, and eager to cooperate when given clear, upbeat guidance and enough daily exercise",

      tips: [
        "Use reward-based methods with tasty treats, toys, and lively praise, keeping lessons varied so this clever dog stays engaged.",
        "Teach polite four-paws-on-the-floor greetings, loose-leash walking, and gentle mouth manners early to channel bouncy retrieving enthusiasm.",
        "Offer durable chews and structured brain work through adolescence to prevent boredom-driven chewing.",
        "Build calm alone-time habits gradually from puppyhood to reduce separation distress."
      ],

      socialization:
        "Early, positive experiences with diverse people, steady dogs, grooming tables, ear handling, and city sounds build confidence and make lifelong coat care much easier."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate climates",
        "Cool climates, where thicker fleece and wool coats add comfortable outdoor warmth",
        "Warm climates call for shorter coat trims, early-morning or evening exercise, and constant shade and cool water"
      ],

      aloneTimeTolerance:
        "Low; strongly people-oriented and social, Labradoodles need regular human companionship and can grow anxious, vocal, or destructive when left alone for long stretches."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food matched to the dog's adult size tier (small, medium, or large active formula).",

    feedingFrequency: {
      puppy:
        "Three measured meals a day until roughly six months of age on a controlled-growth diet suited to expected adult size.",
      adult:
        "Two measured meals a day to sustain steady energy and avoid heavy stomach loading.",
      senior:
        "Two portion-controlled meals a day tailored for lower calorie needs and joint support."
    },

    guidelines:
      "Measure every meal accurately and check body condition with your hands beneath the fluffy coat each week so ribs remain easy to feel without excess fat. Many Labradoodles inherit the Labrador's eager appetite and gain weight easily if overfed. Split daily food into two meals, rest before and after eating (particularly in deep-chested Standard dogs), and provide fresh water at all times.",

    considerations: [
      "Keep Medium and Standard puppies growing steadily and lean on a controlled-calcium growth diet to reduce stress on developing hips and elbows.",
      "Count training treats within the daily calorie allowance to prevent excess weight.",
      "For deep-chested Standard-sized dogs, avoid hard running immediately before or after full meals as a precaution against acute bloat (GDV).",
      "Transition gradually between foods over five to seven days to avoid digestive upset."
    ],

    note:
      "Because adult Labradoodles span from 7 kg Miniatures to 30 kg Standards (and sometimes larger in first-generation crosses), work with a veterinarian to match diet and portions to the individual dog."
  },

  health: {
    overview:
      "Large-scale veterinary research refutes the popular claim that designer Poodle crosses enjoy major automatic health advantages over purebred parents: a 2024 study of 9,402 dogs found no statistically significant difference in health odds across 86.6% of disorder comparisons between Poodle crossbreeds and their progenitor breeds. Compared specifically with Labrador Retrievers, Labradoodles showed higher odds of outer ear infections (otitis externa, OR 1.80) but lower odds of hip or elbow dysplasia (OR 0.37) and lameness (OR 0.35), and compared with Poodles they showed lower odds of patellar luxation (OR 0.24). Even so, Labradoodles can still inherit orthopedic, ocular, neuromuscular, and endocrine disorders from both parent lines—and primary-care data ranks them among the highest-risk dogs for ear infections—making full parental health screening essential. Typical lifespan is around 12 to 14 years, varying across Miniature, Medium, and Standard sizes.",

    commonConditions: [
      "Otitis externa (outer ear infections) — strongly established in primary-care veterinary epidemiology, with Labradoodles showing nearly triple the odds (OR 2.95; 17.7% one-year prevalence) compared with general crossbred dogs, linked to drop ears, canal hair, and swimming",
      "Hip and elbow dysplasia — developmental joint malformations inherited from parent lines that can cause osteoarthritis and lameness; requires pre-breeding radiographic screening even though crossbred odds were lower than in purebred Labradors in one UK survey",
      "Hereditary eye disorders — ophthalmic screening studies have identified multifocal retinal dysplasia (4.6% in an earlier UK survey of 435 dogs; 0.2% in a 2026 Dutch screened cohort of 1,182 dogs), iris-to-iris persistent pupillary membrane (1.4% to 4.7% across cohorts), distichiasis (2.5% in the Dutch cohort), cataracts (0.5% to 3.7%), and Progressive Retinal Atrophy (prcd-PRA, DNA-screenable)",
      "Exercise-Induced Collapse (EIC) — an inherited neuromuscular condition from Labrador lines causing hind-limb weakness or collapse after intense exertion; preventable via parental DNA testing",
      "Hypoadrenocorticism (Addison's disease) — an immune-mediated adrenal hormone deficiency reported in Poodle and Australian Labradoodle lines, requiring lifelong veterinary medication when diagnosed",
      "Von Willebrand disease (vWD) and cardiac or thyroid conditions — inherited risks evaluated in comprehensive parent-line screening programs",
      "Gastric dilatation-volvulus (GDV / bloat) — a life-threatening emergency risk especially relevant to larger, deep-chested Standard-sized Labradoodles"
    ],

    preventiveCare: [
      "Request documented pre-breeding clearances for both parents: hip and elbow radiographs, up-to-date veterinary ophthalmologist eye exams, and DNA clearances for prcd-PRA and Exercise-Induced Collapse (EIC).",
      "Inspect and dry the drop ears thoroughly after swimming or bathing to help prevent the breed's elevated risk of otitis externa.",
      "Keep the dog lean and muscular throughout life to protect joints and prevent Labrador-style weight gain.",
      "Maintain annual veterinary exams, core vaccinations, year-round parasite control, and mealtime bloat precautions for larger Standard dogs."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation",
      "Pre-breeding radiographic elbow dysplasia evaluation",
      "Periodic eye examination by a board-certified veterinary ophthalmologist (recommended every 18 months for breeding dogs)",
      "DNA test for Progressive Retinal Atrophy (prcd-PRA)",
      "DNA test for Exercise-Induced Collapse (EIC)",
      "Additional breeding-line evaluations for patellar luxation, cardiac health, thyroid function, and von Willebrand disease (vWD)"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain healthy gums and teeth.",

    earCare:
      "Given the documented predisposition to ear infections, inspect the drop ears weekly for redness, odor, moisture, or wax buildup, dry them carefully after water play, and ask a veterinarian before plucking canal hair.",

    skinCare:
      "Part wavy fleece or curly wool coats down to the skin during brushing to spot tight mats, dampness, grass seeds, ticks, or skin irritation early."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active families and first-time owners ready for energetic daily exercise and upbeat positive training",
      "Households wanting a warm, comical, people-focused dog that enjoys constant company",
      "Apartment dwellers choosing a well-exercised Miniature or Medium dog and committing to regular outdoor outings",
      "Owners prepared for the time and cost of brushing multiple times a week plus professional clipping every six to eight weeks"
    ],

    notIdealFor: [
      "Buyers expecting a guaranteed allergy-free dog or automatic immunity from inherited health problems",
      "Owners who do not want frequent coat brushing and recurring professional grooming appointments",
      "Households where a dog will be left alone for long workdays without daily interaction",
      "Anyone looking for a naturally suspicious or protective guard dog"
    ]
  },

  funFacts: [
    "The first Labradoodle litter was bred in Australia in 1989 by Wally Conron to create a lower-shedding guide dog for a visually impaired woman in Hawaii whose husband had dog allergies; one puppy, Sultan, served her for a decade.",
    "Conron later spoke publicly of regretting the catchy 'Labradoodle' name after it sparked widespread commercial breeding of Poodle crosses without proper health screening.",
    "A 2020 genomic study of 150,106 genetic markers revealed that multi-generational Australian Labradoodles carry substantially more Poodle DNA than Labrador DNA—largely from selecting for Poodle coat genes such as RSPO2 (furnishings), FGF5 (coat length), and KRT71 (curl).",
    "Direct allergen research measuring the major dog allergen Can f 1 found higher concentrations in the hair and coats of so-called hypoallergenic dogs—including Labradoodles—than in Labrador Retrievers, with no lower airborne levels in homes.",
    "A 2024 UK veterinary study of 9,402 dogs found no statistically significant difference in health odds across 86.6% of disorder comparisons between Labradoodles, Cockapoos, and Cavapoos and their purebred parent breeds.",
    "UK primary-care clinic data ranked Labradoodles third highest among studied dogs for outer ear infections (otitis externa), with nearly triple the odds of general crossbred dogs."
  ],

  faq: [
    {
      question: "What is a Labradoodle?",
      answer:
        "The Labradoodle is a crossbreed created in Australia in 1989 by pairing a Labrador Retriever with a Poodle. Multi-generational Australian Labradoodle lines have also been selectively bred for more consistent fleece or wool coats across Miniature, Medium, and Standard sizes."
    },
    {
      question: "How tall and heavy is a Labradoodle?",
      answer:
        "Across its three established size tiers, height at the withers spans 35 to 63 cm and weight spans 7 to 30 kg: Miniature (35 to 42 cm; 7 to 13 kg), Medium (43 to 52 cm; 13 to 20 kg), and Standard (53 to 63 cm; 21 to 30 kg). First-generation crosses can vary even more widely."
    },
    {
      question: "Are Labradoodles hypoallergenic and non-shedding?",
      answer:
        "No dog is scientifically proven to be allergy-free. Direct allergen studies found no lower airborne Can f 1 allergen levels in homes of Labradoodles compared with Labrador Retrievers, though low-shedding wool or wavy fleece coats may feel more manageable for some individuals than a shedding first-generation hair coat."
    },
    {
      question: "Are Labradoodles healthier than purebred dogs?",
      answer:
        "Large-scale veterinary studies show Labradoodles have broadly similar overall health odds to Labrador Retrievers and Poodles rather than automatic hybrid vigor. Verifying parental hip, elbow, eye, and DNA screenings is just as important as with purebred dogs."
    },
    {
      question: "How long does a Labradoodle live?",
      answer:
        "Labradoodles typically live around 12 to 14 years, though longevity varies across Miniature, Medium, and Standard sizes as well as parent-line health and preventive care."
    },
    {
      question: "How much grooming does a Labradoodle need?",
      answer:
        "Wavy fleece and curly wool coats are high maintenance: plan on thorough brushing down to the skin two to three times weekly to prevent mats, professional clipping every six to eight weeks, and weekly ear checks."
    },
    {
      question: "Are Labradoodles good family dogs and good for first-time owners?",
      answer:
        "Yes, for active households. They are outgoing, affectionate, playful with respectful children, and eager to learn—as long as owners provide 60 to 90 minutes of daily exercise and consistent coat upkeep."
    },
    {
      question: "What are the main health concerns for a Labradoodle?",
      answer:
        "Key documented concerns include outer ear infections (otitis externa), hip and elbow dysplasia, hereditary eye conditions (such as multifocal retinal dysplasia, persistent pupillary membrane, distichiasis, cataracts, and prcd-PRA), Exercise-Induced Collapse (EIC), and Addison's disease."
    }
  ],

  references: [
    "ala-australian-labradoodle-breed-standards",
    "wala-australian-labradoodle-standard",
    "alaa-labradoodle-coat-colors-guide",
    "alaa-labradoodle-health-testing-program",
    "plos-genetics-2020-australian-labradoodle-ali",
    "plos-one-2024-doodle-dilemma-bryson",
    "pubmed-2021-uk-otitis-externa-vetcompass",
    "pubmed-oliver-gould-2012-labradoodle-ophthalmic",
    "frontiers-vet-sci-2026-labradoodle-eye-screening-goossens",
    "pubmed-vredegoor-2012-can-f1-hypoallergenic-dogs",
    "wikimedia-labradoodle-brown-male-side-porsche",
    "wikimedia-labradoodle-johlum",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Domestic dog taxonomic classification verified via NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "plos-genetics-2020-australian-labradoodle-ali",
          role: "verified",
          locator:
            "Distinguishes Labradoodle (LBD) and multi-generational Australian Labradoodle (ALBD)"
        },
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator: "Australian Labradoodle designation"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Verified across peer-reviewed genomic literature and Australian Labradoodle breed associations."
    },

    group: {
      reliability: "reliable_source",
      sources: [
        {
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator:
            "Classifies Labradoodle as a designer crossbreed (Labrador Retriever × Poodle) with emerging breed associations"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Mixed"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Not recognized as an official purebred by FCI, AKC, or RKC; The Dog API classifies the group as Mixed."
    },

    origin: {
      reliability: "reliable_source",
      sources: [
        {
          id: "plos-genetics-2020-australian-labradoodle-ali",
          role: "verified",
          locator:
            "Introduction: Australian origin of the Labradoodle and multi-generational Australian Labradoodle"
        },
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator: "Australian Labradoodle Association (Australia)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Australia"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Australia is verified as the country of origin across peer-reviewed studies, breed associations, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "No single regional sub-division is formally codified across primary association standards or peer-reviewed genetic studies."
    },

    overview: {
      reliability: "reliable_source",
      sources: [
        {
          id: "plos-genetics-2020-australian-labradoodle-ali",
          role: "verified",
          locator:
            "Origin as low-shedding service dog cross, multi-generational Australian Labradoodle development, excess Poodle ancestry over F1 Labradoodle"
        },
        {
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator:
            "Introduction: origin of portmanteau name 'Labradoodle' and rise as companion/assistance designer crossbreed"
        },
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator: "General Appearance, Temperament, and Size categories"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Written in original prose from peer-reviewed studies, Australian Labradoodle association documentation, and The Dog API."
    },

    physical: {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator:
            "General Appearance, Size, Head, Body, Forequarters, Hindquarters, Feet, Tail, Movement"
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "verified",
          locator:
            "Coat Texture (Fleece, Wool, Hair), Head, Eyes, Ears, Teeth (scissor bite), Tail"
        },
        {
          id: "alaa-labradoodle-coat-colors-guide",
          role: "verified",
          locator:
            "Sixteen recognized coat colours (black-pigmented and brown-pigmented), six patterns, and merle exclusion"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Conformation, three coat textures (fleece, wool, hair), and coat colours follow ALA, WALA, and ALAA association standards; The Dog API's generic species-wide colour list is not copied verbatim."
    },

    "physical.height": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator:
            "Size: Miniature 35cm to 42cm, Medium 43cm to 52cm, Standard 53cm to 63cm (overall span 35 to 63 cm)"
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator:
            "Separately publishes wider bounds (Miniature 12 to <17 in, Medium 17 to <21 in, Standard 21 to 28 in)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 53-61 cm (Standard-tier range)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Stored verbatim in centimetres (35 to 63 cm overall across Miniature, Medium, and Standard tiers) as published first by the Australian Labradoodle Association (ALA); The Dog API lists 53-61 cm (Standard range only)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator:
            "Size: Miniature 7kg to 13kg, Medium 13kg to 20kg, Standard 21kg to 30kg (overall span 7 to 30 kg)"
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator:
            "Separately notes approximate overall weight from 12 to 85 pounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.weight.metric: Males 23-29 kg, Females 20-29 kg (Standard-tier range)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Stored verbatim in kilograms (7 to 30 kg overall across Miniature, Medium, and Standard tiers) as published first by the Australian Labradoodle Association (ALA); The Dog API lists Standard-size weights (23-29 kg males, 20-29 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Populated from The Dog API (12-14 years) because no official purebred standard publishes a Labradoodle lifespan; longevity varies across Miniature, Medium, and Standard sizes."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "wala-australian-labradoodle-standard",
          role: "verified",
          locator:
            "Coat Texture: Wool (very low-shedding), Fleece (low-shedding), Hair (moderate to heavy shedding in early generations)"
        },
        {
          id: "plos-genetics-2020-australian-labradoodle-ali",
          role: "verified",
          locator:
            "Coat trait genetics (RSPO2 furnishings, FGF5 length, KRT71 curl) differentiating multi-generational ALBD from F1 LBD"
        },
        {
          id: "pubmed-vredegoor-2012-can-f1-hypoallergenic-dogs",
          role: "verified",
          locator:
            "J Allergy Clin Immunol 2012 (PMID 22728082): Higher Can f 1 allergen levels in hair/coat of Labradoodles and other so-called hypoallergenic breeds; no evidence any breed is hypoallergenic"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "cited",
          locator: "Head: clean-cut and free from fleshy cheeks"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from clean-cut head and muzzle conformation."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator:
            "Temperament: Extremely clever, sociable, comical and joyful, energetic when free and soft and quiet when handled, happy friendly approach, keen and easy to train, intuitive."
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "verified",
          locator:
            "Naturally social, biddable, alert, intuitive, intelligent, joyful."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.temperament: Friendly, intelligent, energetic, gentle, outgoing, affectionate"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "cited",
          locator:
            "Sociable, joyful, clever, energetic, easy-to-train temperament description"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1-5 estimates reflecting documented sociable, energetic, highly trainable companion temperament and low guarding instinct."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator:
            "Continuously growing fleece/wool coats require regular grooming"
        },
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "cited",
          locator:
            "Elevated otitis externa risk highlights importance of routine ear care"
        }
      ],
      verifiedOn: null,
      note:
        "General companion care combining sporting-cross exercise needs with intensive wavy/curly coat grooming and proactive drop-ear hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator:
            "General Appearance & Temperament: Athletic, graceful, energetic when free."
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "verified",
          locator: "Smooth, powerful, coordinated gait; active sporting heritage."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity estimate (60 to 90 minutes) reflecting typical needs for active Medium and Standard Labradoodles (Miniature individuals may require slightly less)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial assessment that Miniature and Medium Labradoodles adapt well to apartments when daily exercise is met, whereas energetic Standards generally benefit from more space."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial assessment that a home with a securely fenced yard suits active Labradoodles of all three sizes."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator: "Fleece, wool, and hair coat textures"
        }
      ],
      verifiedOn: null,
      note:
        "General climate guidance based on coat density and active sporting metabolism."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "cited",
          locator: "Highly sociable, family-oriented companion temperament"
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
        "General veterinary nutrition principles scaled across small, medium, and large active dog formulas."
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
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator:
            "PLoS ONE 19(8): e0306350 (2024): No significant difference in 86.6% of 342 disorder comparisons across 9,402 dogs (583 Labradoodles); vs. Labradors higher otitis externa (OR 1.80) and lower hip/elbow dysplasia (OR 0.37) and lameness (OR 0.35); vs. Poodles lower patellar luxation (OR 0.24)."
        },
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "verified",
          locator:
            "Canine Med Genet 2021 (PMID 34488894): Labradoodle ranked third highest for otitis externa odds (OR 2.95 vs. general crossbreds; 17.71% 1-year prevalence)."
        },
        {
          id: "frontiers-vet-sci-2026-labradoodle-eye-screening-goossens",
          role: "verified",
          locator:
            "Frontiers in Veterinary Science (2026): ECVO ophthalmic screening of 1,182 Labradoodles in the Netherlands (7.8% affected by >=1 KP-HED)."
        },
        {
          id: "pubmed-oliver-gould-2012-labradoodle-ophthalmic",
          role: "verified",
          locator:
            "Vet Rec 2012 (PMID 22278634): UK ophthalmic survey of 435 Labradoodles identifying 4.6% MRD and 3.7% cataracts."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Grounded in peer-reviewed veterinary epidemiology and ophthalmic screening studies without naming studies or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "verified",
          locator:
            "Otitis externa elevated odds (OR 2.95; 17.71% prevalence) in UK primary-care VetCompass cohort"
        },
        {
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator:
            "Lower odds of hip/elbow dysplasia (OR 0.37) vs. Labrador Retriever; higher odds of otitis externa (OR 1.80) vs. Labrador Retriever"
        },
        {
          id: "frontiers-vet-sci-2026-labradoodle-eye-screening-goossens",
          role: "verified",
          locator:
            "Screened Dutch cohort (n = 1,182): iris-to-iris PPM (4.7%), distichiasis (2.5%), cataracts (0.5%), MRD (0.2%)"
        },
        {
          id: "pubmed-oliver-gould-2012-labradoodle-ophthalmic",
          role: "verified",
          locator:
            "UK ophthalmic survey (n = 435: 175 examined + 260 certificates): MRD (4.6%), cataracts (3.7%), iris-to-iris PPM (1.4%)"
        },
        {
          id: "alaa-labradoodle-health-testing-program",
          role: "verified",
          locator:
            "Parent-association screened conditions: hip dysplasia, elbow dysplasia, prcd-PRA, EIC, ocular disease, patellar luxation, thyroid, vWD, cardiac"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Distinguishes peer-reviewed primary-care epidemiology (otitis externa), screened ophthalmic cohorts, DNA-screenable parent-breed diseases (prcd-PRA, EIC), and large-breed precautions (GDV)."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "alaa-labradoodle-health-testing-program",
          role: "cited",
          locator:
            "Pre-breeding hip, elbow, eye, EIC, and prcd-PRA screening protocols"
        },
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "cited",
          locator:
            "Proactive ear-care advice for breeds predisposed to otitis externa"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Labradoodles."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "alaa-labradoodle-health-testing-program",
          role: "verified",
          locator:
            "Required/Paw-program screenings: Hip radiographs (OFA/PennHIP/BVA/AVA), Elbow radiographs, DNA tests for prcd-PRA and EIC, 18-month board-certified ophthalmologist eye exam, plus optional patella, thyroid, vWD, and cardiac evaluations."
        },
        {
          id: "pubmed-oliver-gould-2012-labradoodle-ophthalmic",
          role: "verified",
          locator:
            "Advises routine pre-breeding screening for hereditary eye disease in Labradoodles."
        },
        {
          id: "frontiers-vet-sci-2026-labradoodle-eye-screening-goossens",
          role: "verified",
          locator:
            "Supports continued ophthalmic screening to guide breeding decisions."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes ALAA screening requirements and peer-reviewed ophthalmic screening recommendations without naming registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator: "Teeth: scissor bite"
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "cited",
          locator:
            "Labradoodle elevated risk of otitis externa (OR 2.95) and drop-ear conformation"
        },
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "cited",
          locator:
            "Ears: flat-lying drop ears; excessive hair in ear canal is undesirable"
        }
      ],
      verifiedOn: null,
      note:
        "Proactive ear inspection and drying protocol given documented otitis externa predisposition."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "wala-australian-labradoodle-standard",
          role: "cited",
          locator:
            "Dense wool and wavy fleece coats require regular brushing down to the skin"
        }
      ],
      verifiedOn: null,
      note: "General skin and mat-prevention guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "cited",
          locator:
            "Sociable, family-friendly, clever, energetic companion profile"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing sociable, trainable nature against high exercise demands, intensive grooming, and allergy/health misconceptions."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "plos-genetics-2020-australian-labradoodle-ali",
          role: "verified",
          locator:
            "150,106-SNP genomic analysis showing excess Poodle ancestry and selection on RSPO2, FGF5, and KRT71 coat genes"
        },
        {
          id: "pubmed-vredegoor-2012-can-f1-hypoallergenic-dogs",
          role: "verified",
          locator:
            "Higher Can f 1 allergen levels in hair/coat of Labradoodles vs. Labrador Retrievers and no lower airborne home levels"
        },
        {
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator:
            "2024 UK study of 9,402 dogs finding no statistical difference in 86.6% of health comparisons; portmanteau origin"
        },
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "verified",
          locator:
            "UK VetCompass otitis externa odds ratio (OR 2.95) ranking Labradoodles third highest"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Verified historical, genomic, allergen, and veterinary epidemiological facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "ala-australian-labradoodle-breed-standards",
          role: "verified",
          locator: "Size tiers (35-63 cm, 7-30 kg), temperament, and family suitability"
        },
        {
          id: "wala-australian-labradoodle-standard",
          role: "verified",
          locator:
            "Coat textures (fleece, wool, hair), shedding variability, grooming requirements"
        },
        {
          id: "pubmed-vredegoor-2012-can-f1-hypoallergenic-dogs",
          role: "verified",
          locator: "Can f 1 allergen levels in Labradoodles vs. Labrador Retrievers"
        },
        {
          id: "plos-one-2024-doodle-dilemma-bryson",
          role: "verified",
          locator: "Comparison of Labradoodle health vs. purebred parent breeds"
        },
        {
          id: "pubmed-2021-uk-otitis-externa-vetcompass",
          role: "verified",
          locator: "Otitis externa predisposition"
        },
        {
          id: "alaa-labradoodle-health-testing-program",
          role: "verified",
          locator: "Hip/elbow dysplasia, eye exams, prcd-PRA, and EIC screening"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize breed-association standards, peer-reviewed veterinary research, and The Dog API without naming registries or studies in user-facing text."
    }
  },

  updatedOn: "2026-12-02"
};
