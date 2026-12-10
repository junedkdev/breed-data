import type { Breed } from "../schema/breed.types";

export const billy: Breed = {
  slug: "billy",
  name: "Billy",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien de Billy"
  ],

  group: "Scenthounds and related breeds",

  origin: {
    country: "France",
    region: "Poitou"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Tivoli_au_Rallye_Gaillardet_en_2023.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Tivoli_au_Rallye_Gaillardet_en_2023.jpg",
      title: "Tivoli au Rallye Gaillardet en 2023.jpg",
      description:
        "A mature Billy hound photographed outdoors in France, showing its lean athletic white coat with pale lemon-orange tinting, bright dark eyes, and moderately high-set flat drop ears.",
      creator: "MylèneTM",
      uploader: "MylèneTM",
      capturedOn: "2023-10-21",
      uploadedOn: "2023-10-21",
      width: 634,
      height: 636,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by MylèneTM, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Tivoli_au_Rallye_Gaillardet_en_2023.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "A rare, aristocratic, and tirelessly athletic large French pack scenthound from Poitou, developed to gallop effortlessly for 40 to 50 km across open country after deer and wild boar in a crisp white or pale orange-and-lemon coat.",

    description:
      "Combining muscular forequarter power with sleek, light-footed speed, the Billy is a noble large French scenthound built for long hours at a steady gallop. Its lean, medium-length head features a slightly domed narrow skull, clear occiput, defined stop, and a fairly square muzzle topped by a broad nasal bridge that arches gently near the tip. Wide-open dark eyes edged in black or brown pair with flat, medium-sized drop ears set relatively high for a French hound and curving subtly inward toward the lower edge. A deep, narrow ribcage with flat ribs, broad gently arched back and loin, sloping croup, and straight flat-boned forelegs support effortless distance running. Wearing a short, harsh, slightly coarse coat in pure white, café-au-lait white, or white marked with pale orange or lemon over supple white skin, the Billy is a true outdoor pack hunter—vigorous, sharp-minded, and deeply shaped by collective kennel life, making solitary urban living fundamentally unsuitable.",

    history:
      "Developed in the late 1800s in the Poitou region of western France, the Billy takes its name from Château de Billy, the estate of French master of hounds Gaston Hublot du Rivault. Aiming to revive the storied royal white packs—the Chiens Blancs du Roy (earlier known as Chiens Blancs Greffiers), founded under King Louis XII and prized in French royal hunts for over two centuries before vanishing after the French Revolution—Hublot du Rivault blended three regional Poitou hound lines that have since disappeared: the Céris, Montemboeuf, and Larye. An initial written profile appeared in 1886. Like several French pack hounds, the breed suffered heavy losses during the World Wars, surviving through dedicated post-war restoration by French pack-hunting masters and Hublot du Rivault's family. Definitive international recognition came in October 1963, followed by the current written blueprint in December 1973. Today, the Billy remains very rare outside France, where a small circle of traditional big-game packs preserves its heritage.",

    originalPurpose:
      "Pack hunting big game—particularly roe deer, red deer, and wild boar—at a sustained gallop across open French forests and countryside.",

    currentRoles: [
      "Working pack-hunting scenthound for deer and wild boar",
      "Countryside tracking and trailing hound",
      "Heritage sporting breed maintained primarily in traditional French pack-hunting kennels"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 60,
        max: 70
      },
      female: {
        min: 58,
        max: 62
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 25,
        max: 33
      },
      female: {
        min: 23,
        max: 30
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Short, harsh to the touch, and often slightly coarse single coat lying smoothly over fine, supple white skin that may show deep brown or near-black pigment spots underneath.",

    coatLength: "Short",

    coatColors: [
      "Pure white",
      "Milk-coffee white (off-white / café-au-lait shade)",
      "White with pale orange patches or mantle",
      "White with lemon patches or mantle",
      "Black or red hairs in the coat are strictly excluded"
    ],

    sheddingLevel:
      "Moderate; the short, harsh single coat drops light hair year-round with moderate seasonal shedding",

    droolingLevel:
      "Low; clean lips with minimal or no pendulous flews and only a slight permitted dewlap keep slobber minimal",

    distinctiveFeatures: [
      "Well-built, strong yet light-framed large French pack hound whose forequarters are noticeably more powerful than its hindquarters",
      "Withers height of 60 to 70 cm in males and 58 to 62 cm in females",
      "Typical adult weight of 25 to 33 kg in males and 23 to 30 kg in females",
      "Clean, lean, medium-length head with a gently domed narrow skull, perceptible occiput, and clear stop",
      "Well-developed black or red-brown nose, fairly square muzzle with a broad nasal bridge (straight at first, then subtly arched), and clean non-fleshy lips",
      "Bright, wide-open dark eyes framed by black or brown rims",
      "Medium-sized, fairly flat drop ears set relatively high for a French hound, curving slightly inward along the lower portion",
      "Strong, rounded neck of medium length permitting only a slight dewlap",
      "Very deep, fairly narrow chest with flat ribs, broad slightly arched back and loin, sloping croup, and moderately long flanks with a gentle tuck-up",
      "Long, sturdy tail that may carry light feathering",
      "Straight vertical forelegs with flat bone, fairly long shoulders lying close to the chest, moderately muscled thighs, strong wide slightly bent hocks, and round tight-toed feet engineered for sustained galloping",
      "Fine, supple white skin (sometimes spotted with deep brown or near-black pigment) under a short harsh coat strictly free of black or red hairs"
    ]
  },

  temperament: {
    traits: [
      "Energetic, bold, and remarkably tireless outdoors—capable of galloping 40 to 50 km across a single hunting day",
      "Deeply shaped by collective pack-hunting instincts, requiring early structured training in group manners and human obedience",
      "Smart, alert, and responsive to steady leadership when trained from early puppyhood",
      "Flourishes with outdoor freedom and pack or handler companionship, growing deeply distressed if confined alone in a city",
      "Driven by an intense scent-trailing and game-chasing instinct typical of large French hounds",
      "Expressive on a trail, sounding a carrying hound cry during pursuit"
    ],

    scores: {
      affection: 3,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 2,
      independence: 4,
      trainability: 3,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an elite galloping pack hound able to cover 40 to 50 km in a hunting day that needs wide rural space, strenuous daily running, and purposeful scent work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Organized countryside pack hunting and deer or boar trailing",
        "Long-distance trail running, backcountry hikes, or bikejoring in safe rural areas",
        "Structured scent tracking, mantrailing, and organized scenthound trailing tests",
        "Free vigorous movement inside a very large, securely fenced rural enclosure"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Brush once weekly with a rubber hound mitt or firm bristle brush to clear loose hair and dust from the short, harsh coat.",

      bathing:
        "Bathe only when genuinely muddied or strongly scented after countryside runs, using a mild canine shampoo.",

      notes: [
        "Inspect the medium-sized, inward-turning drop ears weekly—and after wet woodland outings—for moisture, wax buildup, ticks, or grass seeds.",
        "Check the round tight-toed feet, pads, and fine supple skin after long forest gallops for cuts, thorns, or burrs.",
        "Trim strong nails regularly if rough ground does not wear them down naturally.",
        "Brush teeth several times per week with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; intelligent and capable of solid voice discipline when started very young, yet governed by intense pack-hunting and scenting urges that make casual pet obedience difficult",

      tips: [
        "Begin daily discipline drills in early puppyhood—traditional French kennel routines teach pups to respond to their name, walk calmly in a group, and halt on voice command before meals.",
        "Rely on calm, consistent, reward-based leadership; harsh or erratic handling erodes steadiness and trust.",
        "Never trust casual off-leash recall near roads or unfenced suburbs, as this fast-galloping hound covers vast ground rapidly once locked onto deer or boar scent.",
        "Offer regular structured scent work or pack exercise so high hunting energy stays channeled productively."
      ],

      socialization:
        "Structured, upbeat early exposure to varied people, other dogs, livestock, and handling routines is vital from puppyhood to cultivate reliable group manners and steady everyday conduct."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate maritime and four-season rural climates matching western France",
        "Warm weather calls for scheduling long runs in cool morning or evening hours with reliable shade and drinking water",
        "Cold winter weather is handled well during vigorous running, though its short harsh single coat and fine skin require warm, dry, draft-free shelter during freezing rest"
      ],

      aloneTimeTolerance:
        "Low; bred to live and hunt in outdoor packs, a Billy left isolated alone—especially indoors in a city—can quickly become stressed and deeply depressed."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food formulated for large, high-endurance sporting breeds, shifted seasonally between peak work and off-season rest.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until about six months old on a controlled large-breed growth diet to support healthy skeletal and joint development.",
      adult:
        "Two measured meals daily to sustain endurance and limit acute stomach fullness.",
      senior:
        "Two portion-controlled meals daily tailored for lower activity and joint health."
    },

    guidelines:
      "Match diet density closely to seasonal workload. During active hunting seasons when a Billy may gallop 40 to 50 km in a day, feed a complete high-energy formula richer in quality fats (such as fish oil) and protein, with veterinary-guided vitamin E support. Outside hunting season, switch to a leaner maintenance diet lower in fat and protein and higher in fiber—skipping unnecessary extra vitamins or minerals, as overly rich off-season rations can do more harm than good. Divide daily food into two servings, allow calm rest around mealtimes, and keep fresh water continuously available.",

    considerations: [
      "Because the Billy has a very deep, narrow chest, divide daily adult rations into two smaller meals and avoid vigorous galloping right before or after eating as a precaution against gastric dilatation-volvulus (bloat).",
      "Feed growing puppies a balanced, controlled-calcium large-breed growth formula to minimize joint stress.",
      "Do not leave off-season dogs on high-fat working diets; lower calories promptly when activity drops.",
      "Transition gradually between high-energy and maintenance formulas over five to seven days to avoid stomach upset."
    ],

    note:
      "Seasonal calorie needs differ dramatically between active hunting-pack hounds and off-season rural dogs. Consult a veterinarian to balance working and maintenance rations."
  },

  health: {
    overview:
      "Because the Billy is a very rare breed kept mostly in small French hunting packs, no peer-reviewed breed-specific epidemiological health surveys or mandatory genetic screening panels have been published; typical lifespan is around 10 to 12 years. Practical health care centers on safeguarding genetic diversity within a historically small population alongside general veterinary precautions for large, very deep-chested, short-coated drop-eared running hounds—namely bloat (gastric dilatation-volvulus) awareness, developmental hip monitoring, drop-ear hygiene, and fieldwork injury and parasite protection.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — general acute, life-threatening stomach gas buildup and twisting precaution relevant to large hounds with very deep, narrow chests",
      "Hip dysplasia — general developmental orthopedic precaution recommended for large, fast-galloping hounds standing 58 to 70 cm at the withers",
      "Otitis externa (outer ear inflammation) — general conformation-linked precaution tied to drop ears that curve slightly inward and can retain moisture or woodland debris",
      "Small-population genetic-diversity vulnerability — twentieth-century population bottlenecks make thoughtful pedigree planning important to limit inbreeding",
      "Fieldwork trauma and cold exposure — pad injuries, brush scratches on fine white skin, tick-borne exposure, and chill during freezing inactive spells due to its short single coat"
    ],

    preventiveCare: [
      "Request multi-generation pedigrees, parental veterinary health records, and any available orthopedic hip evaluations from breeders.",
      "Split adult food into two meals, enforce calm rest around mealtimes, and learn emergency bloat warning signs (unproductive retching, swollen abdomen, restlessness).",
      "Inspect and dry the drop ears weekly—and after every damp outing—to lower ear infection risk.",
      "Provide warm, dry, draft-free shelter during cold weather and check the fine white skin and paws after woodland runs for thorns, cuts, or ticks.",
      "Maintain strict year-round tick, flea, heartworm, and internal parasite prevention alongside yearly veterinary wellness exams."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation (general large working-hound orthopedic precaution)",
      "Multi-generation pedigree review to manage genetic diversity within a small global population",
      "Routine veterinary heart, eye, and ear checks during annual wellness visits"
    ],

    dentalCare:
      "Brush teeth several times per week using enzymatic dog toothpaste and book routine veterinary dental checks to keep teeth and gums healthy.",

    earCare:
      "Inspect the medium-sized, inward-turning drop ears weekly for moisture, wax buildup, grass seeds, odor, or redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Run hands across the fine, supple white skin and short harsh coat after every countryside outing to spot ticks, burrs, thorns, sunburn on pale pink skin, or minor cuts early."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Traditional countryside hunters and pack-hunting kennels with access to wide hunting terrain",
      "Highly active rural sportspeople able to offer 90 to 120 minutes of vigorous daily countryside exercise and scent work",
      "Experienced scenthound handlers confident in early structured discipline and secure rural containment",
      "Conservation-minded working-hound enthusiasts supporting a rare heritage French breed"
    ],

    notIdealFor: [
      "City or apartment residents—solitary urban confinement causes severe stress and unhappiness in this pack hound",
      "First-time dog owners or households wanting a relaxed, low-activity indoor pet",
      "Owners expecting effortless off-leash walks in unfenced parks or neighborhoods near roads and wildlife",
      "Homes with loose small pets such as rabbits or free-ranging poultry"
    ]
  },

  funFacts: [
    "Despite its English-sounding name, the Billy is thoroughly French—named after Château de Billy, the Poitou estate of nineteenth-century master of hounds Gaston Hublot du Rivault.",
    "Hublot du Rivault created the breed in the late 1800s to recreate the famed Chiens Blancs du Roy (Royal White Hounds) founded by King Louis XII that served French royal hunts for over two centuries.",
    "Engineered for sustained galloping across open French forests, a fit working Billy can cover 40 to 50 km during a single hunting day.",
    "Its crisp white, café-au-lait, or pale orange-and-lemon coat covers fine white skin that may carry dark brown or near-black pigment spots—yet any black or red hair in the coat itself is strictly forbidden.",
    "In a distinctive conformation detail, a pronounced overshot bite is strictly disqualified, while a slight overshot bite of up to 0.5 cm is still tolerated."
  ],

  faq: [
    {
      question: "What is a Billy dog?",
      answer:
        "The Billy is a rare, large, athletic French pack scenthound developed in Poitou in the late nineteenth century to hunt deer and wild boar at a sustained gallop, recognized by its sleek white or pale orange-and-lemon coat."
    },
    {
      question: "How tall and heavy is a Billy?",
      answer:
        "Adult males stand 60 to 70 cm at the withers and typically weigh 25 to 33 kg, while adult females stand 58 to 62 cm and typically weigh 23 to 30 kg."
    },
    {
      question: "How long does a Billy live?",
      answer:
        "Billy hounds typically live 10 to 12 years when kept fit, properly conditioned, and supported with routine preventive veterinary care."
    },
    {
      question: "Can a Billy live in a city or apartment?",
      answer:
        "No. The Billy is a dedicated outdoor pack hound built to gallop 40 to 50 km across open countryside; living alone indoors in a city or apartment causes severe stress and unhappiness."
    },
    {
      question: "What coat colors do Billy hounds come in?",
      answer:
        "Accepted colors are pure white, milk-coffee white, or white with pale orange or lemon patches or a mantle. Black or red hairs in the coat are excluded."
    },
    {
      question: "How much grooming does a Billy need?",
      answer:
        "Coat care is minimal: weekly brushing with a rubber mitt or firm brush keeps its short harsh coat tidy, paired with occasional baths, nail trims, and weekly drop-ear checks."
    },
    {
      question: "Are Billy hounds easy to train?",
      answer:
        "They are smart and responsive when taught group manners and voice commands daily from early puppyhood, but their intense pack-hunting drive makes casual pet obedience and off-leash recall near wildlife very challenging."
    },
    {
      question: "What health precautions should Billy owners keep in mind?",
      answer:
        "Because no breed-specific genetic diseases are formally documented due to the breed's rarity, care centers on general large deep-chested hound precautions: bloat (GDV) mealtime safety, hip joint care, drop-ear hygiene, seasonal nutrition adjustments, and preserving genetic diversity."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-billy-official-standard",
    "fci-billy-nomenclature",
    "scc-billy-profile",
    "scc-club-du-chien-d-ordre-billy",
    "canine-chronicle-billy-ria-horter",
    "the-dog-api",
    "wikimedia-billy-tivoli-rallye-gaillardet-mylenetm"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Verified domestic dog subspecies taxonomy via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-club-du-chien-d-ordre-billy",
          role: "verified",
          locator: "French breed designation: chien de Billy"
        },
        {
          id: "fci-billy-nomenclature",
          role: "verified",
          locator: "Official multilingual name across EN/FR/DE/ES: BILLY"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified from FCI Nomenclature No. 25 and Club du Chien d'Ordre (SCC)."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds. Section 1.1 Large sized hounds. With working trial."
        },
        {
          id: "fci-billy-nomenclature",
          role: "verified",
          locator: "Group n°6 - Scent hounds and related breeds; Section Scent hounds; Subsection Large-sized Hounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group simplified to 'Scenthounds and related breeds' without section numbers, registry names, or working-trial qualifiers per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "ORIGIN: France"
        },
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Historique: Created in the late 19th century by Poitou master of hounds M. Hublot du Rivault, named after his Poitou estate"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Haut-Poitou, France"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (France) verified from FCI Standard No. 25; Poitou regional origin verified from SCC and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "UTILIZATION (Hound), GENERAL APPEARANCE, HEAD, EARS, BODY, GAIT, COAT, COLOUR, SIZE"
        },
        {
          id: "fci-billy-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1963-10-14; valid standard date: 1973-12-28"
        },
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Historique (late 19th-century Poitou creation by Hublot du Rivault recreating Louis XII's Chiens Blancs du Roy / Chiens Blancs Greffiers), 40-50 km daily hunting gallop, pack discipline"
        },
        {
          id: "canine-chronicle-billy-ria-horter",
          role: "verified",
          locator: "Grande vènerie French pack-hunting heritage (deer and wild boar)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: Gaston Hublot du Rivault at Château de Billy crossing Montemboeuf, Céris, and Larye; post-WWII revival"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Rewritten in original prose from FCI Standard No. 25, FCI Nomenclature No. 25, SCC, published canine history, and cross-checked with The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (forequarters more powerful than hindquarters), HEAD, EYES, EARS, NECK (slight dewlap permitted), BODY (very deep quite narrow chest, flat ribs), TAIL, LIMBS, GAIT (gallops easily), SKIN (white, fine, supple, optional dark spots), COAT (short, harsh, slightly coarse), COLOUR (pure white, milk-coffee white, light orange or lemon patches/mantle; black or red hair disqualified), DISQUALIFYING FAULTS (overshot mouth >0.5 cm)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All anatomical traits, coat texture, colour rules, skin pigmentation, and disqualifications follow FCI Standard No. 25; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "SIZE: For dogs : 60-70 cm. For bitches : 58-62 cm."
        },
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Taille: 58 à 70 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: Males 60–70 cm, Females 58–66 cm"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in centimetres (60 to 70 cm males, 58 to 62 cm females) from FCI Standard No. 25; The Dog API's higher female upper bound (66 cm) was superseded by the official standard."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: Males 25–33 kg, Females 23–30 kg"
        },
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "SIZE section specifies height at withers only and omits weight"
        },
        {
          id: "scc-billy-profile",
          role: "cited",
          locator: "Caractéristiques: Poids: NP (non précisé)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FCI Standard No. 25 and SCC omit weight; sex-specific metric ranges (25–33 kg males, 23–30 kg females) are filled from The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10–12 years"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FCI Standard No. 25 and SCC do not publish a lifespan range; 10–12 years is filled from The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "COAT: Short, harsh to the touch, often slightly coarse."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from the short, harsh single coat specified in FCI Standard No. 25."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "Lips: Slightly or not at all in form of flews, upper lip covering lower without overhanging fleshiness; NECK: slight dewlap permitted."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from clean non-fleshy lips and minimal dewlap in FCI Standard No. 25."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Comportement & Vivre en ville: Pack hound requiring early training in collective life and obedience to humans; built to live outdoors in groups and gallop 40-50 km daily; becomes deeply depressed if kept alone in a city."
        },
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "GAIT/MOVEMENT (gallops easily) and DISQUALIFYING FAULTS (aggressive or overly shy)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Energetic, intelligent, courageous, gentle, independent"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "FCI Standard No. 25 does not include a separate temperament paragraph; behavioral traits are verified from SCC and The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-billy-profile",
          role: "cited",
          locator: "High-energy outdoor pack hound requiring structured obedience and wide running space"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented 40–50 km galloping energy, pack-hunting independence, and vocal scenthound nature."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-billy-profile",
          role: "cited",
          locator: "Early kennel/group obedience exercises before meals, expansive outdoor exercise, and seasonal dietary transitions"
        },
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "Short harsh coat, fine white skin, and medium-sized slightly inward-turning drop ears"
        }
      ],
      verifiedOn: null,
      note:
        "General working pack-scenthound care combining very high daily exercise and early voice-command discipline with simple short-coat upkeep."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Le Billy est un chien qui galope aisément et peut parcourir de 40 à 50 km au cours d'une journée de chasse; built to run freely outdoors."
        },
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "GAIT/MOVEMENT: Gallops easily; UTILIZATION: Large-sized pack hound with working trial."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-billy-profile",
          role: "cited",
          locator: "40 to 50 km daily hunting endurance"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) reflecting the stamina of a large galloping French pack hound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Vivre en ville: Le Billy n'est pas un chien de ville. On le rendrait très dépressif si on le faisait vivre seul en ville."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Vivre en ville: Built to live outdoors in open countryside with ample room to run."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "French origin (Poitou), short harsh single coat, and fine supple skin"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Poitou origin and short single coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Vivre en ville: Bred to live in a group outdoors; keeping a Billy alone in a city causes severe depression."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Alimentation & Santé: High-energy fat- and protein-rich diet (e.g., fish oil, vitamin E support) during hunting season; reduced fat/protein and higher fibre maintenance ration without extra supplements off-season."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Seasonal working-versus-maintenance dietary guidance verified from SCC, paired with general large deep-chested bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large-breed canine life-stage feeding schedule dividing adult food into two daily meals."
    },

    "health.overview": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "No peer-reviewed breed-specific disease prevalence studies or official genetic screening panels exist for the Billy; guidance transparently reflects general large, very deep-chested, drop-eared hound precautions."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "Lists general large deep-chested scenthound precautions (GDV, hip dysplasia, drop-ear infections, small-population genetic management, fieldwork/cold exposure) rather than established breed-specific disease prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to large working French pack hounds."
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "General large-breed orthopedic, pedigree-diversity, and annual wellness precautions; no mandatory breed-specific DNA test panel is established."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "DISQUALIFYING FAULTS: Pronounced overshot mouth strictly disqualified (slight overshot up to 1/2 cm not eliminated)."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "EARS: Medium size, set relatively high for a French hound, rather flat, turning slightly inwards in the lower section."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "cited",
          locator: "SKIN: White, sometimes with deep brown or almost black spots; supple and fine."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and brush-scratch inspection guidance for fine white skin."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-billy-profile",
          role: "cited",
          locator: "Not a city dog; bred to live outdoors in groups, gallop 40-50 km in hunting days, and receive early structured discipline"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations based on documented pack-hunting specialization, extreme exercise stamina, and unsuitability for urban or solitary pet life."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Named after Hublot du Rivault's Poitou property; created to recreate Louis XII's Chiens Blancs du Roy (Chiens Blancs Greffiers); 40-50 km daily hunting gallop"
        },
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "White skin with optional dark spots, black/red hair strictly disqualified, 1/2 cm overshot mouth tolerance"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified historical, working-endurance, pigmentation, and conformation facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-billy-official-standard",
          role: "verified",
          locator: "Origin (France), height (60-70 cm males / 58-62 cm females), coat colours"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (25-33 kg males, 23-30 kg females) and lifespan (10-12 years)"
        },
        {
          id: "scc-billy-profile",
          role: "verified",
          locator: "Poitou origin, 40-50 km hunting gallop, unsuitability for city/apartment life, early pack discipline"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 25, SCC, and The Dog API without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
