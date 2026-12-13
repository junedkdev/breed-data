import type { Breed } from "../schema/breed.types";

export const hanover_hound: Breed = {
  slug: "hanover-hound",
  name: "Hanover Hound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Hanoverian Scenthound",
    "Hanoverian Scent Hound",
    "Hannoverscher Schweißhund",
    "Hannoverscher Schweisshund",
    "Chien de recherche au sang de Hanovre",
    "Chien de rouge de Hanovre",
    "Rastreador de Hannover",
    "Hannoveransk viltspårhund"
  ],

  group: "Leash Scenthounds (Hounds)",

  origin: {
    country: "Germany",
    region: "Hanover (Lower Saxony)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Hanover_Hound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Hanover_Hound.jpg",
      title: "Hanover Hound.jpg",
      description:
        "Adult deer-red Hanover Hound outdoors, showing its long muscular rectangular frame, deep chest, lightly wrinkled earnest forehead, dark clear eyes, smooth broad drop ears, and dense short coat.",
      creator: "TobiasHR",
      uploader: "TobiasHR",
      capturedOn: "2016-02-26",
      uploadedOn: "2017-06-14",
      width: 5472,
      height: 3648,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by TobiasHR, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Hanover_Hound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Hanoverian_Scenthound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Hanoverian_Scenthound.jpg",
      title: "Hanoverian Scenthound.jpg",
      description:
        "Adult red-brindle male Hanover Hound standing outdoors, displaying his dark facial mask, thick loose head skin, broad overlapping lips, strong muscular legs, and long gently curved tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2016-12-03",
      uploadedOn: "2016-12-03",
      width: 600,
      height: 548,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Hanoverian_Scenthound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "An ancient, heavily muscled German blood-tracking specialist rooted in early medieval leash hounds, recognised for its lightly wrinkled brow, deer-red or brindle short coat, vast lung capacity, and steady devotion to locating wounded big game.",

    description:
      "Known in Germany as the Hannoverscher Schweißhund, the Hanover Hound is a sturdy, elongated medium scenthound shaped for one demanding task: following faint, hours-old blood trails of wounded big game across large forests and baying quarry at the end of a long pursuit. Clearly longer than tall (1.4:1 body-length-to-height ratio), it combines a deep, roomy ribcage reaching half its shoulder height with vertical muscular legs, well-angulated hindquarters, and compact round paws built for steady low-nosed walks and ground-covering gallops. Its wide, gently domed skull carries thick, lightly wrinkled forehead skin, marked brow ridges, a clear stop, and a deep broad muzzle equal to half the head's length with a slightly arched bridge, wide black or dark brown nose, broad rounded overlapping lips, and a complete 42-tooth scissor or pincer bite. Clear dark brown eyes with tight lids and smooth, untwisted, bluntly rounded drop ears frame an earnest expression. Dressed in a short, dense, harsh deer-red to heavily brindled coat (with or without a dark mask), this calm, assured, deeply handler-bonded tracker is reserved with strangers and poorly suited to idle city living.",

    history:
      "The Hanover Hound traces closely back to the early medieval Leithund (Liam or leash hound), a valued Germanic tracking dog already protected by tribal legal codes around 500 AD. As firearms reshaped European big-game hunting, foresters required a specialist able to locate wounded deer and wild boar long after the shot. Selecting top German leash hounds—and refining them during the 1800s at the Royal Hunting Court of the Kingdom of Hanover (Hannoverscher Jägerhof), including crosses with the now-extinct Haidbracke (German heath hound)—produced the modern Hannoverscher Schweißhund, which later helped create the lighter Bavarian Mountain Hound. Since 1894, a dedicated German breeding club has guided the breed under strict performance-focused selection tied to big-game hunting estates, sustaining rigorous wounded-game evaluations despite severe population losses during both World Wars. Definitive international recognition came in October 1959, early recognition in the United States followed in August 2017, and European blood-tracking societies continue to exchange breeding stock across borders to protect both tracking skill and genetic diversity.",

    originalPurpose:
      "Following cold, difficult blood trails of wounded cloven-hoofed big game (such as red deer and wild boar) on a long tracking leash, then pursuing and baying fleeing wounded quarry until the hunter arrives.",

    currentRoles: [
      "Specialist wounded-big-game blood-tracking hound for foresters and licensed big-game hunters",
      "Organised blood-tracking and wildlife-recovery event participant",
      "Occasional search-and-rescue or wilderness-tracking partner for dedicated rural handlers"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 50,
        max: 55
      },
      female: {
        min: 48,
        max: 53
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 40
      },
      female: {
        min: 25,
        max: 35
      }
    },

    lifespanYears: {
      min: 10,
      max: 14
    },

    coatType:
      "Short, dense, tough-to-harsh single coat lying close over thick, fairly loose skin (wrinkled across the forehead and sometimes along the neck). Hair is slightly longer and coarser only along the back edges of the thighs and the underside of the thickly furred tail.",

    coatLength: "Short",

    coatColors: [
      "Light to dark deer-red, from pale fawn-red to deep red",
      "Lightly to heavily brindled deer-red (heavy brindling can look nearly black)",
      "With or without a dark facial mask; small white chest spots are tolerated"
    ],

    sheddingLevel:
      "Moderate; the short, dense, harsh single coat sheds lightly to moderately all year with modest seasonal increases",

    droolingLevel:
      "Moderate; broad, rounded overlapping lips and loose throat skin with a slight permissible dewlap can produce noticeable drool after drinking or heavy tracking",

    distinctiveFeatures: [
      "Powerfully muscled, elongated medium tracking hound with a 1.4:1 body-length-to-height ratio",
      "Shoulder height of 50 to 55 cm for males and 48 to 53 cm for females",
      "Adult weight of 30 to 40 kg for males and 25 to 35 kg for females",
      "Deep, roomy ribcage reaching half the shoulder height (0.5:1 depth-to-height ratio, deeper than wide) for sustained lung capacity",
      "Long topline often slightly higher at the rear, strong back, broad flexible loins, long gently sloping croup, and slightly rising belly",
      "Broad skull covered with thick, lightly wrinkled forehead skin, prominent brow arches, clear stop, and deep broad muzzle equal to half the head length (0.5:1) with a slightly arched nasal bridge",
      "Wide black (occasionally dark brown) nose, broad rounded overlapping lips, muscular cheeks, and powerful jaws with 42 teeth in a scissor or pincer bite",
      "Clear dark brown eyes with tight lids free of entropion or ectropion, producing an earnest expression",
      "Medium-length, high- and wide-set smooth drop ears hanging flat without twisting to blunt rounded tips, paired with loose throat skin allowing a slight dewlap",
      "High-set, long, gently curved tapering tail, straight vertical muscular limbs (stifle angle over 120 degrees), compact round paws with large tough pads, and a short harsh deer-red or brindle coat"
    ]
  },

  temperament: {
    traits: [
      "Calm, steady, assured, and composed indoors and on a tracking line—neither nervous nor aggressive",
      "Remarkable focus and persistence on wounded-game trails, continuing through poor scent conditions without switching onto crossing tracks",
      "Handler-sensitive, responsive, and deeply loyal, often forming its closest bond with one primary person",
      "Naturally discerning, selective, and reserved around unfamiliar people",
      "Independent in field decision-making, needing a calm, confident, consistent handler it respects",
      "Matures slowly both physically and mentally, keeping a puppy-like streak for several years",
      "Intense big-game tracking drive makes it unsuited solely to casual companion life without serious scent work"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 4,
      withStrangers: 2,
      protectiveness: 3,
      independence: 4,
      trainability: 4,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a muscular big-game tracking specialist built for hours of demanding woodland tracking and hard chases, needing generous daily physical exercise and structured scent work to prevent restlessness, barking, or destructiveness",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Wounded-big-game blood-tracking on a long tracking leash (Schweißarbeit) for licensed hunters and foresters",
        "Structured blood-tracking tests, wilderness scent-search practice, and advanced nosework",
        "Long daily forest hikes, brisk countryside treks, or jogging on a sturdy leash or tracking harness",
        "Supervised vigorous exercise inside a large, tall, securely fenced rural yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Very simple upkeep: brush the short, dense, harsh coat occasionally with a rubber grooming mitt or stiff bristle brush to lift loose hair and woodland dust.",

      bathing:
        "Bathe as rarely as possible—only when visibly muddy after forest work—using a gentle dog shampoo to preserve natural harsh coat texture.",

      notes: [
        "Check and gently dry the close-hanging drop ears weekly—and after every damp forest outing—to prevent moisture buildup, wax, thorns, or ear infections.",
        "Trim strong claws regularly if rough terrain does not wear them down, and inspect the large tough paw pads for cuts or burrs after outings.",
        "Brush teeth regularly with canine enzymatic toothpaste to keep the 42-tooth bite and gums healthy."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; intelligent, sensitive to its handler, and cooperative once bonded, yet independent and slow to mature—needing calm, patient, assured leadership that blends gentle touch with clear boundaries",

      tips: [
        "Start calm, consistent puppy training early, building loose-leash manners, reliable recall, and steady stays before introducing difficult cold-trail tracking.",
        "Avoid harsh corrections that can unsettle a sensitive hound, while staying firm and consistent so this independent tracker respects guidance.",
        "Give this slow-maturing breed generous time and structured tracking practice; becoming a dependable blood-tracker takes sustained work beyond raw instinct.",
        "Use a secure tracking leash or long line outside tall fencing unless actively recovering wounded game on approved land."
      ],

      socialization:
        "Thorough, calm, positive puppy exposure to unfamiliar people, polite dogs, traffic, and varied woodland and village settings helps keep natural stranger reserve steady and well-mannered."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, four-season forest and foothill climates reflecting Germany's woodlands",
        "Rural homes and forestry estates with spacious, securely fenced outdoor grounds and direct woodland access",
        "Freezing rest periods require dry, insulated indoor or sheltered sleeping quarters since its short single coat lacks a woolly undercoat; hot summer outings should run at dawn or dusk"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded to its primary handler and driven by purposeful tracking work, a Hanover Hound left bored and confined indoors for long stretches can grow anxious, vocal, or destructive."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for active, heavy-boned medium-to-large working hounds, using a controlled large-breed growth formula during slow puppy maturation.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until roughly six months old on a controlled growth diet to protect developing hips, elbows, and lower spine.",
      adult:
        "Two measured meals daily to sustain long-distance tracking stamina and reduce acute stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for lower calorie needs and joint comfort."
    },

    guidelines:
      "Measure every meal accurately to keep this muscular 25 to 40 kg tracker lean, agile, and hard-conditioned—extra weight hurts both joint health and forest stamina. Hard-working autumn and winter hounds need richer calorie and protein density than quieter off-season dogs. Split adult food into two smaller meals, allow quiet rest before and after eating, and keep clean water available continuously.",

    considerations: [
      "Because this deep-chested 25 to 40 kg hound carries risk of gastric dilatation-volvulus (GDV / bloat), divide daily adult rations into two meals and avoid hard running right before or after eating.",
      "Keep growing puppies lean on a balanced medium-to-large growth diet to reduce developmental strain on hips, elbows, and lower spine.",
      "Count training treats within the daily calorie allowance and switch diet formulas gradually over five to seven days."
    ],

    note:
      "Daily calorie needs vary widely between busy autumn-winter big-game tracking seasons and quieter rest months. Consult a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Hanover Hound is generally regarded as a hardy, functional working hound with a typical lifespan of 10 to 14 years and no widespread single-gene hereditary diseases documented in European breed records. Strict German country-of-origin breeding programmes require three pre-breeding X-ray checks: hip dysplasia (HD), elbow dysplasia (ED), and lumbosacral transitional vertebra (LTV / LÜW), alongside excluding recognizable hereditary defects and eyelid faults (entropion or ectropion). Because the global population is small and went through bottlenecks during World Wars I and II, a 2004 peer-reviewed German pedigree study covering over a century of records found a mean overall inbreeding coefficient of 6.35% (9.2% in 1990–2002) and underlined the importance of cross-border European breeding exchanges (with Austrian lines contributing 24.4% to the German pool). Deep-chested bloat precautions, weekly drop-ear checks, and fieldwork parasite and injury care round out lifelong health management.",

    commonConditions: [
      "Hip dysplasia (HD) and elbow dysplasia (ED) — developmental joint disorders noted in European breed monitoring and screened via mandatory pre-breeding X-rays in German breeding programmes",
      "Lumbosacral transitional vertebra (LTV / LÜW) — congenital lower-spine anomaly actively screened via mandatory pre-breeding X-rays in German breeding programmes to protect working soundness",
      "Historical small-population inbreeding management — a 2004 peer-reviewed German pedigree study (records since 1894) documented World War I and II bottlenecks and elevated late-twentieth-century inbreeding (9.2% in 1990–2002), actively managed through international European breeding exchanges",
      "Eyelid faults (entropion and ectropion) — checked clinically before breeding so working hounds maintain tight, clear eyelids resistant to woodland brush irritation",
      "Otitis externa (outer ear infections), gastric dilatation-volvulus (GDV / bloat), and fieldwork trauma — general anatomical and lifestyle risks relevant to heavy-boned, deep-chested, drop-eared forest trackers"
    ],

    preventiveCare: [
      "Verify documented pre-breeding clearances on both parents: radiographic hip dysplasia (HD), elbow dysplasia (ED), and—especially in German lines—lumbosacral transitional vertebra (LTV / LÜW) results, plus clean eyelid and dental records.",
      "Keep slow-maturing puppies lean on a controlled diet and avoid forced high-impact jumping until full skeletal maturity.",
      "Split daily adult meals into two smaller portions with quiet post-meal rest as a bloat (GDV) precaution, and check and dry the close-hanging drop ears weekly and after wet forest outings.",
      "Maintain year-round protection against woodland ticks, fleas, heartworm, and internal parasites, along with core and hunting-relevant vaccinations (such as leptospirosis and rabies where advised) and yearly vet exams."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia (HD) evaluation (mandatory in German breeding programmes)",
      "Pre-breeding radiographic elbow dysplasia (ED) evaluation (mandatory in German breeding programmes)",
      "Pre-breeding radiographic lumbosacral transitional vertebra (LTV / LÜW) evaluation (mandatory in German breeding programmes)",
      "Clinical eyelid check (free of entropion and ectropion), dental check (42 teeth), and multi-generation pedigree inbreeding review"
    ],

    dentalCare:
      "Brush teeth regularly with canine enzymatic toothpaste and schedule routine veterinary dental exams to keep the 42-tooth scissor or pincer bite and gums healthy.",

    earCare:
      "Check the medium-length, close-hanging drop ears weekly—and after damp woodland outings—for moisture, wax, thorns, odour, or redness, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Inspect the thick, fairly loose skin (especially forehead wrinkles and throat folds) and short harsh coat after every forest outing for ticks, scratches, burrs, or irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Professional foresters, gamekeepers, and licensed big-game hunters needing a calm, tireless wounded-game blood-tracking specialist",
      "Highly experienced rural tracking handlers ready to invest years of patient, gentle, consistent training and 90 to 120 minutes of daily outdoor work",
      "Spacious rural estates with secure fencing and direct access to large forest hunting or tracking grounds"
    ],

    notIdealFor: [
      "City flats, small suburban yards, or households seeking a casual companion pet without serious tracking work",
      "First-time or passive owners unprepared to offer calm, assured leadership and structured scent-work outlets",
      "Busy homes with frequent unfamiliar guests or unsupervised young children, given its strong one-person attachment, solid 25 to 40 kg frame, and stranger reserve",
      "Owners expecting fast maturity—this breed develops slowly and keeps puppy-like behaviour for several years"
    ]
  },

  funFacts: [
    "The Hanover Hound links directly back to early medieval Europe: its ancestor, the Germanic Leithund (leash hound), was prized enough to receive special protection in tribal laws around 500 AD.",
    "Refined at the Royal Hunting Court of the Kingdom of Hanover (Hannoverscher Jägerhof), the breed later served as the main foundation for creating the lighter, nimbler Bavarian Mountain Hound.",
    "Unlike square-built hounds, the Hanover Hound is intentionally elongated—with a 1.4:1 body-length-to-height ratio and chest depth equal to half its shoulder height—helping it work low on cold woodland trails for hours.",
    "In its German homeland, breeding is tightly linked to active big-game estates, requiring demanding wounded-game tracking evaluations plus mandatory X-rays for hips, elbows, and lower-spine transitional vertebrae.",
    "Hanover Hounds mature unusually slowly, keeping an earnest, puppy-like phase for several years before settling into full steadiness as veteran trackers."
  ],

  faq: [
    {
      question: "What is a Hanover Hound?",
      answer:
        "The Hanover Hound (Hannoverscher Schweißhund or Hanoverian Scenthound) is an ancient, muscular medium German blood-tracking specialist descended from early medieval leash hounds, bred specifically to follow cold, difficult wounded-big-game trails through forests."
    },
    {
      question: "How tall and heavy is a Hanover Hound?",
      answer:
        "Adult males measure 50 to 55 cm at the shoulder and weigh 30 to 40 kg, while adult females measure 48 to 53 cm and weigh 25 to 35 kg."
    },
    {
      question: "How long does a Hanover Hound live?",
      answer:
        "A hardy, rustic working hound, the Hanover Hound typically lives 10 to 14 years with lean conditioning, generous exercise, and routine veterinary care."
    },
    {
      question: "Can a Hanover Hound live in an apartment or purely as a family pet?",
      answer:
        "No. Although calm and devoted to its primary handler indoors, it is a dedicated big-game tracker with high stamina (90 to 120 minutes of vigorous daily activity and scent work) that copes poorly with confined city spaces and is unsuitable solely as a house pet."
    },
    {
      question: "How is a Hanover Hound different from a Bavarian Mountain Hound?",
      answer:
        "The heavier, stronger-boned Hanover Hound (25 to 40 kg) is the older lowland and forest blood-tracking specialist refined in northern Germany, while the lighter, more agile Bavarian Mountain Hound was developed later from Hanover Hound and mountain hound crosses for steep alpine terrain."
    },
    {
      question: "How much grooming and shedding should I expect from a Hanover Hound?",
      answer:
        "Grooming is minimal: its short, dense, harsh single coat sheds moderately and needs only occasional brushing and rare baths. Focus routine care on weekly drop-ear checks, nail trims, and toothbrushing."
    },
    {
      question: "Are Hanover Hounds easy to train?",
      answer:
        "They are smart, handler-sensitive, and deeply focused on scent work, yet independent, reserved with strangers, and slow to mature—requiring a confident, patient, consistent handler who pairs gentle touch with clear structure and early socialization."
    },
    {
      question: "What are the main health concerns for a Hanover Hound?",
      answer:
        "Generally hardy with no widespread single-gene syndromes documented, its key pre-breeding screening priorities are hip dysplasia (HD), elbow dysplasia (ED), and lumbosacral transitional vertebra (LTV / LÜW), alongside careful inbreeding management, eyelid checks (entropion/ectropion), deep-chested bloat precautions, and weekly drop-ear hygiene."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-hanover-hound-official-standard",
    "fci-hanover-hound-nomenclature",
    "verein-hirschmann-zuchtziel",
    "akc-hanoverian-scenthound-breed-profile",
    "skk-hannoveransk-viltsparhund-profile",
    "scc-chien-de-rouge-de-hanovre-profile",
    "pubmed-lupke-2004-hanover-hound-inbreeding",
    "wikimedia-hanover-hound-tobiashr",
    "wikimedia-hanoverian-scenthound-canarian",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomy: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Canis lupus familiaris verified via NatureServe Explorer / ITIS taxonomy."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-nomenclature",
          role: "verified",
          locator: "Official multilingual names: HANNOVERSCHER SCHWEISSHUND (DE), HANOVERIAN SCENT HOUND (EN), CHIEN DE RECHERCHE AU SANG DE HANOVRE (FR), RASTREADOR DE HANNOVER (ES)."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "AKC breed name 'Hanoverian Scenthound' and German spelling 'Hannoverscher Schweißhund'."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "French Kennel Club heading: 'Chien de rouge de Hanovre'."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Swedish Kennel Club name: 'Hannoveransk viltspårhund'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Hanoverian Scenthound, Hannoverscher Schweißhund."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 213, AKC, SCC, SKK, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "KLASSIFIKATION FCI: Gruppe 6 Laufhunde, Schweißhunde und verwandte Rassen. Sektion 2, Schweißhunde. Mit Arbeitsprüfung."
        },
        {
          id: "fci-hanover-hound-nomenclature",
          role: "verified",
          locator: "Group n°6 - Scent hounds and related breeds; Section Leash (scent) Hounds; Subject to a working trial."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Assigned AKC Hound Group designation (FSS since August 2017)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group label kept concise and free of registry/section/trial jargon per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "URSPRUNG: Deutschland; KURZER GESCHICHTLICHER ABRISS: Hofjagdverwaltung des Königreiches Hannover / Hannoverscher Jägerhof."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tyskland; final development took place outside Hanover."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Germany."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (Germany) and regional origin (Hanover, Lower Saxony) verified from FCI Standard No. 213, SKK, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "VERWENDUNG (specialized wounded big-game tracking hound), KURZER GESCHICHTLICHER ABRISS (early medieval Leithund ~500 AD, firearms shift, German Schweißhund, Kingdom of Hanover / Hannoverscher Jägerhof, Verein Hirschmann e.V. since 1894, strict performance breeding on big-game estates), ALLGEMEINES ERSCHEINUNGSBILD, WICHTIGE PROPORTIONEN (1.4:1, 0.5:1, 0.5:1)."
        },
        {
          id: "fci-hanover-hound-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1959-10-06."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Historique: Crosses with extinct German heath hound ('Haidbracke') and role as foundation for the lighter Bavarian Mountain Hound."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Recorded in AKC Foundation Stock Service since August 2017."
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "International stud and puppy exchange through the ISHV to broaden genetic diversity."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (descended from medieval Liam hounds in Germany to track wounded game)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Rewritten in original prose from FCI Standard No. 213 (2015), FCI Nomenclature No. 213, Verein Hirschmann e.V., SCC, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "WICHTIGE PROPORTIONEN (body length/height 1.4:1; chest depth/height 0.5:1; nasal bridge/head 0.5:1), KOPF (slightly wrinkled forehead, broad flatly domed skull, strong stop, broad mostly black rarely dark-brown nose, slightly arched nasal bridge, deep broad muzzle ~50% head, broad rounded overlapping lips, 42 teeth scissor or pincer bite, strongly muscled cheeks), AUGEN (dark brown, tight lids free of entropion/ectropion), OHREN (medium-length high wide smooth untwisted bluntly rounded), HALS (long strong, full loose throat skin, slight dewlap permissible), KÖRPER (long slightly overbuilt topline, deep chest deeper than wide), RUTE (high-set long slightly curved), GLIEDMASSEN (straight forelegs, stifle >120°, round tight-toed feet with large tough pads), HAUT (thick loose, wrinkled forehead), HAARKLEID (short dense tough-to-harsh, slightly longer/coarser on back of thighs and tail underside), FARBE (light to dark deer-red, more or less brindled, +/- mask, small white chest spots tolerated)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 17 broad species-wide colours including Blue, Merle, White, and Tricolour; official FCI Standard No. 213 deer-red and brindle coat colours retained."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, 42-tooth scissor/pincer bite, wrinkled forehead skin, untwisted drop ears, short harsh coat, and deer-red/brindle colours follow FCI Standard No. 213 (2015)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "GRÖSSE UND GEWICHT: Widerristhöhe: Rüden: 50 - 55 cm, Hündinnen: 48 - 53 cm."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 50–55 cm och för tikar 48–53 cm."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Taille: 48 à 55 cm (males not exceeding 55 cm, females 53 cm)."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes an unsexed range of 19-21 inches."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: unsexed 48-55 cm matching overall breed span."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published centimetres (males 50 to 55 cm, females 48 to 53 cm) from country-of-origin FCI Standard No. 213, SKK, and SCC."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "GRÖSSE UND GEWICHT: Gewicht: Rüden: 30 - 40 kg, Hündinnen: 25 - 35 kg."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Vikt för hanar är 30–40 kg och för tikar 25–35 kg."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Poids: 25 à 40 kg."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 79-99 pounds."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: unsexed 36-45 kg (higher range converted from AKC pounds); official FCI Standard No. 213 weights (males 30-40 kg, females 25-35 kg) retained."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published kilograms (males 30 to 40 kg, females 25 to 35 kg) from country-of-origin FCI Standard No. 213, SKK, and SCC."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-14 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-14 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and The Dog API; FCI Standard No. 213, SKK, and SCC omit lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "cited",
          locator: "HAARKLEID: Short, dense, tough-to-harsh single coat."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from the short, dense, harsh coat specified in FCI Standard No. 213."
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "cited",
          locator: "Lefzen: Breit überfallend und gut abgerundet; HALS: Kehlhaut voll und locker, leichte Wammenbildung ist zulässig."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from broad overlapping lips and loose throat skin with slight dewlap in FCI Standard No. 213."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "VERHALTEN / CHARAKTER: Calm and assured, sensitive toward handler, selective and reserved toward strangers, high concentration in tracking work with strong bond to leading hunter."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Passionate yet balanced tracker rarely switching trails; calm stable temperament, very attached to owner, reserved with strangers, matures slowly/late, unsuitable solely as a companion pet."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Independent, loyal, calm; gravitates strongly toward one person in the family; matures slowly remaining puppy-like for several years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Calm, loyal, determined, independent."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Independent, loyal, calm, one-person focus, discerning with strangers, strong stamina."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "cited",
          locator: "High activity, trainable/cooperative with handler, reserved with strangers."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented handler devotion, stranger reserve, independent tracking focus, and high forest-tracking stamina."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Low grooming (short coat rarely brushed, bathe rarely), regular ear checks, nail clipping, toothbrushing, ample daily exercise, assured leadership."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "cited",
          locator: "Early gentle leash, recall, stay, social, environmental, and tracking training."
        }
      ],
      verifiedOn: null,
      note:
        "General specialist tracking-hound care combining high daily exercise, scent work, and patient assured leadership with minimal coat upkeep and weekly ear checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); dedicated big-game tracking specialist."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Exercise: Needs a good deal of daily physical activity and mental stimulation; great stamina; deprivation leads to destructiveness, nervousness, and constant barking."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Vivre en ville: Long walks and abundant exercise are indispensable."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "High stamina needing a good deal of daily physical and mental activity."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) appropriate for an adult high-endurance big-game tracking hound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Vivre en ville: Not a city dog; adapts poorly to confined environments."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Only suitable for someone needing a wounded-game tracking dog."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Exercise: Should be provided with enough space to roam and play."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "German woodland big-game estate origin and short, dense, tough-to-harsh single coat."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Strong one-person handler loyalty; under-stimulation triggers nervousness, barking, and destructiveness."
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "cited",
          locator: "Alimentation & Santé: Rustic hound suited to age-appropriate complete food divided into two daily meals; lack of exercise harms weight and morale."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Age-appropriate medium-large breed diet with veterinary consultation and continuous fresh water."
        }
      ],
      verifiedOn: null,
      note:
        "General working-hound veterinary nutrition guidance emphasizing lean conditioning, two adult meals daily, and deep-chested bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "cited",
          locator: "Recommends feeding twice daily where possible."
        }
      ],
      verifiedOn: null,
      note: "Standard medium-to-large deep-chested breed life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "1. Gesundheit: Mandatory radiographic screening of breeding stock for HD (hip dysplasia), ED (elbow dysplasia), and LÜW (lumbosacral transitional vertebra); all breeding dogs must be free of recognizable hereditary diseases; ISHV international genetic exchange."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Hälsa: No known breed-specific health problems; hip dysplasia (HD) and elbow dysplasia (ED) occur."
        },
        {
          id: "pubmed-lupke-2004-hanover-hound-inbreeding",
          role: "verified",
          locator: "Berl Munch Tierarztl Wochenschr 2004 (PMID 14964126): Entire German stud book since 1894 analyzed; WWI/WWII bottlenecks; overall mean inbreeding 6.35% (9.2% in 1990-2002); 8 European stud books contributing (Austria 24.4%, Germany 67%)."
        },
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Eyes must be free of ectropion and entropion; only functionally and clinically healthy dogs used for breeding."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes Verein Hirschmann e.V. mandatory radiographic screenings, SKK health profile, FCI Standard No. 213, and Lüpke & Distl (2004) population-genetics analysis without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory radiographic screening for HD, ED, and LÜW (lumbosacral transitional vertebra)."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Documents occurrence of hip dysplasia (HD) and elbow dysplasia (ED)."
        },
        {
          id: "pubmed-lupke-2004-hanover-hound-inbreeding",
          role: "verified",
          locator: "Historical small-population bottlenecks and inbreeding coefficients (6.35% overall; 9.2% in 1990-2002)."
        },
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Entropion and ectropion eyelid faults."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Clearly distinguishes mandatory screened orthopaedic/spinal priorities (HD, ED, LTV/LÜW), documented population-inbreeding history, eyelid faults, and general deep-chested GDV and drop-ear otitis externa precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "cited",
          locator: "Pre-breeding HD, ED, and LÜW radiographs."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trims, and toothbrushing."
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Hanover Hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory radiographic examinations for hip dysplasia (HD), elbow dysplasia (ED), and lumbosacral transitional vertebra (LÜW) prior to breeding."
        },
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Tight eyelids free of entropion/ectropion and complete 42-tooth dentition."
        },
        {
          id: "pubmed-lupke-2004-hanover-hound-inbreeding",
          role: "verified",
          locator: "Supports multi-generation pedigree inbreeding oversight and international breeding exchanges."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes Verein Hirschmann e.V. mandatory German breeding health screenings without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "cited",
          locator: "Very strong straight jaws with 42 teeth in a scissor or pincer bite."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed when needed."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Ears should be regularly checked for signs of infection or irritation."
        },
        {
          id: "fci-hanover-hound-official-standard",
          role: "cited",
          locator: "Medium-length, high- and wide-set smooth drop ears hanging close to the head."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "cited",
          locator: "Thick, fairly loose skin wrinkled across forehead and occasionally neck beneath short harsh coat."
        }
      ],
      verifiedOn: null,
      note: "General skin-fold, woodland-tick, and brush-scrape inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "cited",
          locator: "Only suitable for owners needing a wounded-game tracking hound; unsuitable solely as a companion pet; slow maturation."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Needs assured strong leadership, ample space and daily activity, one-person focus, supervision with young children."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "cited",
          locator: "Not a city dog; adapts poorly to confined environments."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting specialist wounded-game tracking heritage, high stamina, independent slow-maturing temperament, and unsuitability for apartments or novice companion homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Early medieval Leithund (~500 AD), Royal Hanoverian Hunting Court refinement, 1.4:1 body length and 0.5:1 chest depth proportions, strict big-game estate performance breeding."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Role as foundation for the lighter Bavarian Mountain Hound."
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory pre-breeding X-rays for HD, ED, and LÜW alongside working tests."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Slow maturation remaining puppy-like for several years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, anatomical, breeding-oversight, and developmental facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Origin (Germany / Hanover), height (50-55 cm males / 48-53 cm females), weight (30-40 kg males / 25-35 kg females), short harsh deer-red/brindle coat, calm handler-bonded temperament."
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Lifespan (10-14 years), low grooming, slow maturation, assured training needs."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Unsuitability solely as a companion pet; HD and ED occurrence."
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Distinction from the lighter Bavarian Mountain Hound; unsuitability for city living."
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory HD, ED, and LÜW radiographic screenings."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-14 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 213, Verein Hirschmann e.V., SKK, SCC, AKC, The Dog API, and Lüpke & Distl (2004) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
