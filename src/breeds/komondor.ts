import type { Breed } from "../schema/breed.types";

export const komondor: Breed = {
  slug: "komondor",
  name: "Komondor",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Komondorok",
    "Hungarian Sheepdog",
    "Mop Dog"
  ],

  group: "Sheepdogs and Cattledogs",

  origin: {
    country: "Hungary",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Komondor_IMG_0329.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Komondor_IMG_0329.JPG",
      title: "Komondor IMG 0329.JPG",
      description:
        "Side profile of a mature Komondor outdoors, showing its large muscular frame and dense, ground-skimming ivory-white corded coat.",
      creator: "Kari Kuosa",
      uploader: "Kari Kuosa",
      capturedOn: "2007-05-05",
      uploadedOn: "2007-05-27",
      width: 3456,
      height: 2304,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Kari Kuosa, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Komondor_IMG_0329.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Komondor.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Komondor.jpg",
      title: "Komondor.jpg",
      description:
        "An adult Komondor standing on grass, highlighting the thick mop-like ivory-white cords covering its head, torso, and legs.",
      creator: "Katri Laitinen (Hvitaharen)",
      uploader: "Nironen",
      capturedOn: "2005-08-13",
      uploadedOn: "2005-12-28",
      width: 450,
      height: 300,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Katri Laitinen (Hvitaharen), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Komondor.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A giant, heavily muscled Hungarian livestock guardian draped from head to paw in dense ivory-white cords, prized for fearless nocturnal watchfulness, independent judgment, and steadfast loyalty to its household.",

    description:
      "Among the largest and most unmistakable working dogs in the world, the Komondor projects calm authority, raw strength, and surprising agility beneath its heavy armor of ivory-white cords. Under the felt-like coat lies a slightly rectangular, big-boned, deep-chested body built to stand down wolves and bears on open pastures. Its broad head carries a wide, blunt muzzle with tight black lips, dark brown eyes shaded by hanging cords, and medium-set pendant ears. Despite its imposing mass, the Komondor moves with a light, long-striding gait and can accelerate instantaneously when defending its charges. Quiet, dignified, and affectionate with its own household during peaceful hours, it stays deeply territorial, self-directed, and suspicious of uninvited strangers—requiring an experienced owner, solid fencing, and ongoing hands-on coat care.",

    history:
      "The Komondor is an ancient Hungarian flock guardian of Asiatic steppe heritage, closely tied to nomadic pastoral peoples—historically linked to the Magyars and Cumans—who settled in the Carpathian Basin. Its name is often traced to 'Koman-dor' ('dog of the Cumans'), and the earliest surviving written mention appears in 1544 in Péter Kákonyi's Hungarian text 'History of King Astiagis,' followed by seventeenth-century references from John Amos Comenius. For generations, Hungarian shepherds depended on the Komondor's thick white cords both to blend quietly among sheep flocks and to cushion predator bites in freezing winds. World War II nearly erased the breed, leaving only a few dozen dogs in Europe after loyal guardians were killed defending homesteads during wartime invasions. Careful post-war rebuilding restored the breed in Hungary and abroad, where it continues to work as a livestock guardian and devoted rural property protector.",

    originalPurpose:
      "Autonomously guarding sheep flocks and rural homesteads on the Hungarian plains against wolves, bears, and human trespassers.",

    currentRoles: [
      "Working livestock guardian dog",
      "Rural estate and homestead guardian",
      "Loyal companion for experienced large-breed handlers"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "cm",
      male: {
        min: 70,
        max: null
      },
      female: {
        min: 65,
        max: null
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 50,
        max: 60
      },
      female: {
        min: 40,
        max: 50
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Abundant, protective double coat combining a coarser wavy or curly outer coat with a soft, woolly undercoat that naturally felts into permanent heavy cords by about two years of age. Puppies start with a soft, fluffy coat that begins clumping into cords around nine to ten months.",

    coatLength: "Long",

    coatColors: [
      "Ivory white (always white, though rarely a bright brushed snow-white; light cream or buff shading in puppies fades with age; slate-grey pigmented skin is preferred)"
    ],

    sheddingLevel:
      "Low; once mature cords form around age two, dead undercoat hair locks inside the cords rather than shedding loosely around the house, though an adult may occasionally drop a whole cord (puppies shed noticeably before cording finishes)",

    droolingLevel:
      "Low; tight black lips keep saliva minimal, although long muzzle cords soak up water heavily when drinking",

    distinctiveFeatures: [
      "Giant, heavily boned, muscular rectangular build slightly longer in body than tall at the withers",
      "Minimum height at the withers of 70 cm for males and 65 cm for females, with no upper height limit",
      "Adult weight of 50 to 60 kg for males and 40 to 50 kg for females",
      "Heavy ivory-white corded double coat covering the whole body, longest over the croup, loin, and rear thighs (20 to 27 cm) and shortest on the lips and lower limbs (9 to 11 cm)",
      "Broad head with a domed skull, wide blunt muzzle, black nose, tight black lips, and a complete scissor bite",
      "Dark brown horizontally set eyes with tight dark grey or black eyelid rims",
      "Medium-set hanging V- or U-shaped drop ears that stay pendant even when alert",
      "Broad, deep, muscular chest and strong, moderately arched neck free of dewlap",
      "Low-set pendant tail reaching the hocks with a slight upward bend at the tip, not carried above the back level even in motion",
      "Large, strong paws with well-knit toes and thick slate-grey or black pads supporting a light, long-striding gait"
    ]
  },

  temperament: {
    traits: [
      "Calm, poised, and quiet during the day while watching its territory from a resting vantage point, becoming keenly alert at night",
      "Fearless, decisive protector that defends its family, livestock, or property silently and without hesitation",
      "Strongly independent decision-maker bred to evaluate threats on its own rather than waiting for direction",
      "Suspicious and reserved around unannounced strangers, yet willing to accept invited guests once clearly introduced by its owner",
      "Devoted, gentle, and happiest when given family members, livestock, or household pets to watch over",
      "Slow to mature emotionally, often not reaching full adult temperament until about three years of age",
      "Can become overly territorial or reactive toward unfamiliar people and dogs without thorough early socialization and steady leadership"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 1,
      protectiveness: 5,
      independence: 5,
      trainability: 2,
      barking: 4,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; despite its great size and sudden burst of speed, a mature Komondor does not crave frantic endurance runs and stays conditioned through regular daily walks, yard patrolling, and mental engagement",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Structured daily leashed walks (two to three outings a day if without large fenced grounds)",
        "Patrolling and free movement inside a spacious, securely fenced rural yard or pasture",
        "Working livestock-guardian duties on farms or ranches",
        "Short, varied obedience and problem-solving sessions that challenge its independent mind"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Never brush a corded Komondor coat. When the puppy coat starts clumping around nine to ten months of age, gently hand-split mats down to the skin into even sections, then spend time each week separating new growth at the roots so cords stay distinct and clean.",

      bathing:
        "Wash periodically with well-diluted shampoo squeezed gently through the cords rather than scrubbed, rinse thoroughly, and dry using towels plus high-velocity dryers or floor fans—thick adult cords can take two to three days to dry completely.",

      notes: [
        "Check down to the skin weekly while splitting new cord growth, since fleas, ticks, burrs, and moist skin irritation hide easily beneath thick cords; spot-test topical dips or collars because some products can stain white hair.",
        "Trim thick hair growing between the paw pads to prevent burrs, mats, and irritation, and keep hair neat around the mouth and sanitary zones.",
        "Inspect the hanging drop ears weekly for trapped moisture, hair buildup, wax, or odor to help prevent ear infections.",
        "Clip strong nails every few weeks and brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; smart and quick to grasp new lessons, yet independent, easily bored by repetition, and protective enough to require firm, fair leadership",

      tips: [
        "Start structured obedience early (around four to eight months of age) so reliable manners are established before the dog reaches giant adult size.",
        "Keep training upbeat, creative, and brief with generous praise and fair, consistent boundaries—repetitive drills quickly trigger stubbornness.",
        "Establish clear doorway and visitor routines early so invited guests can enter safely under owner control.",
        "Skip crowded off-leash dog parks, where strong territorial and guardian instincts often clash with unfamiliar dogs."
      ],

      socialization:
        "Extensive, calm, positive socialization across puppyhood and adolescence is vital—introducing varied people, places, and veterinary handling helps the growing guardian tell true threats apart from everyday visitors."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool and cold continental climates, where the thick corded double coat gives exceptional insulation against harsh weather",
        "Temperate four-season climates",
        "Warm or humid climates require air-conditioned indoor rest, shade, moving air (many Komondors enjoy lying in front of a floor fan), and constant cool water"
      ],

      aloneTimeTolerance:
        "Moderate to high; bred to watch over flocks autonomously overnight, mature adults cope calmly with independent stretches as long as they are safely fenced and bonded with their household."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large- or giant-breed dog food, using a controlled-growth giant-breed puppy formula during skeletal development.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day on a regular schedule during early growth to support steady giant-breed bone and joint development.",
      adult:
        "Two measured meals a day (morning and evening) to aid digestion and help lower bloat risk.",
      senior:
        "Two portion-controlled meals a day adjusted for slower metabolism and joint care."
    },

    guidelines:
      "Measure every ration carefully—for its massive look, an adult Komondor is often a surprisingly moderate eater compared with heavier giant breeds. Feed puppies a balanced giant-breed formula with controlled calcium and energy so bones grow gradually rather than too fast. Split adult food into two smaller meals, enforce quiet rest before and after eating, and keep fresh water available at all times.",

    considerations: [
      "As a giant, deep-chested breed prone to gastric dilatation-volvulus (bloat), avoid single large meals and skip vigorous running for at least an hour before and after feeding.",
      "Check body condition with your hands beneath the heavy cords every week so excess weight does not hide under the coat.",
      "Avoid fatty scraps and cooked bones that risk digestive upset or pancreatitis.",
      "Switch diets gradually over five to seven days."
    ],

    note:
      "Caloric requirements differ widely between outdoor working livestock guardians and calmer home companions; consult a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Komondor is generally a resilient giant breed with a typical lifespan of 10 to 12 years. Key health priorities include giant-breed orthopedic and gastric risks—notably hip dysplasia and life-threatening gastric dilatation-volvulus (bloat)—alongside eye conditions such as entropion and cataracts. Molecular genetics research has also established an autosomal-recessive CUBN splice-site variant causing inherited selective cobalamin (vitamin B12) malabsorption (Imerslund-Gräsbeck syndrome) in Komondors, which is preventable through pre-breeding DNA screening. Veterinarians and owners should also remember that Komondors, like other livestock guardians, are often markedly sensitive to anesthetics.",

    commonConditions: [
      "Inherited selective cobalamin (vitamin B12) malabsorption (Imerslund-Gräsbeck syndrome, CUBN-related) — a scientifically established autosomal-recessive metabolic disorder caused by a CUBN intron 55 splice-donor variant (c.8746+1G>A), with signs typically appearing around 6 to 12 weeks of age once postnatal stores deplete (failure to thrive, chronic poor appetite, vomiting or diarrhea, weakness, non-regenerative megaloblastic anemia, methylmalonic aciduria, and proteinuria); found at mutant allele frequencies of 8.3% in North American and 4.5% in Hungarian Komondors, treatable with vitamin B12 injections and preventable via DNA testing",
      "Gastric dilatation-volvulus (GDV / bloat) — a sudden, life-threatening stomach distension and rotation requiring immediate emergency surgery, a recognized risk in giant, deep-chested breeds",
      "Hip dysplasia — developmental laxity and malformation of the hip joints that can lead to arthritis, actively monitored via pre-breeding radiographic evaluation",
      "Entropion and other ocular disorders — inward-rolling eyelids that irritate the eye as well as cataracts, screened through veterinary ophthalmologist examinations",
      "Otitis externa (ear infections) and hidden external parasites — conformation-linked risks promoted by hanging drop ears and dense cords that trap moisture, fleas, and ticks close to the skin"
    ],

    preventiveCare: [
      "Verify that both breeding parents hold certified hip dysplasia radiographs (final evaluation at two years or older), current veterinary ophthalmologist eye exams, and DNA clearances for the CUBN c.8746+1G>A cobalamin malabsorption variant.",
      "Divide adult food into two daily meals, avoid hard exercise around mealtimes, and learn emergency bloat signs (unproductive retching, restlessness, distended abdomen).",
      "Alert your veterinarian to livestock-guardian anesthetic sensitivity before any procedure so anesthetics are carefully dosed to effect rather than strictly by body weight.",
      "Maintain reliable year-round flea and tick prevention and part the cords weekly to inspect the skin for parasites or damp irritation.",
      "Keep the hanging ears clean and dry after baths or wet weather, and schedule yearly veterinary wellness visits."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation (final evaluation at two years of age or older)",
      "Eye examination by a board-certified veterinary ophthalmologist",
      "DNA test for inherited selective cobalamin malabsorption (CUBN c.8746+1G>A variant)"
    ],

    dentalCare:
      "Brush teeth several times weekly with dog-safe enzymatic toothpaste and schedule regular veterinary dental checks to keep its powerful scissor bite and gums healthy.",

    earCare:
      "Check the medium-set pendant drop ears every week for moisture, wax, odor, or redness, keeping the canals clean and dry with a veterinarian-approved cleaner.",

    skinCare:
      "Part the cords down to the skin weekly during root separation to catch fleas, ticks, burrs, or damp hotspots early, and always dry cords completely to the roots after bathing."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced large-breed or livestock-guardian owners confident in calm, consistent leadership and early obedience",
      "Farms, ranches, and rural estates with sturdy fencing where strong territorial guarding instincts are valued",
      "Owners willing to spend weekly hands-on time separating cords and managing multi-day bath drying",
      "Quiet households looking for a calm, deeply loyal, imposing property guardian rather than a social dog-park companion"
    ],

    notIdealFor: [
      "First-time dog owners or passive handlers unfamiliar with independent, powerful guardian breeds",
      "Apartments, dense city neighborhoods, or busy homes with frequent unannounced guests and unsupervised visiting children",
      "Owners unwilling to maintain a corded coat weekly or invest in specialized grooming care",
      "People expecting a carefree dog that mingles with unfamiliar dogs at public dog parks"
    ]
  },

  funFacts: [
    "In Hungarian, the plural of Komondor is 'Komondorok,' and the name is widely linked to 'Koman-dor,' meaning 'dog of the Cumans.'",
    "The oldest known written record of the breed's name appears in 1544 in Péter Kákonyi's Hungarian historical poem 'History of King Astiagis.'",
    "On Hungarian pastures, the giant ivory-white corded coat served two jobs at once: helping the dog blend seamlessly among sheep while shielding its neck and body from wolf bites.",
    "Full adult cords hold so much water that washing and thoroughly drying a mature Komondor with towels, fans, and dryers can take two to three days—and many Komondors love lying upside-down in front of a floor fan.",
    "In 2018, veterinary geneticists pinpointed a Komondor-specific splice-site variant in the CUBN gene behind inherited vitamin B12 malabsorption, allowing simple DNA screening to protect future litters."
  ],

  faq: [
    {
      question: "What is a Komondor?",
      answer:
        "The Komondor is a giant, muscular Hungarian livestock guardian dog famous for its dense, full-length ivory-white corded coat, fearless protective instincts, and calm devotion to its family and territory."
    },
    {
      question: "How tall and heavy is a Komondor?",
      answer:
        "Adult males measure at least 70 cm at the withers and weigh 50 to 60 kg, while adult females measure at least 65 cm and weigh 40 to 50 kg, with no upper height limit."
    },
    {
      question: "How long does a Komondor live?",
      answer:
        "With balanced large-breed nutrition, preventive veterinary care, and bloat awareness, a Komondor typically lives 10 to 12 years."
    },
    {
      question: "Do Komondors shed, and how do you care for the corded coat?",
      answer:
        "Once mature cords form around age two, loose undercoat hair locks inside the cords rather than shedding freely, though an adult may occasionally drop a single cord. Never brush a corded Komondor; hand-separate new root growth weekly, bathe with diluted shampoo, and allow two to three days for complete drying."
    },
    {
      question: "Can a Komondor live in an apartment?",
      answer:
        "No. Its giant size, strong territorial vigilance, and likelihood of alert barking in busy hallways make apartments unsuitable; it needs a securely fenced rural or spacious suburban property."
    },
    {
      question: "Is a Komondor good for first-time dog owners or families with young children?",
      answer:
        "Generally no. While gentle and devoted with their own household, Komondorok are independent, powerful guardians that demand experienced handling, early obedience training, and careful supervision around visiting children and strangers."
    },
    {
      question: "Are Komondors easy to train?",
      answer:
        "They are smart and capable of solid obedience when started early with upbeat, varied, reward-based training, but they were bred to think independently and quickly grow stubborn if bored or handled harshly."
    },
    {
      question: "What are the main health concerns for a Komondor?",
      answer:
        "Primary health concerns include bloat (gastric dilatation-volvulus), hip dysplasia, eye conditions such as entropion and cataracts, ear infections, anesthetic sensitivity, and an inherited CUBN-related vitamin B12 (cobalamin) malabsorption disorder preventable via DNA testing."
    }
  ],

  references: [
    "fci-komondor-official-standard",
    "fci-komondor-nomenclature",
    "akc-komondor-breed-standard",
    "akc-komondor-breed-profile",
    "rkc-komondor-breed-standard",
    "kca-about-the-komondor",
    "kca-komondor-faq",
    "pubmed-fyfe-2018-komondor-cubn-cobalamin",
    "omia-001786-9615-cobalamin-cubn",
    "wikimedia-komondor-img-0329-kuosa",
    "wikimedia-komondor-laitinen",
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
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator: "About the Breed: Notes Hungarian plural 'Komondorok'"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Hungarian Sheepdog, Mop Dog"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Komondorok confirmed by AKC; Hungarian Sheepdog and Mop Dog cross-checked with The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "FCI Classification: Group 1 Sheepdogs and Cattledogs (except Swiss Cattledogs); Section 1 Sheepdogs; Without working trial"
        },
        {
          id: "akc-komondor-breed-standard",
          role: "verified",
          locator: "AKC Working Group classification"
        },
        {
          id: "rkc-komondor-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Pastoral Group classification"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Working"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "User-facing group label follows FCI Group 1 without prohibited registry/section/working-trial phrasing; AKC and The Dog API classify in Working, and RKC in Pastoral."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator: "ORIGIN: Hungary"
        },
        {
          id: "fci-komondor-nomenclature",
          role: "verified",
          locator: "Country of origin: Hungary"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Hungary"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country of origin verified from FCI Standard No. 53 and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 53, AKC, and RKC specify Hungary as a whole without narrowing origin to a single modern province."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "GENERAL APPEARANCE, UTILIZATION, BRIEF HISTORICAL SUMMARY, BEHAVIOUR/TEMPERAMENT, COAT, COLOUR"
        },
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "About the Breed & History: Hungarian flock guardian, corded white coat, agile light-footed gait"
        },
        {
          id: "rkc-komondor-breed-standard",
          role: "verified",
          locator:
            "General appearance, characteristics, light long-striding movement"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "History (16th-century records, WWII near-extinction), temperament, agility, late maturity (3 years), livestock-guardian instincts"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Written in original prose from FCI Standard No. 53, AKC, RKC, KCA, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "GENERAL APPEARANCE, HEAD, BODY, TAIL, LIMBS, COAT (length gradient 20-27 cm croup/loin/thighs to 9-11 cm lips/lower limbs), COLOUR (ivory white), SIZE AND WEIGHT"
        },
        {
          id: "akc-komondor-breed-standard",
          role: "verified",
          locator:
            "Head, Muzzle, Tight black lips, Eyes, Ears, Tail, Feet, Corded coat, White colour, Grey skin"
        },
        {
          id: "rkc-komondor-breed-standard",
          role: "verified",
          locator:
            "Always white coat, grey skin preferred (pink permissible), dark closely fitting eye rims, U-shaped hanging ears, neck without dewlap, light long-striding gait"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Conformation, corded coat lengths, ivory-white coloration, tight black lips, and low-set tail carriage follow FCI Standard No. 53, AKC, and RKC. The Dog API's generic species-wide colour list is excluded; only ivory white is accepted."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "SIZE AND WEIGHT: HEIGHT AT WITHERS: Dogs: Minimum 70 cm. Bitches: Minimum 65 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.height.metric: Males 70-80 cm, Females 65-70 cm"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Minimum heights preserved verbatim in centimetres (70 cm males, 65 cm females; no upper limit) from FCI Standard No. 53, taking precedence over The Dog API upper bounds (80 cm males, 70 cm females). AKC separately publishes minimum 27.5 inches (males) and 25.5 inches (females)."
    },

    "physical.height.male.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Dogs: Minimum 70 cm (no upper limit specified)"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 53 nor the AKC Official Standard sets an upper height limit for males (The Dog API lists an informal 80 cm upper figure)."
    },

    "physical.height.female.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "cited",
          locator: "SIZE AND WEIGHT: Bitches: Minimum 65 cm (no upper limit specified)"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 53 nor the AKC Official Standard sets an upper height limit for females (The Dog API lists an informal 70 cm upper figure)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator: "WEIGHT: Dogs: 50 - 60 kg. Bitches: 40 - 50 kg."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.weight.metric: Males 45-59 kg, Females 36-50 kg"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published kilograms (50 to 60 kg males, 40 to 50 kg females) from FCI Standard No. 53, taking precedence over The Dog API (45-59 kg males, 36-50 kg females). AKC separately publishes 100 pounds or more (males) and 80 pounds or more (females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-12 years"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 10-12 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across AKC breed profile and The Dog API (10-12 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "Shedding Level & Coat Grooming: mature corded coat locks loose hair into cords rather than shedding freely"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "Adult Komondors do not shed in the usual sense, though they may occasionally lose an entire cord"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-komondor-breed-standard",
          role: "verified",
          locator: "Muzzle: Lips are tight and are black in color."
        },
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator: "Lips: Black, tightly fitting to mouth and jaw bones."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Tight-fitting black lips keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "BEHAVIOUR/TEMPERAMENT: Courageous flock guardian, defends silently, suspicious of strangers, rests watching area by day and alert at night, devoted to master"
        },
        {
          id: "rkc-komondor-breed-standard",
          role: "verified",
          locator:
            "Characteristics & Temperament: Excellent guard, wary of strangers, faithful and devoted, strong sharp guard dog"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "Calm and steady when normal, thrives on responsibility for charges, leaps to defend, independent thinker, wary of strangers yet accepts welcome guests, late maturity (~3 years)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.temperament: Loyal, protective, independent, courageous, calm"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "cited",
          locator:
            "Breed Traits: Independent, protective, reserved with strangers, self-willed trainability"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1-5 estimates reflecting documented livestock-guardian protectiveness, high independence, stranger reserve, and moderate daily energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "cited",
          locator:
            "Cord separation at 9-10 months, dilute shampoo bathing, early obedience before age one, avoiding dog parks"
        },
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Weekly cord separation, early training (4-8 months), paw-pad hair trimming, spot-testing flea products, floor fan drying, socialization"
        }
      ],
      verifiedOn: null,
      note:
        "Combines parent-club corded-coat maintenance and livestock-guardian handling guidance with general giant-breed care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "Exercise: Free-running in a large securely fenced yard, walks, and playing; dog parks often unsuitable"
        },
        {
          id: "kca-komondor-faq",
          role: "verified",
          locator:
            "Exercise: Adults often exercise by accompanying owners around property or 2-3 daily walks if without a fenced yard"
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
        "Editorial daily activity range (45 to 60 minutes) reflecting steady walking and yard-patrolling needs for a giant livestock guardian."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "kca-komondor-faq",
          role: "cited",
          locator:
            "Giant size, protective vigilance, and risk of excessive barking if constantly perceiving corridor threats"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that giant stature, strong territoriality, and potential noise in high-traffic buildings make apartments unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator: "Recommends a large, securely fenced yard for free movement"
        },
        {
          id: "kca-komondor-faq",
          role: "verified",
          locator: "Notes fenced yard or large run suitability"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-komondor-breed-standard",
          role: "cited",
          locator:
            "Dense, heavy protective double corded coat; Hungarian continental origin"
        },
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Cords insulate and allow air movement; Komondors enjoy moving air such as lying in front of a floor fan"
        }
      ],
      verifiedOn: null,
      note:
        "General climate guidance based on Hungarian plains origin and heavy corded double coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Bred to guard flocks independently without constant human direction"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "cited",
          locator: "Large-breed bloat awareness and balanced feeding"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-breed veterinary nutrition guidance emphasizing controlled puppy growth and bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "Standard giant-breed life-stage feeding schedule dividing adult rations into two daily meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "Health: Generally healthy; OFA hip dysplasia certification, KCA eye health certifications, and bloat (GDV) awareness."
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "External parasites under heavy coat, anesthetic sensitivity (dose to effect, never strictly by weight), and surgical management of entropion/orthopedic care."
        },
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "verified",
          locator:
            "BMC Vet Res 2018;14(1):418 (PMID 30591068): Autosomal-recessive CUBN intron 55 splice-donor variant (c.8746+1G>A) causing inherited selective cobalamin malabsorption in Komondors (allele frequencies 8.3% North America, 4.5% Hungary)."
        },
        {
          id: "omia-001786-9615-cobalamin-cubn",
          role: "verified",
          locator:
            "OMIA:001786-9615 (Variant ID 1036): CUBN-related intestinal cobalamin malabsorption in Komondor (VBO_0200779); signs begin around 6-12 weeks of age."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Combines peer-reviewed molecular genetics research and OMIA with AKC and KCA health guidance without naming registries or clubs in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "verified",
          locator:
            "Inherited selective cobalamin malabsorption (CUBN c.8746+1G>A; Imerslund-Gräsbeck syndrome)"
        },
        {
          id: "omia-001786-9615-cobalamin-cubn",
          role: "verified",
          locator:
            "OMIA:001786-9615 (Variant ID 1036): clinical onset 6-12 weeks, failure to thrive, chronic inappetence, nonregenerative anemia"
        },
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "Hip dysplasia, eye conditions, and gastric dilatation-volvulus (bloat)"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator: "External parasites hidden in dense cords and anesthetic sensitivity"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Distinguishes molecularly established CUBN cobalamin malabsorption from giant-breed orthopedic/gastric risks and conformation-linked ear/parasite precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Anesthetic dosing to effect, rigorous flea/tick skin checks beneath cords"
        },
        {
          id: "kca-komondor-faq",
          role: "cited",
          locator: "Pre-breeding hip X-rays and bloat symptom readiness"
        },
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "cited",
          locator: "Pre-breeding CUBN DNA testing recommendation"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Komondors."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "OFA hip dysplasia certification and parent-club eye health certifications"
        },
        {
          id: "kca-komondor-faq",
          role: "verified",
          locator: "Parents X-rayed and certified clear of hip dysplasia"
        },
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "verified",
          locator:
            "Conclusion: Recommends DNA testing Komondors intended for breeding for the CUBN c.8746+1G>A variant."
        },
        {
          id: "omia-001786-9615-cobalamin-cubn",
          role: "verified",
          locator:
            "Recommends genetic testing for breeding animals to avoid mating two carriers"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes KCA/AKC clinical screening guidelines and peer-reviewed/OMIA CUBN DNA test recommendations without naming clubs or registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-komondor-breed-standard",
          role: "cited",
          locator:
            "Bite: Scissors (level acceptable); three or more missing teeth is a disqualification."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-komondor-breed-standard",
          role: "cited",
          locator: "Ears: Elongated triangle, medium-set and hanging."
        },
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator: "Hanging ears restrict air circulation and need routine cleaning."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Regular skin checks beneath heavy cords for fleas, ticks, and trapped dirt."
        }
      ],
      verifiedOn: null,
      note: "General corded-coat skin inspection and thorough drying guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "kca-about-the-komondor",
          role: "cited",
          locator:
            "Independent livestock guardian instincts, high coat maintenance, strict socialization needs"
        },
        {
          id: "akc-komondor-breed-profile",
          role: "cited",
          locator: "Requires a firm, experienced hand; dog parks often unsuitable"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations based on giant size, strong territorial protection, independent temperament, and intensive cord upkeep."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator:
            "Hungarian plural 'Komondorok'; thick white cords protecting against wolves"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "Heavy corded coat camouflage, drying demands, and enjoying lying in front of a floor fan"
        },
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "verified",
          locator:
            "2018 discovery of Komondor-specific CUBN splice-site mutation for vitamin B12 malabsorption"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Verified linguistic, historical, coat-function, and veterinary genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-komondor-official-standard",
          role: "verified",
          locator:
            "Origin (Hungary), minimum height (70 cm males / 65 cm females), weight (50-60 kg males / 40-50 kg females)"
        },
        {
          id: "akc-komondor-breed-profile",
          role: "verified",
          locator: "Lifespan (10-12 years), corded coat care, bloat, hip and eye testing"
        },
        {
          id: "kca-about-the-komondor",
          role: "verified",
          locator:
            "Independent guardian temperament, anesthetic sensitivity, early training, and rural suitability"
        },
        {
          id: "pubmed-fyfe-2018-komondor-cubn-cobalamin",
          role: "verified",
          locator: "CUBN-related inherited selective cobalamin malabsorption"
        },
        {
          id: "omia-001786-9615-cobalamin-cubn",
          role: "verified",
          locator: "OMIA:001786-9615 CUBN cobalamin malabsorption in Komondor"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize FCI Standard No. 53, AKC, KCA, Fyfe et al. (2018), and OMIA without naming registries in user-facing text."
    }
  },

  updatedOn: "2026-12-02"
};
