import type { Breed } from "../schema/breed.types";

export const polish_lowland_sheepdog: Breed = {
  slug: "polish-lowland-sheepdog",
  name: "Polish Lowland Sheepdog",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Polski Owczarek Nizinny",
    "PON",
    "Berger polonais de plaine",
    "Polnischer Niederungshütehund",
    "Perro de pastor polaco de las llanuras"
  ],

  group: "Herding",

  origin: {
    country: "Poland",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Polski_owczarek_nizinny_rybnik-kamien_pl.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Polski_owczarek_nizinny_rybnik-kamien_pl.jpg",
      title: "Polski owczarek nizinny rybnik-kamien pl.jpg",
      description:
        "Adult Polish Lowland Sheepdog outdoors in Rybnik-Kamień, Poland, displaying its long, shaggy coat falling over the face",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: null,
      uploadedOn: "2008-02-04",
      width: 2468,
      height: 2172,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Pleple2000, via Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Polski_owczarek_nizinny_rybnik-kamien_pl.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must be shared under the same or a compatible license.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Storalvens_Dione.JPG",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Storalvens_Dione.JPG",
      title: "Storalvens Dione.JPG",
      description:
        "Polish Lowland Sheepdog named Storälvens Dione showing its dense, shaggy double coat and sturdy medium frame",
      creator: "Beltapar",
      uploader: "Beltapar~commonswiki",
      capturedOn: "2008-11-21",
      uploadedOn: "2009-02-03",
      width: 3264,
      height: 2448,
      licenseId: "cc-by-3.0",
      attribution:
        "Photo by Beltapar, via Wikimedia Commons, CC BY 3.0. Source: https://commons.wikimedia.org/wiki/File:Storalvens_Dione.JPG. License: https://creativecommons.org/licenses/by/3.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "A sturdy, medium-sized Polish herder cloaked in a long, shaggy double coat, prized for its keen memory, steady confidence, and watchful devotion.",

    description:
      "The Polish Lowland Sheepdog is a compact, muscular herding breed whose body length slightly exceeds its height at the withers, producing an agile, rectangular frame. A thick, coarse, shaggy outer coat layered over a soft, dense undercoat covers the entire dog, with long forehead locks frequently draping across its oval hazel eyes. High-set, heart-shaped ears hang close to the cheeks, and many dogs are naturally bobtailed or born without a tail. Virtually any solid color or patched pattern occurs. In character, the breed blends lively alertness with calm self-control: it learns fast, retains routines and faces with remarkable clarity, and remains a conscientious watchdog. Given ample daily exercise and mental work, it adapts smoothly to family life in both rural homes and towns.",

    history:
      "Long-coated herding dogs worked across Poland's lowland plains for centuries, widely believed to descend from shaggy pastoral dogs brought westward from Central Asia. A well-known tradition holds that Polish merchants sailed to Scotland in the early sixteenth century and traded several of their sheepdogs for livestock, possibly influencing breeds such as the Bearded Collie, though historical proof is lacking. Organized enthusiasm expanded after Poland regained independence following the First World War, with dogs exhibited in Warsaw by 1924. The Second World War devastated breeding programs and pushed the breed to the brink of extinction. Afterward, dedicated enthusiasts tracked down surviving farm dogs, led in large part by veterinarian Danuta Hryniewicz. Her male dog, Smok, sired the first ten post-war litters in the 1950s, and every modern representative traces its pedigree back to him. A formal Polish description was adopted in 1959, definitive international recognition followed in 1963, and the breed gained formal recognition in the United States in 2001. Because its recovery relied on a tiny founder group, genomic studies show its genetic diversity ranks among the lowest measured in domestic dogs.",

    originalPurpose:
      "Herding and protecting sheep across Polish farms while alerting households to strangers and predators.",

    currentRoles: [
      "Devoted family companion",
      "Alert household watchdog",
      "Working flock herder",
      "Competitor in herding trials, agility, rally, and obedience",
      "Participant in conformation events"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 45,
        max: 50
      },
      female: {
        min: 42,
        max: 47
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 30,
        max: 50
      },
      female: {
        min: 30,
        max: 50
      }
    },

    lifespanYears: {
      min: 12,
      max: 14
    },

    coatType:
      "Long, profuse, shaggy double coat combining a coarse, straight or slightly wavy outer layer with a soft, dense undercoat",

    coatLength: "Long",

    coatColors: [
      "All coat colors and patch patterns (merle is generally excluded in some regions)"
    ],

    sheddingLevel: "Sheds",

    droolingLevel: null,

    distinctiveFeatures: [
      "Shoulder height of 45–50 cm in males and 42–47 cm in females",
      "Rectangular, slightly elongated outline with a height-to-length ratio of 9 to 10",
      "Abundant, shaggy coat covering the whole body and often veiling the eyes",
      "Medium-sized, oval hazel eyes with a sharp, lively gaze",
      "Heart-shaped pendant ears set fairly high and broad at the base",
      "Frequently born naturally bobtailed or tailless",
      "Compact, muscular, solidly boned medium frame"
    ]
  },

  temperament: {
    traits: [
      "Lively yet self-controlled",
      "Watchful",
      "Agile",
      "Clever and perceptive",
      "Strong memory",
      "Confident and steady",
      "Loyal"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 4,
      independence: 4,
      trainability: 4,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic pastoral worker that requires substantial daily physical activity plus structured mental tasks",

      minutesPerDay: {
        min: 120,
        max: null
      },

      activities: [
        "Extended daily walks and trail hikes",
        "Herding lessons and livestock trials",
        "Agility, obedience, and rally courses",
        "Fetch and running play in a securely fenced space",
        "Scent tracking and interactive puzzle feeders",
        "Trick training and purposeful household tasks"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Line-brush and comb all the way to the skin every day, working carefully behind the ears, under the legs, and across the belly where dense tangles form.",

      bathing:
        "Bathe when soiled and dry the double coat completely to the skin; trapped moisture causes rapid matting and skin irritation.",

      notes: [
        "The natural shaggy silhouette is a defining trait, so the coat is traditionally kept unshaped rather than sculpted.",
        "Companion owners often tidy hair around the paws, sanitary areas, and corners of the eyes for everyday comfort.",
        "Long forehead hair is normal for the breed, but the eye margins should be wiped clean regularly.",
        "Keep nails trimmed and check between paw pads for burrs, snowballs, or knotted fur.",
        "Plan extra combing time during seasonal coat sheds."
      ]
    },

    training: {
      difficulty:
        "Moderate; absorbs lessons rapidly and retains them well, yet brings an independent, self-assured streak that needs calm, steady leadership",

      tips: [
        "Use upbeat, varied sessions powered by food, toys, and praise rather than monotonous repetition.",
        "Establish consistent household habits early—this breed remembers loopholes just as quickly as rules.",
        "Teach a polite greeting routine and a reliable 'quiet' cue to channel natural watchdog barking.",
        "Give herding instincts—like circling or heel-nipping—structured outlets through herding or agility work.",
        "Avoid harsh corrections, which tend to trigger resistance in a confident dog."
      ],

      socialization:
        "Because the breed is naturally watchful and reserved around unfamiliar people, early and ongoing positive exposure to diverse visitors, children, calm dogs, and bustling environments helps keep its protective instincts balanced."
    },

    livingEnvironment: {
      apartmentSuitable: null,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and cool climates",
        "Warm weather with shade, fresh water, rest, and walks scheduled during cooler hours because the dense coat retains heat"
      ],

      aloneTimeTolerance:
        "Low to moderate; an under-stimulated dog left alone for long stretches may bark, chew, or dig."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial or veterinarian-formulated food suited to a medium-sized, active adult dog, adjusted for life stage and workload.",

    feedingFrequency: {
      puppy:
        "Three to four small meals daily until roughly six months old, then transition to two meals a day.",
      adult: "Two measured meals per day.",
      senior:
        "Two modest daily meals scaled to slower activity and lean body condition."
    },

    guidelines:
      "Measure every portion carefully to preserve a fit, athletic build. Because the thick shaggy coat easily conceals extra pounds, feel along the ribs and waist regularly rather than judging by sight alone, and provide fresh water at all times.",

    considerations: [
      "Preventing excess weight helps protect hip joints in a breed where hip dysplasia is documented.",
      "Include training treats within the daily calorie budget.",
      "Transition gradually over seven days whenever changing foods.",
      "Have a veterinarian evaluate unexplained weight gain, sluggishness, or coat thinning."
    ],

    note:
      "Individual calorie targets vary by age, activity level, and spay or neuter status; a veterinarian can help set an ideal target weight."
  },

  health: {
    overview:
      "The Polish Lowland Sheepdog is generally a sturdy breed with an average lifespan of 12 to 14 years. The primary scientifically documented inherited concerns are canine hip dysplasia and a late-onset form of progressive retinal atrophy (PRA), most often linked to the recessive rcd4 gene variant, for which DNA screening is available. A rare neurodegenerative storage disorder, neuronal ceroid lipofuscinosis (NCL), has been reported in a small number of dogs, and occasional cases of elbow dysplasia, hypothyroidism, cataracts, and patent ductus arteriosus have been noted without established breed-wide prevalence. Because the post-war population was rebuilt from very few founders, genomic diversity is low, making careful mate selection alongside hip and eye screening vital.",

    commonConditions: [
      "Canine hip dysplasia: abnormal hip-joint formation that can progress to osteoarthritis; screening registry samples report roughly 16% to 16.7% dysplastic hips",
      "Late-onset progressive retinal atrophy (rcd4 PRA): slow-progressing retinal degeneration causing night blindness and eventual vision loss, typically diagnosed in middle to older age (around 10 years on average); linked to the recessive C2orf71 (rcd4) variant in most studied cases, though other forms cannot be ruled out",
      "Neuronal ceroid lipofuscinosis (NCL): a rare, serious inherited lysosomal storage disorder reported in a small Swedish cohort, causing behavioral changes, incoordination, and vision loss in young adults",
      "Conditions reported less frequently or without established prevalence: elbow dysplasia (1.6% in one registry sample), hypothyroidism, cataracts, and patent ductus arteriosus (a congenital heart vessel defect)"
    ],

    preventiveCare: [
      "Ask breeders for parental hip evaluations, current veterinary ophthalmologist eye exams, and rcd4 PRA DNA test results, avoiding carrier-to-carrier matings.",
      "Seek breeders who factor genetic diversity and low relatedness into pairing decisions.",
      "Maintain a lean body weight and avoid repetitive high-impact jumping during puppy growth.",
      "Schedule a prompt veterinary eye exam if the dog hesitates in dim light, bumps into furniture, or shows cloudy eyes.",
      "Keep up annual wellness exams, vaccinations, and parasite control, parting the thick coat regularly to check skin health."
    ],

    recommendedScreenings: [
      "Hip dysplasia radiographic evaluation",
      "Comprehensive eye examination by a veterinary ophthalmologist",
      "DNA test for progressive retinal atrophy (rcd4)"
    ],

    dentalCare:
      "Brush the teeth several times weekly with dog-safe toothpaste and have the mouth checked during every routine veterinary visit.",

    earCare:
      "Inspect the hanging, heavily coated ears every week for odor, redness, or wax buildup, and keep hair near the ear opening free of mats to support airflow.",

    skinCare:
      "Part the long double coat down to the skin during daily brushing to spot hidden mats, redness, hot spots, or parasites; work out dense tangles promptly so they do not trap moisture."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: null,
    activeOwners: true,
    apartmentLiving: null,

    idealFor: [
      "Active owners who enjoy long daily walks, hikes, and ongoing training",
      "Families wanting a loyal, attentive, watchful companion",
      "People committed to daily thorough coat brushing",
      "Handlers interested in herding, agility, rally, or obedience"
    ],

    notIdealFor: [
      "Households with limited time for daily exercise or intensive grooming",
      "People expecting a dog that greets every stranger with instant enthusiasm",
      "Homes where the dog will be left alone for most of the day",
      "Owners seeking a quiet, non-vocal breed"
    ]
  },

  funFacts: [
    "A traditional tale recounts Polish merchants bringing these sheepdogs to Scotland in the early 1500s and trading several for sheep, where they may have influenced the Bearded Collie.",
    "Every Polish Lowland Sheepdog alive today traces its lineage back to Smok, the post-war male who sired the breed's first ten recovery litters.",
    "Polish wartime folklore remembers a sheepdog named Psyche who barked ahead of air raids over Warsaw, alerting residents to seek shelter.",
    "The breed made its first appearance at an international canine exhibition in Czechoslovakia in 1965.",
    "Many puppies are born naturally with a short bobtail or no tail at all.",
    "Genomic studies show the breed has some of the lowest genetic diversity measured in any dog breed due to its narrow post-war bottleneck."
  ],

  faq: [
    {
      question: "How big does a Polish Lowland Sheepdog get?",
      answer:
        "Males measure 45–50 cm at the withers and females measure 42–47 cm. Typical adult weight falls between 30 and 50 lb."
    },
    {
      question: "How long do Polish Lowland Sheepdogs live?",
      answer:
        "With good care and a healthy weight, they typically live 12 to 14 years."
    },
    {
      question: "How much grooming does the long coat require?",
      answer:
        "Expect daily brushing and combing all the way down to the skin to prevent mats, plus thorough drying whenever the coat gets wet."
    },
    {
      question: "Do Polish Lowland Sheepdogs shed?",
      answer:
        "Yes. Daily brushing lifts loose undercoat before it mats or collects around the home, with heavier shedding during seasonal coat changes."
    },
    {
      question: "How much daily exercise do they need?",
      answer:
        "As energetic working herders, they can need more than two hours of daily activity paired with training, herding, or puzzle work."
    },
    {
      question: "Are Polish Lowland Sheepdogs good with families?",
      answer:
        "They bond closely with their households and generally do well with children they grow up alongside. Because they are naturally watchful with strangers, early socialization is essential."
    },
    {
      question: "Are they easy to train?",
      answer:
        "They pick up cues quickly and have a remarkable memory, though their independent streak calls for consistent, reward-based training."
    },
    {
      question: "Which health screenings should breeders complete?",
      answer:
        "Responsible breeders evaluate hips and eyes clinically and run a DNA test for rcd4 progressive retinal atrophy, while also selecting less-related mates to safeguard genetic diversity."
    },
    {
      question: "What coat colors occur in this breed?",
      answer:
        "Any solid color or patched combination can appear, although merle is excluded in some regions."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-polish-lowland-sheepdog-official-standard",
    "fci-polish-lowland-sheepdog-nomenclature",
    "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
    "royal-kennel-club-polish-lowland-sheepdog-breed-information",
    "akc-polish-lowland-sheepdog-breed-standard",
    "akc-polish-lowland-sheepdog-breed-profile",
    "akc-polish-lowland-sheepdog-health-testing",
    "akc-polish-lowland-sheepdog-history-article",
    "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
    "pmc-pon-genetic-variability-2020",
    "ofa-rcd4-pra",
    "svensson-2016-pon-progressive-retinal-atrophy",
    "narfstrom-2007-pon-neuronal-ceroid-lipofuscinosis",
    "wikimedia-polish-lowland-sheepdog-pleple2000-rybnik",
    "wikimedia-polish-lowland-sheepdog-beltapar-storalvens-dione",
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
          id: "fci-polish-lowland-sheepdog-nomenclature",
          role: "verified",
          locator: "Official names: POLSKI OWCZAREK NIZINNY; BERGER POLONAIS DE PLAINE; POLNISCHER NIEDERUNGSHÜTEHUND; PERRO DE PASTOR POLACO DE LAS LLANURAS"
        },
        {
          id: "akc-polish-lowland-sheepdog-history-article",
          role: "verified",
          locator: "Also known as the Polski Owczarek Nizinny, or PON"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: PON"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI official names rendered in standard title case."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 1 Sheepdogs and Cattle Dogs (except Swiss Cattle Dogs); Section 1 Sheepdogs; without working trial"
        },
        {
          id: "fci-polish-lowland-sheepdog-nomenclature",
          role: "verified",
          locator: "Group n°1; Section: Sheepdogs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Herding"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI Group 1, Section 1 (Sheepdogs); AKC Herding Group; RKC Pastoral Group; displayed as Herding."
    },

    "origin.country": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "ORIGIN: Poland"
        },
        {
          id: "fci-polish-lowland-sheepdog-nomenclature",
          role: "verified",
          locator: "Country of origin: Poland"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Poland"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Official standards name Poland without restricting origin to a single administrative region."
    },

    "overview.summary": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; BEHAVIOUR/TEMPERAMENT; HAIR"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Characteristics; Temperament; Coat"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; IMPORTANT PROPORTIONS; BEHAVIOUR/TEMPERAMENT; EYES; EARS; TAIL; HAIR; COLOUR; UTILIZATION"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Characteristics; Coat; Colour; Tail"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "History: often born without a tail"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Written freshly in original wording from official breed standards."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-polish-lowland-sheepdog-history-article",
          role: "verified",
          locator: "Central Asian ancestry; 1514 Scotland story; 1924 Warsaw exhibition; WWII; Danuta Hryniewicz and Smok; 1959 Polish standard; 2001 AKC recognition"
        },
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Smok sired the first ten litters in the 1950s; all modern dogs trace to him; diversity among the lowest of breeds tested"
        },
        {
          id: "fci-polish-lowland-sheepdog-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis: 1963-10-05"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "History: dogs in Scotland from the 16th century"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.history"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI nomenclature establishes definitive acceptance in 1963 (used here over AKC article's 1959 reference). The Scotland trade account is framed as tradition."
    },

    "overview.originalPurpose": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "UTILIZATION: works like a sheepdog and guard dog"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Characteristics: herding and watch dog"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "overview.currentRoles": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "cited",
          locator: "UTILIZATION: sheepdog, guard dog, companion in town"
        }
      ],
      verifiedOn: null,
      note: "Editorial summary of modern working, sport, and companion roles."
    },

    "physical.sizeCategory": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Size: Medium"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "SIZE: Males 45 - 50 cm; Females 42 - 47 cm"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Size: Dogs 45-50 cm; bitches 42-47 cm"
        },
        {
          id: "akc-polish-lowland-sheepdog-breed-standard",
          role: "cited",
          locator: "Size, Proportion, Substance: 18 to 20 inches (dog), 17 to 19 inches (bitch)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: 46–51 cm (male), 43–48 cm (female)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Retained exact FCI and RKC metric ranges (45–50 cm males; 42–47 cm females); The Dog API gives 46–51 cm (male) and 43–48 cm (female)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-polish-lowland-sheepdog-breed-profile",
          role: "verified",
          locator: "Weight: 30-50 pounds"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 14–23 kg (male and female combined)"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI, RKC, and AKC breed standards do not specify a weight; stored in exact published pounds from the AKC breed profile (30–50 lb, sexes not separated), consistent with The Dog API (14–23 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-polish-lowland-sheepdog-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-14 years"
        },
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Health: average lifespan 12 to 14 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "cited",
          locator: "Breed characteristics: Lifespan: Over 10 years"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Updated to 12–14 years across AKC breed profile, UC Davis VGL report, and The Dog API, consistent with RKC ('Over 10 years')."
    },

    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "HAIR: coarse, dense, thick and profuse; soft undercoat; straight or slightly wavy"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Coat: long dense, shaggy thick coat of harsh texture with soft undercoat"
        },
        {
          id: "akc-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Coat: double coated"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.coatLength": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Coat length: Long"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "COLOUR: All colours and patches are acceptable"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Colour: All colours other than merle, which is unacceptable"
        },
        {
          id: "akc-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Color: All coat colors are acceptable"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "FCI and AKC accept all colors and patches; RKC excludes merle."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Sheds: Yes"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "RKC notes that the breed sheds without assigning a numeric grade."
    },

    "physical.droolingLevel": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No official standard or kennel-club page checked publishes a numeric drooling rating for this breed."
    },

    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE; IMPORTANT PROPORTIONS; EYES; EARS; TAIL; HAIR; SIZE"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "History: often born without a tail"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Characteristics; Temperament"
        },
        {
          id: "akc-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Temperament: stable and self confident"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Intelligent, confident, alert, loyal, energetic"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Paraphrased in original wording from official standards and cross-checked with The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates based on documented herding and guarding temperament."
    },

    "care.exercise.level": {
      reliability: "estimate",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "cited",
          locator: "Breed characteristics: Exercise: More than 2 hours per day"
        }
      ],
      verifiedOn: null,
      note: "Editorial description of daily activity requirements."
    },

    "care.exercise.minutesPerDay": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Stored as a 120-minute lower bound matching RKC; no upper bound is published."
    },

    "care.exercise.activities": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Practical activity ideas suited to an energetic herding dog."
    },

    "care.grooming.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Grooming: Every day"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.grooming.brushing": {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "cited",
          locator: "Breed characteristics: Grooming: Every day"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.grooming.bathing": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General bathing and drying guidance for long double coats."
    },

    "care.grooming.notes": {
      reliability: "general_guidance",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "cited",
          locator: "Coat: trimming to alter natural outline not permitted"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "care.training": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Positive-reinforcement training guidance tailored to a watchful, independent herder."
    },

    "care.training.difficulty": {
      reliability: "estimate",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "cited",
          locator: "Characteristics: easy to train"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment balancing fast learning with independence."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No verified kennel-club source explicitly rates apartment suitability; RKC lists a small house and large garden."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics: Size of home: Small house; Size of garden: Large garden"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General weather care guidance for a densely double-coated breed."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note: "Editorial assessment."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-polish-lowland-sheepdog-breed-profile",
          role: "cited",
          locator: "Nutrition: age-appropriate diet and calorie monitoring to avoid obesity"
        }
      ],
      verifiedOn: null,
      note: "General feeding guidance for medium-sized active dogs."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Health conditions; average lifespan 12 to 14 years; genetic diversity conclusions and breeding recommendations"
        },
        {
          id: "pmc-pon-genetic-variability-2020",
          role: "verified",
          locator: "OFA statistics (CHD 16.7% of 634; rcd4 PRA 17.5% of 331; CED 1.6% of 127) and genomic variability across 153 PONs"
        },
        {
          id: "ofa-rcd4-pra",
          role: "verified",
          locator: "Polish Lowland Sheepdog listed for rcd4 PRA DNA test; average diagnosis ~10 years"
        },
        {
          id: "svensson-2016-pon-progressive-retinal-atrophy",
          role: "verified",
          locator: "Late-onset PRA in 82 Swedish PONs; rcd4 mutation in C2ORF71 accounts for most studied cases"
        },
        {
          id: "narfstrom-2007-pon-neuronal-ceroid-lipofuscinosis",
          role: "verified",
          locator: "NCL described in nine Swedish PON dogs"
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Health: hip dysplasia 16% (OFA, n=114); PRA rcd4; other conditions: hypothyroidism, cataracts, NCL, PDA"
        },
        {
          id: "pmc-pon-genetic-variability-2020",
          role: "verified",
          locator: "OFA statistics: CHD 16.7% (n=634), PRA rcd4 17.5% (n=331), elbow dysplasia 1.6% (n=127)"
        },
        {
          id: "ofa-rcd4-pra",
          role: "verified",
          locator: "RCD4 PRA autosomal recessive inheritance, ~10-year average diagnosis, Polish Lowland Sheepdog listed"
        },
        {
          id: "svensson-2016-pon-progressive-retinal-atrophy",
          role: "verified",
          locator: "Late-onset PRA with slow progression; rcd4 in C2ORF71"
        },
        {
          id: "narfstrom-2007-pon-neuronal-ceroid-lipofuscinosis",
          role: "verified",
          locator: "Behavioral changes, motor disturbances, and vision loss in nine Swedish PON dogs"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Hip and elbow figures come from voluntary screening registries and may not reflect unselected populations; hypothyroidism, cataracts, and PDA are reported without established breed-wide prevalence."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "cited",
          locator: "Breeding and diversity recommendations"
        },
        {
          id: "ofa-rcd4-pra",
          role: "cited",
          locator: "Pairing advice for rcd4 PRA and ongoing clinical eye exams"
        }
      ],
      verifiedOn: null,
      note: null
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Best Practice: BVA/KC/ISDS Eye Scheme; BVA/KC Hip Dysplasia Scheme; PRA (rcd4) DNA test recognised May 2026"
        },
        {
          id: "akc-polish-lowland-sheepdog-health-testing",
          role: "verified",
          locator: "Polish Lowland Sheepdog: Hip Evaluation; Ophthalmologist Evaluation"
        },
        {
          id: "ofa-rcd4-pra",
          role: "verified",
          locator: "RCD4 PRA DNA testing available for Polish Lowland Sheepdog"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "The rcd4 DNA test joins UK Best Practice guidance from December 2026."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General canine dental care guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General ear care guidance for drop-eared, heavily coated breeds."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General skin and coat-mat prevention guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "cited",
          locator: "Breed characteristics: exercise, grooming, home and garden size"
        },
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "cited",
          locator: "BEHAVIOUR/TEMPERAMENT; UTILIZATION"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment."
    },

    "suitability.seniorOwners": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Suitability depends on the individual owner's activity level and grooming capacity; no kennel-club rating checked."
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
          id: "akc-polish-lowland-sheepdog-history-article",
          role: "verified",
          locator: "1514 Scotland voyage story; Psyche legend; 1965 first international exhibition in Czechoslovakia"
        },
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Smok sired the first ten litters; genetic diversity among the lowest of breeds tested"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Often born without a tail; 16th-century Scottish tradition"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Traditional and folklore accounts (Scotland voyage and Psyche) are explicitly framed as tradition and folklore."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-polish-lowland-sheepdog-official-standard",
          role: "verified",
          locator: "SIZE; COLOUR; BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "akc-polish-lowland-sheepdog-breed-profile",
          role: "verified",
          locator: "Weight: 30-50 pounds; Life Expectancy: 12-14 years"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-information",
          role: "verified",
          locator: "Breed characteristics; pre-breeding health screening"
        },
        {
          id: "royal-kennel-club-polish-lowland-sheepdog-breed-standard",
          role: "verified",
          locator: "Colour: merle unacceptable"
        },
        {
          id: "ucdavis-vgl-polish-lowland-sheepdog-genetic-diversity",
          role: "verified",
          locator: "Genetic diversity conclusions"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Family-life and training answers pair verified facts with general herding-dog guidance."
    }
  },

  updatedOn: "2026-12-01"
};
