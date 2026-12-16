import type { Breed } from "../schema/breed.types";

export const majorca_shepherd_dog: Breed = {
  slug: "majorca-shepherd-dog",
  name: "Majorca Shepherd Dog",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Ca de Bestiar",
    "Perro de Pastor Mallorquín",
    "Ca de Pastor Mallorquí",
    "Chien de Berger de Majorque",
    "Mallorca-Schäferhund"
  ],

  group:
    "Sheepdogs and Cattledogs (except Swiss Cattledogs); Section 1 — Sheepdogs (without working trial)",

  origin: {
    country: "Spain",
    region: "Island of Mallorca, Balearic Islands, Spain"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Majorcanshepherdshort.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Majorcanshepherdshort.jpg",
      title: "Majorcanshepherdshort.jpg",
      description:
        "An adult male short-haired Majorca Shepherd Dog (Ca de Bestiar) displaying its glossy jet-black close-lying coat, athletic subconvex profile, high-set folded triangular ears, honey-toned almond eyes, and noble watchful expression.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2022-04-23",
      uploadedOn: "2022-04-23",
      width: 3099,
      height: 2687,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Majorcanshepherdshort.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-16"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ca_de_bestiar.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Ca_de_bestiar.jpg",
      title: "Ca de bestiar.jpg",
      description:
        "An adult Majorca Shepherd Dog standing alertly, showcasing its solid black rustic coat, strong muscular neck and forequarters, straight vertical legs, and keen, deeply intelligent Balearic guardian gaze.",
      creator: "Kriegerkalle",
      uploader: "Kriegerkalle",
      capturedOn: "2009-08-07",
      uploadedOn: "2009-08-23",
      width: 1920,
      height: 2560,
      licenseId: "public-domain",
      attribution:
        "Photo by Kriegerkalle, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Ca_de_bestiar.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-16"
    }
  ],

  overview: {
    summary:
      "Mallorca's endangered, enigmatic jet-black island herding and farm-defense guardian (*Ca de Bestiar*)—an agile, rustic large shepherd standing 62 to 73 cm tall and weighing around 40 kg (within 25 to 50 kg limits), unmistakable for its rosemary-to-carob honey gaze, short or long (*Ca cabrer*) black coat, fierce one-owner devotion, surprisingly high molecular genetic diversity despite island rarity, and need for experienced rural stewardship.",

    description:
      "The Majorca Shepherd Dog (*Ca de Bestiar* or *Perro de Pastor Mallorquín*) is Spain's rare, rustic jet-black pastoral and property guardian from the Balearic island of Mallorca—combining big-dog presence without mastiff heaviness and medium, agile galloping weight. Standing 66 to 73 cm at the withers in males (typical weight around 40 kg; permissible range 30 to 50 kg) and 62 to 68 cm in females (permissible range 25 to 45 kg), its subconvex, well-balanced frame features a horizontal level back, broad muscled loin, equal height at withers and croup, deep elbow-level chest, strong vertical limbs on hard-padded semi-hare feet, and an undocked hock-length tail slightly flattened underneath that rises sickle-like in action. Its slightly triangular, non-molossoid head (equal skull, muzzle, and ear length, matching neck length) carries small, high-set, uncropped triangular folded ears, a black nose, tight black lips and black palate (slobbering a serious fault), a strong scissor bite, and its signature enigmatic gaze: rather small, slightly almond eyes strictly between rosemary honey and carob honey in shade. Found in two varieties—the predominant short-haired coat (1.5 to 3 cm at the loin) and the rarer long-haired *Ca cabrer* (over 7 cm, slightly wavy with plumed tail)—it is strictly black (jet black most prized; only a small white chest spot <=1 dm², thin neck tie, or very limited hind-toe white tolerated; any other colour or even one white forefoot toe disqualifying). Deeply sensitive, reserved in youth, fiercely loyal to one owner, and naturally protective and territorial, the Ca de Bestiar averages 11 to 13 years and requires an experienced, rural, calm handler plus careful hip/elbow, bloat, and conservation stewardship.",

    history:
      "An endangered autochthonous heritage breed of the island of Mallorca in Spain's Balearic Islands, the Majorca Shepherd Dog (*Ca de Bestiar*, literally 'livestock dog' in Catalan) has deep island roots linked by tradition to medieval Iberian Alano/shepherd dogs that accompanied King James I of Aragon in the 13th-century conquest of Mallorca, alongside later mastiff infusions documented in the 19th-century descriptions of Archduke Lluís Salvador of Austria. For centuries, isolated mountain shepherds and estate owners (*possessions*) depended on these fearless black dogs to drive sheep, goats, pigs, cattle, and even turkeys while fiercely defending remote farms against thieves and stray dogs. Threatened by mid-20th-century foreign-breed dilution, organized recovery began in the 1970s: a dedicated Majorcan society formed unofficially in 1978, drafted its written description in 1980, achieved definitive international recognition on May 26, 1982 (current international text published August 2002), and gained formal Spanish legal recognition under Royal Decree 558/2001. Still rare even in Spain, the breed remains actively conserved through Balearic island pedigree and molecular diversity programmes.",

    originalPurpose:
      "Mallorcan all-purpose livestock herding dog (managing sheep, goats, cattle, pigs, and poultry) and fierce guardian of isolated rural estates and mountain shepherds.",

    currentRoles: [
      "Working livestock herder and rural farm/estate guardian across Mallorca and mainland Spain",
      "Devoted, intensely protective one-owner companion strictly for experienced countryside households",
      "Endangered Balearic cultural heritage breed stewarded through conservation breeding programmes"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 66,
        max: 73
      },
      female: {
        min: 62,
        max: 68
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 50
      },
      female: {
        min: 25,
        max: 45
      }
    },

    lifespanYears: {
      min: 11,
      max: 13
    },

    coatType:
      "Exists in two varieties over elastic, wrinkle-free, hard light-grey skin: the predominant Short-Haired variety has flat close-lying hair 1.5 to 3 cm long on the loin with very fine, scant, close-fitting undercoat; the rarer Long-Haired variety ('Ca cabrer') has slightly wavy hair over 7 cm long on the loin (longest in winter) with thin well-distributed undercoat, abundant tail plume, and longer feathering on ear tips and backs of limbs.",

    coatLength: "Short",

    coatColors: [
      "Strictly black only — jet black most highly prized, alongside common black and pitch black",
      "Limited white is tolerated solely on the chest (spot over 1 dm² is a serious fault), as a thin tie below the neck, and on very few hind toes/nails; any other colour, white feet/socks, >6 white toes, or even a single white toe on the forefeet is strictly disqualifying (scar hairs and age-related facial greying exempt)"
    ],

    sheddingLevel:
      "Moderate; the predominant short coat sheds steadily with seasonal moults yet requires minimal brushing, while the rarer long-haired variety sheds more noticeably during seasonal coat changes",

    droolingLevel:
      "Low; tight black lips with inconspicuous corners keep everyday drooling minimal (slobbering is explicitly classified as a serious fault)",

    distinctiveFeatures: [
      "Large, rustic, subconvex, mediolinear black Mallorcan shepherd combining muscular power with quick galloping agility (females may be up to 3% longer than tall; equal height at withers and croup)",
      "Height at the withers of 66 to 73 cm in males and 62 to 68 cm in females (+/-1 cm tolerated with deduction), weighing around 40 kg (permissible limits 30 to 50 kg in males and 25 to 45 kg in females)",
      "Slightly triangular, broad, non-molossoid head (muzzle length equals skull length equals ear length; head length equals neck length; sharper muzzle in long-haired 'Ca cabrer'), black nose, black palate, tight black lips, and strong scissor bite (prognathism >3 mm disqualifying)",
      "Unmistakable enigmatic gaze: rather small, slightly almond eyes strictly between rosemary honey (light) and carob honey (dark) in colour with thin tight black eyelids (heterochromia or eyes outside the honey spectrum disqualifying)",
      "Small, uncropped, high-set triangular folded ears with longitudinal and transverse folds that lift when alert (cropped or erect ears disqualifying)",
      "Precise balanced working angulations (115° shoulder/hip, 130° elbow/stifle, open 135° hock), hard-padded semi-hare feet, undocked hock-length tail slightly flattened underneath that rises sickle-like in motion, and leaping, rapid gallop as preferred working gait",
      "Two strictly black coat varieties — Short-Haired (1.5 to 3 cm on loin, most common) and Long-Haired 'Ca cabrer' (>7 cm, plumed tail) — over elastic light-grey skin"
    ]
  },

  temperament: {
    traits: [
      "Intensely noble, deeply sensitive, affectionate, and devoted 'one-owner' dog—famously faithful unto death while forming a profound emotional bond with its primary handler",
      "Extremely shy, reserved, and wary in puppyhood and youth, accepting unfamiliar strangers only with difficulty—requiring calm, patient, thorough early socialization",
      "Courageous, vigilant, and fiercely protective of rural property, livestock, and household members—serving as a formidable, discriminating estate guardian",
      "Combative and strongly territorial toward unfamiliar dogs (especially adult males, which can be quarrelsome among themselves), requiring careful multi-dog management",
      "Highly intelligent, observant ('gives the feeling that he thinks'), and docile with a respected, calm leader, yet unsuited to harsh handling or novice owners"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 1,
      protectiveness: 5,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic, galloping pastoral guardian needing 60 to 90 minutes daily of brisk countryside walks, secure territory patrolling, hiking, and purposeful mental tasks to stay balanced and content",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Daily brisk countryside walks, trail hikes, and structured galloping or patrol routines inside a large, tall, securely fenced property",
        "Purposeful working tasks: herding, tracking, obedience, protection-sport control (under skilled supervision), or structured scent games",
        "Mental enrichment puzzles and calm boundary-patrol routines that channel guarding instincts constructively",
        "Keep strictly leashed and under calm control in public spaces due to strong territoriality and dog-to-dog assertiveness"
      ]
    },

    grooming: {
      level:
        "Low for the predominant Short-Haired variety (weekly brushing); Moderate for the rarer Long-Haired ('Ca cabrer') variety (twice-weekly brushing to prevent tangles in tail plume and leg feathering)",

      brushing:
        "Brush short-haired dogs once weekly with a rubber hound glove or bristle brush (increasing during seasonal sheds); brush long-haired ('Ca cabrer') dogs two to three times weekly with a pin brush and comb, paying extra attention behind the ears, rear legs, and plumed tail.",

      bathing:
        "Bathe only rarely when genuinely dirty using a mild canine shampoo so natural weatherproof coat sheen stays healthy.",

      notes: [
        "Inspect the folded triangular ears weekly for wax, redness, or Mediterranean grass awns after countryside outings.",
        "Keep hard black nails trimmed neatly, check semi-hare pads after rocky hikes, and brush teeth several times weekly."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; razor-sharp, perceptive, and docile for a calm, fair, respected primary owner, yet deeply sensitive, extremely shy in youth, and fiercely protective—strictly requiring an experienced, patient handler",

      tips: [
        "Invest patiently in calm, positive, non-overwhelming early socialization throughout puppyhood and adolescence so extreme juvenile shyness matures into steady guardian confidence rather than fearfulness.",
        "Use firm, crystal-clear, respectful positive leadership—its extraordinary emotional sensitivity means harsh scolding or physical coercion shatters trust immediately.",
        "Teach rock-solid recall, calm neutral passing around unfamiliar dogs, and reliable 'leave it' / 'settle' cues when welcoming vetted visitors onto the property.",
        "Give it a clear daily household role or structured training routine so protective energy stays focused and predictable."
      ],

      socialization:
        "Gentle, steady, positive exposure from early puppyhood to neutral strangers, varied environments, sounds, and controlled dog encounters is essential to temper extreme youthful reserve."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Mediterranean, dry, warm, and temperate countryside climates—forged across Mallorca's hot rocky hills and mild winters (provide ample shade and cool water in intense summer sun given its heat-absorbing black coat, plus warm indoor shelter during freezing winters)",
        "Unsuitable for city apartments or dense urban blocks due to its large 62-to-73-cm size, territorial guarding drive, and need to patrol securely fenced rural or suburban acreage",
        "Needs tall, strong perimeter fencing and close daily companionship with its chosen owner—never isolate in a neglected kennel"
      ],

      aloneTimeTolerance:
        "Moderate; calm and watchful while patrolling familiar home territory, though deeply emotionally attached to its one primary owner and happiest with regular daily interaction."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced large-breed active/working dog food (commercial or veterinarian-formulated) calibrated to life stage (puppy, adult, or senior) and daily activity workload.",

    feedingFrequency: {
      puppy:
        "Three to four evenly spaced measured meals daily on a controlled large-breed puppy growth formula supporting steady hip and elbow skeletal development.",
      adult:
        "Two measured meals daily (morning and evening) with calm rest before and after eating as a large deep-chested bloat (`GDV`) precaution.",
      senior:
        "Two smaller portion-controlled meals daily calibrated for lower senior metabolism and lean joint longevity."
    },

    guidelines:
      "Maintain a lean, athletic, well-muscled working frame around 40 kg (staying cleanly within the 30 to 50 kg male and 25 to 45 kg female working range—avoiding both underweight gauntness and obesity, both of which strain joints and impair working agility). Split adult food into two measured meals, enforce pre- and post-meal rest, and keep abundant cool fresh water available (especially in warm Mediterranean climates).",

    considerations: [
      "Large-breed controlled-calcium puppy nutrition helps protect growing hips and elbows from rapid-growth stress.",
      "Avoid vigorous galloping right before or after meals to minimize deep-chested gastric dilatation-volvulus (`GDV`) risk.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note: "Exact daily gram portions depend on lean body weight (25 to 50 kg), neuter status, and daily pastoral/exercise workload. Consult a veterinarian to establish exact calorie targets."
  },

  health: {
    overview:
      "A rustic, functionally selected Balearic island working breed with an average life expectancy of 11 to 13 years, the Majorca Shepherd Dog has very limited formal international veterinary epidemiological data because its global population remains small and endangered in Spain. Four evidence-based genetic, orthopaedic, and large-breed clinical priorities guide responsible breeding and care: (1) Surprisingly Strong Molecular Genetic Diversity Despite Island Rarity — a peer-reviewed 2020 Balearic pedigree study traced the endangered reference population to 53 founders (17 breeders, 198 owners) with low historical pedigree inbreeding (0.27%, subpopulation range 0.27%–1.20%), while a 2024 molecular microsatellite evaluation across six endangered Balearic breeds revealed that the Ca de Bestiar actually possessed the highest intra-racial genetic diversity of all six island breeds (6.17 mean alleles, observed heterozygosity `Ho = 0.754`, expected `He = 0.761`)—yet Hardy-Weinberg deviations across five markers confirm that proactive, informed mating management remains essential to prevent future bottlenecks; (2) Hip Dysplasia (`HD`) & Elbow Dysplasia (`ED`) — precautionary radiographic hip and elbow screening is strongly recommended for this 30-to-50-kg large galloping shepherd; (3) Deep-Chested Bloat (`GDV`) Precaution — split meals and mealtime rest help guard against acute gastric torsion; and (4) Mediterranean Vector-Borne & Heat Care — dogs living in Mallorca or southern Europe require diligent year-round leishmaniasis (sandfly), heartworm, and tick prevention, plus shade/hydration for the heat-absorbing jet-black coat.",

    commonConditions: [
      "Limited published breed-specific clinical disease prevalence due to endangered island population size; precautionary large-breed orthopaedic concerns include hip dysplasia (`HD`) and elbow dysplasia (`ED`)",
      "Large deep-chested breed precaution: gastric dilatation-volvulus (`GDV` / bloat) risk if fed one large rapid meal around vigorous exercise",
      "Regional Mediterranean infectious hazards (leishmaniasis via sandflies, ehrlichiosis, heartworm) in Balearic and southern European environments",
      "Occasional folded-ear irritation (*otitis externa*) and heat stress during intense summer exertion in a solid jet-black coat"
    ],

    preventiveCare: [
      "Verify breeder commitment to genetic-diversity conservation (pedigree/molecular diversity planning avoiding close inbreeding or popular-sire overuse), stable non-fearful temperament, and precautionary radiographic hip (`HD`) and elbow (`ED`) evaluations.",
      "Follow large-breed bloat (`GDV`) prevention daily (two measured meals with calm rest before and after eating) and keep adults lean and athletic around 40 kg.",
      "Maintain diligent year-round parasite and vector-borne protection (especially sandfly/leishmaniasis, tick, and heartworm prevention in Mediterranean climates) alongside core vaccinations.",
      "Inspect folded ears weekly, brush once weekly (2–3 times weekly for long-haired *Ca cabrer*), brush teeth several times weekly, and schedule annual veterinary wellness exams."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (`HD`) and elbow dysplasia (`ED`) evaluations prior to breeding (recommended precautionary large-shepherd orthopaedic screening)",
      "Pedigree coefficient-of-inbreeding (`COI`) and molecular genetic-diversity assessment prior to mating to protect the endangered Balearic gene pool (supported by 2020 and 2024 conservation genetics research)",
      "Routine veterinary wellness, ophthalmic, cardiac, and behavioural soundness evaluations prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste, offer vet-approved dental chews, and schedule regular veterinary dental checks to keep the strong scissor bite and developed molars healthy.",

    earCare:
      "Inspect the small, folded triangular ears weekly (especially after brush or farm outings) for wax, redness, burrs, or odour, cleaning gently with a veterinarian-approved ear cleanser as needed.",

    skinCare:
      "Brush weekly with a rubber hound glove (or 2–3 times weekly for long-haired *Ca cabrer* coats), inspect elastic light-grey skin for ticks and scrapes after outdoor patrols, avoid over-bathing, and provide ample summer shade to protect the heat-absorbing black coat."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, calm, confident countryside or estate owners wanting a deeply devoted, intuitive one-owner black livestock/property guardian",
      "Ranchers, farmers, and active rural handlers with tall, securely fenced acreage able to provide 60 to 90 minutes daily of purposeful activity and patient socialization",
      "Dedicated heritage-breed stewards committed to conserving an endangered Balearic island breed"
    ],

    notIdealFor: [
      "First-time dog owners, harsh trainers, or urban apartment dwellers without secure outdoor territory",
      "Households hosting constant streams of unannounced visitors or crowded multi-dog packs (especially same-sex territorial males)",
      "Families with young toddlers or sedentary owners unable to commit to careful juvenile socialization"
    ]
  },

  funFacts: [
    "Look closely into a Majorca Shepherd Dog's eyes: its haunting, intelligent gaze must fall strictly between the golden hues of rosemary honey (lighter) and carob honey (darker)—two classic botanical flavours of its native Balearic island of Mallorca.",
    "Although most Majorca Shepherd Dogs wear a sleek 1.5-to-3-cm short jet-black coat, the breed also includes a rarer long-haired variety traditionally called *Ca cabrer* ('goat dog'), sporting slightly wavy hair over 7 cm long, feathered legs, and a richly plumed tail.",
    "Unlike most trotting shepherds, the Ca de Bestiar's signature working gait is a fast, leaping gallop in which its hind legs spread wide outside its forelegs—paired with an unusual anatomical quirk: the underside of its tail is slightly flattened for about 10 cm starting near the root.",
    "Despite being an endangered island breed traced to just 53 founders in a 2020 pedigree study, a 2024 molecular study across all six endangered Balearic dog breeds discovered that the Ca de Bestiar actually retains the highest genetic diversity of the entire archipelago (`Ho = 0.754`, `He = 0.761`).",
    "So strict is the breed's iconic jet-black identity that while tiny white markings on the chest (under 1 dm²) or a few hind toes are tolerated, even a single white toe on a front foot is an eliminating fault—yet white hairs from old working scars or natural senior facial greying are honourably exempted."
  ],

  faq: [
    {
      question: "What is a Majorca Shepherd Dog (Ca de Bestiar)?",
      answer:
        "The Majorca Shepherd Dog (*Ca de Bestiar* or *Perro de Pastor Mallorquín*) is an endangered, rustic, jet-black livestock herding and property-guarding breed from the Spanish Balearic island of Mallorca—celebrated for its enigmatic honey-coloured eyes, galloping agility, intense one-owner loyalty, and ancient island heritage."
    },
    {
      question: "How tall and heavy is a Majorca Shepherd Dog?",
      answer:
        "Mature males stand 66 to 73 cm at the withers (permissible weight 30 to 50 kg) and mature females stand 62 to 68 cm (permissible weight 25 to 45 kg), with typical adults weighing around 40 kg."
    },
    {
      question: "How long does a Majorca Shepherd Dog live?",
      answer:
        "Generally a hardy, rustic large working shepherd, the Majorca Shepherd Dog has an average life expectancy of 11 to 13 years with lean nutrition, daily countryside activity, and preventive veterinary care."
    },
    {
      question: "Are there two coat varieties of Majorca Shepherd Dog?",
      answer:
        "Yes—both strictly black (with at most tiny permitted white chest/hind-toe markings): the predominant Short-Haired variety has close-lying hair 1.5 to 3 cm long on the loin, while the rarer Long-Haired variety (*Ca cabrer*) wears slightly wavy hair over 7 cm long with feathered limbs and a plumed tail."
    },
    {
      question:
        "Is a Majorca Shepherd Dog suitable for first-time owners or apartments?",
      answer:
        "No. Extremely shy and reserved in youth, deeply sensitive, intensely devoted to one primary owner, distrustful of strangers, and strongly territorial (especially males toward strange dogs), it strictly needs an experienced, calm countryside owner with tall, securely fenced grounds."
    },
    {
      question:
        "How much exercise and grooming does a Majorca Shepherd Dog need?",
      answer:
        "Plan on 60 to 90 minutes daily of brisk walks, hiking, and purposeful tasks or secure territory patrolling. Grooming is minimal for short-haired dogs (once-weekly brushing) and moderate for long-haired *Ca cabrer* dogs (2 to 3 brushings weekly), plus regular ear and nail care."
    },
    {
      question:
        "How is the Majorca Shepherd Dog different from the Majorca Mastiff (Ca de Bou)?",
      answer:
        "Both are endangered native breeds of Mallorca, but the Ca de Bestiar is a taller, sleeker, jet-black galloping sheepdog and estate guardian (62 to 73 cm) with a non-molossoid head, whereas the Ca de Bou is a shorter, heavier-boned, broad-headed molossoid bull-baiting/guard mastiff in brindle, fawn, or black."
    },
    {
      question: "What are the main health concerns for a Majorca Shepherd Dog?",
      answer:
        "Published clinical health statistics are limited due to its small endangered population (though a 2024 Balearic study confirmed strong molecular diversity, `Ho = 0.754`); key priorities are precautionary hip and elbow dysplasia screening, large deep-chested bloat (`GDV`) precautions, Mediterranean parasite/leishmaniasis protection, and proactive genetic-diversity conservation."
    }
  ],

  references: [
    "fci-majorca-shepherd-dog-official-standard",
    "rsce-ca-de-bestiar-english-standard",
    "fci-majorca-shepherd-dog-nomenclature",
    "scc-chien-de-berger-de-majorque-profile",
    "royal-canin-ca-de-bestiar",
    "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
    "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
    "wikimedia-majorcanshepherdshort-canarian",
    "wikimedia-ca-de-bestiar-kriegerkalle"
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
          id: "fci-majorca-shepherd-dog-nomenclature",
          role: "verified",
          locator:
            "Official multilingual names: CA DE BESTIAR (CA/ES), PERRO DE PASTOR MALLORQUÍN (ES), MAJORCA SHEPHERD DOG (EN), CHIEN DE BERGER DE MAJORQUE (FR), MALLORCA-SCHÄFERHUND (DE)."
        },
        {
          id: "wikimedia-ca-de-bestiar-kriegerkalle",
          role: "cited",
          locator: "Catalan descriptive form 'Ca de pastor mallorquí'."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified directly from FCI Nomenclature No. 321 alongside the Catalan form 'Ca de Pastor Mallorquí'."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "CLASIFICACIÓN FCI: Grupo 1 Perros de pastor y perros boyeros (excepto perros boyeros suizos); Sección 1 Perros de pastor; Sin prueba de trabajo."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "ORIGEN: España (Islas Baleares)."
        },
        {
          id: "fci-majorca-shepherd-dog-nomenclature",
          role: "verified",
          locator: "País de origen de la raza: ESPAÑA."
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator:
            "Autochthonous breed of the island of Majorca (Mallorca), Balearic Islands, Spain."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Country (Spain) and Mallorca, Balearic Islands origin verified directly from FCI Standard No. 321, Nomenclature No. 321, and Alanzor Puente et al. (2020)."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Subconvex agile black Mallorcan shepherd (short-haired & long-haired 'Ca cabrer'), height 66–73 / 62–68 cm, weight around 40 kg (limits 30–50 / 25–45 kg), rosemary-to-carob honey eyes, noble one-owner stranger-wary brave temperament."
        },
        {
          id: "fci-majorca-shepherd-dog-nomenclature",
          role: "verified",
          locator:
            "Definitive FCI acceptance date: 1982-05-26; valid official standard 1982-05-26; published 2002-08-30."
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator:
            "19th-century Archduke Lluís Salvador descriptions, Jaime I / Alano & mastiff origins, 1970s recovery, 1978 club, 1980 standard draft, 2001 Royal Decree 558/2001, endangered status."
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Average life expectancy 11–13 years."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Synthesized in original prose from FCI Standard No. 321 (ES & RSCE EN), Nomenclature No. 321, SCC, Royal Canin, and Alanzor Puente et al. (2020, 2024)."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Subconvex mediolinear build (females <=3% longer than tall; muzzle=skull=ear; head=neck), 115 deg shoulder/hip, 130 deg elbow/stifle, 135 deg hock, slightly triangular non-molossoid head, rosemary-to-carob honey eyes, uncropped folded small triangular ears, black nose/lips/palate (slobbering serious fault), scissor bite (prognathism >3 mm DQ), undocked hock-length tail slightly flattened underneath, leaping gallop, elastic light-grey skin, short (1.5–3 cm) & long ('Ca cabrer' >7 cm) varieties, strictly black with tiny permitted chest/hind-toe white (white forefoot toe DQ), height 66–73 / 62–68 cm, weight around 40 kg (limits 30–50 / 25–45 kg)."
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator:
            "Corroborates all anatomical ratios, angles, eliminating limits, and male archetype (71 cm, 41 kg)."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "All anatomical ratios, joint angles, disqualifications, coat varieties, and metric height/weight follow FCI Standard No. 321 (1982/2002) and RSCE English Standard."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "TAMAÑO Y PESO: Altura a la cruz: Entre 66 y 73 cm para los machos; Entre 62 y 68 cm para las hembras (+/- 1 cm admitted)."
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator:
            "XII. Size and weight: Height at withers: Between 66 and 73 cm for males; Between 62 and 68 cm for females."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Preserved verbatim in published whole-number unit of centimetres (males 66 to 73 cm, females 62 to 68 cm) from official FCI Standard No. 321 and RSCE without conversion."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "TAMAÑO Y PESO: Peso: En torno a 40 kg; FALTAS DESCALIFICANTES: Peso de menos de 30 kg y de más de 50 kg en los machos, peso de menos de 25 kg y de más de 45 kg en las hembras."
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator:
            "Weight: Around 40 kg; Eliminating faults: under 30 kg and more than 50 kg in males, under 25 kg and more than 45 kg in females."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Preserved verbatim in published whole-number unit of kilograms (official permissible limits: males 30 to 50 kg, females 25 to 45 kg; typical weight around 40 kg noted in prose) from FCI Standard No. 321 without conversion."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Breed specifics: Avg life expectancy: 11–13 years."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Verified from Royal Canin breed profile (11–13 years)."
    },

    "physical.sheddingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "MANTO: Short flat 1.5–3 cm coat with very thin scant undercoat (most common); long-haired variety >7 cm with seasonal winter growth and thin undercoat."
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Key facts: Requires minimal grooming."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Moderate seasonal shedding across short and long coat varieties."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "FALTAS GRAVES: Perros que babean ('Slobbering dogs' is a serious fault); tight close-fitting black lips."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Tight black lips keep drooling minimal; slobbering is explicitly penalized as a serious fault."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "COMPORTAMIENTO/TEMPERAMENTO: Great nobility, one-owner dog accepting strangers with difficulty, intelligent, docile, affectionate, extremely shy and reserved in youth, deep sentimentalism, loyal unto death, thoughtful gaze, brave and quarrelsome; aggressive or overly shy disqualified."
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator:
            "Corroborates exact one-owner, youth-shy, sensitive, brave, quarrelsome guardian traits."
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator:
            "Documents strong guarding/property-defense function and owner preference for males for guarding."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Strictly one-owner devotion, accepts strangers with difficulty, brave and quarrelsome, intelligent and docile with master"
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "cited",
          locator: "Fierce house and livestock guardian"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting maximum protectiveness, minimal stranger openness, combative same-sex dog territoriality, and strong one-owner loyalty."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Galloping pastoral/guarding working dog; extremely shy in youth and deeply sensitive; short or long black coat"
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "cited",
          locator: "Minimal grooming needs; strong watchdog"
        }
      ],
      verifiedOn: null,
      note:
        "General large Mediterranean shepherd-guardian care balancing calm early socialization, purposeful rural activity, and straightforward coat maintenance."
    },

    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Herding, guard, and defense dog built for strength and agility with rapid gallop as preferred working gait."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Large agile galloping sheepdog and estate guardian; primary registries do not publish an exact daily minute figure"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) matching a large agile pastoral guardian."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Large 62–73 cm rural livestock/estate guardian that accepts strangers with difficulty and is quarrelsome"
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "cited",
          locator: "Traditional rural estate and mountain-shepherd guardian"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability assessment reflecting large size, territorial guarding drive, and rural working heritage."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator:
            "Bred for rural estate/house guarding and pastoral management in Mallorca."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Balearic Islands (Mallorca) Mediterranean origin; scant thin undercoat and jet-black coat."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Independent estate guardian yet deeply sentimental and devoted to one owner"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate balancing calm territorial watchfulness with deep one-owner emotional attachment."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Large ~40 kg athletic build (eliminating faults for gauntness or visible obesity); primary registries publish no breed-specific diet formula"
        }
      ],
      verifiedOn: null,
      note:
        "General large deep-chested working shepherd nutrition and bloat-safe feeding guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Large deep-chested build; no exact meal count specified by primary registries"
        }
      ],
      verifiedOn: null,
      note:
        "Standard large-breed bloat-safe split meal schedule (3–4 puppy meals, 2 adult/senior meals)."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator:
            "Animals 2020 (PMC7602865, PMID 33081143): Endangered Balearic breed traced to 53 founders (17 breeders, 198 owners) with low historical pedigree inbreeding F = 0.27% (subpopulations 0.27%–1.20%)."
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator:
            "Int J Mol Sci 2024 (PMID 38473952): Highest molecular genetic diversity among 6 endangered Balearic breeds (6.17 mean alleles, Ho = 0.754, He = 0.761), with HWE deviations in 5 markers calling for proactive breeding management."
        },
        {
          id: "scc-chien-de-berger-de-majorque-profile",
          role: "verified",
          locator:
            "Confirms breed is rare even in Spain, limiting large-scale epidemiological datasets."
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Average life expectancy 11–13 years."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Synthesizes Alanzor Puente et al. (2020, 2024), SCC, and Royal Canin transparently while noting limited formal international veterinary disease prevalence data."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-chien-de-berger-de-majorque-profile",
          role: "cited",
          locator:
            "Small population limits formal breed-specific clinical prevalence statistics"
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Large 62–73 cm deep-chested black shepherd with folded ears"
        }
      ],
      verifiedOn: null,
      note:
        "Transparently reflects limited published breed-specific clinical datasets while noting precautionary large-shepherd orthopaedic (HD/ED), bloat (GDV), folded-ear, and Mediterranean vector-borne care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "cited",
          locator:
            "Calls for informed breeding decisions and proactive genetic management"
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Functional clinical health, lean athletic condition around 40 kg, folded ears"
        }
      ],
      verifiedOn: null,
      note:
        "General preventive veterinary care protocol tailored to large Mediterranean pastoral guardians."
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "cited",
          locator: "Recommends proactive genetic-diversity breeding management"
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Only functionally and clinically healthy dogs should be bred"
        }
      ],
      verifiedOn: null,
      note:
        "Precautionary large-shepherd hip/elbow and conservation genetic-diversity screening recommendations (no mandatory international kennel-club DNA panel exists)."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Strong white scissor bite with developed molars."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Small high-set folded triangular uncropped ears."
        }
      ],
      verifiedOn: null,
      note: "Routine weekly folded-ear inspection and gentle cleaning guidance."
    },

    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Key facts: Requires minimal grooming."
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "Elastic wrinkle-free hard light-grey skin under short (1.5–3 cm) or long (>7 cm) black coat."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Grounded in Royal Canin grooming guidance and FCI skin/coat anatomy."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator:
            "One-owner dog accepting strangers with difficulty, extremely shy in youth, deeply sensitive, brave and quarrelsome"
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "cited",
          locator: "Traditional rural livestock and house guardian"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing profound loyalty and low short-coat upkeep against extreme juvenile shyness, intense territoriality, stranger distrust, and large rural space needs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Rosemary-to-carob honey eyes, long-haired 'Ca cabrer' (>7 cm), leaping gallop gait, tail flattened underneath for ~10 cm starting ~8 cm from base, single white forefoot toe DQ, scar/age white hairs exempt."
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "53 founders in the endangered reference population."
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator:
            "2024 molecular study across 6 endangered Balearic breeds confirming Ca de Bestiar had the highest genetic diversity (Ho = 0.754, He = 0.761)."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified Balearic morphological, colour-rule, working-gait, and conservation-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator:
            "Mallorcan origin, height (66–73 / 62–68 cm), weight (~40 kg; limits 30–50 / 25–45 kg), short vs long 'Ca cabrer' coats, one-owner stranger-wary temperament"
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Lifespan (11–13 yr), minimal grooming"
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator:
            "Highest molecular diversity among 6 Balearic breeds (Ho = 0.754), distinction from Ca de Bou"
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "FAQ answers synthesize FCI Standard No. 321 (ES & RSCE EN), Nomenclature No. 321, SCC, Royal Canin, and Alanzor Puente et al. (2020, 2024) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-16"
};
