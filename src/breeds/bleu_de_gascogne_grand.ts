import type { Breed } from "../schema/breed.types";

export const bleu_de_gascogne_grand: Breed = {
  slug: "bleu-de-gascogne-grand",
  name: "Grand Bleu de Gascogne",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Great Gascony Blue",
    "Great Blue Gascony Hound",
    "Large Blue Gascony Hound",
    "Grosser Blauer Gascogne-Laufhund",
    "Gran Sabueso Azul de Gascuña",
    "Isogascognenajokoira"
  ],

  group: "Large-sized Scenthounds",

  origin: {
    country: "France",
    region: "Gascony and the Midi (southwestern France)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Isogascognenak.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Isogascognenak.jpg",
      title: "Isogascognenak.jpg",
      description:
        "A mature Grand Bleu de Gascogne showing its tall, muscular outline, slate-blue black-and-white mottled coat with dark patches and tan eyebrow spots, low-set curled pointed ears, and deep chest.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2024-04-26",
      uploadedOn: "2024-04-26",
      width: 2624,
      height: 2082,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Isogascognenak.jpg. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Grand_Bleu_de_Gascogne_in_a_blue_dogcollar.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Grand_Bleu_de_Gascogne_in_a_blue_dogcollar.jpg",
      title: "Grand Bleu de Gascogne in a blue dogcollar.jpg",
      description:
        "Close view of a seated Grand Bleu de Gascogne showing its long noble head, gently arched muzzle, soft dark brown eyes beneath tan brow points, hanging dark-edged lips, throat dewlap, and blue-ticked coat.",
      creator: "RanchoRosco",
      uploader: "Vonvon (transferred from en.wikipedia en:Image:Oldblue.jpg)",
      capturedOn: "2002-06-29",
      uploadedOn: "2006-05-11",
      width: 1199,
      height: 1600,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by RanchoRosco, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Grand_Bleu_de_Gascogne_in_a_blue_dogcollar.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "An ancient, stately French pack hound from Gascony standing 62 to 72 cm tall with a slate-blue mottled coat, long curled ears, and a deep carrying bay—the foundational ancestor of southern French scenthounds and an early contributor to American Foxhounds and Bluetick Coonhounds.",

    description:
      "Also known in English as the Great Gascony Blue, the Grand Bleu de Gascogne is an impressive, serene large scenthound embodying old-world French hunting heritage. Males measure 65 to 72 cm at the withers and females 62 to 68 cm, with adults weighing roughly 35 kg. Built for steady, all-day travel rather than bursts of speed, it combines a rather long, firm muscular back, broad chest reaching the elbows, gently angled croup with noticeable hips, heavy-boned straight forelegs, powerful hindquarters with low hocks, tight black-padded oval feet, and a sturdy sabre tail extending to the hock. Its long, aristocratic head displays a slightly domed skull with a prominent occiput and mild stop, a strong subtly arched muzzle matching skull length, hanging dark-pigmented lips forming a square profile over a scissor bite, lean cheeks with one or two folds, oval dark brown eyes set somewhat deeply for a gentle, wistful look, a pronounced throat dewlap, and thin low-set ears curled inward (*papillotées*) to pointed tips reaching past the nose. Covered in a short, fairly coarse, dense coat mottled throughout in black and white to produce a slate-blue cast—accented by black head patches, a small oval black crown mark, and bright tan 'four-eyed' (*quatre-œil*) brow dots—this calm, pack-loving hound belongs strictly in spacious countryside homes and requires vigilant prevention against acute bloat (GDV).",

    history:
      "Dating back alongside the medieval St. Hubert Hound, the Grand Bleu de Gascogne is one of Europe's oldest scenthounds. By the fourteenth century, it filled the hunting packs of Gaston Fébus, Count of Foix, pursuing wolf, bear, and wild boar across Gascony and southern France, eventually giving rise to the family of southern French scenthounds (*chiens courants du Midi*)—including the Petit Bleu de Gascogne, Griffon Bleu de Gascogne, Basset Bleu de Gascogne, Gascon Saintongeois, and Ariégeois. Its influence reached North America after the American Revolution, when the Marquis de Lafayette gifted seven large French hounds widely identified as Grand Bleu de Gascogne to George Washington; Washington praised their deep voices as 'like the bells of Moscow' and bred them into his Virginia pack, helping lay the groundwork for the American Foxhound and later the Bluetick Coonhound. Granted definitive international recognition in August 1963, it remains active in rural French hunting packs while staying uncommon elsewhere.",

    originalPurpose:
      "Medieval southwestern French pack hound and solo tracking dog (*limier*) bred in Gascony to trail wolf, bear, wild boar, roe deer, and hare with steady endurance, a subtle cold-trail nose, and a resonant bass bay.",

    currentRoles: [
      "Working big-game (wild boar, roe deer) and hare pack hound or solo tracking hound (*limier*)",
      "Mantrailing, search-and-rescue, and structured scent-tracking hound",
      "Calm, dignified country companion strictly for active rural hound owners"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 65,
        max: 72
      },
      female: {
        min: 62,
        max: 68
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 35,
        max: 35
      },
      female: {
        min: 35,
        max: 35
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Short, dense, fairly coarse, weather-resistant smooth single coat over fairly thick, supple skin that is black or heavily marbled with black.",

    coatLength: "Short",

    coatColors: [
      "Slate-blue mottled tricolour: fine black-and-white mottling across the body creating a slate-blue tone, with or without larger black patches; black patches typically frame both sides of the head around the ears and eyes with a white forehead stripe often holding a small oval black spot, paired with tan 'four-eyed' (quatre-œil) brow marks and tan accents on the cheeks, lips, inner ears, legs, and underside of the tail"
    ],

    sheddingLevel:
      "Moderate; the short, fairly thick coat sheds steadily through the year and stays tidy with a simple weekly brushing",

    droolingLevel:
      "Moderate to high; hanging well-pigmented upper lips and a pronounced throat dewlap create noticeable drool after drinking, eating, or warm outings",

    distinctiveFeatures: [
      "Tall, stately French pack hound with calm strength and an unhurried, effortless, long-striding gait",
      "Height at the withers of 65 to 72 cm for males and 62 to 68 cm for females, weighing approximately 35 kg",
      "Long, noble head with a slightly domed skull, prominent occipital crest, mild stop, gently arched muzzle equal to skull length, black palate, hanging square-profile lips, one or two cheek folds, and a complete scissor bite",
      "Oval dark brown eyes set slightly deep beneath thick lids (sometimes showing slight lower-lid looseness) giving a gentle, somewhat melancholic expression",
      "Characteristic thin, narrowly attached ears set well below eye level, curled inward (*papillotées*) to pointed ends extending past the nose tip",
      "Pronounced throat dewlap, fairly long well-supported back, deep broad chest to the elbows, thick sabre tail reaching the hock, strong-boned legs, and tight oval feet with black pads and nails",
      "Short, fairly coarse weatherproof coat in slate-blue black-and-white mottling with black head patches, oval crown spot, and bright tan 'four-eyed' brow marks over dark-marbled skin"
    ]
  },

  temperament: {
    traits: [
      "Calm, gentle, affectionate, and dignified in disposition, displaying steady composure rather than frantic energy",
      "Deeply pack-oriented, naturally sociable with other hounds, and patient with children—typically far happier with canine companionship than left alone",
      "Gifted with an exceptional cold-trail nose, unhurried all-day stamina, and a deep, resonant bass howling bay that carries long distances",
      "Focused, methodical, and willing to obey a respected handler with moderate training, though strong scent drive easily overrides casual off-leash recall",
      "Poorly suited to apartments or urban life; needs open rural surroundings, lengthy daily scent walks, and secure fencing"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 5,
      withStrangers: 3,
      protectiveness: 2,
      independence: 4,
      trainability: 3,
      barking: 5,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Very high; shaped for unhurried, day-long big-game trailing, adult dogs need over 2 hours each day of long countryside walks, secure running, and engaging scent work",

      minutesPerDay: {
        min: 120,
        max: 150
      },

      activities: [
        "Traditional pack or solo *limier* big-game and hare tracking where legally allowed",
        "Mantrailing, search-and-rescue practice, and structured outdoor nosework",
        "Long multi-mile country walks and trail hikes on a long tracking line",
        "Free running and social play with compatible hounds in a large property with tall, escape-proof fencing"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Easy coat upkeep—brush once a week with a rubber hound mitt or soft bristle brush to clear loose hair and trail dust.",

      bathing:
        "Bathe only when muddy or dusty after fieldwork, using a mild canine shampoo.",

      notes: [
        "Check and gently clean the very long, curled, low-set ears at least once a week—and after every damp forest walk—to prevent trapped moisture, grass seeds, wax buildup, and ear infections.",
        "Wipe drool from the hanging lips and dewlap folds as needed, and check the lower eyelids for dust or irritation after dusty outings.",
        "Inspect the oval black-padded feet for thorns, grit, or cracks after long walks, trim nails regularly, and brush teeth several times a week."
      ]
    },

    training: {
      difficulty:
        "Moderate; calm, gentle, and responsive to a trusted handler, yet strongly scent-driven and independent—best guided with patient, upbeat, food-rewarded consistency from puppyhood",

      tips: [
        "Use generous food rewards and scent games in calm, upbeat sessions; harsh handling clashes with this gentle, noble hound.",
        "Teach polite loose-leash walking and calm mealtime routines early before full 35-kg strength develops.",
        "Keep on a sturdy leash or long tracking line outside securely fenced ground or legal hunting areas, as a fresh scent trail captures full attention.",
        "Provide daily mantrailing or scent-search outlets so the hound relaxes comfortably indoors."
      ],

      socialization:
        "Early positive exposure to polite strangers, children, calm dogs, livestock, and everyday rural or town sights reinforces its composed, gentle adult nature."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate rural and southwestern European climates; the short, fairly coarse coat handles cool active work well, while freezing wet stillness calls for warm shelter or a dog coat",
        "Requires a large country house with a large, tall, securely fenced yard—unsuitable for city apartments due to 2+ hours of daily exercise, strong scent drive, and a booming carrying bay",
        "Thrives best with present owners or alongside compatible hound companions rather than in solitary confinement"
      ],

      aloneTimeTolerance:
        "Low; strongly pack-bonded, a Grand Bleu de Gascogne left alone for long stretches becomes lonely and voices its deep, far-carrying bay."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced active large-breed diet matched to life stage and daily endurance output, using a controlled large-breed growth formula for puppies.",

    feedingFrequency: {
      puppy:
        "Three measured meals per day until about six months old on a controlled large-breed puppy diet to support steady joint and bone growth.",
      adult:
        "Two to three smaller measured meals per day—never one oversized meal—to help reduce acute bloat (GDV) risk.",
      senior:
        "Two smaller portion-controlled meals daily tailored for senior joint and digestive health."
    },

    guidelines:
      "Because this deep-chested 35-kg hound sits in a high-risk group for gastric dilatation-volvulus (GDV / bloat), disciplined feeding habits matter: split daily food into two or three smaller meals, slow down fast eaters with a slow-feeder bowl, keep at least 60 to 90 minutes of quiet rest before and after eating, and maintain a healthy lean-normal weight (avoiding both obesity and underweight condition, as low body condition score was linked to higher canine GDV odds in 2025 US cohort research). Offer fresh water steadily rather than letting the dog gulp large volumes right after intense exercise.",

    considerations: [
      "Discuss preventive gastropexy (>95% effective at stopping stomach torsion) with a veterinarian given the breed's elevated bloat risk.",
      "Keep growing puppies at a steady, lean pace on controlled large-breed food to support hip and limb development.",
      "Transition gradually between foods over five to seven days."
    ],

    note:
      "Calorie requirements vary widely between multi-hour hunting pack dogs and active country companions; ask a veterinarian to tailor exact daily gram portions."
  },

  health: {
    overview:
      "Generally a resilient, naturally proportioned French working hound, the Grand Bleu de Gascogne has a typical average lifespan of 10 to 12 years (though some British estimates sit conservatively under 10 years, reflecting acute bloat risk and small local numbers). Formal breed-wide health surveys are limited by its rarity outside French hunting packs, but one life-threatening emergency stands out clearly in veterinary literature: Gastric Dilatation-Volvulus (GDV / bloat). In a major 2010 UK pedigree dog health survey of 15,881 deceased and 36,006 live dogs across more than 165 breeds, the Grand Bleu de Gascogne ranked among the highest-risk breeds for both GDV morbidity (3 of 14 live dogs, 21.4%) and GDV mortality (3 of 6 reported deaths, 50.0%)—with the authors noting that the small UK breed sample size produced wide confidence intervals. Broader canine GDV epidemiology (including a 2025 US cohort study of 47,444 dogs) reports 28.6% to 49% case fatality and >95% preventive efficacy for prophylactic gastropexy. Other key health priorities include chronic outer ear infections (otitis externa) from its very long curled ears, occasional lower-eyelid laxity, large-breed hip dysplasia awareness, careful genetic-diversity management outside France, and woodland fieldwork injuries or parasites.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — the breed's most critical documented acute emergency; ranked among the highest-risk breeds for GDV morbidity and mortality in a 2010 UK pedigree survey (though based on a small UK sample of 3/6 deaths and 3/14 live dogs); requires strict meal-rest routines, rapid recognition of symptoms (swollen belly, dry heaving, restlessness), and veterinary discussion of prophylactic gastropexy",
      "Outer ear infections (otitis externa) — frequent practical risk caused by very long, thin, curled low-set ears that limit airflow and hold woodland moisture, burrs, and wax",
      "Hip dysplasia (HD) — prudent large-breed orthopaedic concern in a 62-to-72-cm, ~35-kg active hound",
      "Lower-eyelid laxity (ectropion/entropion awareness) and eye irritation — slight lower-lid looseness can occur, so avoiding exaggerated loose skin and checking eyes after dusty work is important",
      "Small breeding-pool genetic diversity outside France and outdoor fieldwork trauma (wild-boar wounds, brush cuts, paw abrasions, and ticks)"
    ],

    preventiveCare: [
      "Make sure everyone in the home recognizes emergency bloat (GDV) signs (distended abdomen, unproductive retching, pacing, drooling, collapse), serve two or three smaller daily meals with quiet rest around mealtimes, and discuss prophylactic gastropexy with a veterinarian.",
      "Inspect, clean, and dry the very long curled ears at least weekly—and after every wet forest run—to prevent chronic ear infections.",
      "Ask breeders about genetic-diversity planning, prudent pre-breeding hip dysplasia radiographs, clean eyelids without excessive loose skin, and family history regarding GDV.",
      "Keep vaccinations current, maintain year-round tick, flea, and parasite protection (avoiding raw wild-boar meat in pseudorabies-endemic areas), trim nails, brush teeth, and schedule annual veterinary exams."
    ],

    recommendedScreenings: [
      "Genetic-diversity and low-inbreeding planning prior to breeding, especially in small populations outside France",
      "Prudent large-hound pre-breeding radiographic hip dysplasia (HD) screening and clinical eye and eyelid structure assessment (free of ectropion or entropion)",
      "Veterinary discussion of prophylactic gastropexy for adult dogs given documented elevated GDV risk (no mandatory breed-specific DNA disease panel is currently established)"
    ],

    dentalCare:
      "Brush teeth several times a week with enzymatic dog toothpaste and include regular veterinary dental checks to keep the strong scissor bite and dark gums healthy.",

    earCare:
      "Inspect and gently clean the very long, thin, curled ears every week—and dry them thoroughly after wet hikes or swimming—watching for grass seeds, burrs, odour, or redness.",

    skinCare:
      "Brush the short, fairly coarse coat weekly, wipe drool from hanging lips and dewlap folds as needed, and check the long oval paw pads and legs for thorns, grit, scrapes, or ticks after rural outings."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced rural hound owners and hunters with a large country house and a large, tall, securely fenced yard",
      "Very active owners able to provide over 2 hours daily of long countryside walks, mantrailing, or scent work—ideally alongside another compatible hound",
      "Calm, affectionate country families with older children who appreciate noble pack hounds, accept drool and deep baying, and stay proactive on bloat prevention"
    ],

    notIdealFor: [
      "Apartments, city homes, small suburban yards, or noise-sensitive areas where a loud carrying bass bay would cause conflict",
      "First-time dog owners, sedentary households, or people away for long workdays leaving a pack-loving hound isolated",
      "Owners seeking casual off-leash park strolls, a spotless drool-free home, or households with free-roaming small prey pets"
    ]
  },

  funFacts: [
    "By the fourteenth century, Grand Bleu de Gascogne hounds already hunted wolf, bear, and wild boar in the renowned packs of Gaston Fébus, Count of Foix, becoming the ancestral cornerstone of all southern French *chiens courants du Midi*.",
    "After the American Revolution, the Marquis de Lafayette sent George Washington seven large French hounds widely identified as Grand Bleu de Gascogne; Washington likened their booming bay to 'the bells of Moscow' and crossed them into his Virginia hounds, helping shape the American Foxhound and later the Bluetick Coonhound.",
    "Bright tan spots above each dark eye create the breed's classic *quatre-œil* ('four-eyed') expression, while the white forehead stripe between its black head patches often carries a small, oval black spot on top of the skull.",
    "Its thin, inward-curled (*papillotées*) pointed ears are remarkably long—reaching past the very tip of the nose when drawn forward.",
    "In a 2010 UK veterinary survey covering over 50,000 pedigree dogs across more than 165 breeds, the Grand Bleu de Gascogne ranked among the breeds at highest risk for both bloat (GDV) morbidity and mortality, underscoring why bloat awareness and gastropexy discussions are so valuable for owners."
  ],

  faq: [
    {
      question: "What kind of dog is a Grand Bleu de Gascogne?",
      answer:
        "The Grand Bleu de Gascogne (Great Gascony Blue) is an ancient, stately large scenthound from southwestern France, recognized by its slate-blue black-and-white mottled coat, tan 'four-eyed' eyebrow marks, very long curled pointed ears, gentle dark eyes, and deep bass bay."
    },
    {
      question: "How big does a Grand Bleu de Gascogne get?",
      answer:
        "Adult males stand 65 to 72 cm at the withers and females stand 62 to 68 cm, with adults weighing about 35 kg."
    },
    {
      question: "What is the typical lifespan of a Grand Bleu de Gascogne?",
      answer:
        "Average life expectancy is typically 10 to 12 years, though some conservative British estimates sit under 10 years due to acute bloat vulnerability in large deep-chested hounds."
    },
    {
      question: "Can a Grand Bleu de Gascogne live in an apartment or with first-time owners?",
      answer:
        "No. Although calm and gentle indoors, its 62-to-72-cm size, need for more than 2 hours of daily countryside walking and scenting, loud carrying bay, pack-oriented dislike of being alone, and strong tracking instincts require a large rural home with secure fencing and an experienced hound handler."
    },
    {
      question: "How much grooming, shedding, and drooling should I expect?",
      answer:
        "Coat care is easy: the short, fairly coarse coat sheds moderately and stays clean with weekly brushing and occasional baths. Plan on regular drool wiping around the hanging lips and dewlap, plus weekly cleaning and drying of the very long curled ears to avoid infections."
    },
    {
      question: "How does a Grand Bleu de Gascogne do with children, other dogs, and training?",
      answer:
        "It is gentle, calm, patient with children, and exceptionally sociable with other hounds from centuries of pack work. It responds well to patient, food-rewarded training, though intense scent focus means it should stay leashed outside fenced yards or legal hunting ground."
    },
    {
      question: "How is this breed connected to American Foxhounds and Bluetick Coonhounds?",
      answer:
        "Following the American Revolution, the Marquis de Lafayette gifted George Washington seven large French hounds widely identified as Grand Bleu de Gascogne. Washington bred them with his Virginia pack to help develop the American Foxhound, and their blue-ticked heritage also contributed to the Bluetick Coonhound."
    },
    {
      question: "What are the main health concerns for a Grand Bleu de Gascogne?",
      answer:
        "The most critical documented emergency risk is gastric dilatation-volvulus (GDV / bloat), where a 2010 UK veterinary survey placed the breed among the highest-risk groups for morbidity and mortality (in a small UK breed sample). Other key priorities include outer ear infections in its very long curled ears, hip dysplasia, lower-eyelid laxity, and maintaining genetic diversity."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-bleu-de-gascogne-grand-official-standard",
    "fci-bleu-de-gascogne-grand-nomenclature",
    "scc-bleu-de-gascogne-grand-profile",
    "rkc-bleu-de-gascogne-grand-breed-standard",
    "rkc-bleu-de-gascogne-grand-breed-profile",
    "royal-canin-bleu-de-gascogne-grand",
    "akc-george-washington-foxhounds-2020",
    "bloodhound-gdv-mortality-morbidity-uk-2010",
    "pmc-mccord-2025-dog-aging-project-gdv",
    "the-dog-api",
    "wikimedia-bleu-de-gascogne-grand-isogascognenak-canarian",
    "wikimedia-bleu-de-gascogne-grand-ranchorosco"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy: Canis lupus familiaris (domestic dog)."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Domestic dog scientific classification verified via NatureServe."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-nomenclature",
          role: "verified",
          locator: "Official multilingual names: GRAND BLEU DE GASCOGNE (FR), GREAT GASCONY BLUE (EN), GROSSER BLAUER GASCOGNE-LAUFHUND (DE), GRAN SABUESO AZUL DE GASCUÑA (ES)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Great Gascony Blue, Large Blue Gascony Hound."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified from FCI Nomenclature No. 22 alongside common English/Finnish names; corroborated by The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "CLASSIFICATION FCI: Groupe 6 Chiens courants, chiens de recherche au sang et races apparentées; Section 1.1 Chiens courants de grande taille; Avec épreuve de travail."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Hound Group."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "User-facing group label phrased without registry, section, or working-trial terminology per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "ORIGINE: France; BREF APERCU HISTORIQUE: Midi and southwest France, particularly Gascony."
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Midi and southwest France, especially Gascony."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Gascony, France."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Country (France) and regional origin (Gascony and the Midi) verified from FCI Standard No. 22 and SCC; corroborated by The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "BREF APERCU HISTORIQUE (14th-century contemporary of St. Hubert Hound in Gaston Fébus's wolf/bear/boar packs; origin of 'chiens courants du Midi'), ASPECT GENERAL, TETE, OREILLES, COULEUR, TAILLE (65-72 / 62-68 cm)."
        },
        {
          id: "fci-bleu-de-gascogne-grand-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1963-08-10; valid official standard 1996-01-24."
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Approximate weight (~35 kg); big-game/hare pack and solo limier utilization; unsuitability for city living."
        },
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "Marquis de Lafayette's post-Revolutionary gift of seven French hounds (Grand Bleu de Gascogne) to George Washington ('bells of Moscow' voices), contributing to the American Foxhound and coonhounds."
        },
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "Top-tier UK GDV morbidity and mortality risk (small UK breed sample)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate noble blue-mottled French pack scenthound from Gascony."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesized in original prose from FCI Standard No. 22, FCI Nomenclature No. 22, SCC, RKC, Royal Canin, AKC history, and Evans & Adams (2010)."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Slightly domed skull, pronounced occiput, slight stop, slightly arched strong muzzle equal to skull, pendulous lips giving square profile, scissor bite (over-/undershot disqualifying), 1-2 cheek folds, oval brown slightly deep-set eyes with occasional lower-lid laxity (light eyes disqualifying), fine curled pointed ears set well below eye line reaching past nose tip, developed dewlap, rather long well-supported back, deep elbow-level chest, thick sabre tail to hock, black-padded oval feet, thick black-marbled skin, short fairly coarse dense coat, slate-blue mottling with black head patches, oval crown spot, and 'quatre-œil' tan markings, height 65-72 / 62-68 cm."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-standard",
          role: "verified",
          locator: "Corroborates black palate, curled pointed ears extending beyond nose tip, regular scissor bite, 'four-eyed' tan points, and excessive loose skin undesirable."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide array (Brindle, Cream, Merle, Red, White, etc.); excluded non-breed colours in favour of FCI Standard No. 22 slate-blue mottled tricolour specification."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "All anatomical proportions, curled ears, slate-blue mottling, crown spot, and 'quatre-œil' tan points follow FCI Standard No. 22 (1996) and RKC Standard."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "TAILLE: Hauteur au garrot: Mâles: 65 à 72 cm; Femelles: 62 à 68 cm."
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "TAILLE: Mâles: 65 à 72 cm; Femelles: 62 à 68 cm."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-standard",
          role: "cited",
          locator: "RKC Standard separately lists 64-70 cm (dogs) and 60-65 cm (bitches)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: males 65-71 cm, females 61-68 cm; retained official FCI Standard No. 22 ranges (65-72 cm males, 62-68 cm females)."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Preserved verbatim in published unit of centimetres (males 65 to 72 cm, females 62 to 68 cm) from country-of-origin FCI Standard No. 22 and SCC; minor The Dog API range difference logged as conflicting."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Caractéristiques: Poids: Environ 35 kg."
        },
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "FCI Standard No. 22 specifies height only and omits numeric weight."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: males 36-50 kg, females 32-50 kg; retained France's national kennel club (SCC) published figure (approximately 35 kg)."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "FCI Standard No. 22 and RKC Standard omit numeric weight; preserved verbatim in published unit of kilograms (approximately 35 kg) from France's official national kennel club (SCC), with The Dog API's broader 32-50 kg / 36-50 kg range logged as conflicting."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "verified",
          locator: "Breed specifics: Avg life expectancy: 10-12 years."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "cited",
          locator: "RKC lists conservative category 'Under 10 years'."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 10-12 years."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Verified from FCI-partner Royal Canin (10–12 years) and corroborated by The Dog API, noting RKC's conservative 'Under 10 years' category in health overview and FAQ."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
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
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Lèvres: Assez tombantes (fairly pendulous lips); Cou: fanons développés (well-developed dewlap)."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-standard",
          role: "verified",
          locator: "Lips pendulous and well pigmented; moderate dewlap."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Pendulous hound lips and developed throat dewlap produce moderate-to-high drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "COMPORTEMENT/CARACTERE: Very fine nose, deep howling voice, conscientious hunter, packs instinctively, calm temperament, obeys commands easily; aggressive or shy disqualified."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-standard",
          role: "verified",
          locator: "Temperament: Gentle and kind; Characteristics: Highly developed sense of smell and deep bay."
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "verified",
          locator: "Obedient, determined, calm; patient with children and other animals."
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Unsuited to city life; must live in countryside with ample space and exercise."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Gentle, calm, independent, intelligent, loyal, devoted."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "Packs instinctively, deep howling voice, calm, obeys commands"
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "cited",
          locator: "Calm, obedient, determined, patient with children and other animals, high exercise"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting maximum pack sociability and resonant baying voice, gentle calm family warmth, high trail endurance, and independent scent focus."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "cited",
          locator: "More than 2 hours daily exercise, large house, large garden, weekly grooming"
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "cited",
          locator: "Countryside living with space and abundant exercise; unsuited to cities"
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "cited",
          locator: "Needs a lot of exercise and moderate training"
        }
      ],
      verifiedOn: null,
      note:
        "General large French pack-hound care combining >2 hours daily countryside scenting/walking, minimal coat brushing, diligent curled-ear hygiene, and strict GDV meal protocols."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "verified",
          locator: "Key facts: Needs a lot of exercise."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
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
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Vivre en ville: Explicitly states city life does not suit them ('La vie citadine ne leur convient pas'); must live in the countryside."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Large house and large garden."
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Must live in the countryside with ample space and exercise."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Southwestern French Gascony origin; short fairly coarse weather-resistant coat over thick supple skin."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "Instinctive pack hound with deep howling voice"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment reflecting strong pack sociability and loud howling vocalization if left isolated."
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "J Small Anim Pract 2010 (PMID 20626784): Identifies Grand Bleu de Gascogne among the very highest-risk breeds for GDV morbidity and mortality."
        },
        {
          id: "pmc-mccord-2025-dog-aging-project-gdv",
          role: "verified",
          locator: "JAVMA 2025 (PMID 41349220): Dog Aging Project cohort (47,444 dogs) examining canine GDV risk factors and supporting owner conversations on prophylactic gastropexy."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Grounded in breed-specific UK GDV epidemiology and broader US canine GDV risk-factor research."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard high-GDV-risk large deep-chested hound life-stage feeding schedule dividing adult rations into two to three smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "J Small Anim Pract 2010 (PMID 20626784): UK survey of 15,881 deceased and 36,006 live pedigree dogs—Grand Bleu de Gascogne ranked among greatest-risk breeds for GDV morbidity (3/14 live dogs, 21.4%) and mortality (3/6 deaths, 50.0%; small UK sample size noted)."
        },
        {
          id: "pmc-mccord-2025-dog-aging-project-gdv",
          role: "verified",
          locator: "JAVMA 2025 (PMID 41349220): Dog Aging Project cohort (n = 47,444 US dogs) documenting canine GDV case fatality and prophylactic gastropexy guidance."
        },
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Notes very long curled low-set ears and occasional slight lower-eyelid laxity."
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity; conservative lifespan category (Under 10 years)."
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "verified",
          locator: "Avg life expectancy: 10-12 years."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesizes breed-specific UK GDV epidemiology (Evans & Adams 2010, noting small UK sample size), broader US canine GDV data (McCord et al. 2025), FCI conformation details, RKC diversity guidance, and Royal Canin longevity without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "Top-tier GDV morbidity and mortality risk in Grand Bleu de Gascogne (3/14 live, 3/6 deaths in UK survey)"
        },
        {
          id: "pmc-mccord-2025-dog-aging-project-gdv",
          role: "verified",
          locator: "Canine GDV risk factors and prophylactic gastropexy guidance"
        },
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Very long curled low-set ears (otitis externa risk) and occasional lower-eyelid laxity"
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Low genetic diversity priority"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Highlights peer-reviewed GDV emergency risk (with transparent sample-size context) alongside long-ear otitis externa, eyelid laxity, prudent hip dysplasia awareness, and genetic diversity."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "cited",
          locator: "GDV symptom awareness and meal-rest protocols"
        },
        {
          id: "pmc-mccord-2025-dog-aging-project-gdv",
          role: "cited",
          locator: "Prophylactic gastropexy discussion"
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "cited",
          locator: "Genetic-diversity planning"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to high-GDV-risk Grand Bleu de Gascogne hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity."
        },
        {
          id: "pmc-mccord-2025-dog-aging-project-gdv",
          role: "cited",
          locator: "Veterinary consultation regarding prophylactic gastropexy in high-GDV-risk breeds."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Summarizes RKC Good Practice diversity priority and prudent large-hound radiographic/eyelid/GDV precautions without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "Scissor bite with square-set incisors."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "Fine, curled, pointed ears set well below eye line extending beyond nose tip."
        }
      ],
      verifiedOn: null,
      note: "Routine weekly cleaning and drying guidance for very long curled pendant ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "cited",
          locator: "Short fairly coarse coat, pendulous lips, developed dewlap, and oval black-padded feet."
        }
      ],
      verifiedOn: null,
      note: "General short-coat, drool-fold, and paw-pad inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "cited",
          locator: "Unsuited to city life; countryside living with space and ample exercise"
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "cited",
          locator: ">2 hours daily exercise, large house, large garden"
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "cited",
          locator: "Calm, obedient, patient with children and other animals"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing gentle pack friendliness against >2 hours/day countryside scenting needs, thunderous baying, drooling, solitude intolerance, and severe GDV risk."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "14th-century Gaston Fébus wolf/bear/boar packs; origin of 'chiens courants du Midi'; 'quatre-œil' tan brow marks; oval black crown spot; curled ears reaching past nose tip."
        },
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "Marquis de Lafayette's gift of seven French hounds (Grand Bleu de Gascogne) to George Washington ('bells of Moscow' voices), shaping the American Foxhound and coonhounds."
        },
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "2010 UK study (>50,000 dogs) ranking Grand Bleu de Gascogne among top breeds for GDV morbidity and mortality."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified medieval-French, American-Revolutionary, anatomical, and veterinary-epidemiology facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bleu-de-gascogne-grand-official-standard",
          role: "verified",
          locator: "Origin (France/Gascony), height (65-72 / 62-68 cm), slate-blue mottled coat, 'quatre-œil' tan points, curled ears, calm pack temperament"
        },
        {
          id: "scc-bleu-de-gascogne-grand-profile",
          role: "verified",
          locator: "Approximate weight (~35 kg), countryside-only living"
        },
        {
          id: "royal-canin-bleu-de-gascogne-grand",
          role: "verified",
          locator: "Avg life expectancy (10-12 yr), patient with children and animals"
        },
        {
          id: "rkc-bleu-de-gascogne-grand-breed-profile",
          role: "verified",
          locator: ">2 hr exercise, weekly grooming, genetic diversity, conservative <10 yr lifespan category"
        },
        {
          id: "akc-george-washington-foxhounds-2020",
          role: "verified",
          locator: "Lafayette's gift to George Washington and American Foxhound/Bluetick Coonhound lineage"
        },
        {
          id: "bloodhound-gdv-mortality-morbidity-uk-2010",
          role: "verified",
          locator: "Top-tier GDV morbidity and mortality risk (small UK sample noted)"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "FAQ answers synthesize FCI Standard No. 22, SCC, RKC, Royal Canin, AKC history, and Evans & Adams (2010) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-15"
};
