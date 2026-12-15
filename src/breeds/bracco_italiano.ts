import type { Breed } from "../schema/breed.types";

export const bracco_italiano: Breed = {
  slug: "bracco-italiano",
  name: "Bracco Italiano",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Italian Pointing Dog",
    "Italian Pointer",
    "Braque Italien",
    "Italienischer Vorstehhund",
    "Braco Italiano"
  ],

  group: "Sporting",

  origin: {
    country: "Italy",
    region: "Northern Italy (historically Piedmont and Lombardy)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bracco_Italiano.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Bracco_Italiano.jpg",
      title: "Bracco Italiano.jpg",
      description:
        "An adult male white-and-orange Bracco Italiano standing outdoors, highlighting its sturdy, nearly square sporting build, chiseled angular head with divergent skull-and-muzzle lines, long inward-folding ears, soft double throat dewlap, and short glossy coat.",
      creator: "Mohawk28",
      uploader: "Yuval CT (transferred from de.wikipedia)",
      capturedOn: "2004-10-27",
      uploadedOn: "2007-10-03",
      width: 816,
      height: 596,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Mohawk28, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Bracco_Italiano.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bracco_italiano_in_zuidermeer_nl.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Bracco_italiano_in_zuidermeer_nl.jpg",
      title: "Bracco italiano in zuidermeer nl.jpg",
      description:
        "Adult Bracchi Italiani moving across open countryside, displaying their lean muscular legs, raised head carriage, and tireless ground-covering extended trot.",
      creator: "Rei Momo",
      uploader: "Rei Momo",
      capturedOn: "2010-05-05",
      uploadedOn: "2010-05-09",
      width: 800,
      height: 399,
      licenseId: "public-domain",
      attribution:
        "Photo by Rei Momo, via Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Bracco_italiano_in_zuidermeer_nl.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cucciolo-bracco-italiano.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Cucciolo-bracco-italiano.JPG",
      title: "Cucciolo-bracco-italiano.JPG",
      description:
        "A young Bracco Italiano puppy showing its soulful oval eyes, long supple low-set drop ears, broad fleshy nose, and spotted white-and-orange coat.",
      creator: "Rei Momo",
      uploader: "Rei Momo",
      capturedOn: null,
      uploadedOn: "2009-02-24",
      width: 800,
      height: 833,
      licenseId: "public-domain",
      attribution:
        "Photo by Rei Momo, via Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Cucciolo-bracco-italiano.JPG.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "An ancient, noble Italian pointing dog standing 55 to 67 cm tall and weighing 25 to 40 kg, recognized by its chiseled head with divergent skull-and-muzzle lines, long inward-folding ears, tireless extended trot, and gentle, devoted indoor nature.",

    description:
      "The Bracco Italiano—also called the Italian Pointing Dog—is a large, powerful, harmoniously muscled bird dog with a nearly square outline, lean sinewy legs, and a broad chest reaching the elbows. Males measure 58 to 67 cm at the withers and females 55 to 62 cm, with adult weights between 25 and 40 kg in balance with height. Its signature feature is a markedly chiseled, angular head measuring four-tenths of withers height, showing clear sculpting beneath the eyes, equal skull and muzzle lengths, and distinctly divergent top lines across skull and muzzle rather than parallel or converging planes. A broad pink, flesh-coloured, or brown nose (never black) projects slightly past thin upper lips that meet in an inverted 'V' over a scissor or acceptable pincer bite. Fairly large, soulful oval eyes in dark ochre or brown sit within close-fitting eyelids, framed by long, supple, inward-folding ears that reach the nose tip without pulling. A strong neck with a soft double throat dewlap flows into well-marked withers, a gently two-planed back sloping to mid-back before arching subtly across a short muscular loin to a 30-degree croup, and a straight tapering tail held level in motion. Its short, dense, glossy coat appears in two traditional colour groups—White-Orange/Amber and Chestnut/Liver Roan (valued for a warm metallic 'monk's frock' tone; black pigment, tricolour, or albinism are not accepted). Serene, affectionate, and eager to cooperate at home, this athletic pointer needs more than 2 hours of vigorous daily outdoor exercise alongside careful screening for hereditary kidney disease (familial renal amyloidosis), hip and elbow dysplasia, and limited genetic diversity.",

    history:
      "One of Europe's oldest pointing breeds, the Bracco Italiano was already depicted in fourteenth-century Italian frescoes as an upland bird-hunting dog matching the modern breed's outline and working style. Originating in northern Italy from a historic blend of lighter Piedmontese and heavier Lombard pointing types, it transitioned smoothly from finding quail, partridge, and francolin for Renaissance falconers and net hunters—with Tuscan dogs gifted to the French royal court in the fifteenth century—into an accomplished upland pointing and retrieving gun dog. After slipping into an overly heavy, sluggish type during the late nineteenth century, dedicated Italian breeders restored its lean, agile working form after World War II, finalizing modern breed guidelines in February 1949, establishing the Italian parent society in November 1949, and securing international acceptance in June 1956. Introduced to Britain and the United States during the 1990s, it achieved full American sporting recognition in 2022 while remaining a carefully preserved, specialized hunting companion.",

    originalPurpose:
      "Ancient Italian versatile upland bird-pointing dog and natural retriever bred to range across varied terrain at a fast, wide extended trot and locate feathered game by scent.",

    currentRoles: [
      "Versatile upland Hunt-Point-Retrieve (HPR) bird dog and working gun dog",
      "Endurance sporting partner for hunt tests, mantrailing, nosework, obedience, and agility",
      "Gentle, deeply affectionate rural family companion for very active countryside owners"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 58,
        max: 67
      },
      female: {
        min: 55,
        max: 62
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 25,
        max: 40
      },
      female: {
        min: 25,
        max: 40
      }
    },

    lifespanYears: {
      min: 10,
      max: 14
    },

    coatType:
      "Short, dense, glossy smooth single coat (shorter and finer on the head, ears, front of legs, and feet) over tough, pliable skin pigmented pink to brown in harmony with coat colour; any trace of black pigment on skin, nose, eyelids, or nails is a disqualifying fault.",

    coatLength: "Short",

    coatColors: [
      "White, white with orange or dark-amber patches, and white speckled with pale orange (orange roan — White-Orange group)",
      "White with brown or chestnut patches, and white speckled with brown or chestnut (liver/chestnut roan, prized for a warm metallic 'monk's frock' shade — Chestnut Roan group; symmetrical facial mask preferred though absence is tolerated; black, white-and-black, tricolour, fawn, hazel, solid non-white colours, tan points, albinism, or black pigment traces are not accepted)"
    ],

    sheddingLevel:
      "Moderate; the short, dense glossy coat sheds steadily year-round and stays tidy with once-weekly brushing",

    droolingLevel:
      "Moderate to high; thin floppy upper lips and a soft double throat dewlap create noticeable drooling after drinking, eating, or fast outdoor trotting",

    distinctiveFeatures: [
      "Powerful, noble, nearly square Italian pointing dog with lean sinewy legs, well-defined musculature, and a signature fast, tireless extended trot with the nose held higher than the topline",
      "Preferred withers height of 58 to 67 cm in males and 55 to 62 cm in females (55 to 67 cm overall; deviations beyond 2 cm are serious faults)",
      "Adult weight of 25 to 40 kg balanced to height",
      "Unmistakable chiseled, angular head (four-tenths of withers height; skull width at cheekbones under half its length) with pronounced sculpting below the eyes, equal skull and muzzle lengths, slight stop, prominent occiput, and divergent skull-and-muzzle axes",
      "Broad pink, flesh-coloured, or brown nose (never split or black), thin upper lips forming an inverted 'V' below the nose, and a scissor or acceptable pincer bite",
      "Fairly large, soulful oval dark-ochre or brown eyes set semi-laterally in tight eyelids (free of inward or outward rolling) paired with long supple inward-folding ears reaching the nose tip without stretching",
      "Strong neck carrying a soft double dewlap, two-planed topline (sloping gently from withers to the 11th dorsal vertebra, then arching lightly across the loin to a 30-degree croup), broad elbow-deep chest, and straight tapering tail carried level (natural length not below the hock, or 15–25 cm where legally docked for hunting)",
      "Short, dense glossy coat in White-Orange/Amber or Chestnut/Liver Roan with pink-to-brown pigmentation completely free of black"
    ]
  },

  temperament: {
    traits: [
      "Gentle, calm, even-tempered, loyal, sensitive, and deeply affectionate—a peaceful indoor companion that bonds closely with its people",
      "Tough, adaptable, reliable, and enthusiastic outdoors, working marshes, woods, and rocky uplands tirelessly with a fine nose and natural retrieving instinct",
      "Intelligent, docile, and genuinely eager to learn under patient, upbeat positive training—emotionally sensitive to shouting or harsh corrections",
      "Generally friendly, steady, and polite with respectful children, visitors, and other dogs",
      "Needs extensive daily running and scent work (more than 2 hours per day); too little exercise leads to restlessness and frustration"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 2,
      trainability: 4,
      barking: 2,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an untiring upland bird dog built for a fast, wide extended trot over hours of fieldwork, mature adults require more than 2 hours daily of brisk countryside walking, free running, and scent-pointing activity",

      minutesPerDay: {
        min: 120,
        max: 150
      },

      activities: [
        "Upland bird hunting, pointing, and land or water retrieving where legally practiced",
        "Structured sporting and scent work including hunt tests, mantrailing, nosework, and tracking",
        "Long countryside trail hikes, canicross, and free-running in large securely fenced rural areas",
        "Reward-based retrieving games, obedience, and agility once fully grown"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Easy coat upkeep—brush once weekly with a rubber grooming mitt or soft bristle brush to lift loose short hair and maintain the glossy finish.",

      bathing:
        "Bathe only occasionally when muddy from field outings, using a gentle dog shampoo.",

      notes: [
        "Inspect, gently clean, and thoroughly dry the very long, inward-folded drop ears at least weekly—and after every wet field or water session—to help prevent outer ear infections (otitis externa).",
        "Wipe saliva from the thin floppy upper lips and soft double neck dewlap as needed, and check lower eyelids for dust or grass seeds after upland outings.",
        "Trim curved nails regularly, inspect oval paw pads and optional hind dewclaws after rough terrain, and brush teeth several times a week."
      ]
    },

    training: {
      difficulty:
        "Low to moderate; bright, docile, and eager to work alongside a calm, consistent handler—maturing steadily and responding best to gentle, encouraging positive reinforcement",

      tips: [
        "Keep training calm, upbeat, and reward-driven using food and retrieving play; this emotionally sensitive pointer shuts down under harsh corrections or loud voices.",
        "Channel natural pointing, scenting, and carrying instincts early into reliable recall, steady impulse control, and gentle retrieving drills.",
        "Establish dependable long-line recall before off-leash outings in bird-rich countryside, as fresh game scent draws intense focus.",
        "Protect developing hips and elbows in growing large puppies by avoiding high-impact jumping and repetitive hard-surface running until skeletal maturity."
      ],

      socialization:
        "Calm, positive early puppy socialization with varied people, friendly dogs, rural and town sounds, and gentle handling supports its poised, even-tempered adult character."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and mild four-season climates—tough and adaptable across active outdoor terrain, though its short smooth single coat calls for a warm dry indoor bed and a fitted coat during cold wet inactivity",
        "Best suited to a large rural house with a large, securely fenced garden; urban apartments do not fit its >2 hours daily exercise demand and large 25-to-40-kg athletic build",
        "Deeply people-oriented indoor companion that thrives closely with active owners rather than isolated outdoors"
      ],

      aloneTimeTolerance:
        "Low; closely bonded and sensitive, a Bracco Italiano left alone for long workdays without vigorous daily exercise and human company quickly becomes lonely and restless."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced active large-breed dog food matched to life stage and fieldwork intensity, using a controlled large-breed growth formula for puppies.",

    feedingFrequency: {
      puppy:
        "Three measured meals daily until about six months of age on a controlled large-breed growth diet to support healthy hip and elbow development.",
      adult:
        "Two measured meals daily on a steady schedule to fuel stamina while helping reduce deep-chested bloat (GDV) risk.",
      senior:
        "Two smaller portion-controlled meals daily tailored to support senior kidney, joint, and digestive health."
    },

    guidelines:
      "Keep this muscular, lean-limbed 25-to-40-kg pointer trim so the ribs remain easy to feel and its extended trot stays effortless—extra weight strains hips and elbows. Because its broad, deep chest carries typical large-pointer vulnerability to acute bloat (GDV), split adult rations into two daily meals, use a slow-feeder bowl for fast eaters, and ensure 60 to 90 minutes of quiet rest around mealtimes. Keep clean water continuously available and watch thirst and urination patterns closely given breed awareness of hereditary kidney disease.",

    considerations: [
      "Ask your veterinarian about routine annual urinalysis including urine protein-to-creatinine ratio (UP/C) testing, since early detection of proteinuria is vital for managing familial kidney disease.",
      "Feed growing puppies controlled large-breed growth rations rather than excess calcium or calories to help lower hip and elbow dysplasia risk.",
      "Transition gradually between diets over five to seven days."
    ],

    note:
      "Daily calorie intake differs markedly between a 25-kg companion female and a hard-working 40-kg hunting male. Consult a veterinarian to tailor daily gram portions."
  },

  health: {
    overview:
      "The Bracco Italiano is a resilient, athletic upland pointer with a typical lifespan of 10 to 14 years (while British guidance conservatively places average longevity under 10 years, partly reflecting small local numbers and serious kidney-disease cases). Responsible breeding and lifelong veterinary care focus on five documented priorities: (1) Familial Nephropathy / Glomerular Amyloidosis — the breed's most serious peer-reviewed hereditary disorder; a 2021 US veterinary study of 8 related Bracchi Italiani with proteinuric kidney disease confirmed glomerular amyloidosis in 6 dogs (alongside 1 nephrosclerosis and 1 nonamyloidotic fibrillar glomerulopathy), reporting poor appetite and proteinuria in young-to-middle-aged dogs with a median survival of 75 days after clinical onset, whereas a 2026 case report documented over 5 years of clinical remission in a 4-year-old female with severe suspected familial proteinuria managed early with telmisartan—underscoring why routine urine protein:creatinine (UP/C) screening is crucial for breeders and owners; (2) Hip Dysplasia (HD) and Elbow Dysplasia (ED) — core North American and British radiographic screening priorities in this 25-to-40-kg sporting dog; (3) Ocular and Eyelid Structure — entropion, ectropion, and inherited eye disorders (monitored via specialist veterinary eye exams while avoiding overly loose facial skin); (4) Narrow Genetic Diversity — an Italian pedigree analysis of 24,613 Bracchi Italiani (9,006 living breeding dogs: 33.92% inbred, mean inbreeding 6.7%, effective population size 38.86, with just 9 ancestors accounting for over 50% of genetic variability) highlighted the importance of limiting popular-sire overuse; and (5) Deep-Chested Gastric Dilatation-Volvulus (GDV / Bloat) and Chronic Otitis Externa in its long inward-folded ears.",

    commonConditions: [
      "Familial nephropathy / glomerular amyloidosis — serious hereditary proteinuric kidney disease documented in Bracchi Italiani (2021 8-case study: 6/8 glomerular amyloidosis with poor prognosis once clinical signs appear; 2026 case report showing long-term remission with early telmisartan treatment); warrants routine urine protein:creatinine (UP/C) screening in young and middle-aged adults",
      "Hip dysplasia (HD) and elbow dysplasia (ED) — primary pre-breeding orthopaedic screening priorities across North American and British health programs in this large 25-to-40-kg pointer",
      "Eyelid and ocular disorders (entropion, ectropion, cherry eye, and inherited cataracts or retinal changes) — core pre-breeding eye-screening targets, reduced by selecting close-fitting oval eyelids without excessive loose facial skin",
      "Otitis externa (outer ear infections) — frequent everyday anatomical issue in the very long, inward-folding drop ears that trap moisture and field debris",
      "Gastric dilatation-volvulus (GDV / bloat) — acute life-threatening stomach twisting risk shared by large, deep-chested sporting pointers",
      "Narrow genetic diversity / rising inbreeding — documented in a 24,613-dog Italian pedigree study where just 9 ancestors explained over 50% of living genetic variability, making careful mate selection a key breeding priority"
    ],

    preventiveCare: [
      "Verify documented pre-breeding health clearances for both parents across all core screenings: radiographic hip and elbow dysplasia evaluations, specialist veterinary ophthalmologist eye examination, kidney health testing (urine protein:creatinine ratio [UP/C] and family history free of renal amyloidosis), and low-inbreeding mating plans.",
      "Include routine annual urinalysis with UP/C measurement in adult wellness exams, and seek prompt veterinary care if a young or middle-aged dog shows reduced appetite, increased thirst or urination, unexplained lower-limb joint swelling, or weight loss.",
      "Clean and dry the long inward-folded ears weekly (and after every swim or wet hike), split adult meals into two daily feedings with 60 to 90 minutes of calm post-meal rest for bloat safety, and keep adults lean.",
      "Stay current on core vaccinations, year-round tick, flea, and parasite prevention, nail trims, toothbrushing, and annual veterinary wellness checks."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia (HD) evaluation (core North American and British health screening)",
      "Pre-breeding radiographic elbow dysplasia (ED) evaluation (core North American and British health screening)",
      "Pre-breeding specialist veterinary ophthalmologist eye examination (checking for entropion, ectropion, and inherited eye conditions)",
      "Kidney health screening — serial urinalysis / urine protein-to-creatinine ratio (UP/C) and blood chemistry before and during breeding life (core screening for familial nephropathy / amyloidosis)",
      "Genetic-diversity and inbreeding-coefficient management prior to breeding (key breeding priority supported by Italian pedigree studies)"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the scissor or pincer bite and gums healthy.",

    earCare:
      "Inspect, gently clean, and thoroughly dry the long, supple, inward-folded drop ears weekly—and promptly after wet field outings or swimming—checking for grass seeds, burrs, odour, or redness.",

    skinCare:
      "Brush the short, dense glossy coat weekly, wipe drool from the thin upper lips and soft double dewlap folds as needed, and check oval paw pads, optional hind dewclaws, and skin for thorns or ticks after outdoor runs."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Upland bird hunters and highly active countryside enthusiasts living in a large rural house with a large, securely fenced yard",
      "Patient, affectionate, outdoorsy families able to commit more than 2 hours daily to brisk countryside exercise, trail running, or scent work",
      "Owners who appreciate a soulful, sensitive, drooling sporting companion and prioritize thorough pre-breeding kidney, hip, elbow, and eye health clearances"
    ],

    notIdealFor: [
      "City dwellers, apartment residents, small yards, or low-activity households unable to provide more than 2 hours of vigorous daily outdoor exercise",
      "Busy owners leaving a sensitive, closely bonded dog alone for long workdays, or households that dislike drool",
      "Impatient handlers using harsh training methods, or frail seniors unable to handle an enthusiastic 25-to-40-kg sporting pointer"
    ]
  },

  funFacts: [
    "Fourteenth-century Italian frescoes already show pointing dogs matching the modern Bracco Italiano's sculpted outline and bird-hunting role, and historical accounts describe Tuscan Bracchi being gifted to the French royal court in the fifteenth century.",
    "Unlike most dogs whose skull and muzzle top lines run parallel, the Bracco Italiano's sculpted head features deliberately divergent skull-and-muzzle axes—so much so that converging planes are considered a disqualifying fault.",
    "Its prized liver/chestnut roan coat is traditionally admired in Italy for a warm, metallic-sheened tone compared to a Renaissance monk's frock ('tonaca di frate'), while any trace of black pigment anywhere on the coat, nose, skin, or nails is not accepted.",
    "Rather than galloping across fields like many pointers, the Bracco Italiano was developed for a signature, tireless, ground-covering extended fast trot with its head held above the topline to catch airborne bird scent.",
    "An Italian pedigree analysis of 24,613 Bracchi Italiani recorded between 1970 and 2011 found that just 9 influential ancestors accounted for more than half of the living breeding population's genetic variability, showing why conscientious breeders prioritize genetic diversity alongside kidney and joint testing."
  ],

  faq: [
    {
      question: "What is a Bracco Italiano?",
      answer:
        "The Bracco Italiano (Italian Pointing Dog) is one of Europe's oldest versatile bird-hunting pointers, hailing from northern Italy and known for its chiseled angular head with divergent skull-and-muzzle planes, long inward-folding ears, short glossy White-Orange or Chestnut Roan coat, tireless extended fast trot, and calm, sensitive home manners."
    },
    {
      question: "How tall and heavy is a Bracco Italiano?",
      answer:
        "Preferred height at the withers is 58 to 67 cm for males and 55 to 62 cm for females (55 to 67 cm overall), with adult weight ranging from 25 to 40 kg in proportion to height."
    },
    {
      question: "How long does a Bracco Italiano live?",
      answer:
        "Typical lifespan is 10 to 14 years with lean feeding, steady daily exercise, and attentive veterinary care, although some British guidance conservatively lists average longevity under 10 years due to small local populations and severe hereditary kidney cases."
    },
    {
      question:
        "Can a Bracco Italiano live in an apartment or with first-time owners?",
      answer:
        "No—city apartment living is generally a poor match. Even though it is calm and loving indoors, its large 25-to-40-kg frame, need for more than 2 hours of vigorous daily countryside exercise and scent work, and sensitive temperament suit a large rural home with a large fenced yard and an active, patient owner."
    },
    {
      question:
        "How much grooming, shedding, and drooling should I expect from a Bracco Italiano?",
      answer:
        "Coat upkeep is simple: the short, dense glossy coat sheds moderately and stays neat with weekly brushing and occasional baths. However, expect noticeable drooling from its thin floppy upper lips and soft double dewlap, plus routine weekly cleaning and drying of its very long inward-folded drop ears to prevent ear infections."
    },
    {
      question:
        "Are Bracchi Italiani good with children, other dogs, and training?",
      answer:
        "Yes—they are remarkably gentle, steady, affectionate with respectful children, and sociable with other dogs. Intelligent, docile, and eager to learn under calm, upbeat positive reinforcement, they are emotionally sensitive and should never be trained with harshness or shouting."
    },
    {
      question: "How is a Bracco Italiano different from a Spinone Italiano?",
      answer:
        "Both are ancient, noble Italian versatile pointers sharing a gentle character, divergent skull-and-muzzle head planes, and tireless extended trot, but the Bracco Italiano wears a sleek, short, glossy smooth coat on a leaner outline, while the Spinone Italiano has a dense, harsh wire coat with a prominent beard and eyebrows."
    },
    {
      question: "What are the main health concerns for a Bracco Italiano?",
      answer:
        "The most serious breed-specific hereditary risk is familial nephropathy / glomerular amyloidosis (a proteinuric kidney disease documented in 2021 and 2026 veterinary publications, making routine urine protein:creatinine ratio [UP/C] screening important). Other core concerns include hip and elbow dysplasia, eyelid and eye issues (entropion/ectropion), outer ear infections in its long ears, deep-chested bloat (GDV), and maintaining genetic diversity."
    }
  ],

  references: [
    "fci-bracco-italiano-official-standard",
    "fci-bracco-italiano-nomenclature",
    "rkc-bracco-italiano-breed-standard",
    "rkc-bracco-italiano-breed-profile",
    "akc-bracco-italiano-breed-profile",
    "american-kennel-club-sporting-group-health-testing",
    "pubmed-inman-2021-bracco-italiano-nephropathy",
    "pmc-inman-2026-bracco-italiano-proteinuria-remission",
    "ijas-cecchi-2013-bracco-italiano-pedigree-diversity",
    "wikimedia-bracco-italiano-mohawk28",
    "wikimedia-bracco-italiano-zuidermeer-reimomo",
    "wikimedia-bracco-italiano-puppy-reimomo",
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
          locator: "Taxonomic name: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Verified domestic dog taxonomy from NatureServe Explorer / ITIS."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-nomenclature",
          role: "verified",
          locator: "Official multilingual names: ITALIAN POINTING DOG (EN), BRAQUE ITALIEN (FR), ITALIENISCHER VORSTEHHUND (DE), BRACO ITALIANO (ES)."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Notes common English name 'Italian Pointer'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: 'Italian Pointer', 'Italian Pointing Dog'."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified from FCI Nomenclature No. 202, RKC Breeds A to Z, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 7 Pointing Dogs; Section 1 Continental pointing dogs, Type 'Braque'; With working trial."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group."
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: 'Sporting'."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "User-facing group label kept concise and free of registry or trial wording per Rule 5; corroborated by AKC Sporting Group, The Dog API, RKC Gundog Group, and FCI Group 7."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "ORIGIN: Italy; ancient Italian pointing dog depicted in 14th-century frescoes."
        },
        {
          id: "fci-bracco-italiano-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: ITALY."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: 'Italy'; breed.history notes Piedmontese and Lombard Pointer heritage."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Country (Italy) and historical northern Italian regional heritage verified across FCI Standard No. 202, AKC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (14th-century frescoes, net hunting to shooting, fast wide trot, natural retriever), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (head 4/10 withers height, divergent cranio-facial axes), COAT, COLOUR, SIZE AND WEIGHT (58-67 / 55-62 cm; 25-40 kg)."
        },
        {
          id: "fci-bracco-italiano-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1956-06-07; two CACIB varieties (White-Orange, Chestnut Roan)."
        },
        {
          id: "ijas-cecchi-2013-bracco-italiano-pedigree-diversity",
          role: "verified",
          locator: "ENCI definitive standard approved February 1949; SABI founded November 1949; 15th-century Tuscan gifts to French court."
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Introduced to US in 1990s; AKC Sporting Group recognition 2022; Piedmontese and Lombard Pointer merger."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "UK arrival in 1990s; >2 hours daily exercise."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate ancient Italian pointing/retrieving role and Piedmontese/Lombard Pointer origins."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesized in original prose from FCI Standard No. 202, FCI Nomenclature No. 202, RKC, AKC, Cecchi et al. (2013/2016), and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "Almost square powerful lean-limbed build, head 4/10 of withers height with lower-orbital chiselling, equal skull/muzzle length, divergent cranio-facial axes (convergence DQ), voluminous pink/flesh/brown nose (split nose DQ), thin upper lips forming inverted 'V', scissor or pincer bite (overshot DQ; accentuated undershot severe fault), oval dark-ochre/brown eyes with tight lids (wall eye DQ), long supple inward-turning ears to nose tip, powerful neck with soft double dewlap, two-planed topline (withers to 11th dorsal vertebra, slight lumbar arch to 30° croup), straight tapering horizontal tail (not below hock, or 15-25 cm if docked), extended fast trot with nose higher than topline, short dense glossy coat over tough elastic skin free of black pigment (black/tricolour/albinism DQ), height (58-67 / 55-62 cm) and weight (25-40 kg)."
        },
        {
          id: "rkc-bracco-italiano-breed-standard",
          role: "verified",
          locator: "Corroborates divergent planes, chiselling under eyes, long inward-folding ears, pink-to-dark-brown pigment never black, height 58-67 / 55-62 cm, weight 25-40 kg."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide list including disqualifying black, black and tan, blue, brindle, merle, and tricolour."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "All anatomical proportions, divergent skull/muzzle axes, monk's-frock roan colour, and disqualifications follow FCI Standard No. 202 (2015) and RKC Standard (2025); The Dog API's generic 17-colour species list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: 55-67 cm; Preferred size for males: 58-67 cm; Preferred size for females: 55-62 cm."
        },
        {
          id: "rkc-bracco-italiano-breed-standard",
          role: "verified",
          locator: "Size: Height at withers: dogs 58-67 cms, bitches 55-62 cms."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: males 58-67 cm, females 55-62 cm."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Preserved verbatim in centimetres (males 58 to 67 cm, females 55 to 62 cm) from FCI Standard No. 202, RKC Standard, and corroborated by The Dog API."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Weight: Between 25 and 40 kg depending on size."
        },
        {
          id: "rkc-bracco-italiano-breed-standard",
          role: "verified",
          locator: "Size: Weight 25-40 kgs, in proportion to height."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 25-40 kg."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Preserved verbatim in kilograms (25 to 40 kg) from FCI Standard No. 202, RKC Standard, and corroborated by The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Average sizes and life expectancy: Life Expectancy: 10-14 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-14 years."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "RKC lists conservative category 'Under 10 years'."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Verified from AKC breed profile and The Dog API (10–14 years), noting RKC's conservative 'Under 10 years' category in health overview and FAQ."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds: Yes; Grooming: Once a week."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "Lips: Upper lips well developed, thin and floppy without being flaccid; Neck: throat shows a soft double dewlap."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Well-developed floppy upper lips and soft double dewlap cause moderate-to-high drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Tough and adapted to all types of hunting, reliable, endowed with excellent ability to understand, docile and easy to train; aggressive or overly shy disqualified."
        },
        {
          id: "rkc-bracco-italiano-breed-standard",
          role: "verified",
          locator: "Temperament: Hardy and adaptable, gentle and even tempered; dignified and intelligent."
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Intelligent, affectionate, enthusiastic; gentle in the home and tireless in the field."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, intelligent, affectionate, loyal, calm, docile, adaptable."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "cited",
          locator: "Docile, reliable, easy to train, tough all-terrain hunter"
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "Affectionate, gentle indoors, enthusiastic high-energy field worker"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting maximum family affection and outdoor sporting energy, strong positive-reward trainability, low independence, and quiet household manners."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "More than 2 hours daily exercise, large house, country living, large garden, weekly grooming"
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "Gentle indoor companion and tireless upland gun dog; positive training"
        }
      ],
      verifiedOn: null,
      note:
        "General versatile-pointer care balancing >2 hours daily countryside scenting/trotting, minimal coat brushing, diligent long-ear hygiene, and kidney/bloat vigilance."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Tireless in the field; versatile upland gun dog."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day adult baseline"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range (120 to 150 minutes) matching RKC >2 hours/day guidance."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Town or country: Country; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Large house, country living, and large garden."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "Italian origin; short, dense glossy smooth single coat over tough elastic skin."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "Deeply affectionate, sensitive sporting companion"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment reflecting strong handler bonding and high exercise needs."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-inman-2021-bracco-italiano-nephropathy",
          role: "cited",
          locator: "Familial nephropathy / proteinuria renal-health vigilance"
        },
        {
          id: "fci-bracco-italiano-official-standard",
          role: "cited",
          locator: "Large deep-chested 25-40 kg sporting build (lean weight & GDV meal precautions)"
        }
      ],
      verifiedOn: null,
      note:
        "General large-pointer nutrition guidance incorporating split-meal GDV precautions, controlled puppy growth, and renal-health monitoring."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested sporting-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-inman-2021-bracco-italiano-nephropathy",
          role: "verified",
          locator: "JAVMA 2021 (PMID 34757934): 8 related Bracchi Italiani with proteinuric kidney disease (6 glomerular amyloidosis, 1 nephrosclerosis, 1 nonamyloidotic fibrillar glomerulopathy); median 75 days survival once clinical signs appear."
        },
        {
          id: "pmc-inman-2026-bracco-italiano-proteinuria-remission",
          role: "verified",
          locator: "Can Vet J 2026 (PMC13040504, PMID 41929737): >5-year clinical remission of severe nephrotic-range proteinuria (UP/C 10.6-12) in a 4-year-old female Bracco Italiano treated with telmisartan."
        },
        {
          id: "ijas-cecchi-2013-bracco-italiano-pedigree-diversity",
          role: "verified",
          locator: "Ital J Anim Sci 2013/2016: 24,613 ENCI-registered Bracchi Italiani (9,006 living RP: 33.92% inbred, mean F = 6.7%, Ne = 38.86, only 9 ancestors explaining >50% of genetic variability)."
        },
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "verified",
          locator: "National breed club recommended tests: Hips (OFA/PennHIP), Elbows (OFA), OFA Eyes, Kidney Health Testing."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity; Best Practice: BVA/KC Hip & Elbow Dysplasia Schemes; conservative lifespan category (Under 10 years)."
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Life expectancy: 10-14 years."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesizes peer-reviewed Bracco Italiano familial nephropathy/amyloidosis studies (2021, 2026), Italian pedigree-diversity research (24,613 dogs), BICA/AKC screening requirements, and RKC Best/Good Practice schemes without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-inman-2021-bracco-italiano-nephropathy",
          role: "verified",
          locator: "Familial nephropathy / glomerular amyloidosis"
        },
        {
          id: "pmc-inman-2026-bracco-italiano-proteinuria-remission",
          role: "verified",
          locator: "Nephrotic-range familial proteinuria / AA renal amyloidosis"
        },
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "verified",
          locator: "Hips, Elbows, Eyes (entropion/ectropion), Kidney health"
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, genetic diversity"
        },
        {
          id: "ijas-cecchi-2013-bracco-italiano-pedigree-diversity",
          role: "verified",
          locator: "Narrow genetic diversity (9 ancestors >50% variability)"
        },
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "Long inward-folded pendant ears (otitis externa) and eyelid fit (entropion/ectropion awareness)"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Stratifies peer-reviewed familial nephropathy/amyloidosis alongside hip/elbow dysplasia, ocular/eyelid structure, long-ear otitis externa, GDV, and narrow genetic diversity."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "cited",
          locator: "Hips, Elbows, Eyes, and Kidney health pre-breeding screenings"
        },
        {
          id: "pmc-inman-2026-bracco-italiano-proteinuria-remission",
          role: "cited",
          locator: "Routine serial UP/C urinalysis for early proteinuria detection"
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "Genetic-diversity planning and hip/elbow schemes"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Bracchi Italiani."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "verified",
          locator: "Recommended Health Tests: Hips (OFA or PennHIP), Elbows (OFA), OFA Eyes, Kidney Health Testing."
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity; Best Practice: BVA/KC Hip Dysplasia Scheme & BVA/KC Elbow Dysplasia Scheme."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Summarizes BICA/AKC and RKC official pre-breeding testing frameworks without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "cited",
          locator: "Scissor or acceptable pincer bite with square-set teeth."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "cited",
          locator: "Long supple inward-turning ears reaching tip of nose without stretching."
        }
      ],
      verifiedOn: null,
      note: "Routine weekly cleaning and post-field drying guidance for long inward-folded pendant ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "cited",
          locator: "Short dense glossy coat, thin floppy upper lips, soft double dewlap, oval pads, and hind dewclaws."
        }
      ],
      verifiedOn: null,
      note: "General short-coat, drool-fold, and paw-pad inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "cited",
          locator: ">2 hours daily exercise, large country house, large garden, weekly grooming"
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "cited",
          locator: "Gentle indoors, tireless outdoors, affectionate, sensitive to harshness"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing gentle family devotion and easy coat brushing against >2 hours/day rural exercise needs, drooling, and emotional sensitivity."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "14th-century frescoes; divergent cranio-facial axes (convergence DQ); warm 'monk's frock' liver roan metallic sheen (black pigment DQ); extended fast trot with nose higher than topline."
        },
        {
          id: "ijas-cecchi-2013-bracco-italiano-pedigree-diversity",
          role: "verified",
          locator: "15th-century Tuscan gifts to French royal court; 24,613-dog pedigree study (9 ancestors >50% of living genetic variability)."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified historical, anatomical, colour-tradition, movement, and genetic-diversity facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bracco-italiano-official-standard",
          role: "verified",
          locator: "Italian origin, height (58-67 / 55-62 cm), weight (25-40 kg), divergent cranio-facial planes, long inward-folded ears, short glossy coat, extended fast trot"
        },
        {
          id: "akc-bracco-italiano-breed-profile",
          role: "verified",
          locator: "Life expectancy (10-14 yr), gentle indoors / tireless outdoors, affectionate"
        },
        {
          id: "rkc-bracco-italiano-breed-profile",
          role: "verified",
          locator: ">2 hr exercise, large country house, weekly grooming, Spinone comparison, genetic diversity, hip/elbow schemes, conservative <10 yr lifespan category"
        },
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "verified",
          locator: "Hips, Elbows, Eyes, Kidney health testing"
        },
        {
          id: "pubmed-inman-2021-bracco-italiano-nephropathy",
          role: "verified",
          locator: "Familial nephropathy / glomerular amyloidosis (2021)"
        },
        {
          id: "pmc-inman-2026-bracco-italiano-proteinuria-remission",
          role: "verified",
          locator: "2026 remission report & UP/C monitoring"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "FAQ answers synthesize FCI Standard No. 202, RKC, AKC, and peer-reviewed Bracco Italiano nephropathy and pedigree-diversity studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-15"
};
