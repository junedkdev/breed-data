import type { Breed } from "../schema/breed.types";

export const galgo_espanol: Breed = {
  slug: "galgo-espanol",
  name: "Galgo Español",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Spanish Greyhound",
    "Galgo",
    "Lévrier espagnol",
    "Spanischer Windhund"
  ],

  group: "Sighthounds",

  origin: {
    country: "Spain",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Galgo_espa%C3%B1ol_running.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Galgo_espa%C3%B1ol_running.jpg",
      title: "Galgo español running.jpg",
      description:
        "A lean Galgo Español in full stride outdoors, illustrating the breed's long legs, deep chest, and athletic galloping form.",
      creator: "Netspy",
      uploader: "Netspy",
      capturedOn: "2011-04-20",
      uploadedOn: "2011-04-26",
      width: 3874,
      height: 2583,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Netspy, via Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Galgo_espa%C3%B1ol_running.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Galgo_espagnol_004.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Galgo_espagnol_004.jpg",
      title: "Galgo espagnol 004.jpg",
      description:
        "A brindle male Galgo Español standing in profile, showing the narrow head, folded triangular ears, and tucked-up waistline.",
      creator: "Tux-Man",
      uploader: "Tux-Man",
      capturedOn: "2009-03-22",
      uploadedOn: "2009-03-22",
      width: 2304,
      height: 3072,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Tux-Man, via Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Galgo_espagnol_004.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Galgo_Spanish_male_brindle.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Galgo_Spanish_male_brindle.jpg",
      title: "Galgo Spanish male brindle.jpg",
      description:
        "Portrait of a smooth-coated brindle male Galgo Español displaying the breed's fine, lean head and dark almond-shaped eyes.",
      creator: "Tux-Man",
      uploader: "Tux-Man",
      capturedOn: "2009-01-21",
      uploadedOn: "2009-01-21",
      width: 1260,
      height: 1128,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Tux-Man, via Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Galgo_Spanish_male_brindle.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A traditional Spanish sighthound bred for pursuing hares across open plains—slender, long-limbed, and swift, with an unmistakably long hooked tail and a quiet, dignified bearing indoors.",

    description:
      "The Galgo Español is a tall, streamlined sighthound with a narrow, finely chiseled head, deep ribcage, dramatic abdominal tuck-up, and a supple body slightly longer than it is tall. Its signature tail sits low and runs exceptionally long, curving into a pronounced hook that nearly brushes the ground when tucked between the hind legs. Compared with the English Greyhound, the Galgo has a distinct silhouette shaped by an arched loin that can rise higher than the shoulders and a steeply angled croup. The breed occurs in two coat varieties: a very fine, short, close-lying smooth coat and a coarser, semi-long rough coat that often develops furnishings on the muzzle and brows. Every coat color is permitted, with fawn and brindle shades especially familiar. Built for sustained galloping, the breed is composed and somewhat reserved in everyday life, calm around the house, and intensely focused once moving quarry appears.",

    history:
      "Sighthounds of this type have accompanied hunters on the Iberian Peninsula for centuries; accounts from Roman antiquity already note Spanish coursing hounds, and tradition links their deep ancestry to ancient Asian sighthounds, though exact early roots remain uncertain. By the Middle Ages, Spanish writers were describing the galgo running down hares in open country. Between the sixteenth and eighteenth centuries, substantial numbers were exported to Britain and Ireland, contributing to the development of the modern English Greyhound. While hare coursing on wide plains remained its core role, the breed also worked on rabbits, foxes, and wild boar. International recognition became definitive in 1971, while in the United States the breed gained recognition from one kennel registry in 2006 but remains rare. In Spain, many galgos are still kept for seasonal hunting; shelter surveys list the close of the hunting season among major drivers of hunting-dog intake, and Spain's 2023 national animal welfare statute excludes hunting dogs from its scope, keeping their welfare an ongoing public issue.",

    originalPurpose:
      "Sight-hunting and coursing hares across open Spanish countryside.",

    currentRoles: [
      "Hare coursing and rural hunting in Spain",
      "Gentle household companion, including many adopted dogs",
      "Lure coursing and amateur sighthound running sports"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 62,
        max: 70
      },
      female: {
        min: 60,
        max: 68
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 23,
        max: 30
      },
      female: {
        min: 20,
        max: 27
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Two coat varieties: smooth (very fine, short, dense, and close-fitting) or rough (harsher, semi-long hair that often forms a beard, moustache, and expressive eyebrows).",

    coatLength: "Short (smooth variety) or semi-long (rough variety)",

    coatColors: [
      "Fawn",
      "Brindle (light to dark)",
      "Black",
      "Flecked with black",
      "Burned chestnut",
      "Cinnamon",
      "Yellow",
      "Red",
      "White",
      "Any of these with white markings or pied"
    ],

    sheddingLevel: null,

    droolingLevel: null,

    distinctiveFeatures: [
      "Shoulder height of 62 to 70 cm in males and 60 to 68 cm in females, with up to 2 cm above allowed in ideally proportioned dogs",
      "Typical adult weight of roughly 23 to 30 kg for males and 20 to 27 kg for females",
      "Exceptionally long, low-set sickle tail ending in a distinct hook that almost reaches the ground between the hind legs",
      "Arched loin that may rise higher than the shoulders, paired with a steeply sloping croup",
      "Long, lean head with small, obliquely set, dark almond-shaped eyes",
      "Broad-based triangular ears folded back in repose and half-lifted when attentive",
      "Deep chest and sharply tucked-up waist supporting an efficient, ground-covering gallop",
      "Occurs in both smooth and rough coat varieties, with facial furnishings common in rough-coated dogs"
    ]
  },

  temperament: {
    traits: [
      "Serious and dignified",
      "Reserved around unfamiliar people",
      "Quiet, gentle, and restful indoors",
      "Keen, swift, and energetic when pursuing quarry",
      "Driven by strong visual chase instincts"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 1,
      independence: 4,
      trainability: 2,
      barking: 1,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate overall; enjoys regular daily walks and periodic safe sprints in an enclosed area, then settles happily for long naps indoors",

      minutesPerDay: null,

      activities: [
        "Daily leash walks at a steady pace",
        "Supervised sprinting in a large, fully fenced paddock or field",
        "Lure coursing and sighthound running events",
        "Low-pressure indoor enrichment and scent games"
      ]
    },

    grooming: {
      level: "Low (smooth coat) to moderate (rough coat)",

      brushing:
        "Smooth coats stay neat with a weekly wipe using a rubber grooming mitt or soft brush; rough coats benefit from brushing once or twice weekly, paying attention to facial hair and legs.",

      bathing:
        "Bathe only when muddy or soiled, then dry thoroughly and keep the dog warm, since smooth-coated dogs lose heat quickly.",

      notes: [
        "Inspect the thin skin after runs for minor nicks or brush tears.",
        "Keep nails trimmed regularly so toes stay healthy during high-speed turns.",
        "Provide cushioned, supportive beds to protect bony elbows and hips from calluses.",
        "Dress smooth-coated dogs in a fitted coat or sweater during cold, windy, or rainy weather."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; sensitive and polite, yet independent enough that sudden movement from wildlife can easily override recall",

      tips: [
        "Rely strictly on gentle, reward-based training; stern corrections can cause sensitive sighthounds to withdraw.",
        "Keep practice sessions brief, calm, and upbeat.",
        "Never count on off-leash recall in unfenced areas—limit free running to securely enclosed spaces.",
        "Use a snug martingale collar or escape-proof harness so the narrow head cannot slip free.",
        "Give former hunting or shelter dogs patient time to adjust to stairs, slippery floors, and household sounds."
      ],

      socialization:
        "Build confidence steadily through calm exposure to people, friendly dogs, and everyday settings. Introduce cats or small pets slowly with a basket muzzle and close supervision, as strong visual prey drive is common."
    },

    livingEnvironment: {
      apartmentSuitable: null,
      houseWithYardSuitable: true,

      climates: [
        "Well adapted to warm and mild temperate climates",
        "Needs a warm dog coat outdoors and soft, draft-free bedding indoors during chilly or wet seasons"
      ],

      aloneTimeTolerance:
        "Moderate once settled into a predictable routine; newly adopted dogs often need gradual alone-time training."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for a large, lean sighthound, matched to age and daily activity.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until roughly six months of age, transitioning to two meals a day.",
      adult: "Two measured meals per day.",
      senior:
        "Two moderate meals daily, adjusted for lower activity and healthy lean muscle mass."
    },

    guidelines:
      "A fit sighthound naturally looks trim, with hip points and the last couple of ribs lightly visible. Weigh the dog periodically and adjust meal sizes to maintain athletic condition, keeping fresh drinking water available at all times.",

    considerations: [
      "Underweight rescue or newly adopted dogs should gain weight gradually under veterinary supervision.",
      "Avoid vigorous sprinting immediately before or after eating.",
      "Transition to any new food gradually over roughly seven days to protect digestion.",
      "Discuss bowl height and feeding pace with a veterinarian if the dog gulps food or eats uncomfortably."
    ],

    note:
      "Daily calorie needs depend on age, activity, and neuter status; ask a veterinarian to set an ideal target weight."
  },

  health: {
    overview:
      "Dedicated genetic health surveys and formal breed screening programs are limited for the Galgo Español. Veterinary studies confirm that healthy galgos naturally show higher red blood cell counts, haemoglobin, packed cell volume (haematocrit), and blood pH alongside lower platelet counts than most non-sighthound breeds—normal breed physiology that should not be misread as disease. General sighthound research also indicates lower baseline thyroid hormone (T4) values and slower recovery from certain intravenous anaesthetics, making sighthound-aware veterinary care valuable. Dogs that have lived in Spain may carry exposure to sandfly- and tick-borne pathogens: a regional study of 160 galgos in central Spain detected antibodies to Leishmania infantum in 13.1%, Anaplasma phagocytophilum in 10%, and Ehrlichia canis in 3.1% (antibody presence reflects exposure rather than necessarily active illness).",

    commonConditions: [
      "Leishmaniosis (exposure to sandfly-borne Leishmania infantum) — regional central Spain survey found antibodies in 13.1% of tested galgos; clinical infection can affect skin, kidneys, and other organs",
      "Anaplasmosis (tick-borne Anaplasma phagocytophilum) — antibodies detected in 10% of galgos tested in central Spain",
      "Ehrlichiosis (tick-borne Ehrlichia canis) — antibodies detected in 3.1% of galgos tested in central Spain"
    ],

    preventiveCare: [
      "Remind your veterinarian that your dog is a sighthound so complete blood counts, thyroid panels, and anaesthetic protocols are interpreted and chosen appropriately.",
      "For dogs adopted from Spain or traveling to Mediterranean regions, discuss vector-borne disease testing along with sandfly and tick repellents.",
      "Inspect the thin skin after sprints or play and treat cuts promptly.",
      "Provide warm coats in cold weather and padded resting surfaces to protect bony joints.",
      "Maintain annual wellness checkups, core vaccinations, and year-round parasite control."
    ],

    recommendedScreenings: [
      "Screening for Leishmania infantum in dogs that have lived in or visited endemic regions",
      "Tick-borne pathogen panels (such as Ehrlichia and Anaplasma) for dogs imported from Spain",
      "Baseline bloodwork interpreted against sighthound-appropriate reference intervals"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine toothpaste and have the mouth examined at routine veterinary visits.",

    earCare:
      "Check the folded ears weekly for wax, redness, or odor, cleaning gently with a veterinarian-approved solution only when needed.",

    skinCare:
      "Thin skin scrapes easily during outdoor play, so check regularly for small tears. Have unexplained hair loss, dry scaling, or persistent sores evaluated by a vet—especially in dogs from Spain, where leishmaniosis can present with skin signs."
  },

  suitability: {
    firstTimeOwners: null,
    familiesWithChildren: null,
    seniorOwners: null,
    activeOwners: true,
    apartmentLiving: null,

    idealFor: [
      "Owners seeking a peaceful, quiet companion indoors that still enjoys bursts of outdoor running",
      "Households with regular access to secure, fully fenced fields or paddocks",
      "Patient adopters ready to help a retired hunting dog adjust gently to home life"
    ],

    notIdealFor: [
      "Households with pet rabbits, hamsters, guinea pigs, or birds",
      "Homes with cats unless the individual dog has been carefully assessed as cat-safe",
      "Owners expecting reliable off-leash walks in unfenced parks or trails",
      "Anyone looking for a vocal or protective guard dog"
    ]
  },

  funFacts: [
    "The Galgo's sickle-shaped tail is long enough that, when tucked between the hind legs, its hooked tip nearly brushes the ground ahead of the back feet.",
    "Unlike most breeds, a Galgo's arched loin may stand slightly higher than its shoulders.",
    "Large numbers of Spanish galgos were shipped to England and Ireland between the sixteenth and eighteenth centuries, helping shape the English Greyhound.",
    "Scars and scratches picked up during hunting seasons are traditionally accepted as minor marks of working life rather than serious conformation flaws.",
    "Medieval Spanish poetry already celebrated the galgo's speed in pursuing hares across open country."
  ],

  faq: [
    {
      question: "How big is a Galgo Español?",
      answer:
        "Males stand 62 to 70 cm at the shoulder and females 60 to 68 cm (with up to 2 cm more allowed in ideally proportioned dogs), with typical adult weights around 23 to 30 kg for males and 20 to 27 kg for females."
    },
    {
      question: "How does a Galgo differ from an English Greyhound?",
      answer:
        "Although the Galgo is considered one of the Greyhound's ancestors, it has a longer hooked tail, an arched loin that can rise higher than the shoulders, a steeper croup, and both smooth and rough coat varieties."
    },
    {
      question: "Can a Galgo live safely with cats?",
      answer:
        "Some individuals do well with indoor cats, but strong chasing instincts are common. Always introduce them slowly under close supervision, ideally starting with a dog already assessed as cat-safe."
    },
    {
      question: "Can a Galgo walk off-leash in open areas?",
      answer:
        "Only inside a completely fenced space. Once a galgo spots running wildlife, its sight-driven chase instinct can override recall within seconds."
    },
    {
      question: "Why might a Galgo's routine blood test look unusual?",
      answer:
        "Healthy galgos naturally have higher red blood cell counts and lower platelet counts than many other breeds, and sighthounds as a group often run lower resting thyroid values. A vet experienced with sighthounds will account for this."
    },
    {
      question: "Should a Galgo adopted from Spain be screened for infectious diseases?",
      answer:
        "Yes. Ask your veterinarian about testing for leishmaniosis and tick-borne infections such as anaplasmosis and ehrlichiosis, which regional studies have detected in Spanish galgos."
    },
    {
      question: "Do Galgos get cold easily?",
      answer:
        "Yes—especially smooth-coated dogs, which carry very little body fat and a thin coat. Most need a fitted jacket outdoors in cold or damp weather and cozy, padded bedding indoors."
    },
    {
      question: "How long do Galgos typically live?",
      answer:
        "Typical lifespan is around 12 to 15 years, supported by keeping a lean athletic weight, parasite prevention, and regular veterinary care."
    }
  ],

  references: [
    "fci-galgo-espanol-official-standard",
    "fci-galgo-espanol-nomenclature",
    "ukc-spanish-greyhound-standard",
    "akc-how-breed-becomes-akc-recognized",
    "mesa-sanchez-2012-galgo-haematology",
    "zaldivar-lopez-2011-galgo-blood-gas",
    "martinez-duran-2026-galgo-vector-borne-diseases",
    "shiel-2007-greyhound-thyroid-values",
    "court-1999-sighthound-anesthesia",
    "boe-ley-7-2023-animal-welfare",
    "fundacion-affinity-el-nunca-lo-haria-2026",
    "wikimedia-galgo-espanol-netspy-running",
    "wikimedia-galgo-espanol-tux-man-004",
    "wikimedia-galgo-espanol-tux-man-male-brindle",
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
          id: "fci-galgo-espanol-nomenclature",
          role: "verified",
          locator: "Official names: SPANISH GREYHOUND; LEVRIER ESPAGNOL; SPANISCHER WINDHUND; GALGO ESPAÑOL"
        },
        {
          id: "ukc-spanish-greyhound-standard",
          role: "verified",
          locator: "Breed name: Spanish Greyhound"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Spanish Greyhound, Galgo Español, Galgo)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Galgo is the everyday Spanish short name; official names are written in standard title case."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 10 Sighthounds; Section 3 Short-haired Sighthounds; without working trial"
        },
        {
          id: "fci-galgo-espanol-nomenclature",
          role: "verified",
          locator: "Section: Short-haired Sighthounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Hound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clean Sighthounds label without prohibited group or section numbers."
    },

    "origin.country": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "ORIGIN: Spain"
        },
        {
          id: "fci-galgo-espanol-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: SPAIN"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (Spain)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Official standards name Spain as a whole without a single founding region."
    },

    "overview.summary": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; TAIL; BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; IMPORTANT PROPORTIONS; BEHAVIOUR/TEMPERAMENT; BODY; TAIL; GAIT; COAT; COLOUR"
        },
        {
          id: "ukc-spanish-greyhound-standard",
          role: "cited",
          locator: "Characteristics; Coat"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description (cross-checked)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Rewritten in fresh original prose; calm indoor demeanor is editorial."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY; UTILIZATION"
        },
        {
          id: "fci-galgo-espanol-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1971"
        },
        {
          id: "ukc-spanish-greyhound-standard",
          role: "verified",
          locator: "History: recognized by the United Kennel Club in 2006"
        },
        {
          id: "akc-how-breed-becomes-akc-recognized",
          role: "verified",
          locator: "Galgo Español: too few dogs in the United States to form a national club"
        },
        {
          id: "boe-ley-7-2023-animal-welfare",
          role: "verified",
          locator: "Article 1: hunting dogs, rehalas and auxiliary hunting animals excluded from scope"
        },
        {
          id: "fundacion-affinity-el-nunca-lo-haria-2026",
          role: "verified",
          locator: "End of hunting season among main reasons for shelter intake (10.5% in 2025 data, all hunting dogs)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Ancient Asian roots are presented as tradition per the standard. Shelter statistics cover all hunting dogs in Spain, not galgos exclusively."
    },

    "overview.originalPurpose": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "UTILIZATION: hare coursing in open fields"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "overview.currentRoles": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "cited",
          locator: "UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Editorial summary of modern roles (removed dog-show phrasing per Rule 5)."
    },

    "physical.sizeCategory": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "cited",
          locator: "GENERAL APPEARANCE: good-sized sighthound; SIZE"
        }
      ],
      verifiedOn: null,
      note: "Editorial category based on published withers heights."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "SIZE: Males from 62 to 70 cm; Females from 60 to 68 cm; 2 cm more admitted in subjects of perfect proportions"
        },
        {
          id: "ukc-spanish-greyhound-standard",
          role: "cited",
          locator: "Height: ideal 24.5 to 27.5 inches (males), 23.5 to 26.5 inches (females)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric (males 60-70 cm, females 58-68 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Stored in centimetres exactly as published by FCI Standard No. 285 (2 cm tolerance noted in distinctiveFeatures). Note: The Dog API lists a 2 cm lower minimum (60-70 cm males, 58-68 cm females)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (males 23-30 kg, females 20-27 kg)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Populated in kg from The Dog API because neither the FCI nor UKC official standard specifies a numerical weight range."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (12-15 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Populated from The Dog API because neither the FCI nor UKC standard publishes a breed lifespan."
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "COAT: smooth variety; semi-long hard-haired variety"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; COAT"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "COLOUR: all colours admitted; most typical in order of preference"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "All coat colors are admitted; list reflects the traditional colors prioritized in FCI Standard No. 285."
    },

    "physical.sheddingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates shedding for this breed."
    },

    "physical.droolingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates drooling for this breed."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "HEAD; EYES; EARS; BODY; TAIL; GAIT; COAT; SIZE"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric (23-30 kg males, 20-27 kg females)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: serious and reserved, energetic and lively when hunting; EYES: calm, soft expression; UTILIZATION"
        },
        {
          id: "ukc-spanish-greyhound-standard",
          role: "verified",
          locator: "Characteristics: serious and reserved, yet energetic and lively when hunting"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament (gentle, calm, intelligent, affectionate, independent, loyal)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 scores; no official kennel club numeric ratings published."
    },

    "care.exercise.level": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment for a sighthound."
    },

    "care.exercise.minutesPerDay": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source publishes a specific daily minute range."
    },

    "care.exercise.activities": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General sighthound exercise guidance."
    },

    "care.grooming": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "cited",
          locator: "COAT"
        }
      ],
      verifiedOn: null,
      note: "General coat and skin care for smooth and rough sighthounds; grooming level is editorial."
    },

    "care.training": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General sighthound training guidance."
    },

    "care.training.difficulty": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source publishes an apartment suitability rating for this breed."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General climate guidance for a lean, thin-coated sighthound."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial judgement."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General feeding advice for large, lean sighthounds."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "mesa-sanchez-2012-galgo-haematology",
          role: "verified",
          locator: "Results: higher haematocrit, haemoglobin, erythrocyte count and pH, and lower platelet count than other breeds (PMID 22747732)"
        },
        {
          id: "zaldivar-lopez-2011-galgo-blood-gas",
          role: "cited",
          locator: "Blood gas comparison of 20 galgos with 17 mixed-breed dogs"
        },
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "verified",
          locator: "Seroprevalence in 160 galgos, central Spain: L. infantum 13.1%, A. phagocytophilum 10%, E. canis 3.1%, D. immitis 0%"
        },
        {
          id: "shiel-2007-greyhound-thyroid-values",
          role: "cited",
          locator: "Total T4 below non-breed reference range in 91.3% of healthy Greyhounds (general sighthound evidence, not galgo-specific)"
        },
        {
          id: "court-1999-sighthound-anesthesia",
          role: "cited",
          locator: "Prolonged recovery from some intravenous anaesthetics in sighthounds (general sighthound evidence, not galgo-specific)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clearly distinguishes Galgo-specific haematology and central Spain seroprevalence studies from general sighthound thyroid and anaesthesia literature."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "verified",
          locator: "Seroprevalence results in 160 galgos from central Spain"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Seropositivity indicates pathogen exposure in central Spain rather than confirmed active disease or universal global breed prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "court-1999-sighthound-anesthesia",
          role: "cited",
          locator: "Anaesthetic considerations in sighthounds"
        },
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "cited",
          locator: "Vector-borne disease exposure in Spanish galgos"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "cited",
          locator: "Vector-borne disease exposure in Spanish galgos"
        },
        {
          id: "mesa-sanchez-2012-galgo-haematology",
          role: "cited",
          locator: "Breed-specific haematological reference differences"
        }
      ],
      verifiedOn: null,
      note: "No official kennel club screening panel exists for this breed; recommendations reflect general veterinary practice for sighthounds and dogs from Spain."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General canine dental care."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General canine ear care."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "cited",
          locator: "Leishmania infantum seroprevalence"
        }
      ],
      verifiedOn: null,
      note: null
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability judgements based on sighthound hunting drive."
    },

    "suitability.firstTimeOwners": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates first-time owner suitability."
    },

    "suitability.familiesWithChildren": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No official kennel club rating for children was found."
    },

    "suitability.seniorOwners": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates senior owner suitability."
    },

    "suitability.apartmentLiving": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No authoritative source rates apartment suitability."
    },

    funFacts: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "TAIL; BODY (loin); BRIEF HISTORICAL SUMMARY; FAULTS (minor faults: hunting scars)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-galgo-espanol-official-standard",
          role: "verified",
          locator: "SIZE; TAIL; BODY; COAT; BRIEF HISTORICAL SUMMARY"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (23-30 kg / 20-27 kg); breed.life_span (12-15 years)"
        },
        {
          id: "mesa-sanchez-2012-galgo-haematology",
          role: "verified",
          locator: "Haematological differences from other breeds"
        },
        {
          id: "martinez-duran-2026-galgo-vector-borne-diseases",
          role: "verified",
          locator: "Vector-borne pathogen seroprevalence in central Spain"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A combining official standards, The Dog API weight/lifespan figures, and peer-reviewed veterinary studies."
    }
  },

  updatedOn: "2026-12-02"
};
