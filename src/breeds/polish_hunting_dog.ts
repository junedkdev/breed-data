import type { Breed } from "../schema/breed.types";

export const polish_hunting_dog: Breed = {
  slug: "polish-hunting-dog",
  name: "Polish Hunting Dog",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Gończy Polski",
    "Gonczy Polski",
    "Polish Scenthound",
    "Chien Courant Polonais"
  ],

  group: "Scenthounds",

  origin: {
    country: "Poland",
    region: "Southern Poland (Podkarpacie / mountainous regions)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Go%C5%84czy_Polski.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Go%C5%84czy_Polski.jpg",
      title: "Gończy Polski.jpg",
      description:
        "An adult black-and-tan Polish Hunting Dog standing outdoors, highlighting its compact athletic outline, sleek close-lying coat, and low-set triangular drop ears.",
      creator: "Huntingdog association",
      uploader: "Huntingdog association",
      capturedOn: "2020-02-14",
      uploadedOn: "2024-10-04",
      width: 801,
      height: 641,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Huntingdog association, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Go%C5%84czy_Polski.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Gonzcy_Polski_Polish_Hunting_Dog.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Gonzcy_Polski_Polish_Hunting_Dog.JPG",
      title: "Gonzcy Polski Polish Hunting Dog.JPG",
      description:
        "Side view of a red male Polish Hunting Dog showing its lean, muscular legs, deep chest, and sabre-like tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2013-12-13",
      uploadedOn: "2014-05-11",
      width: 566,
      height: 396,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Gonzcy_Polski_Polish_Hunting_Dog.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A lithe, brave, and agile medium-sized scenthound from southern Poland, valued for mountain stamina, a musical hunting bay, and steady, protective devotion to its family.",

    description:
      "The Polish Hunting Dog is a compact, athletic, slightly rectangular scenthound whose clean bone and taut muscles are built for steep, wooded mountain country. Its noble head pairs equal skull and muzzle lengths with a gentle stop, kind oblique eyes with tight eyelids, and light, low-set triangular drop ears tipped smoothly and covered in soft hair. A muscular, dewlap-free neck flows into a level topline, a deep chest reaching the elbow, and straight limbs that drive an effortless, long-reaching trot. Its harsh, close-fitting outer coat is backed by an abundant undercoat that thickens in winter, appearing in vivid black-and-tan, brown-and-tan, or red shades. Bold and tenacious on a trail, it hunts with a melodious, multi-toned bay. Indoors, this hound is calm, affectionate, and notably responsive to training for a scenthound—deeply loyal to its household yet naturally watchful and reserved with strangers.",

    history:
      "Hunting with scenthounds appears in Polish writings as early as the thirteenth century, when dense forests held abundant big game. Estate records from 1764 already mention the name 'gończy polski,' and nineteenth-century Polish hunting authors such as Wiktor Kozłowski (1821) and Jan Szyttler (1839) clearly separated the lighter, faster, more biddable gończy from the heavier Polish Hound (Ogar Polski). After World War I, the lighter hound remained essential in eastern Poland and across the rugged mountains of the south. In the Podkarpacie region, Polish cynologist Colonel Józef Pawłusiewicz (1903–1979) hunted with these mountain dogs, organized their breeding recovery, and wrote the first formal breed description. Following provisional international approval in 2006, the breed achieved definitive international recognition in November 2017. Today it remains a respected boar and deer tracker across Central Europe as well as an attentive companion for active households.",

    originalPurpose:
      "Tracking and hunting wild boar and deer—and occasionally fox and hare—across the steep, forested mountains of southern Poland.",

    currentRoles: [
      "Working wild-boar and deer hunting hound",
      "Blood-tracking and scent-trailing partner",
      "Watchful home and property guardian",
      "Active outdoor and canine-sports companion"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 55,
        max: 59
      },
      female: {
        min: 50,
        max: 55
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 25,
        max: 30
      },
      female: {
        min: 20,
        max: 25
      }
    },

    lifespanYears: {
      min: 10,
      max: 13
    },

    coatType:
      "Harsh, close-lying body coat backed by an abundant seasonal undercoat (heavier in winter, lighter in summer), with short, smooth, soft hair on the head and ears.",

    coatLength: "Short",

    coatColors: [
      "Black and tan (intense reddish-brown tan clearly set off over the eyes, muzzle, front neck, forechest, lower limbs, inner/back thighs, around the anus, and under the tail)",
      "Brown (chocolate) and tan",
      "Red (with black, brown, or flesh-coloured nose; fawn-red may show a light black overlay)",
      "Small white markings on the toes and chest are permitted"
    ],

    sheddingLevel:
      "Moderate; the harsh outer coat sheds lightly year-round, with heavier seasonal shedding from the dense undercoat in spring and autumn",

    droolingLevel:
      "Low; non-hanging lips overlap the lower jaw cleanly and the neck is free of dewlap",

    distinctiveFeatures: [
      "Lithe, compact rectangular proportions with a height-to-length ratio of 9:10",
      "Shoulder height of 55 to 59 cm in males and 50 to 55 cm in females",
      "Adult weight of roughly 25 to 30 kg for males and 20 to 25 kg for females",
      "Elbow-to-ground distance equals half the height at the withers",
      "Noble head with equal skull and muzzle lengths, a mildly convex skull, and a gentle stop",
      "Strong white teeth in an even arch with a complete scissor bite",
      "Medium-sized, oblique eyes with tight eyelids and a kind expression (dark in black-and-tan dogs; slightly lighter allowed in brown and red coats)",
      "Low-set, light, triangular drop ears with rounded tips and silky hair",
      "Deep chest reaching the elbow and muscular hind legs with short rear pasterns free of dewclaws",
      "Medium-thick tail reaching the hock, carried sabre-like at rest and slightly above the topline in motion"
    ]
  },

  temperament: {
    traits: [
      "Steady, gentle, and deeply loyal to its household",
      "Courageous and determined when facing tough game like wild boar",
      "Intelligent and unusually trainable compared with many scenthounds",
      "Non-aggressive yet naturally cautious and reserved around strangers",
      "Alert and protective, serving as an effective home guardian",
      "Musical, multi-toned hunting voice, typically higher pitched in females",
      "Driven and energetic outdoors with a powerful scent-tracking instinct"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 4,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; an agile mountain hunting hound that needs brisk daily exercise and scent-based mental work to settle calmly indoors",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Daily trail runs, woodland hikes, or canicross outings",
        "Mantrailing, scent tracking, and hunting trials",
        "Supervised free running in a spacious, securely fenced area",
        "Nosework puzzles and obedience games"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Brush weekly with a rubber grooming mitt or firm bristle brush, stepping up sessions during spring and autumn undercoat sheds.",

      bathing:
        "Bathe only when muddy or noticeably soiled from fieldwork using a gentle canine shampoo.",

      notes: [
        "Check and dry the low-set drop ears weekly—and after wet woodland walks—to prevent trapped moisture or grass seeds.",
        "Inspect paws, toes, and coat for ticks, thorns, or scrapes after forest outings.",
        "Trim nails every two to three weeks if natural wear is not enough.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright and willing to work with its owner, yet driven by a powerful scent instinct that requires patient, steady recall work",

      tips: [
        "Use positive, reward-based training with food and scent games; harsh handling erodes trust in this gentle-natured breed.",
        "Practice recall and impulse control early on a long training line before allowing freedom near wildlife.",
        "Channel tracking and guarding instincts into structured activities such as mantrailing, rally, or obedience.",
        "Avoid off-leash walks near unfenced roads or game-rich woods unless recall is thoroughly proofed."
      ],

      socialization:
        "Calm, positive early exposure to unfamiliar guests, friendly dogs, and town environments keeps natural stranger caution balanced and confident."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to cool and temperate climates thanks to its harsh outer coat and abundant winter undercoat",
        "Handles four-season weather comfortably",
        "In hot summers, shift strenuous running to cool morning or evening hours with constant shade and water"
      ],

      aloneTimeTolerance:
        "Moderate; settles peacefully indoors once well exercised, though it dislikes being left isolated in a yard without daily family engagement."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for active medium-sized working breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals a day until about six months of age to support steady bone and muscle growth.",
      adult:
        "Two measured meals daily for sustained field energy and steady digestion.",
      senior:
        "Two portion-controlled meals daily adjusted for lower activity and joint support."
    },

    guidelines:
      "Measure every meal consistently to keep the hound lean, sinewy, and agile. Dogs working hard during autumn and winter hunting seasons need more calories and protein than household companions. Always keep cool, fresh water available.",

    considerations: [
      "Keep body weight trim so extra pounds do not dull stamina or stress joints on steep ground.",
      "Avoid vigorous sprinting right before or after meals as a general deep-chested hound precaution.",
      "Count training treats within the daily calorie budget.",
      "Change diet formulas gradually over five to seven days."
    ],

    note:
      "Daily calorie needs differ considerably between active hunting hounds and companion dogs; consult a veterinarian for tailored portions."
  },

  health: {
    overview:
      "A generally hardy working hound with a typical lifespan of around 10 to 13 years. A peer-reviewed veterinary ophthalmology study of 193 Polish Hunting Dogs documented retinal lesions (8.3%), cataracts (2.6%), iris coloboma (1.6%), and Progressive Retinal Atrophy (PRA, 1.6%), along with isolated cases of Sudden Acquired Retinal Degeneration Syndrome (SARDS), ocular dermoid, retinal dysplasia, distichiasis, and entropion—prompting researchers to advise periodic specialist eye exams. General medium-to-large active hound precautions—hip and elbow screening, drop-ear care, and field-injury checks—also apply.",

    commonConditions: [
      "Retinal lesions and Progressive Retinal Atrophy (PRA) — retinal changes (8.3%) and PRA (1.6%) documented in a peer-reviewed ophthalmic study of 193 Polish Hunting Dogs, supporting periodic specialist eye checks",
      "Cataracts and congenital eye anomalies — cataracts (2.6%), iris coloboma (1.6%), and isolated reports of ocular dermoid, retinal dysplasia, distichiasis, entropion, and SARDS in screened Polish Hunting Dogs",
      "Hip and elbow dysplasia — general developmental joint precautions for active medium-to-large working hounds",
      "Otitis externa (ear infections) — conformational risk tied to low-set drop ears holding moisture and woodland debris",
      "Fieldwork injuries — cuts, thorn punctures, pad abrasions, or boar-hunting trauma during rugged forest work"
    ],

    preventiveCare: [
      "Schedule periodic eye exams with a veterinary ophthalmologist, especially for breeding dogs and adults.",
      "Ask breeders for current specialist eye certificates and pre-breeding hip and elbow evaluations.",
      "Keep weight lean and muscular to protect joints during steep-terrain running.",
      "Check and dry the low-set drop ears after every wet forest walk.",
      "Maintain strict year-round tick, flea, heartworm, and internal parasite prevention alongside annual veterinary wellness visits."
    ],

    recommendedScreenings: [
      "Periodic eye examination by a veterinary ophthalmologist (directly supported by peer-reviewed breed ophthalmic research)",
      "Pre-breeding radiographic hip evaluation as a general working-hound precaution",
      "Pre-breeding radiographic elbow evaluation as a general working-hound precaution"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary oral checks to protect the strong scissor bite.",

    earCare:
      "Inspect the low-set, silky-haired drop ears weekly for moisture, wax, ticks, or redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Check through the harsh coat and dense undercoat after every forest outing for ticks, burrs, thorns, or minor scrapes."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Hunters, trackers, and hikers looking for a brave, agile scent-trailing companion",
      "Active rural or suburban families with a securely fenced yard who enjoy daily running, hiking, or nosework",
      "Owners wanting a gentle, loyal family dog that also acts as a watchful home guardian",
      "Handlers who appreciate a low-maintenance short double coat and enjoy positive training"
    ],

    notIdealFor: [
      "Apartments or dense city homes without daily vigorous outdoor outlets or tolerance for a carrying hound voice",
      "Sedentary households wanting a low-energy indoor pet",
      "First-time dog owners unprepared for strong wildlife-chasing and scent-tracking drives",
      "Owners expecting an overly outgoing greeter with every unfamiliar stranger"
    ]
  },

  funFacts: [
    "Nineteenth-century Polish hunting authors Wiktor Kozłowski (1821) and Jan Szyttler (1839) already distinguished the lighter, faster gończy from the heavier Polish Hound (Ogar Polski).",
    "While trailing game, it uses a melodic, multi-toned hunting cry, with females typically singing at a noticeably higher pitch than males.",
    "Polish cynologist Colonel Józef Pawłusiewicz (1903–1979) spearheaded the breed's modern recovery in the Podkarpacie mountains and wrote its first formal breed description.",
    "Its athletic geometry is tailored for steep forests: body proportions form a 9:10 rectangle, and elbow-to-ground height equals exactly half its shoulder height.",
    "After provisional international approval in 2006, it gained definitive international recognition in November 2017 as Poland's fifth internationally recognized native breed."
  ],

  faq: [
    {
      question: "What is a Polish Hunting Dog?",
      answer:
        "Known natively as the Gończy Polski, it is an agile, courageous medium-sized scenthound from southern Poland bred to track wild boar and deer in mountain forests and valued at home as a steady, protective companion."
    },
    {
      question: "How tall and heavy does a Polish Hunting Dog get?",
      answer:
        "Males stand 55 to 59 cm at the shoulder and weigh roughly 25 to 30 kg, while females stand 50 to 55 cm and weigh about 20 to 25 kg."
    },
    {
      question: "How does the Polish Hunting Dog differ from the Polish Hound?",
      answer:
        "The Polish Hunting Dog (Gończy Polski) is slightly smaller, lighter-boned, faster, and more nimble in steep mountain terrain than the heavier, deeper-voiced Polish Hound (Ogar Polski)."
    },
    {
      question: "How long does a Polish Hunting Dog live?",
      answer:
        "Typical lifespan is around 10 to 13 years when supported by lean weight, parasite control, and routine veterinary care."
    },
    {
      question: "Are Polish Hunting Dogs good family companions?",
      answer:
        "Yes, for active households. They are calm, gentle, and deeply loyal to their families and patient with respectful children, while remaining naturally guarded around strangers."
    },
    {
      question: "Can a Polish Hunting Dog live in an apartment?",
      answer:
        "Generally no. High outdoor energy, strong scent drive, and a carrying hunting voice fit much better in a rural or suburban home with a securely fenced yard."
    },
    {
      question: "How easy are Polish Hunting Dogs to train?",
      answer:
        "They are smart and more responsive to gentle, reward-based training than many traditional scenthounds, though strong wildlife scent drive still requires careful recall practice."
    },
    {
      question: "What health concerns should Polish Hunting Dog owners know about?",
      answer:
        "A veterinary eye study of 193 Polish Hunting Dogs found retinal lesions, cataracts, iris coloboma, and Progressive Retinal Atrophy (PRA), so periodic specialist eye exams are strongly advised alongside general joint and drop-ear care."
    }
  ],

  references: [
    "fci-polish-hunting-dog-official-standard",
    "fci-polish-hunting-dog-nomenclature",
    "zkwp-polish-hunting-dog-commentary",
    "polish-hunting-dog-ocular-abnormalities-study-2021",
    "wikimedia-gonczy-polski-huntingdog-association",
    "wikimedia-gonzcy-polski-canarian",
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
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "Standard heading: GOŃCZY POLSKI (Polish Hunting Dog)"
        },
        {
          id: "fci-polish-hunting-dog-nomenclature",
          role: "verified",
          locator: "Official multilingual names: GONCZY POLSKI, POLISH HUNTING DOG, CHIEN COURANT POLONAIS"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Gończy Polski, Polish Hunting Dog, Polish Scenthound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Standard No. 354, FCI Nomenclature No. 354, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scent hounds and related breeds. Section 1.2 Medium sized hounds. With working trial."
        },
        {
          id: "fci-polish-hunting-dog-nomenclature",
          role: "verified",
          locator: "Group 6, Section 1.2 Medium-sized Hounds, with working trial"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Hound)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clean Scenthounds label without prohibited section numbers or working-trial jargon."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "ORIGIN: Poland; UTILIZATION & BRIEF HISTORICAL SUMMARY: mountainous region of Southern Poland, Podkarpacie region"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (Poland)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (Poland) and regional origin (Southern Poland / Podkarpacie) verified from FCI Standard No. 354."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "UTILIZATION, BRIEF HISTORICAL SUMMARY (13th-century references, Józef Pawłusiewicz 1903-1979), GENERAL APPEARANCE, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "zkwp-polish-hunting-dog-commentary",
          role: "verified",
          locator: "Historical records: 1764 Kleck estate manuscript, Wiktor Kozłowski (1821), Jan Szyttler (1839)"
        },
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "cited",
          locator: "Introduction: provisional FCI approval in 2006 (Poznań Euro Dog Show)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Synthesized in fresh original prose from FCI Standard No. 354, ZKwP commentary, and peer-reviewed literature."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (9:10, elbow-to-ground = 1/2 height), HEAD, EYES, EARS, NECK, BODY, TAIL, LIMBS (rear pasterns without dewclaws), GAIT, COAT, COLOUR (exact tan marking positions), SIZE"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide list filtered strictly to FCI-accepted black-and-tan, brown-and-tan, and red)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Conformation, exact tan marking placements, dewclaw-free rear pasterns, and harsh double coat follow FCI Standard No. 354."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males 55-59 cm; Females 50-55 cm."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric (males 55-59 cm, females 50-55 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Standard No. 354 and The Dog API agree verbatim on 55-59 cm (males) and 50-55 cm (females)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (males 25-30 kg, females 20-25 kg)"
        },
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "SIZE section specifies withers height only and omits weight"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Populated in kg from The Dog API (25-30 kg males, 20-25 kg females) because FCI Standard No. 354 omits weight."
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
      note: "Populated from The Dog API because FCI Standard No. 354 does not publish a breed lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "COAT: Harsh close-lying outer coat with abundant seasonal undercoat."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from harsh double coat with seasonal undercoat."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Lips neither hanging nor tight, well overlapping lower jaw; no dewlap."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from lip and neck conformation."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Stable and gentle, courageous, intelligent and easy to educate, wary toward strangers, excellent guardian, melodic hunting voice."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament (intelligent, courageous, loyal, alert, confident)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT and UTILIZATION sections"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 scores reflecting mountain hunting drive, guardian wariness, trainability, and vocal trailing."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Mountain hunting utility and harsh seasonal double coat"
        }
      ],
      verifiedOn: null,
      note: "Practical care guidance for an agile mountain scenthound."
    },

    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE & UTILIZATION: Great aptitude for mobility and working in mountainous regions."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Mountain hunting endurance and mobility"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily exercise estimate of 60-90 minutes."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "High outdoor mountain hunting mobility and vocal hunting cry"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment that high outdoor working drive and voice make apartment living generally unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Active working hound and guardian utilization"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Abundant winter undercoat; Southern Poland mountain origin"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Polish mountain origin and seasonal double coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General behavioural guidance for active, family-bonded working scenthounds."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General nutrition principles for medium-sized active working scenthounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "verified",
          locator: "193 Polish Hunting Dogs (PMC8570502): retinal lesions (8.3%), cataract (2.6%), iris coloboma (1.6%), PRA (1.6%), SARDS (1 dog), ocular dermoid (0.5%), retinal dysplasia, distichiasis, entropion"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span (10-13 years)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Grounded in peer-reviewed veterinary ophthalmology data (PMC8570502) plus general working-hound precautions."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "verified",
          locator: "Screened cohort of 193 Polish Hunting Dogs documenting retinal lesions, cataracts, iris coloboma, PRA, and isolated ocular defects"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Distinguishes peer-reviewed ophthalmic cohort findings from general working-hound joint, ear, and fieldwork precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "cited",
          locator: "Recommends periodic ophthalmological examinations for hereditary eye diseases"
        }
      ],
      verifiedOn: null,
      note: "Preventive veterinary care incorporating breed ophthalmic screening advice."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "verified",
          locator: "Conclusion: Polish Hunting Dogs should undergo periodic ophthalmological examination for hereditary eye diseases."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Periodic specialist eye screening is directly supported by peer-reviewed breed research; hip and elbow radiographs are general working-hound precautions."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Strong white teeth, scissor bite"
        }
      ],
      verifiedOn: null,
      note: "General canine dental hygiene."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Low-set, light, triangular drop ears with rounded tips"
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Harsh close-lying coat with seasonal undercoat"
        }
      ],
      verifiedOn: null,
      note: "General woodland skin and tick checks."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "cited",
          locator: "Gentle family stability, stranger wariness, guardian traits, and high mountain hunting drive"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability judgements."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "Józef Pawłusiewicz (1903-1979), 9:10 build, elbow-to-ground ratio, higher-pitched female voice, 2017 definitive recognition"
        },
        {
          id: "zkwp-polish-hunting-dog-commentary",
          role: "verified",
          locator: "Wiktor Kozłowski (1821) and Jan Szyttler (1839) distinguishing ogar and gończy"
        },
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "cited",
          locator: "Provisional FCI recognition in 2006"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified historical, anatomical, and working facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-polish-hunting-dog-official-standard",
          role: "verified",
          locator: "Origin (Southern Poland), height (55-59 cm / 50-55 cm), temperament, trainability"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (25-30 kg / 20-25 kg) and lifespan (10-13 years)"
        },
        {
          id: "zkwp-polish-hunting-dog-commentary",
          role: "verified",
          locator: "Distinction between Gończy Polski and Ogar Polski"
        },
        {
          id: "polish-hunting-dog-ocular-abnormalities-study-2021",
          role: "verified",
          locator: "Ophthalmic study findings (retinal lesions, cataracts, iris coloboma, PRA) and periodic eye exam recommendation"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A combining FCI Standard No. 354, ZKwP commentary, PMC8570502 ophthalmic research, and The Dog API."
    }
  },

  updatedOn: "2026-12-02"
};
