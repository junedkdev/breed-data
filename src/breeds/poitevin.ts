import type { Breed } from "../schema/breed.types";

export const poitevin: Breed = {
  slug: "poitevin",
  name: "Poitevin",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien du Haut-Poitou",
    "Chien de Poitou",
    "Haut-Poitou",
    "Sabueso Poitevin"
  ],

  group: "Scenthounds",

  origin: {
    country: "France",
    region: "Poitou (West-central France)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Poitevin_Hound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Poitevin_Hound.jpg",
      title: "Poitevin Hound.jpg",
      description:
        "An adult tricolour Poitevin standing outdoors, highlighting its lean, athletic silhouette, slim neck, and glossy short coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 1800,
      height: 1785,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian (edited by GodeNehler), Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Poitevin_Hound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Poitevin_Hound_4.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Poitevin_Hound_4.jpg",
      title: "Poitevin Hound 4.jpg",
      description:
        "Side view of a Poitevin showing its deep brisket, straight muscular legs, inward-turning drop ears, and fine tapered tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 2032,
      height: 1660,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Poitevin_Hound_4.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A tall, swift, and tireless French pack scenthound from Poitou, originally developed for wolf hunting and renowned for combining sighthound-like lightness with multi-hour trailing stamina.",

    description:
      "The Poitevin is a distinguished large scenthound that pairs muscular strength with sleek, agile grace. Its long, narrow head slopes cleanly from a flat skull into a gently arched, tapering muzzle topped by a prominent black nose, with expressive brown eyes rimmed in black and fine, medium-length drop ears that curl lightly inward. A slender, dewlap-free neck flows into a notably deep brisket, long ribs, and a firm back built for sustained galloping across open country and brush. Supported by straight, flat-boned legs and tough, elongated 'wolf feet,' it moves with a buoyant, effortless stride. The short, glossy coat is usually tricolour with a black saddle or large black patches—and occasionally white and orange—often interspersed with wolf-coloured hairs. Bred strictly for coordinated pack hunting, this courageous, independent hound has a keen nose and a carrying bay, thriving in rural multi-dog packs rather than urban pet homes.",

    history:
      "Originating in the historic province of Poitou in west-central France, the breed dates to 1692, when Marquis François de Larrye crossed English Foxhounds with regional French hunting stock to create a fast, determined wolfhound. Long called the Chien du Haut-Poitou, the breed drew on now-vanished regional hounds—such as the Ceris and Montemboeuf, themselves linked to sixteenth-century royal white Greffier hounds. Nearly wiped out during the French Revolution and struck again by an 1842 rabies outbreak, surviving bloodlines were carefully restored by regional hunting families including the de la Besge de Montmorillon family, with measured English Foxhound infusions helping rebuild vigor after both World Wars. The name Poitevin became widely used in 1957, and the breed helped shape modern French pack hounds including the Grand Anglo-Français Tricolore and Chien Français Tricolore. Today it remains a rare working specialist maintained mainly in French hunting packs.",

    originalPurpose:
      "Pursuing wolves—and later red deer and roe deer—over long distances in mounted hunting packs across rural France.",

    currentRoles: [
      "Large-game pack scenthound in French hunting packs (deer and roe deer)",
      "Specialized scent-tracking working hound",
      "Active countryside working companion (rarely kept solely as an indoor pet)"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 62,
        max: 72
      },
      female: {
        min: 60,
        max: 70
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 35
      },
      female: {
        min: 25,
        max: 30
      }
    },

    lifespanYears: {
      min: 10,
      max: 13
    },

    coatType:
      "Short, smooth, glossy single coat lying close to the body for streamlined movement through brush and fields.",

    coatLength: "Short",

    coatColors: [
      "Tricolour with a black saddle",
      "Tricolour with large black patches",
      "White and orange (bicolour)",
      "Wolf-coloured hairs occur frequently within accepted coats (solid black-and-white coats are not accepted)"
    ],

    sheddingLevel:
      "Low to moderate; the short, glossy coat sheds lightly year-round with modest seasonal increases",

    droolingLevel:
      "Low; a tapering muzzle, close-fitting lips, and a completely dry, dewlap-free neck keep slobbering minimal",

    distinctiveFeatures: [
      "Tall, sleek, athletic scenthound frame combining power with sighthound-like lightness",
      "Shoulder height of 62 to 72 cm in males and 60 to 70 cm in females",
      "Adult weight of roughly 30 to 35 kg in males and 25 to 30 kg in females (averaging around 30 kg)",
      "Long, narrow head with a flat skull, gentle stop, prominent black nose, and slightly convex tapering muzzle",
      "Large, expressive brown eyes rimmed in black",
      "Medium-length, fine drop ears set somewhat low and turning slightly inward",
      "Long, slender neck completely free of dewlap",
      "Very deep brisket (deeper than wide) with long ribs supporting multi-hour galloping endurance",
      "Fine, smooth medium-length tail carried in a graceful curve",
      "Long, tough 'wolf feet' on straight, flat-boned, muscular limbs"
    ]
  },

  temperament: {
    traits: [
      "Bold, tireless, and single-minded when following a scent trail",
      "Deeply pack-oriented, thriving alongside other hounds and struggling with solitary living",
      "More aloof and reserved than many companion hounds, though neither aggressive nor overly shy",
      "Independent problem-solver accustomed to hunting at a distance from handlers",
      "Highly vocal on the trail, known for a resonant crying voice called 'hurleur'",
      "Intense instinctive drive to pursue deer and wild game",
      "Steady and loyal with familiar handlers who provide firm structure and regular fieldwork"
    ],

    scores: {
      affection: 3,
      withChildren: 3,
      withDogs: 5,
      withStrangers: 2,
      protectiveness: 2,
      independence: 5,
      trainability: 2,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a long-distance pack hound capable of multi-hour chases that requires extensive daily vigorous exercise and scent work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Structured scent tracking, trailing, and rural hunting work",
        "Long countryside hikes, trail running, or canicross on a secure line",
        "Free galloping inside a very large, escape-proof rural enclosure",
        "Nosework and search games that channel its keen olfactory drive"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Go over the coat once or twice weekly with a rubber grooming mitt or soft brush to remove loose hair and maintain its natural sheen.",

      bathing:
        "Bathe only occasionally when heavily muddy or soiled from fieldwork, using a mild canine shampoo.",

      notes: [
        "Check and dry the low-set, inward-turning drop ears every week—and after wet outings—to keep ear canals clean.",
        "Inspect the long 'wolf feet' and pads after rural runs for thorns, cracks, or scrapes.",
        "Keep nails trimmed if natural outdoor wear is insufficient.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; bright and skilled in pack work, yet strongly independent with a powerful scent drive that makes routine off-leash obedience difficult",

      tips: [
        "Use calm, consistent, reward-based training with scent or food motivation; harsh methods cause sensitive hounds to withdraw.",
        "In traditional fieldwork, train early to stay focused on the original quarry rather than switching onto fresh cross-trails.",
        "Use a secure harness and long line in unfenced areas, because a fresh wildlife scent can quickly override recall.",
        "Provide daily physical and scent outlets to prevent howling, restlessness, and fence-escaping."
      ],

      socialization:
        "If raised outside a working kennel, start gentle, wide-ranging socialization early with varied people, vehicles, and household sounds to balance its naturally reserved nature."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well adapted to mild temperate climates typical of west-central France",
        "Handles cool weather while running, but needs warm, dry, draft-free shelter during freezing rest",
        "Sensitive to high heat and humidity; exercise during cool early-morning or evening hours with constant shade and water"
      ],

      aloneTimeTolerance:
        "Low; bred to live and work in packs, it tolerates solitude poorly and often responds to isolation with persistent howling or escape attempts."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced diet formulated for large, high-endurance working hounds with sufficient protein and energy density.",

    feedingFrequency: {
      puppy:
        "Three measured meals a day until about six months of age on a controlled large-breed growth formula.",
      adult:
        "Two measured meals daily to sustain stamina and help reduce stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for lower activity and joint support."
    },

    guidelines:
      "Measure every meal carefully to maintain a lean, muscled frame with a clear waist. Working hounds in active hunting seasons burn far more calories than off-season dogs, so adjust portions seasonally, split food into at least two meals, and keep fresh water available continuously.",

    considerations: [
      "With a very deep chest and large build, avoid vigorous running for at least an hour before and after meals to lower bloat (GDV) risk.",
      "Feed puppies a large-breed diet with balanced calcium and calories to protect growing joints.",
      "Adjust calories promptly between hunting months and quieter periods to avoid excess weight.",
      "Switch diets gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie needs differ sharply between pack-working hounds and companion dogs; consult a veterinarian for tailored portions."
  },

  health: {
    overview:
      "A hardy, functional working hound with a typical lifespan of about 10 to 13 years. Because the global population is small and centered in French working packs, formal breed-wide epidemiological surveys and mandatory genetic test panels are not established. Health care focuses on precautions typical of large, deep-chested, drop-eared running hounds: bloat prevention, joint protection, ear hygiene, and prompt checks for field injuries.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — a general life-threatening risk associated with large, very deep-chested breeds rather than a documented breed-specific mutation",
      "Hip and elbow dysplasia — general developmental joint precautions monitored across large, athletic breeds",
      "Otitis externa (ear infections) — a conformational risk tied to low-set, inward-turning drop ears that trap moisture and field debris",
      "Field and brush injuries — cuts, thorn punctures, pad abrasions, and muscle sprains from fast running over rough terrain"
    ],

    preventiveCare: [
      "Split daily food into two meals and enforce calm rest before and after eating to help reduce bloat risk.",
      "Inspect paws, legs, coat, and ears after every woodland outing to catch ticks, thorns, or cuts early.",
      "Keep the hound lean and well-conditioned to reduce stress on hips, elbows, and hocks.",
      "Maintain year-round flea, tick, heartworm, and internal parasite prevention, especially in rural hunting country.",
      "Keep up with annual veterinary wellness visits and core vaccinations."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip evaluation as a general large-breed orthopedic precaution",
      "Pre-breeding radiographic elbow evaluation as a general large-breed precaution",
      "Routine veterinary cardiac and eye checks during annual wellness exams"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary oral exams.",

    earCare:
      "Inspect the low-set, inward-turning drop ears weekly for moisture, wax, odor, or redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Run hands over the short, glossy coat after every outdoor outing to spot ticks, burrs, or brush scrapes early."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Pack hunters and rural sportsmen operating across wide countryside terrain",
      "Experienced hound handlers comfortable with independent scent-driven pack breeds",
      "Multi-dog countryside homes with expansive, escape-proof fencing and vigorous daily exercise",
      "Active owners wanting a low-grooming, high-endurance tracking athlete"
    ],

    notIdealFor: [
      "Apartments, city homes, or small suburban yards",
      "First-time dog owners or anyone expecting effortless off-leash obedience",
      "Solitary pet homes where the dog is left alone during long workdays",
      "Households with free-roaming small pets or livestock"
    ]
  },

  funFacts: [
    "Its sleek silhouette and fast galloping stride earned it the traditional nickname 'the Greyhound among the French hounds.'",
    "For centuries before the name Poitevin became widespread in 1957, it was known as the Chien du Haut-Poitou after the Poitou province, named for the ancient Gallic Pictones tribe.",
    "Marquis François de Larrye founded the breed in 1692 to pursue wolves, and historical hunting logs describe Poitevin packs staying on a trail for up to seven hours.",
    "Its distinctive, multi-pitched trailing bay is traditionally known in French hunting lore as 'hurleur.'",
    "After surviving near-extinction during the French Revolution, an 1842 rabies outbreak, and both World Wars, the Poitevin became a key ancestor of the Grand Anglo-Français Tricolore and Chien Français Tricolore."
  ],

  faq: [
    {
      question: "What is a Poitevin?",
      answer:
        "The Poitevin is a tall, swift, slender French pack scenthound founded in the Poitou region in 1692 to pursue wolves and later prized for hunting deer in large packs."
    },
    {
      question: "How tall and heavy does a Poitevin get?",
      answer:
        "Males stand 62 to 72 cm at the shoulder and weigh roughly 30 to 35 kg, while females stand 60 to 70 cm and weigh about 25 to 30 kg (averaging around 30 kg)."
    },
    {
      question: "How long does a Poitevin live?",
      answer:
        "Typical lifespan is around 10 to 13 years when supported by lean weight management, parasite control, and routine veterinary care."
    },
    {
      question: "Can a Poitevin live in an apartment or city?",
      answer:
        "No. It is a large, vocal, high-stamina pack hound that does poorly in city flats or solitary indoor settings and needs countryside space and canine company."
    },
    {
      question: "Is the Poitevin suited to a typical family home?",
      answer:
        "Usually not. While not aggressive, it is more reserved than many hounds, strongly pack-dependent, and requires far more exercise and scent work than most suburban households can offer."
    },
    {
      question: "How much grooming does a Poitevin require?",
      answer:
        "Very little coat work—a weekly pass with a rubber grooming mitt keeps the short, glossy coat neat, while regular ear and paw checks after outdoor runs are the main priorities."
    },
    {
      question: "Are Poitevins easy to train?",
      answer:
        "No. They are independent pack hounds bred to follow a scent line over long distances on their own, making reliable off-leash recall around wildlife very challenging."
    },
    {
      question: "What health precautions matter most for a Poitevin?",
      answer:
        "Because no breed-specific genetic disease panel is established, care focuses on large, deep-chested hound precautions: dividing meals to lower bloat risk, protecting joints, keeping drop ears dry, and checking for field injuries."
    }
  ],

  references: [
    "fci-poitevin-official-standard",
    "fci-poitevin-nomenclature",
    "scc-poitevin-profile",
    "venerie-poitevin-standard",
    "club-du-chien-d-ordre-poitevin",
    "ria-horter-poitevin-monograph",
    "wikimedia-poitevin-hound-canarian",
    "wikimedia-poitevin-hound-4-canarian",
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
      reliability: "reliable_source",
      sources: [
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "Title and History (p. 226): Chien du Haut-Poitou, name Poitevin generally accepted since 1957"
        },
        {
          id: "fci-poitevin-nomenclature",
          role: "verified",
          locator: "Multilingual nomenclature listing: POITEVIN, SABUESO POITEVIN"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Chien de Poitou)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Nomenclature No. 24, Ria Hörter's monograph, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scent Hounds and related breeds. Section 1.1 Large size Hounds. With working trial."
        },
        {
          id: "fci-poitevin-nomenclature",
          role: "verified",
          locator: "Group 6 Section 1.1 Large-sized Hounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Hound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clean Scenthounds label without prohibited group or section numbers."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "ORIGIN: France (official language FR)"
        },
        {
          id: "fci-poitevin-nomenclature",
          role: "verified",
          locator: "Country of origin: France; definitive acceptance 1963-09-30"
        },
        {
          id: "venerie-poitevin-standard",
          role: "verified",
          locator: "ORIGINE: France"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "origin.region": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Historique: wolf hunters of Poitou (chasseurs de loups du Poitou)"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "History (p. 226): historical province of Poitou on the western coast of France"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (Poitou region, France)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Confirmed across SCC, Ria Hörter's monograph, and The Dog API."
    },

    overview: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "UTILIZATION, GENERAL APPEARANCE, HEAD, BODY, GAIT/MOVEMENT, COAT"
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Description générale, Historique (Ceris, Montemboeuf, royal Greffiers), Comportement"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "History (pp. 226-229): 1692 Marquis François de Larrye, 1842 rabies outbreak, post-WWII Foxhound outcrosses"
        },
        {
          id: "club-du-chien-d-ordre-poitevin",
          role: "verified",
          locator: "Official French parent club portal listing Le Poitevin"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Synthesized in original prose from FCI Standard No. 24, SCC, Société de Vènerie, and breed history."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, HEAD, EYES, EARS, NECK, BODY, TAIL, LIMBS, GAIT/MOVEMENT, COAT, SIZE, DISQUALIFYING FAULTS"
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Description générale: brown eyes ringed in black (grands yeux bruns cerclés de noir), short glossy coat, average weight ~30 kg"
        },
        {
          id: "venerie-poitevin-standard",
          role: "verified",
          locator: "Authentic French FCI No. 24 text (17.11.1978): black-and-white coat and dewlap faults"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide list filtered strictly to FCI-accepted tricolour and white-and-orange)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Follows the authentic French eye requirement (brown eyes ringed in black, per SCC/French FCI 24) rather than the English FCI translation error that printed 'round'."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "SIZE: Dogs 62 to 72 cm, bitches 60 to 70 cm."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric (males 62-72 cm, females 60-70 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Standard No. 24 and The Dog API agree exactly on 62-72 cm (males) and 60-70 cm (females)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (males 30-35 kg, females 25-30 kg)"
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Description générale: poids moyen de 30 kg (~30 kg average)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FCI Standard No. 24 omits weight; populated in kg from The Dog API (30-35 kg males, 25-30 kg females) and corroborated by SCC's ~30 kg average."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (10-13 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Populated from The Dog API because FCI Standard No. 24 and SCC do not publish a breed lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "COAT: Hair: Short and glossy."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate from short, glossy single coat."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "Tapering muzzle, upper lip covering lower, slim dewlap-free neck."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate from dry muzzle and neck structure."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: Aggressive or overly shy; UTILIZATION: Hound"
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Comportement & Vivre en ville: tireless hunting drive, pack preference, poor tolerance of solitude"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "pp. 226-229: somewhat reserved, 'hurleur' crying voice, pack-dependent, 7-hour chases"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament (intelligent, courageous, independent, gentle, devoted)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "ria-horter-poitevin-monograph",
          role: "cited",
          locator: "Working pack-hound temperament, reserve, vocalization, and independence"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 estimates for a specialized large pack scenthound."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "cited",
          locator: "Comportement, Vivre en ville, Alimentation"
        }
      ],
      verifiedOn: null,
      note: "Practical care guidance for a large, short-coated working pack scenthound."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "GAIT/MOVEMENT: Free mover; gallops easily, bounding lightly and passing well through undergrowth."
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Description générale & Comportement: deep chest for multi-hour galloping; long walks needed when not hunting"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "p. 228: chases lasting up to 7 hours"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "ria-horter-poitevin-monograph",
          role: "cited",
          locator: "High-endurance pack hound working output"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily exercise estimate of 90-120 minutes."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Vivre en ville: Ce n'est pas un citadin ; le Poitevin ne peut s'épanouir en appartement"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "p. 228: not suitable as a city dog; needs pack environment"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Vivre en ville: Il est heureux à la campagne et aime tout particulièrement vivre en meute."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "COAT: Short and glossy; ORIGIN: France"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance for a short-coated western French hound."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Vivre en ville: supporte mal la solitude"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "p. 228: leaving him alone is often a problem; pack hound needing group company"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "cited",
          locator: "Alimentation & Santé: tolerates complete commercial diets well"
        }
      ],
      verifiedOn: null,
      note: "General nutrition principles for large, deep-chested working hounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General life-stage feeding schedule supporting bloat prevention."
    },

    "health.overview": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "Deep brisket, large height (60-72 cm), low-set drop ears"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span (10-13 years)"
        }
      ],
      verifiedOn: null,
      note: "No breed-specific genetic health survey or mandatory DNA panel is established; guidance reflects general large deep-chested hound care."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General conformational and field-work precautions rather than documented breed-specific hereditary prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General preventive veterinary care for large working scenthounds."
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General large-breed orthopedic and wellness screening precautions."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "venerie-poitevin-standard",
          role: "cited",
          locator: "Normal jaw preferred over slightly overshot bite"
        }
      ],
      verifiedOn: null,
      note: "General home and veterinary dental care."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "EARS: Fine leather, set on a little low, medium length and slightly turned inwards."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear care."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "cited",
          locator: "COAT: Short and glossy; GAIT: passing well through undergrowth"
        }
      ],
      verifiedOn: null,
      note: "General fieldwork skin and coat checks."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-poitevin-profile",
          role: "cited",
          locator: "Rural pack specialization and unsuitability for city or solitary living"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability judgements based on pack dependence and high endurance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "pp. 226-229: Greyhound nickname, 1957 name adoption, Pictones etymology, hurleur voice, 7-hour chases, post-war revival"
        },
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "Wolf-foot structure and wolf-coloured hair"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified heritage and working facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-poitevin-official-standard",
          role: "verified",
          locator: "Origin (France), height (62-72 cm / 60-70 cm), short glossy coat"
        },
        {
          id: "scc-poitevin-profile",
          role: "verified",
          locator: "Average weight (~30 kg), unsuitability for apartments/solitude, rural pack needs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (30-35 kg / 25-30 kg) and lifespan (10-13 years)"
        },
        {
          id: "ria-horter-poitevin-monograph",
          role: "verified",
          locator: "1692 Poitou origins and pack working specialization"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A combining FCI, SCC, Ria Hörter's monograph, and The Dog API."
    }
  },

  updatedOn: "2026-12-02"
};
