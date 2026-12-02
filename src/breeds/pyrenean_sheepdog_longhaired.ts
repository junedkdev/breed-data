import type { Breed } from "../schema/breed.types";

export const pyrenean_sheepdog_longhaired: Breed = {
  slug: "pyrenean-sheepdog-longhaired",
  name: "Pyrenean Sheepdog (Long-Haired)",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien de Berger des Pyrénées à poil long",
    "Berger des Pyrénées",
    "Pyrenean Shepherd (Rough-Faced)",
    "Pyrenean Shepherd",
    "Labrit",
    "Petit Berger"
  ],

  group: "Herding",

  origin: {
    country: "France",
    region: "Pyrenees Mountains"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Berger_des_Pyr%C3%A9n%C3%A9es.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Berger_des_Pyr%C3%A9n%C3%A9es.jpg",
      title: "Berger des Pyrénées.jpg",
      description:
        "An adult long-haired Pyrenean Sheepdog outdoors, showing its dense wavy coat, alert triangular face, and backward-swept cheek hair.",
      creator: "Caronna",
      uploader: "Caronna",
      capturedOn: "2005-01-28",
      uploadedOn: "2005-02-14",
      width: 1809,
      height: 1707,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Caronna, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Berger_des_Pyr%C3%A9n%C3%A9es.jpg. License: https://creativecommons.org/licenses/by/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Berger_des_Pyr%C3%A9n%C3%A9es_%C3%A0_poil_long_1_-_Helsinki_6_Dec_2015.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Berger_des_Pyr%C3%A9n%C3%A9es_%C3%A0_poil_long_1_-_Helsinki_6_Dec_2015.JPG",
      title: "Berger des Pyrénées à poil long 1 - Helsinki 6 Dec 2015.JPG",
      description:
        "Side profile of a long-haired Pyrenean Sheepdog standing alert, displaying its lean rectangular outline, fringed legs, and clear dark eyes.",
      creator: "Yulia Petrova (Томасина)",
      uploader: "Томасина",
      capturedOn: "2015-12-06",
      uploadedOn: "2015-12-18",
      width: 1600,
      height: 1200,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Yulia Petrova (Томасина), Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Berger_des_Pyr%C3%A9n%C3%A9es_%C3%A0_poil_long_1_-_Helsinki_6_Dec_2015.JPG. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A small, lean, and intensely energetic French mountain herder from the Pyrenees, recognized by its windswept facial coat, effortless ground-skimming trot, and devoted, quick-witted temperament.",

    description:
      "The Long-Haired Pyrenean Sheepdog packs exceptional endurance, agility, and alertness into a light-boned, slightly rectangular frame. Its triangular head—reminiscent of a little bear—has a nearly flat skull, a muzzle shorter than the skull in a two-to-three ratio, and dark, expressive almond eyes rimmed in black. Shorter muzzle hair sweeps backward across the cheeks into a signature windswept frame while keeping the eyes completely clear. Beneath its thin, often dark-marbled skin sits a dense long or semi-long coat blending goat-like outer hair with woollier fur over the croup and thighs, where natural cords (cadenettes) or overlapping felted plates (matelotes) may form. Its low, fluid trot skims effortlessly over rugged mountain ground. Deeply loyal to its handler yet naturally cautious with strangers, this spirited herder thrives on brisk daily activity and demanding mental work.",

    history:
      "Born of humble pastoral work in the high valleys of the French Pyrenees, the Long-Haired Pyrenean Sheepdog stayed largely outside formal dog circles until the early twentieth century. For generations, mountain shepherds counted on these nimble little dogs to gather and drive flocks across steep slopes, often in tandem with the giant Pyrenean Mountain Dog that guarded the sheep from wolves and bears. Valley isolation produced local variations in coat and size, while the breed's bold, resourceful herding character remained remarkably consistent. During World War I, the French military deployed large numbers as courier, search, and liaison dogs, prizing their speed and independent initiative under fire. Formal written breed descriptions were drafted between 1921 and 1925 and have changed very little since. Today it remains an active mountain sheepdog as well as a standout competitor in agility, obedience, and herding sports.",

    originalPurpose:
      "Gathering, driving, and managing flocks of sheep independently across steep pastures in the Pyrenees Mountains.",

    currentRoles: [
      "Working mountain sheep-herding dog",
      "Competitor in agility, obedience, rally, herding trials, and freestyle",
      "Alert household watchdog",
      "Active companion for sporty, experienced owners"
    ]
  },

  physical: {
    sizeCategory: "Small to medium",

    height: {
      unit: "cm",
      male: {
        min: 42,
        max: 48
      },
      female: {
        min: 40,
        max: 46
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 15,
        max: 30
      },
      female: {
        min: 15,
        max: 30
      }
    },

    lifespanYears: {
      min: 17,
      max: 19
    },

    coatType:
      "Long or semi-long, dense, flat or slightly wavy coat intermediate between goat hair and sheep wool. Thicker and woollier over the croup and thighs—where natural cords (cadenettes) or tile-like felted patches (matelotes) may form (cadenettes can also appear on the chest and elbows)—with shorter backward-swept hair on the muzzle leaving the eyes clear.",

    coatLength: "Long",

    coatColors: [
      "Fawn (light to dark, with or without black overlay, sometimes with limited white on the chest and limbs)",
      "Grey (light to dark, often with white on the head, chest, and limbs)",
      "Harlequin or slate blue (blue mottled with black / merle)",
      "Brindle",
      "Black, or black with limited white spotting (solid colours are preferred; black with tan points is undesired)"
    ],

    sheddingLevel:
      "Moderate; the harsh outer coat sheds steadily while the softer under-layers mat readily without regular combing",

    droolingLevel:
      "Low; thin, tight-fitting black-edged lips cover the lower jaw cleanly without loose corners",

    distinctiveFeatures: [
      "Lean, sinewy, slightly rectangular frame where body length exceeds shoulder height",
      "Shoulder height of 42 to 48 cm in males and 40 to 46 cm in females (with a 2 cm allowance either way in well-typed dogs)",
      "Light-boned adult weight typically 15 to 30 pounds",
      "Triangular head with a nearly flat skull, subtle stop, and a muzzle shorter than the skull (2:3 ratio)",
      "Windswept cheek and muzzle hair swept back from the nose so dark almond eyes stay fully visible",
      "Black-rimmed dark brown eyes (blue or wall eyes permitted in harlequin/merle dogs)",
      "Rather short, mobile triangular ears set high—dropped flat or half-pricked with the tips folding cleanly",
      "Thin skin often marbled with dark patches regardless of coat color",
      "Low-set, well-fringed tail of moderate length ending in a hooked tip (natural bobtails also occur)",
      "Effortless, low, ground-skimming trot ('shaving the earth') built for steep alpine terrain",
      "Coat capable of forming natural cords (cadenettes) or overlapping felted mats (matelotes) on the hindquarters"
    ]
  },

  temperament: {
    traits: [
      "Brimming with lively energy, alertness, and quick reflexes",
      "Brave, resourceful, and capable of independent initiative",
      "Deeply devoted and closely bonded to its primary handler",
      "Sharp, observant, and mischievous—an attentive, vocal watchdog",
      "Naturally reserved and cautious around unfamiliar people",
      "Both headstrong and emotionally sensitive, needing tactful, consistent guidance",
      "Herds with nimble body movement and quick pivots rather than a fixed stare"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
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
        "Very high; a tireless mountain sheepdog built for steep, long-distance work that needs vigorous daily exercise plus engaging mental challenges",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Brisk trail running, hiking, or supervised free running in securely enclosed countryside areas",
        "Fast-paced dog sports including agility, obedience, rally, herding, dock diving, and freestyle",
        "Scent tracking and advanced trick training",
        "Interactive fetch and coordination games"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Brush and comb thoroughly once or twice a week—especially behind the ears, under the belly, and over the woollier hindquarters—unless intentionally maintaining hand-separated cords (cadenettes).",

      bathing:
        "Bathe only occasionally with a mild canine shampoo and dry completely down to the skin to avoid trapped dampness.",

      notes: [
        "Avoid sculpted pet trims; keep the rustic windswept coat natural, trimming only neat excess hair between paw pads.",
        "If encouraging cords (cadenettes) on the hindquarters, separate them regularly by hand so they do not fuse into tight, skin-pulling mats.",
        "Check ears weekly for trapped hair, wax, or debris after outdoor runs.",
        "Trim small, hard nails every two to three weeks.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; extraordinarily bright and connected to its owner, yet headstrong and sensitive to harsh handling",

      tips: [
        "Use upbeat, reward-based training such as clicker work, play, and treats; stern scolding quickly erodes trust.",
        "Set calm, consistent rules early so its charming mischief does not turn into pushy or noisy habits.",
        "Channel strong herding instincts into structured sports rather than letting it chase joggers, bikes, or running kids.",
        "Teach a dependable 'quiet' cue early to manage alert barking."
      ],

      socialization:
        "Early, gentle, ongoing socialization is essential. Gradually introduce puppies to varied people, calm dogs, traffic, and unfamiliar sounds without forcing contact so natural stranger wariness stays calm and confident."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Thrives in cool and temperate mountain climates thanks to its dense, weather-resistant coat",
        "Adapts well to mild climates with daily outdoor space",
        "Needs heat precautions in hot, humid summers—exercise early or late with constant shade and cool water"
      ],

      aloneTimeTolerance:
        "Low; closely attached to its owner, it handles solitude poorly and is very likely to bark persistently or become destructive if left alone for long hours."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for small-to-medium, high-activity working breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals a day until around six months of age to fuel rapid energy burn and steady growth.",
      adult:
        "Two measured meals daily for steady energy and stamina.",
      senior:
        "Two portion-controlled meals daily adjusted for lower activity while preserving lean muscle."
    },

    guidelines:
      "Measure every meal carefully and check body condition by hand beneath the thick coat—ribs should be easily felt without excess fat. Active herding or agility dogs need more calories than lightly exercised pets. Keep cool, fresh water available at all times.",

    considerations: [
      "Feel beneath the dense coat weekly rather than judging weight by sight alone, as some dogs gain excess weight easily if overfed.",
      "Include training treats in the daily calorie budget during frequent clicker sessions.",
      "Avoid intense sprinting right before or after meals.",
      "Change food formulas gradually over five to seven days."
    ],

    note:
      "Calorie needs shift markedly with athletic workload and age; consult a veterinarian to set exact daily rations."
  },

  health: {
    overview:
      "A notably hardy, long-lived mountain herder with a typical life expectancy of 17 to 19 years. Responsible breeding programs screen for specific orthopedic, ocular, cardiac, and neurological conditions documented in the breed—including hip dysplasia, patellar luxation (subluxation), hereditary eye disorders such as choroidal hypoplasia (CH) and progressive retinal atrophy (PRA), patent ductus arteriosus (PDA), and epilepsy.",

    commonConditions: [
      "Hip dysplasia — developmental laxity and malformation of the hip joints that can lead to arthritis, monitored through pre-breeding radiographic evaluation",
      "Patellar luxation (subluxation) — intermittent slipping of the kneecap out of the femoral groove causing a skipping gait",
      "Hereditary eye defects — including choroidal hypoplasia (CH), progressive retinal atrophy (PRA), and other congenital or adult ocular anomalies monitored through early puppy exams (5 to 7 weeks) and annual specialist eye checks",
      "Patent ductus arteriosus (PDA) — congenital heart vessel defect screened via veterinary cardiac evaluation",
      "Epilepsy — idiopathic seizure disorders reported in the breed, managed with veterinary neurological care when present"
    ],

    preventiveCare: [
      "Verify pre-breeding hip, patella, specialist eye, and cardiac clearances for breeding parents.",
      "Ensure puppies receive an early specialist eye check between 5 and 7 weeks of age to screen for congenital eye defects such as choroidal hypoplasia.",
      "Keep adult weight lean and muscular to protect hips and kneecaps during fast herding or agility turns.",
      "Maintain year-round flea, tick, heartworm, and internal parasite prevention.",
      "Keep up with annual veterinary wellness visits and core vaccinations."
    ],

    recommendedScreenings: [
      "Radiographic hip evaluation prior to breeding",
      "Veterinary patellar luxation evaluation",
      "Annual eye examination by a board-certified veterinary ophthalmologist (plus early puppy screening at 5 to 7 weeks of age)",
      "Congenital or advanced cardiac evaluation by a veterinary cardiologist"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary oral checks to protect teeth well into the senior years.",

    earCare:
      "Check ears weekly for trapped hair, wax, redness, or moisture, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Part the dense coat down to the skin weekly to catch hidden mats, ticks, burrs, or irritation—especially across the woollier hindquarters."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Sporty, active owners eager to train in agility, obedience, rally, freestyle, or herding",
      "Experienced handlers comfortable guiding an energetic, headstrong yet emotionally sensitive herder",
      "Countryside or suburban households where the owner is closely engaged with the dog daily",
      "People willing to invest steady effort in early socialization and rustic long-coat care"
    ],

    notIdealFor: [
      "First-time dog owners or passive handlers looking for a relaxed, low-energy companion",
      "Busy schedules that leave a dog alone in an apartment or yard for long workdays",
      "Homes with toddlers or frequent unfamiliar guests unprepared to manage stranger caution and heel-nipping herding habits",
      "Sedentary households unable to provide vigorous daily physical and mental work"
    ]
  },

  funFacts: [
    "During World War I, the French Army recruited hundreds of Pyrenean Sheepdogs as courier and liaison dogs, prizing their small size, speed, and independent wit across battlefield trenches.",
    "In the Pyrenees Mountains, the small sheepdog historically worked in tandem with the giant Pyrenean Mountain Dog: the agile herder moved the flock while the giant guardian protected it from predators.",
    "Its dense coat can naturally form rope-like cords called 'cadenettes' on the hindquarters, chest, and elbows, as well as overlapping tile-like felted plates called 'matelotes' over the croup.",
    "At a fast trot, the dog lowers its head level with its back and glides so close to the earth that French enthusiasts say it 'shaves the ground.'",
    "It is one of the longest-lived herding breeds, often remaining brisk and alert well into its late teens."
  ],

  faq: [
    {
      question: "What is a Long-Haired Pyrenean Sheepdog?",
      answer:
        "It is a small, lean, high-energy mountain herding breed from the French Pyrenees, recognized by its dense wavy coat, windswept facial hair, and fierce devotion to its handler."
    },
    {
      question: "How tall and heavy does a Long-Haired Pyrenean Sheepdog get?",
      answer:
        "Males stand 42 to 48 cm at the shoulder and females 40 to 46 cm (with a 2 cm allowance for well-typed dogs), while lean adult weight typically ranges from 15 to 30 pounds."
    },
    {
      question: "How long do Long-Haired Pyrenean Sheepdogs live?",
      answer:
        "They are remarkably long-lived for an active herding breed, with a typical life expectancy of 17 to 19 years."
    },
    {
      question: "Is the Pyrenean Sheepdog the same as the Great Pyrenees?",
      answer:
        "No. Both come from the Pyrenees Mountains and historically worked together, but the Pyrenean Sheepdog is a small, agile flock herder whereas the Great Pyrenees (Pyrenean Mountain Dog) is a giant white livestock guardian."
    },
    {
      question: "Can a Long-Haired Pyrenean Sheepdog live in an apartment?",
      answer:
        "Usually no. Despite its modest size, it is a rural working dog that dislikes solitude and can become persistently vocal or destructive in an apartment without heavy daily activity."
    },
    {
      question: "How much grooming does the long coat need?",
      answer:
        "Plan to brush and comb at least once or twice weekly—focusing on the woollier hindquarters—to prevent tight mats, unless you deliberately maintain hand-separated cords (cadenettes)."
    },
    {
      question: "How are Long-Haired Pyrenean Sheepdogs with strangers and children?",
      answer:
        "They are naturally wary of strangers and need careful early socialization. Around children, they do best with older, respectful kids because fast herding instincts can prompt chasing or nipping at toddlers."
    },
    {
      question: "What health conditions are screened in Long-Haired Pyrenean Sheepdogs?",
      answer:
        "Key screening priorities include hip dysplasia, patellar luxation, inherited eye defects such as choroidal hypoplasia (CH) and progressive retinal atrophy (PRA), congenital heart defects like patent ductus arteriosus (PDA), and epilepsy."
    }
  ],

  references: [
    "fci-pyrenean-sheepdog-longhaired-official-standard",
    "fci-pyrenean-sheepdog-longhaired-nomenclature",
    "scc-berger-des-pyrenees-poil-long-standard",
    "racp-berger-des-pyrenees-club",
    "akc-pyrenean-shepherd-breed-standard",
    "akc-pyrenean-shepherd-breed-profile",
    "psca-pyrenean-shepherd-health",
    "wikimedia-berger-des-pyrenees-caronna",
    "wikimedia-berger-des-pyrenees-poil-long-helsinki-petrova",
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
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "Standard heading: CHIEN DE BERGER DES PYRÉNÉES À POIL LONG (Pyrenean Sheepdog Long-Haired)"
        },
        {
          id: "fci-pyrenean-sheepdog-longhaired-nomenclature",
          role: "verified",
          locator: "Official nomenclature: CHIEN DE BERGER DES PYRENEES A POIL LONG"
        },
        {
          id: "akc-pyrenean-shepherd-breed-standard",
          role: "verified",
          locator: "Official Standard of the Pyrenean Shepherd (Rough-Faced variety)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Pyrenean Sheepdog, Berger des Pyrénées, Pyrenean Shepherd)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI, AKC, and The Dog API; Labrit and Petit Berger are traditional French regional names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-standard",
          role: "verified",
          locator: "AKC Herding Group"
        },
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 1 Sheepdogs and Cattledogs (except Swiss Cattledogs); Section 1 Sheepdogs; With working trial"
        },
        {
          id: "fci-pyrenean-sheepdog-longhaired-nomenclature",
          role: "verified",
          locator: "Group 1, Section 1 Sheepdogs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group (Herding)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clean Herding group label without prohibited section numbers or registry names."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "ORIGIN: France; Pyrenees mountain pastures and valleys"
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Historique: hauts pâturages des Pyrénées"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (France, Pyrenees Mountains)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (France) and Pyrenees Mountains region verified across FCI, SCC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY, UTILIZATION, GENERAL APPEARANCE, IMPORTANT PROPORTIONS (muzzle 2 : skull 3), SKIN, COAT, GAIT"
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Historique: 1921-1925 first standard, WWI liaison dog military service, mountain sheep herding"
        },
        {
          id: "racp-berger-des-pyrenees-club",
          role: "cited",
          locator: "Official French parent club (RACP) overseeing Berger des Pyrénées à poil long"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Synthesized in fresh original prose from FCI Standard No. 141, SCC, and RACP."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS, HEAD, EYES, EARS, BODY, TAIL, SKIN (thin, dark-marbled), COAT (cadenettes on croup, thighs, chest, elbows; matelotes), COLOUR, SIZE"
        },
        {
          id: "akc-pyrenean-shepherd-breed-standard",
          role: "verified",
          locator: "Rough-Faced coat details, windswept muzzle, 'shaves the earth' gait, bite, colour rules"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide list filtered strictly to FCI-accepted colours)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Conformation, 2:3 muzzle-to-skull ratio, dark-marbled thin skin, cadenettes/matelotes, and colour rules follow FCI Standard No. 141 and AKC Standard."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males from 42 cm to 48 cm. Females from 40 cm to 46 cm. Tolerance +/- 2 cm for perfectly typed specimens."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric (males 39-47 cm, females 38-46 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Preserved in centimetres (42-48 cm males, 40-46 cm females) verbatim from FCI Standard No. 141 (AKC publishes 15.5-18.5 in / 15-18 in for rough-faced; The Dog API lists 39-47 cm / 38-46 cm)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Weight: 15-30 pounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric (males 7-15 kg, females 7-13 kg)"
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "cited",
          locator: "Caractéristiques: Poids NP (not specified in FCI/SCC standard)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "FCI Standard No. 141 and SCC omit weight; kept verbatim in pounds (15-30 lb) from the live AKC profile (The Dog API lists 7-15 kg males and 7-13 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 17-19 years"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified directly from the live AKC Pyrenean Shepherd breed profile (The Dog API omits lifespan)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Shedding: Moderate"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "Lips: Not very thick, covering the lower jaw completely and showing no apparent corners."
        },
        {
          id: "akc-pyrenean-shepherd-breed-standard",
          role: "verified",
          locator: "Lips: Tight-fitting."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Tight-fitting lips keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Courageous, resourceful, showing initiative, devoted to master, headstrong, often wary of strangers."
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Comportement: À la fois têtu et sensible, énergie considérable, méfiant envers les étrangers."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament (energetic, intelligent, alert, courageous, playful, devoted, work-focused)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "cited",
          locator: "Breed Traits: Energy, Barking Level (4/5), Openness to Strangers, Good With Children (with supervision), Eager to Please"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 scores reflecting mountain herding drive, stranger wariness, vocal watchdog habits, and handler devotion."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "cited",
          locator: "Comportement & Vivre en ville: daily exercise, canine sports, avoiding solitude"
        },
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "cited",
          locator: "Grooming, Exercise, and Clicker/Positive Training guidance"
        }
      ],
      verifiedOn: null,
      note: "Practical care guidance for an intense, high-energy, long-coated working sheepdog."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Exercise: High-energy dog always on alert; lots of activity and a job are vital."
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Comportement & Vivre en ville: énergie considérable; daily off-leash exercise plus canine sport."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "cited",
          locator: "At least a full hour of daily active exercise plus structured canine sports"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily exercise estimate of 60-120 minutes."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Vivre en ville: Plus campagnard que citadin; alone in an apartment or yard, likely to bark or become destructive."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Vivre en ville: Better suited to countryside life alongside an engaged owner."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "cited",
          locator: "Dense long or semi-long weather-protective coat; Pyrenees mountain origin"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from alpine Pyrenees heritage and dense long coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Vivre en ville: Ce qui lui convient le moins, c'est la solitude."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "cited",
          locator: "Nutrition: monitor calories and treat intake as some individuals can gain weight"
        }
      ],
      verifiedOn: null,
      note: "General nutrition principles for small-to-medium active herding dogs."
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
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Health: hip dysplasia, patellar subluxation, patent ductus arteriosus (PDA), epilepsy, choroidal hypoplasia (CH), and progressive retinal atrophy (PRA)"
        },
        {
          id: "psca-pyrenean-shepherd-health",
          role: "verified",
          locator: "Health and Genetics: CHIC screening guidelines for Hip Dysplasia, ACVO Eye Examination (including puppies at 5-7 weeks), and Cardiac Evaluation"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Synthesizes AKC breed health data (including CH and PRA) and PSCA pre-breeding screening guidance."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, patellar subluxation, PDA, epilepsy, choroidal hypoplasia (CH), and PRA"
        },
        {
          id: "psca-pyrenean-shepherd-health",
          role: "verified",
          locator: "Hip dysplasia, congenital/adult eye anomalies, congenital/adult cardiac conditions"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Details documented screening targets in original prose without prohibited registry labels."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "psca-pyrenean-shepherd-health",
          role: "cited",
          locator: "Pre-breeding hip, eye (including 5-7 week puppy exam), and cardiac screening"
        }
      ],
      verifiedOn: null,
      note: "General preventive care for active herding breeds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests: Patella Evaluation, Hip Evaluation, Ophthalmologist Evaluation"
        },
        {
          id: "psca-pyrenean-shepherd-health",
          role: "verified",
          locator: "CHIC guidelines: Hip Dysplasia, ACVO Eye Exam (including puppies at 5-7 weeks), Cardiac Evaluation"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Summarizes AKC and PSCA pre-breeding screening protocols."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pyrenean-shepherd-breed-standard",
          role: "cited",
          locator: "Bite: Large, strong teeth; scissors bite strongly preferred"
        }
      ],
      verifiedOn: null,
      note: "General home and veterinary dental care."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "cited",
          locator: "EARS: Rather short, moderately broad at base"
        },
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "cited",
          locator: "Routine ear cleaning"
        }
      ],
      verifiedOn: null,
      note: "Routine ear inspection and cleaning."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "cited",
          locator: "Thin, dark-marbled skin; dense coat forming cadenettes/matelotes"
        }
      ],
      verifiedOn: null,
      note: "General skin and coat inspection to prevent tight matting."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "cited",
          locator: "High energy, intolerance of solitude, headstrong yet sensitive character, rural affinity"
        },
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "cited",
          locator: "Good with children with supervision, high exercise needs, stranger wariness"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability judgements based on extreme activity needs and intolerance of isolation."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "WWI military liaison dog service; cadenettes and matelotes"
        },
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "Cadenettes (croup, thighs, chest, elbows), matelotes, ground-skimming trot"
        },
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Tandem work with Great Pyrenees; 17-19 year lifespan"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified historical, anatomical, and working heritage facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-pyrenean-sheepdog-longhaired-official-standard",
          role: "verified",
          locator: "Origin (France/Pyrenees), height (42-48 cm / 40-46 cm, +/- 2 cm tolerance), coat and cadenettes"
        },
        {
          id: "akc-pyrenean-shepherd-breed-profile",
          role: "verified",
          locator: "Weight (15-30 lb), lifespan (17-19 years), Great Pyrenees distinction, grooming, health conditions (CH, PRA, PDA, hips, patellas, epilepsy)"
        },
        {
          id: "scc-berger-des-pyrenees-poil-long-standard",
          role: "verified",
          locator: "Apartment/solitude suitability and stranger wariness"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A combining FCI, SCC, AKC, and PSCA data."
    }
  },

  updatedOn: "2026-12-02"
};
