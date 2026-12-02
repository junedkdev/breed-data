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

  group:
    "Scenthounds and related breeds; Section 2 — Leash (scent) Hounds (with working trial; also classified in the Hound group)",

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
        "An adult deer-red Hanover Hound outdoors, displaying its muscular elongated rectangular build, deep spacious chest, slightly wrinkled serious forehead, dark clear eyes, smooth broad drop ears, and dense short coat.",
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
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Hanoverian_Scenthound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Hanoverian_Scenthound.jpg",
      title: "Hanoverian Scenthound.jpg",
      description:
        "An adult red-brindle male Hanover Hound standing outdoors, showcasing his classic dark mask, thick loose head skin, broad overlapping lips, powerful muscular limbs, and long low-curving tail.",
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
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "An ancient, heavily muscled, and singularly focused German blood-tracking specialist descending from early medieval leash hounds, prized for its slightly wrinkled serious brow, deer-red or brindle short coat, tireless lung capacity, and unshakable devotion to locating wounded big game.",

    description:
      "The Hanover Hound—known natively as the Hannoverscher Schweißhund—is a medium-sized, powerfully built, elongated tracking hound engineered for one exacting job: following cold, faint blood trails of wounded big game across vast woodland estates and baying quarry at the end of long, punishing chases. Longer than tall in a clear 1.4:1 body-length-to-height ratio (never square), it pairs a broad, deep chest reaching half its withers height with strongly muscled vertical limbs, well-angulated hindquarters, and compact round feet built for low-nosed endurance at a steady walk or ground-covering gallop. Its broad, flatly domed skull carries characteristic thick, slightly wrinkled forehead skin, distinct brow arches, a pronounced stop, a deep broad muzzle equal to half the head length with a slightly arched bridge (especially in males), a wide black or dark brown nose, broad rounded overlapping lips, a complete 42-tooth scissor or pincer bite, clear dark brown eyes free of eyelid droop, and medium-length, untwisted, bluntly rounded drop ears hanging smoothly against the cheeks. Cloaked in a short, dense, harsh deer-red to heavily brindled coat (with or without a dark mask), this calm, self-assured, deeply handler-bonded hound is selective toward strangers and wholly unsuited to idle urban pet life.",

    history:
      "The Hanover Hound descends almost unchanged from the early medieval *Leithund* (Liam or leash hound), a specialized Germanic tracking dog already accorded extraordinary legal protection in tribal codes around 500 AD. When firearms transformed European big-game hunting, foresters needed a hound able to recover wounded deer and wild boar hours after the shot. Selecting the finest German leash hounds—and refining them in the nineteenth century at the Royal Hunting Court of the Kingdom of Hanover (*Hannoverscher Jägerhof*), including crosses with the now-extinct *Haidbracke* (German heath hound)—created the modern Hannoverscher Schweißhund, which in turn served as the foundation for the lighter Bavarian Mountain Hound. Since 1894, a dedicated German breeding society has overseen the breed under strict performance-only selection restricted to big-game hunting estates, maintaining rigorous tracking trials and working standards despite severe population losses during both World Wars. Definitive international recognition followed in October 1959, early recognition in the United States began in August 2017, and international blood-tracking societies continue to coordinate stud and puppy exchanges across Europe to safeguard both elite scenting ability and genetic diversity.",

    originalPurpose:
      "Tracking wounded cloven-hoofed big game (such as red deer and wild boar) on a long tracking leash over difficult cold trails, then pursuing and baying fleeing wounded quarry until the hunter arrives.",

    currentRoles: [
      "Specialist wounded-big-game blood-tracking hound for foresters and licensed big-game hunters",
      "Organised blood-tracking and wildlife-recovery trial competitor",
      "Occasional search-and-rescue or intensive wilderness-tracking partner for dedicated rural handlers"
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
      "Short, dense, tough-to-harsh single coat lying close to thick, fairly loose skin (wrinkled across the forehead and occasionally along the neck). Hair grows slightly longer and coarser only along the back edges of the thighs and on the underside of the densely coated tail.",

    coatLength: "Short",

    coatColors: [
      "Light to dark deer-red (ranging from pale fawn-red to deep red)",
      "More or less heavily brindled deer-red (dark brindling can appear almost black)",
      "With or without a dark facial mask; small white spots on the chest are tolerated"
    ],

    sheddingLevel:
      "Moderate; the short, dense, harsh single coat sheds lightly to moderately year-round with modest seasonal increases",

    droolingLevel:
      "Moderate; broad, well-rounded overlapping lips and full, loose throat skin with a slight permissible dewlap can produce noticeable drool after drinking or strenuous tracking",

    distinctiveFeatures: [
      "Medium-sized, powerfully muscled, elongated tracking hound with a 1.4:1 body-length-to-height ratio (square build and fine bone are faulted)",
      "Height at the withers of 50 to 55 cm for males and 48 to 53 cm for females",
      "Adult working weight of 30 to 40 kg for males and 25 to 35 kg for females",
      "Deep, spacious chest reaching half the height at the withers (0.5:1 depth-to-height ratio, deeper than wide) providing expansive lung capacity for long strenuous chases",
      "Long topline often slightly overbuilt at the rear, strong back, broad flexible slightly arched loins, long gently sloping croup, and slightly rising underline",
      "Broad skull widening toward the rear covered by thick, slightly wrinkled forehead skin, prominent brow arches, strong stop (more marked in males), and deep broad muzzle equal to half the head length (0.5:1) with a slightly arched nasal bridge",
      "Wide, usually black (rarely dark brown) nose, broad rounded overlapping lips, strongly muscled cheeks, and powerful jaws carrying 42 teeth in a scissor or pincer bite (missing P1 or other teeth and over-/undershot bites faulted)",
      "Clear dark brown eyes neither protruding nor deep-set with tight lids completely free of entropion or ectropion, giving a characteristic serious expression",
      "Medium-length, high- and wide-set smooth drop ears hanging flat without twisting and ending in blunt rounded tips, paired with full loose throat skin allowing a slight dewlap",
      "High-set, long, slightly curved tapering tail, straight vertical muscular limbs (stifle angulation >120 degrees), compact round tight-toed feet with large tough pads, and a short harsh deer-red or brindle coat"
    ]
  },

  temperament: {
    traits: [
      "Calm, steady, assured, and deeply composed indoors and on a tracking line—neither nervous nor aggressive",
      "Extraordinary concentration and passion on wounded-game trails, persisting across poor scenting conditions and rarely switching onto intersecting tracks",
      "Sensitive, responsive, and intensely loyal to its primary handler—often gravitating strongly toward one person in the family",
      "Naturally selective, discerning, and reserved around unfamiliar strangers",
      "Independent and self-directed in field decision-making, requiring a confident, consistent handler it respects",
      "Matures slowly both mentally and physically, retaining puppy-like traits for several years",
      "Dedicated big-game tracking drive makes it unsuited solely to casual companion life without intensive tracking work"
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
        "Very high; a muscular, high-stamina big-game tracking specialist built for hours of demanding forest tracking and strenuous chases, needing substantial daily physical exercise and structured scent work to avoid restlessness, barking, or destructiveness",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Wounded-big-game blood-tracking on a long tracking leash (Schweißarbeit) for licensed hunters and foresters",
        "Structured tracking trials, wilderness scent-search training, and advanced nosework",
        "Long daily forest hikes, strenuous countryside trekking, or jogging on a secure leash or tracking harness",
        "Supervised vigorous movement inside a large, tall, securely fenced rural property"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Very low-maintenance short, dense, harsh coat—brush occasionally with a rubber hound mitt or stiff bristle brush to lift loose hair and woodland dust.",

      bathing:
        "Bathe as rarely as possible—only when genuinely soiled after muddy forest tracking—using a mild canine shampoo to preserve natural coat harshness.",

      notes: [
        "Inspect and gently dry the medium-length, close-hanging drop ears weekly—and after every wet forest outing—to prevent trapped moisture, wax buildup, thorns, or ear infections.",
        "Trim strong claws regularly whenever rough woodland terrain does not wear them down naturally, and check the large tough paw pads for cuts or burrs after hunts.",
        "Brush teeth regularly using canine enzymatic toothpaste to keep the 42-tooth bite and gums healthy."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; intelligent, sensitive to its handler, and cooperative once bonded, yet independent and slow to mature—requiring a calm, patient, assured leader combining firmness with gentle touch from early puppyhood",

      tips: [
        "Start calm, gentle, consistent training early—teaching loose-leash manners, solid recall, and steady stays before introducing demanding cold-trail tracking.",
        "Avoid harsh or heavy-handed corrections, which can unsettle a handler-sensitive hound, while maintaining assured leadership so this independent thinker stays responsive.",
        "Allow generous time for mental maturation and commit to structured tracking practice; becoming a qualified blood-tracking specialist requires sustained training rather than instinct alone.",
        "Keep on a secure tracking leash or long line outside fenced areas unless actively working wounded game in approved hunting grounds."
      ],

      socialization:
        "Extensive, calm, positive early social and environmental exposure—covering unfamiliar people, friendly dogs, vehicles, and varied forest and village settings—is vital to balance its natural stranger reserve."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, and four-season European forest and mountain-foothill climates, mirroring Germany's woodlands",
        "Rural homes and forestry estates with spacious, securely fenced outdoor grounds and immediate woodland access",
        "Freezing rest periods require dry, insulated indoor or kennel shelter because its short single coat lacks a heavy woolly undercoat; hot summer work should shift to cool dawn or evening hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply attached to its primary handler and driven by purposeful tracking work, a Hanover Hound left bored and confined indoors for long periods can grow nervous, vocal, or destructive."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced dog food formulated for active, heavy-boned medium-to-large working hounds, using a controlled large-breed growth diet during slow puppy maturation.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until roughly six months of age on a controlled growth formula to support healthy hip, elbow, and spinal development.",
      adult:
        "Two measured meals daily to sustain long-range tracking endurance and help reduce acute stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for reduced caloric needs and joint comfort."
    },

    guidelines:
      "Measure every meal carefully to keep this muscular 25 to 40 kg tracking hound lean, agile, and hard-conditioned—lack of exercise and excess body weight harm both its joint health and tracking stamina. Hard-working autumn and winter forest trackers require richer energy and protein density than off-season dogs. Divide adult rations into two smaller meals, allow calm rest before and after eating, and provide clean fresh water continuously.",

    considerations: [
      "Because this deep-chested, muscular 25 to 40 kg hound is vulnerable to gastric dilatation-volvulus (GDV / bloat), divide daily adult rations into two meals and avoid strenuous running immediately before or after eating.",
      "Keep growing puppies strictly lean on a balanced medium-to-large growth diet to reduce developmental stress on hips, elbows, and lumbosacral spine.",
      "Count all training treats inside the daily calorie budget and transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Caloric demands differ substantially between active autumn-winter big-game tracking hounds and quieter off-season adults. Consult a veterinarian to establish individual daily portions."
  },

  health: {
    overview:
      "The Hanover Hound is widely regarded as a hardy, functional, rustic working hound with a typical life expectancy of 10 to 14 years and no widespread single-gene hereditary syndromes documented in European kennel records. Strict country-of-origin German breeding rules enforce three mandatory radiographic orthopaedic evaluations prior to breeding: hip dysplasia (HD), elbow dysplasia (ED), and lumbosacral transitional vertebra (LTV / LÜW), alongside exclusion of any recognizable hereditary defect, entropion, or ectropion. Because the global population is relatively small and suffered historical bottlenecks during World Wars I and II, a 2004 peer-reviewed German stud-book study documented a mean overall inbreeding coefficient of 6.35% (9.2% in 1990–2002 cohorts) and highlighted the vital role of international stud exchanges across European registries (with Austrian lines contributing 24.4% to the German population) to preserve genetic health. Standard deep-chested bloat precautions, weekly drop-ear checks, and fieldwork parasite/injury care complete lifelong veterinary management.",

    commonConditions: [
      "Hip dysplasia (HD) and elbow dysplasia (ED) — developmental joint disorders noted as occurring in European breed monitoring and rigorously screened via mandatory pre-breeding radiographs in German breeding rules",
      "Lumbosacral transitional vertebra (LTV / LÜW) — congenital spinal anomaly at the lower-back-to-pelvis junction actively screened via mandatory pre-breeding radiographs in German breeding programmes to protect working soundness",
      "Historical small-population inbreeding management — a 2004 peer-reviewed German pedigree analysis covering over a century of breeding records (since 1894) documented World War I and II bottlenecks and elevated inbreeding in late-twentieth-century cohorts (9.2% in 1990–2002), actively mitigated through international European stud-book exchanges",
      "Eyelid conformation faults (entropion and ectropion) — explicitly penalized conformation defects monitored clinically prior to breeding so working hounds maintain tight, clear eyelids free of brush irritation",
      "Otitis externa (outer ear infections), gastric dilatation-volvulus (GDV / bloat), and fieldwork trauma — general conformation- and lifestyle-linked risks relevant to heavy-boned, deep-chested, drop-eared forest tracking hounds"
    ],

    preventiveCare: [
      "Verify documented pre-breeding health clearances for both parents: official radiographic hip dysplasia (HD), elbow dysplasia (ED), and—especially in German lines—lumbosacral transitional vertebra (LTV / LÜW) evaluations, plus clean eyelid and dental conformation records.",
      "Keep puppies lean during their slow growth phase on a controlled diet and avoid forced high-impact jumping until skeletal maturity.",
      "Divide daily adult meals into two smaller portions with calm post-meal rest as a bloat (GDV) precaution, and inspect and dry the close-hanging drop ears weekly and after wet forest tracking.",
      "Maintain strict year-round protection against woodland ticks, fleas, heartworm, and internal parasites alongside core vaccinations (including leptospirosis and rabies where indicated for hunting dogs) and annual veterinary exams."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation prior to breeding (mandatory in German breeding programmes)",
      "Radiographic elbow dysplasia (ED) evaluation prior to breeding (mandatory in German breeding programmes)",
      "Radiographic lumbosacral transitional vertebra (LTV / LÜW) evaluation prior to breeding (mandatory in German breeding programmes)",
      "Clinical ophthalmic/eyelid check (confirming absence of entropion and ectropion), dental verification (42 teeth), and multi-generation pedigree inbreeding review"
    ],

    dentalCare:
      "Brush teeth regularly using canine enzymatic toothpaste and schedule routine veterinary dental checks to maintain the strong 42-tooth scissor or pincer bite and healthy gums.",

    earCare:
      "Inspect the medium-length, high-set, close-hanging drop ears weekly—and after every wet woodland outing—for trapped moisture, wax buildup, thorns, odour, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Inspect the thick, fairly loose skin (especially across forehead wrinkles and throat folds) and short harsh coat after every forest outing for ticks, brush scrapes, burrs, or skin irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Professional foresters, gamekeepers, and licensed big-game hunters needing a calm, tireless, elite wounded-game blood-tracking specialist",
      "Highly experienced rural tracking handlers able to invest years of patient, gentle, consistent training and 90 to 120 minutes of vigorous daily outdoor work",
      "Spacious rural estates with secure fencing and immediate access to large woodland hunting or tracking grounds"
    ],

    notIdealFor: [
      "City apartment dwellers, small suburban lots, or households seeking a casual companion pet without serious tracking work",
      "First-time dog owners or passive handlers unable to provide assured, consistent leadership and structured scent-work outlets",
      "Busy homes with frequent unannounced visitors or unsupervised young children, given its strong one-person bond, serious size (25 to 40 kg), and stranger reserve",
      "Sedentary owners expecting instant maturity—this breed matures slowly and stays puppy-like for several years"
    ]
  },

  funFacts: [
    "The Hanover Hound is a living link to early medieval Europe: its direct ancestor, the Germanic *Leithund* (leash hound), was already prized and legally protected in tribal laws around 500 AD.",
    "The breed was refined at the Royal Hunting Court of the Kingdom of Hanover (*Hannoverscher Jägerhof*) and later served as the primary foundation for creating the lighter, more agile Bavarian Mountain Hound.",
    "Unlike square-framed hounds, a true Hanover Hound is deliberately elongated—with a 1.4:1 body-length-to-height ratio and chest depth equal to half its shoulder height—so it can keep its nose glued comfortably to cold forest trails for hours.",
    "In its German homeland, breeding is tightly restricted to active big-game hunting estates, requiring dogs to pass demanding wounded-game tracking trials plus mandatory X-rays for hips, elbows, and lower-spine transitional vertebrae before breeding.",
    "Hanover Hounds mature unusually slowly, keeping an earnest, puppy-like stage for several years before reaching full mental steadiness as veteran blood-tracking specialists."
  ],

  faq: [
    {
      question: "What is a Hanover Hound?",
      answer:
        "The Hanover Hound (Hannoverscher Schweißhund or Hanoverian Scenthound) is an ancient, muscular, medium-sized German blood-tracking specialist descending from early medieval leash hounds, bred exclusively to track wounded big game over cold, difficult forest trails."
    },
    {
      question: "How tall and heavy is a Hanover Hound?",
      answer:
        "Adult males stand 50 to 55 cm at the withers and weigh 30 to 40 kg, while adult females stand 48 to 53 cm and weigh 25 to 35 kg."
    },
    {
      question: "How long does a Hanover Hound live?",
      answer:
        "A hardy, rustic working hound, the Hanover Hound has a typical life expectancy of 10 to 14 years with lean conditioning, ample exercise, and routine veterinary care."
    },
    {
      question: "Can a Hanover Hound live in an apartment or purely as a family pet?",
      answer:
        "No. Although calm and devoted to its primary handler indoors, it is a specialized big-game tracking hound with intense stamina (90 to 120 minutes of vigorous daily activity and tracking work) that adapts poorly to confined city living and is unsuitable solely as a companion pet."
    },
    {
      question: "How is a Hanover Hound different from a Bavarian Mountain Hound?",
      answer:
        "The heavier, stronger-boned Hanover Hound (25 to 40 kg) is the older lowland and forest blood-tracking specialist refined in northern Germany, whereas the lighter, nimbler Bavarian Mountain Hound was later created from Hanover Hound and mountain hound crosses specifically for steep alpine terrain."
    },
    {
      question: "How much grooming and shedding should I expect from a Hanover Hound?",
      answer:
        "Grooming is minimal: its short, dense, harsh single coat sheds moderately and needs only occasional brushing and rare baths. Focus routine upkeep on weekly drop-ear checks, regular nail trimming, and toothbrushing."
    },
    {
      question: "Are Hanover Hounds easy to train?",
      answer:
        "They are intelligent, handler-sensitive, and deeply focused on scent work, yet independent, selective with strangers, and slow to mature—requiring a confident, patient, consistent handler who blends gentle touch with firm structure and early socialization."
    },
    {
      question: "What are the main health concerns for a Hanover Hound?",
      answer:
        "Generally hardy with no widespread single-gene syndromes documented, its main pre-breeding screening priorities are hip dysplasia (HD), elbow dysplasia (ED), and lumbosacral transitional vertebra (LTV / LÜW), alongside careful pedigree inbreeding management, eyelid checks (entropion/ectropion), deep-chested bloat precautions, and weekly drop-ear hygiene."
    }
  ],

  references: [
    "fci-hanover-hound-official-standard",
    "fci-hanover-hound-nomenclature",
    "verein-hirschmann-zuchtziel",
    "akc-hanoverian-scenthound-breed-profile",
    "skk-hannoveransk-viltsparhund-profile",
    "scc-chien-de-rouge-de-hanovre-profile",
    "pubmed-lupke-2004-hanover-hound-inbreeding",
    "wikimedia-hanover-hound-tobiashr",
    "wikimedia-hanoverian-scenthound-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "unverified",
      sources: [],
      verifiedOn: null,
      note:
        "Canis lupus familiaris is used as the standard domestic-dog taxonomic label across the catalog; it is not stated in breed standards."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-nomenclature",
          role: "verified",
          locator: "Official multilingual names: HANNOVERSCHER SCHWEISSHUND (DE), HANOVERIAN SCENT HOUND (EN), CHIEN DE RECHERCHE AU SANG DE HANOVRE (FR), RASTREADOR DE HANNOVER (ES)"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "AKC breed name 'Hanoverian Scenthound' and German spelling 'Hannoverscher Schweißhund'"
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "French Kennel Club heading: 'Chien de rouge de Hanovre'"
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Swedish Kennel Club name: 'Hannoveransk viltspårhund'"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Nomenclature No. 213, AKC, SCC, and SKK."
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
          locator: "Group n°6 - Scent hounds and related breeds; Section Leash (scent) Hounds; Subject to a working trial"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Assigned AKC Hound Group designation (FSS since August 2017)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (Germany) and regional origin (Hanover, Lower Saxony) verified directly from FCI Standard No. 213 and SKK."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "VERWENDUNG (specialized wounded big-game tracking hound), KURZER GESCHICHTLICHER ABRISS (early medieval Leithund ~500 AD, firearms shift, German Schweißhund, Kingdom of Hanover / Hannoverscher Jägerhof, Verein Hirschmann e.V. since 1894, strict performance breeding on big-game estates), ALLGEMEINES ERSCHEINUNGSBILD, WICHTIGE PROPORTIONEN (1.4:1, 0.5:1, 0.5:1)"
        },
        {
          id: "fci-hanover-hound-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1959-10-06"
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Historique: Crosses with extinct German heath hound ('Haidbracke') and role as foundation for the lighter Bavarian Mountain Hound"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Recorded in AKC Foundation Stock Service since August 2017"
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "International stud and puppy exchange through the ISHV to broaden genetic diversity"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 213 (2015), FCI Nomenclature No. 213, Verein Hirschmann e.V., SCC, and AKC."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "WICHTIGE PROPORTIONEN (body length/height 1.4:1; chest depth/height 0.5:1; nasal bridge/head 0.5:1), KOPF (slightly wrinkled forehead, broad flatly domed skull, strong stop, broad mostly black rarely dark-brown nose, slightly arched nasal bridge, deep broad muzzle ~50% head, broad rounded overlapping lips, 42 teeth scissor or pincer bite, strongly muscled cheeks), AUGEN (dark brown, tight lids free of entropion/ectropion), OHREN (medium-length high wide smooth untwisted bluntly rounded), HALS (long strong, full loose throat skin, slight dewlap permissible), KÖRPER (long slightly overbuilt topline, deep chest deeper than wide), RUTE (high-set long slightly curved), GLIEDMASSEN (straight forelegs, stifle >120°, round tight-toed feet with large tough pads), GANGWERK (walk and gallop preferred), HAUT (thick loose, wrinkled forehead), HAARKLEID (short dense tough-to-harsh, slightly longer/coarser on back of thighs and tail underside), FARBE (light to dark deer-red, more or less brindled, +/- mask, small white chest spots tolerated), FEHLER & DISQUALIFIZIERENDE FEHLER"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "All proportions, 42-tooth scissor/pincer bite, wrinkled forehead skin, untwisted drop ears, short harsh coat, deer-red/brindle colours, and faults follow FCI Standard No. 213 (2015)."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of centimetres (males 50 to 55 cm, females 48 to 53 cm) from country-of-origin FCI Standard No. 213, SKK, and SCC."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of kilograms (males 30 to 40 kg, females 25 to 35 kg) from country-of-origin FCI Standard No. 213, SKK, and SCC."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-14 years."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified directly from AKC breed profile; FCI Standard No. 213, SKK, and SCC omit lifespan."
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
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Independent, loyal, calm, one-person focus, discerning with strangers, strong stamina"
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "cited",
          locator: "High activity, trainable/cooperative with handler, reserved with strangers"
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
          locator: "Low grooming (short coat rarely brushed, bathe rarely), regular ear checks, nail clipping, toothbrushing, ample daily exercise, assured leadership"
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "cited",
          locator: "Early gentle leash, recall, stay, social, environmental, and tracking training"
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
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "High stamina needing a good deal of daily physical and mental activity"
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
          locator: "Vivre en ville: Not a city dog; adapts poorly to confined environments ('n'est pas un citadin qui s'accommodera bien mal des environnements confinés')."
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Only suitable for someone needing a wounded-game tracking dog ('endast lämplig för den som har behov av en eftersökshund')."
        }
      ],
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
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
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Strong one-person handler loyalty; under-stimulation triggers nervousness, barking, and destructiveness"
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
          locator: "Recommends feeding twice daily where possible ('dispensés si possible deux fois par jour')."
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
      verifiedOn: "2026-12-02",
      note:
        "Synthesizes Verein Hirschmann e.V. mandatory radiographic screenings, SKK health profile, FCI Standard No. 213, and Lüpke & Distl (2004) population-genetics analysis without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory radiographic screening for HD, ED, and LÜW (lumbosacral transitional vertebra)"
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Documents occurrence of hip dysplasia (HD) and elbow dysplasia (ED)"
        },
        {
          id: "pubmed-lupke-2004-hanover-hound-inbreeding",
          role: "verified",
          locator: "Historical small-population bottlenecks and inbreeding coefficients (6.35% overall; 9.2% in 1990-2002)"
        },
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Entropion and ectropion eyelid faults"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Clearly stratifies mandatory screened orthopaedic/spinal priorities (HD, ED, LTV/LÜW), documented population-inbreeding history, eyelid conformation faults, and general deep-chested GDV and drop-ear otitis externa precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "verein-hirschmann-zuchtziel",
          role: "cited",
          locator: "Pre-breeding HD, ED, and LÜW radiographs"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trims, and toothbrushing"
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
      verifiedOn: "2026-12-02",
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
          locator: "Only suitable for owners needing a wounded-game tracking hound; unsuitable solely as a companion pet; slow maturation"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "cited",
          locator: "Needs assured strong leadership, ample space and daily activity, one-person focus, supervision with young children"
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "cited",
          locator: "Not a city dog; adapts poorly to confined environments"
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
          locator: "Early medieval Leithund (~500 AD), Royal Hanoverian Hunting Court refinement, 1.4:1 body length and 0.5:1 chest depth proportions, strict big-game estate performance breeding"
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Role as foundation for the lighter Bavarian Mountain Hound"
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory pre-breeding X-rays for HD, ED, and LÜW alongside working trials"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Slow maturation remaining puppy-like for several years"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified historical, anatomical, breeding-oversight, and developmental facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-hanover-hound-official-standard",
          role: "verified",
          locator: "Origin (Germany / Hanover), height (50-55 cm males / 48-53 cm females), weight (30-40 kg males / 25-35 kg females), short harsh deer-red/brindle coat, calm handler-bonded temperament"
        },
        {
          id: "akc-hanoverian-scenthound-breed-profile",
          role: "verified",
          locator: "Lifespan (10-14 years), low grooming, slow maturation, assured training needs"
        },
        {
          id: "skk-hannoveransk-viltsparhund-profile",
          role: "verified",
          locator: "Unsuitability solely as a companion pet; HD and ED occurrence"
        },
        {
          id: "scc-chien-de-rouge-de-hanovre-profile",
          role: "verified",
          locator: "Distinction from the lighter Bavarian Mountain Hound; unsuitability for city living"
        },
        {
          id: "verein-hirschmann-zuchtziel",
          role: "verified",
          locator: "Mandatory HD, ED, and LÜW radiographic screenings"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize FCI Standard No. 213, Verein Hirschmann e.V., SKK, SCC, AKC, and Lüpke & Distl (2004) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-02"
};
