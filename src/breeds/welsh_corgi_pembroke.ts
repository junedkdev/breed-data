import type { Breed } from "../schema/breed.types";

export const welsh_corgi_pembroke: Breed = {
  slug: "welsh-corgi-pembroke",
  name: "Pembroke Welsh Corgi",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Welsh Corgi (Pembroke)",
    "Welsh Corgi Pembroke",
    "Pembroke",
    "Corgi",
    "PWC"
  ],

  group:
    "Sheepdogs and Cattle Dogs (except Swiss Cattle Dogs); Section 2 — Cattledogs (except Swiss Cattledogs; without working trial; also classified in the Herding and Pastoral groups)",

  origin: {
    country: "Great Britain",
    region: "Pembrokeshire, Wales"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pembroke_Welsh_Corgi.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi.jpg",
      title: "Pembroke Welsh Corgi.jpg",
      description:
        "An adult red-and-white Pembroke Welsh Corgi outdoors, displaying its low-set sturdy rectangular build, foxy alert head with medium slightly rounded upright ears, warm brown eyes, weatherproof double coat, and friendly expression.",
      creator: "Marsiyanka",
      uploader: "Marsiyanka",
      capturedOn: "2012-04-15",
      uploadedOn: "2013-09-03",
      width: 2360,
      height: 1517,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Marsiyanka, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pembroke_Welsh_Corgi_agility.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi_agility.jpg",
      title: "Pembroke Welsh Corgi agility.jpg",
      description:
        "A red-and-white Pembroke Welsh Corgi running dynamically at an agility trial, showcasing its surprising speed, free driving stride, erect mobile ears, and eager working focus.",
      creator: "Ron Armstrong",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-04-29",
      uploadedOn: "2007-04-30",
      width: 2048,
      height: 1371,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Ron Armstrong, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Pembroke_Welsh_Corgi_agility.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "A low-set, sturdy, and surprisingly athletic Welsh cattle-droving dog packing big-dog boldness and stamina into a compact frame, celebrated worldwide for its foxy upright-eared smile, affectionate companionable spirit, vigilant watchdog voice, and iconic British royal heritage.",

    description:
      "The Pembroke Welsh Corgi is a compact, strongly built, low-set pastoral herder designed to convey impressive substance and working stamina in a small space without ever looking heavy or coarse. Standing approximately 25 to 30 cm at the withers on short, ample-boned legs with a moderately long, level-backed body that tapers gently toward the loin (body length roughly 40% greater than withers height), a broad deep chest well let down between the forelegs, oval tight feet, and either a natural full tail, natural bobtail, or historically short tail, it covers ground with a free, smooth, surprisingly quick stride. Its unmistakable foxy head pairs a fairly wide flat skull, moderate stop, and neatly chiselled slightly tapering muzzle (3:5 foreface-to-skull ratio) with a solid black nose, complete regular scissor bite, expressive brown eyes blending with the coat, and medium-sized, mobile, slightly rounded upright ears forming a neat triangle from the nose tip. Dressed in a straight, medium-length weatherproof double coat in red, sable, fawn, or black-and-tan with optional white markings, the Pembroke is bold, outgoing, bright, and deeply devoted—a spirited little farm worker that thrives on daily exercise and family inclusion.",

    history:
      "Originating in Pembrokeshire in southwestern Wales, the Pembroke Welsh Corgi is the younger of the two distinct Welsh corgi breeds, tracing its direct heritage back to around 1107 AD when Flemish weavers invited to Wales by King Henry I brought compact spitz-type cattle dogs (with historians also noting striking structural kinship to the Swedish Vallhund possibly carried by earlier Norse seafarers). In Welsh, 'corgi' is widely linked to 'cor' (dwarf or to gather/watch over) and 'gi' (dog)—aptly describing these indispensable farm heelers that drove stubborn cattle to market by nipping low at their hocks and ducking beneath return kicks, while guarding homesteads and entertaining farm children. Interbred casually with Cardigan Welsh Corgis in the early twentieth century as transport improved, the two breeds were formally separated with distinct blueprints in 1934 (the same year American recognition arrived), followed by definitive international recognition in November 1963. British royal patronage—beginning when King George VI brought home a Pembroke and gifted young Princess Elizabeth her first corgi, Susan, for her eighteenth birthday, sparking a lifelong devotion encompassing more than 30 royal corgis—propelled the Pembroke Welsh Corgi into one of the world's most beloved herding and family breeds.",

    originalPurpose:
      "Driving cattle and livestock across Welsh farms and market roads as a nimble 'heeler' (nipping at cattle hocks and ducking kicks), guarding farmsteads, and clearing vermin.",

    currentRoles: [
      "Lively, affectionate, and adaptable family companion",
      "Vigilant household watchdog with a resonant big-dog bark",
      "Versatile canine-sports competitor (agility, herding trials, obedience, rally, and scent tracking)"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 25,
        max: 30
      },
      female: {
        min: 25,
        max: 30
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 10,
        max: 12
      },
      female: {
        min: 9,
        max: 11
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Weatherproof medium-length double coat consisting of a straight, somewhat coarser flat-lying outer coat layered over a short, thick, dense undercoat—never soft, wavy, or wiry. Slightly fuller around the neck ruff, chest, shoulders, backs of the forelegs, and breeches. Extremely long, heavily feathered 'fluffy' coats occur recessively and are penalized as a serious conformation fault.",

    coatLength: "Medium",

    coatColors: [
      "Red (with or without white markings on the legs, brisket, neck, underparts, muzzle, and narrow head blaze)",
      "Sable (with or without white markings on the legs, brisket, neck, and modest white on the head/foreface)",
      "Fawn (with or without permitted white markings)",
      "Black and tan / tricolour (with or without permitted white markings; excessive white on the body/back/ears ['whitelies' or 'mismarks'], dilute smoky coats ['bluies'], or black-and-white lacking tan are unacceptable)"
    ],

    sheddingLevel:
      "High; the dense weatherproof double coat sheds steadily throughout the year and blows its thick undercoat heavily twice annually",

    droolingLevel:
      "Low; tight, black lips with little fullness keep everyday drooling minimal",

    distinctiveFeatures: [
      "Low-set, strong, sturdily built, true chondrodystrophic/chondrodysplastic herding dog packing substance and stamina into a compact outline (moderately long body, roughly 40% longer from withers to tail base than withers height, tapering slightly to the loin when viewed from above)",
      "Height at the withers of approximately 25 to 30 cm",
      "Adult working weight of 10 to 12 kg for males and 9 to 11 kg for females",
      "Unmistakable foxy head with a fairly wide flat skull between the ears, moderate stop, slightly tapering chiselled muzzle (3:5 foreface-to-skull ratio), solid black nose, tight black lips, and strong complete regular scissor bite (overshot or undershot bite is a major fault)",
      "Medium-sized, well-set brown eyes harmonizing with coat colour and dark eye rims, radiating an alert, intelligent, kindly expression",
      "Medium-sized, firm, mobile upright ears tapering to a slightly rounded tip—forming an approximate equilateral triangle from the nose tip through the eyes to the ear tips (button, rose, or drop ears are serious faults)",
      "Fairly long slightly arched neck, firm level topline, well-sprung ribs, broad deep chest well let down between short ample-boned forelegs, and strong flexible hindquarters with parallel straight hocks",
      "Oval, tight, well-arched feet with thick pads and short nails, the two centre toes advancing slightly ahead of the outer two",
      "Tail set in line with the topline—occurring naturally long, naturally bobbed (natural bobtail of varying length), or historically docked short where legally permitted",
      "Medium-length straight weatherproof double coat in red, sable, fawn, or black-and-tan with optional crisp white trim"
    ]
  },

  temperament: {
    traits: [
      "Bold, workmanlike, outgoing, kindly, and friendly—never nervous, overly shy, or vicious",
      "Bright, alert, sensitive, and deeply affectionate with its family while remaining companionable rather than overly needy",
      "Endowed with a fearless, independent herding streak and a natural cattle-droving 'heeler' impulse that may prompt nipping at running heels or children's ankles unless guided early",
      "Keenly vigilant watchdog equipped with sharp senses and a surprisingly deep, resonant 'big-dog' bark—requiring early quiet-cue training to curb nuisance barking",
      "Enthusiastic, clever, and eager to learn in upbeat reward-based training, though possessing enough independent willfulness to require consistent structure from puppyhood",
      "Playful and active partner that delights in energetic outdoor games and dog sports alongside its household"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 4,
      independence: 3,
      trainability: 4,
      barking: 5,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; a surprisingly quick, sturdy little cattle herder needing roughly an hour of daily brisk walks, interactive play, and mental work—avoiding extreme heat or repetitive high-impact jumping to protect its long back",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily neighbourhood or park walks on a secure leash",
        "Interactive canine sports including low-impact agility, herding trials, obedience, rally, and scent tracking",
        "Structured fetch and herding-ball games on flat turf inside a securely fenced yard",
        "Daily trick training, puzzle feeders, and nosework to engage its sharp herding brain"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush thoroughly two to three times weekly—stepping up to daily grooming with a slicker brush, pin brush, and undercoat rake during the heavy twice-yearly seasonal blows—to lift dead undercoat and keep the flat double coat tidy.",

      bathing:
        "Bathe occasionally when muddy or during heavy seasonal moults using a mild canine shampoo (warm baths loosen dead undercoat effectively—always dry the coat completely before brushing out loose hair).",

      notes: [
        "Trim fast-growing nails regularly so the oval feet stay compact and well-arched without stressing short legs.",
        "Inspect the medium upright ears weekly for wax buildup or debris.",
        "Never shave the weatherproof double coat short, as it insulates against both rain and heat; light tidying of feet is sufficient.",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, eager, and sensitive—excelling in obedience, agility, and herding when trained consistently with positive food-and-praise rewards starting in puppyhood",

      tips: [
        "Redirect natural 'heeler' ankle-nipping gently from early puppyhood by rewarding calm feet-on-floor greetings and structured tug or fetch play.",
        "Teach a calm 'quiet' cue early so its vigilant big-dog watchdog bark stays responsive rather than incessant.",
        "Use upbeat, fair, reward-based training; Pembrokes are sensitive to harshness yet independent enough to push boundaries without clear first-year consistency.",
        "Train puppies to use low ramps for sofas, beds, and vehicles rather than leaping repeatedly from high furniture to protect spinal discs."
      ],

      socialization:
        "Broad, positive early puppy socialization with varied people, friendly dogs, children, and everyday noises prevents over-protective guarding or noise sensitivity."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, and temperate four-season climates—its thick weatherproof double coat was forged for wet Welsh pastures",
        "Adaptable to apartments, small urban houses, and suburban or rural homes with securely fenced yards (noting stair-heavy multi-floor layouts require spinal care for short-legged seniors)",
        "Hot summer climates require scheduling brisk walks during cool dawn or dusk hours with shade and fresh water, as low-slung double-coated dogs overheat faster near warm pavement"
      ],

      aloneTimeTolerance:
        "Moderate; affectionate without being overly clingy once exercised, yet deeply social and prone to boredom barking or restlessness if left isolated for long stretches without mental enrichment."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced small-to-medium breed dog food formulated for lean body condition and joint/spinal wellness.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled growth diet to protect developing forelimbs, hips, and spine.",
      adult:
        "Two strictly measured meals daily to prevent weight gain.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism, joint comfort, and dental wellness."
    },

    guidelines:
      "Measure every meal strictly—Pembroke Welsh Corgis are notoriously enthusiastic eaters that gain excess weight rapidly, and every extra kilogram places dangerous mechanical strain on their long, chondrodystrophic spine and short limbs. Aim to keep adults trim near working weights (10 to 12 kg for males and 9 to 11 kg for females) with a clearly visible waist and easily palpable ribs. Count all training treats within the daily calorie allowance, avoid high-calorie table scraps, and keep clean fresh water continuously available.",

    considerations: [
      "Weight control is the single most impactful daily habit for lowering intervertebral disc disease (IVDD) and hip/elbow arthritis risk in this low-set, long-backed breed.",
      "Keep growing puppies strictly lean on a balanced growth formula to support healthy forelimb (radius/ulna) and hip development.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Caloric needs vary substantially between active herding/agility Pembrokes and quieter indoor pets. Consult a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "The Pembroke Welsh Corgi is generally a sturdy, spirited small herder with a typical life expectancy of 12 to 15 years, though its short-legged dwarf (chondrodystrophic and chondrodysplastic) skeletal anatomy and several well-studied genetic variants require diligent pre-breeding screening and lifelong weight and back care. Peer-reviewed genetics studies identify two major breed-defining medical priorities: Intervertebral Disc Disease (IVDD)—driven by carrying both the chromosome-12 (12-FGF4RG) and chromosome-18 (18-FGF4RG) FGF4 retrogenes, causing premature disc calcification and acute Hansen Type I disc herniation—and Canine Degenerative Myelopathy (DM), an adult-onset (>7–8 years) progressive spinal-cord paralysis associated with the SOD1:c.118G>A mutation (present at remarkably high allele frequency in Pembrokes, e.g., 69.7% in a Japanese survey, with a 2016 chromosome-25 SP110 nuclear body protein modifier haplotype raising disease probability at age 11 from 18% to 77% among SOD1-homozygous dogs; because SOD1 risk alleles are so widespread, geneticists advise balancing DM results against overall genetic diversity rather than eliminating every carrier). Core pre-breeding evaluations cover radiographic hip dysplasia (mandatory for Swedish registration since January 2025) and annual board-certified ophthalmologist eye exams, alongside DNA testing for Type I von Willebrand disease (vWD), DM, and natural bobtail status (homozygous T-box bobtail is embryonic lethal, so two natural bobtails must never be mated together), plus vigilance for premature ulnar closure ('short ulna' elbow incongruity) and obesity.",

    commonConditions: [
      "Intervertebral Disc Disease (IVDD, Hansen Type I; FGF4 retrogene-linked) — premature chondroid degeneration and calcification of spinal discs driven by carrying both 12-FGF4RG and 18-FGF4RG retrogenes alongside a long back; causes acute back pain, weakness, or sudden hind-limb paralysis, sharply worsened by obesity and repeated jumping off furniture or stairs",
      "Canine Degenerative Myelopathy (DM; SOD1:c.118G>A modified by SP110) — fatal, painless, adult-onset (typically >7–8 years) progressive neurodegenerative spinal-cord disease causing hind-limb ataxia and ascending paralysis; SOD1 risk alleles are unusually prevalent in Pembrokes (up to 69.7% allele frequency in a Japanese survey), while a 2016 peer-reviewed study identified a chromosome-25 SP110 modifier haplotype increasing clinical onset probability at age 11 from 18% to 77% among homozygous SOD1 dogs",
      "Hip dysplasia (HD) and 'short ulna' elbow incongruity — developmental joint disorders requiring pre-breeding hip radiographs (mandatory for Swedish registration since January 2025; dwarf hip anatomy requires experienced scoring alongside family records) and awareness of premature ulnar growth-plate closure causing bowed forelimbs and elbow wear",
      "Type I von Willebrand Disease (vWD, VWF-related) — an inherited, typically mild-to-moderate autosomal clotting-factor deficiency causing prolonged surgical or mucosal bleeding; easily identified and avoided through pre-breeding DNA screening",
      "Hereditary eye disorders (progressive retinal atrophy / PRA, juvenile/adult cataracts, persistent pupillary membranes, and retinal dysplasia) — actively monitored via annual examinations by a board-certified veterinary ophthalmologist",
      "Homozygous natural bobtail embryonic lethality (T-box / TBXT mutation) — a 2001 molecular study proved that the autosomal-dominant natural bobtail variant in Pembroke Welsh Corgis is lethal in utero when inherited in two copies; responsible breeders never mate two natural bobtails together",
      "Obesity, exercise-induced collapse (EIC, present in some lines), and senior cancers/autoimmune/cardiac concerns — excess bodyweight dramatically elevates spinal and joint injury risk, making strict portion control indispensable"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip dysplasia evaluation, current board-certified veterinary ophthalmologist eye examination, DNA tests for Type I von Willebrand Disease (vWD) and Degenerative Myelopathy (SOD1, interpreted thoughtfully to preserve genetic diversity while reducing at-risk matings), optional elbow/cardiac/EIC testing, and verification that two natural bobtails were not mated together.",
      "Keep your Pembroke strictly lean (9 to 12 kg depending on sex and bone) on measured meals and use low ramps for beds, sofas, and cars to reduce intervertebral disc herniation (IVDD) risk.",
      "Schedule annual veterinary wellness exams (semi-annually in senior years), watching closely for subtle back pain, reluctance to climb stairs, or hind-paw scuffing.",
      "Brush teeth several times weekly, check upright ears weekly, trim nails regularly, and maintain core vaccinations and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation prior to breeding (core requirement in North America, Great Britain, and mandatory for Swedish registration since January 2025)",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding",
      "DNA test for Type I von Willebrand Disease (vWD) prior to breeding",
      "DNA test for Degenerative Myelopathy (SOD1:c.118G>A) prior to breeding—used carefully in mate selection to reduce homozygous at-risk offspring without creating a severe genetic bottleneck",
      "Optional/line-relevant screenings: radiographic elbow dysplasia evaluation, veterinary cardiac examination, Exercise-Induced Collapse (EIC) DNA test, and natural bobtail (TBXT) verification to prevent bobtail-to-bobtail matings"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the complete regular scissor bite and healthy gums.",

    earCare:
      "Inspect the medium-sized, upright ears weekly for wax buildup, dust, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Brush the dense double coat two to three times weekly (daily during seasonal undercoat blows) to keep skin well-ventilated and prevent dampness or matted undercoat along the breeches and ruff."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active families, couples, active seniors, and committed first-time owners wanting a cheerful, affectionate, portable 9 to 12 kg herding companion",
      "Apartment or house dwellers able to provide 45 to 60 minutes of daily brisk walks, mental games, consistent first-year training, and ramp-friendly back care",
      "Canine-sports fans seeking a bright, agile, trainable teammate for herding trials, obedience, rally, tracking, or low-impact agility",
      "Households prepared to manage heavy year-round and seasonal double-coat shedding and an alert watchdog bark"
    ],

    notIdealFor: [
      "Neat freaks unwilling to handle abundant year-round shedding and heavy twice-yearly undercoat blows",
      "Noise-sensitive apartment buildings where a vigilant, resonant big-dog bark could disturb neighbours without dedicated training",
      "Sedentary owners expecting a low-activity couch ornament or unwilling to enforce strict meal portions to prevent obesity and back injury",
      "Families with unsupervised toddlers who may startle at exuberant ankle-herding impulses"
    ]
  },

  funFacts: [
    "Queen Elizabeth II became the breed's most famous devotee in history after King George VI gifted her first Pembroke, 'Susan,' for her eighteenth birthday—owning more than 30 Pembroke Welsh Corgis across her lifetime.",
    "In Welsh, the word 'corgi' is widely traced to 'cor' (meaning dwarf, or to watch over and gather) combined with 'gi' (dog)—capturing both its compact low-set frame and its centuries-old farm herding job.",
    "Despite standing just 25 to 30 cm tall, the Pembroke Welsh Corgi is a true cattle-droving 'heeler' engineered to nip low at a cow's hocks and duck effortlessly underneath kicking hooves.",
    "Some Pembroke Welsh Corgis are born naturally short-tailed due to an autosomal-dominant T-box gene mutation; because inheriting two copies of that gene is lethal in utero, responsible breeders never mate two natural bobtails together.",
    "The Pembroke Welsh Corgi helped unlock a major breakthrough in both canine and human neurology: a 2016 genome study of Pembrokes identified the SP110 modifier gene that dramatically shifts whether SOD1-at-risk dogs develop ALS-like degenerative myelopathy."
  ],

  faq: [
    {
      question: "What is a Pembroke Welsh Corgi?",
      answer:
        "The Pembroke Welsh Corgi is a low-set, sturdy, foxy-faced small herding dog from Pembrokeshire in Wales—historically bred to drive cattle by nipping at their heels and famous today as an affectionate, bold, clever family dog and longtime British royal favourite."
    },
    {
      question: "How tall and heavy is a Pembroke Welsh Corgi?",
      answer:
        "Adults stand approximately 25 to 30 cm at the withers, with adult males weighing 10 to 12 kg and adult females weighing 9 to 11 kg."
    },
    {
      question: "How long does a Pembroke Welsh Corgi live?",
      answer:
        "Pembroke Welsh Corgis are generally sturdy, lively dogs with a typical life expectancy of 12 to 15 years with strict weight control, back-safe exercise, and preventive veterinary care."
    },
    {
      question: "Can a Pembroke Welsh Corgi live in an apartment and with first-time owners?",
      answer:
        "Yes—their compact 9 to 12 kg size, affectionate nature, and responsiveness to reward-based training suit apartments and committed first-time owners well, provided owners manage their loud watchdog bark, supply 45 to 60 minutes of daily walks and brain games, and minimize steep daily stairs."
    },
    {
      question: "Do Pembroke Welsh Corgis shed a lot, and how much grooming do they need?",
      answer:
        "Yes—expect substantial shedding year-round and two heavy seasonal undercoat blows annually. Brush two to three times weekly (daily while blowing coat) using a slicker brush and undercoat rake, bathe occasionally (drying completely before brushing), trim nails regularly, and avoid shaving the double coat."
    },
    {
      question: "How is a Pembroke Welsh Corgi different from a Cardigan Welsh Corgi?",
      answer:
        "Separated as distinct breeds in 1934, the Pembroke is slightly smaller and lighter-boned with a foxier head, slightly more pointed upright ears, four core colours (red, sable, fawn, and black-and-tan with optional white—never merle or brindle), and often a short or natural bobtail, whereas the Cardigan is heavier-boned with larger rounded ears, a long fox-like brush tail, and merle/brindle colours."
    },
    {
      question: "Are Pembroke Welsh Corgis good with children and easy to train?",
      answer:
        "They are loving, playful family companions and quick, bright learners in upbeat reward-based training—though parents and owners should gently redirect puppy ankle-nipping ('heeling') and barking early and provide steady first-year consistency."
    },
    {
      question: "What are the main health concerns for a Pembroke Welsh Corgi?",
      answer:
        "Key documented priorities include intervertebral disc disease (IVDD, linked to their long back and dual FGF4 retrogenes—greatly worsened by obesity), adult-onset Degenerative Myelopathy (SOD1 modified by SP110), hip dysplasia and 'short ulna' forelimb incongruity, Type I von Willebrand disease (vWD), hereditary eye disorders (PRA and cataracts), and avoiding bobtail-to-bobtail matings due to homozygous embryonic lethality."
    }
  ],

  references: [
    "fci-welsh-corgi-pembroke-official-standard",
    "fci-welsh-corgi-pembroke-nomenclature",
    "rkc-welsh-corgi-pembroke-breed-standard",
    "rkc-welsh-corgi-pembroke-breed-profile",
    "akc-pembroke-welsh-corgi-official-standard",
    "akc-pembroke-welsh-corgi-breed-profile",
    "akc-pembroke-welsh-corgi-fun-facts-2025",
    "pwcca-pembroke-welsh-corgi-health",
    "skk-welsh-corgi-pembroke-profile",
    "skk-welsh-corgi-pembroke-ras-2025",
    "pmc-zeng-2014-sod1-dm-breeds",
    "pubmed-chang-2013-pwc-sod1-japan",
    "pmc-ivansson-2016-pwc-sp110-dm",
    "canine-fgf4-ivdd-batcher-2019",
    "pubmed-haworth-2001-corgi-t-box-bobtail",
    "wikimedia-pembroke-welsh-corgi-marsiyanka",
    "wikimedia-pembroke-welsh-corgi-agility-armstrong"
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
          id: "fci-welsh-corgi-pembroke-nomenclature",
          role: "verified",
          locator: "Official FCI nomenclature name: WELSH CORGI (PEMBROKE) / WELSH CORGI PEMBROKE."
        },
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "verified",
          locator: "Official AKC name: Pembroke Welsh Corgi (also referred to as Pembroke and Corgi)."
        },
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "Uses standard abbreviation 'PWC'."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 39, AKC Official Standard, and PWCCA."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 1 Sheepdogs and Cattle Dogs (except Swiss Cattle Dogs); Section 2 Cattledogs (except Swiss Cattledogs); Without working trial."
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "AKC Herding Group."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Pastoral Group."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Traditional droving dog of Wales."
        },
        {
          id: "akc-pembroke-welsh-corgi-fun-facts-2025",
          role: "verified",
          locator: "Named for Pembrokeshire in Wales."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (Great Britain) and region (Pembrokeshire, Wales) verified from FCI Standard No. 39, RKC, and AKC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (low-set, strong, sturdy, substance and stamina in small space), IMPORTANT PROPORTIONS (3:5 foreface to skull), HEAD, TAIL (undocked/natural bobtail/docked), COAT, COLOUR"
        },
        {
          id: "fci-welsh-corgi-pembroke-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-11-13"
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "1107 AD Flemish weavers invited by Henry I; 1934 AKC recognition; herding/agility/obedience/tracking versatility."
        },
        {
          id: "akc-pembroke-welsh-corgi-fun-facts-2025",
          role: "verified",
          locator: "Welsh 'cor'+'gi' etymology, Swedish Vallhund/Viking and Flemish weaver theories, King George VI and Queen Elizabeth II ('Susan', >30 corgis)."
        },
        {
          id: "skk-welsh-corgi-pembroke-ras-2025",
          role: "verified",
          locator: "1934 formal separation from Cardigan Welsh Corgi with distinct standards."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesized in original prose from FCI Standard No. 39 (2026), FCI Nomenclature No. 39, RKC, AKC, and SKK RAS (2025–2029)."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (foreface to skull 3:5), HEAD (foxy, fairly wide flat skull, moderate stop, black nose, slightly tapering muzzle, perfect regular complete scissor bite), EYES (well-set round medium brown blending with coat), EARS (pricked medium slightly rounded, nose-eye-ear tip line), BODY (medium length not short coupled, level topline, broad deep chest well let down between forelegs), TAIL (undocked set in line with topline, natural bobtail of any length, or previously customarily docked), LIMBS/FEET (90° shoulder-upper arm, short straight ample-boned legs, oval tight feet with two centre toes slightly advanced, short nails), COAT (medium straight with dense undercoat, never soft/wavy/wiry), COLOUR (self red, sable, fawn, black and tan +/- white on legs/brisket/neck and modest white on head/foreface)"
        },
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "verified",
          locator: "Confirms ~40% greater body length than withers height, equilateral triangle ear line, tight black lips, and serious faults for fluffies, whitelies, bluies, mismarks, and non-erect ears."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All proportions, foxy head, ear geometry, tail variants, double coat, four base colours, and fault definitions follow FCI Standard No. 39 (2026), RKC Standard (2025), and AKC Standard (1993)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Approximately 25 – 30 cm."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-standard",
          role: "verified",
          locator: "Size: Height: approximately 25-30 cms (10-12 ins) at shoulder."
        },
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "cited",
          locator: "AKC Official Standard publishes equivalent imperial bounds of 10 to 12 inches."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in first-stated published unit of centimetres (25 to 30 cm) from country-of-origin FCI Standard No. 39 (2026) and The Royal Kennel Club Breed Standard (2025)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Weight: Males: 10-12 kg. Females: 9-11 kg."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-standard",
          role: "verified",
          locator: "Size: Weight: dogs: 10-12 kgs (22-26 lbs); bitches: 9-11 kgs (20-24 lbs)."
        },
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately lists up to 30 lb (preferred ~27 lb) for dogs and up to 28 lb (preferred ~25 lb) for bitches."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in first-stated published unit of kilograms (males 10 to 12 kg, females 9 to 11 kg) from country-of-origin FCI Standard No. 39 (2026) and The Royal Kennel Club Breed Standard (2025)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "Pembrokes typically live 12-15 years."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "AKC web profile separately lists 12-13 years."
        },
        {
          id: "skk-welsh-corgi-pembroke-ras-2025",
          role: "cited",
          locator: "SKK RAS notes most live to 12–14 years."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified from PWCCA parent-club health guidance and corroborated by RKC and SKK."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "verified",
          locator: "Coat: Explicitly notes this breed has a shedding coat with seasonal undercoat loss."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming More than once a week."
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "verified",
          locator: "Skötsel: Sheds roughly twice a year when undercoat is combed out."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-official-standard",
          role: "verified",
          locator: "Lips: Black, tight with little or no fullness."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Tight lips with little or no fullness keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Bold in outlook, workmanlike. Outgoing and friendly, never nervous or aggressive."
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "Affectionate and companionable without being needy; bright, sensitive, fearless, independent herder; vigilant watchdog with a 'big dog' bark."
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "verified",
          locator: "Classic 'heeler' (herds by nipping cattle hocks—redirect from puppyhood); tendency to guard and bark if unchecked; eager positive learner."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Alert, affectionate, smart, big-dog watchdog bark, fearless independent herding drive, responds well to positive training"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family affection, loud watchdog barking, agile herding energy, and bright trainable character."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Thick double coat, baths during shedding season (dry completely before brushing with rake), nail trims, ear checks, avoid extreme heat/cold, positive reward-based training"
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "cited",
          locator: "Consistent first-year upbringing, redirect heel-nipping and barking early, physical and mental enrichment"
        }
      ],
      verifiedOn: null,
      note:
        "General herding-dog care combining daily brisk walks, ramp-assisted spinal protection, positive training, and frequent double-coat brushing."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "Strong, athletic, lively herder excelling at agility, herding, obedience, and tracking; avoid extreme heat or cold."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day benchmark"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (45 to 60 minutes) matching a lively, compact cattle-herding breed."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Among the most agreeable of all small housedogs."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that compact 9 to 12 kg size adapts well to apartments when daily exercise, barking training, and stair/ramp precautions are provided."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Size of home: Small house; Size of garden: Small/medium garden."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "Welsh origin and medium-length straight coat with dense weatherproof undercoat."
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "Advises avoiding extreme heat or cold during exercise."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Affectionate and companionable without being needy, yet thrives on family togetherness and activity."
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "canine-fgf4-ivdd-batcher-2019",
          role: "cited",
          locator: "Dual FGF4 retrogenes and chondrodystrophic IVDD risk underscore strict lean weight maintenance."
        }
      ],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles prioritizing strict portion control and lean body weight to protect the long chondrodystrophic spine and joints."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-to-medium breed life-stage feeding schedule dividing adult rations into two strictly measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "True dwarf (chondrodysplastic) breed; Code of Ethics requires normal hips and eyes; common testing covers hip dysplasia, eye disorders, and von Willebrand disease (vWD), plus optional elbow, cardiac, and DM testing; Dr. Jerold Bell guidance cautioning against extreme SOD1 bottlenecks."
        },
        {
          id: "canine-fgf4-ivdd-batcher-2019",
          role: "verified",
          locator: "Genes 2019 (PMC6627552, PMID 31181696): Corgis carry both 12-FGF4RG (chondrodystrophy / dominant IVDD risk and disc calcification) and 18-FGF4RG (chondrodysplasia) retrogenes."
        },
        {
          id: "pmc-ivansson-2016-pwc-sp110-dm",
          role: "verified",
          locator: "PNAS 2016 (PMC4896683, PMID 27185954): Chromosome-25 SP110 modifier haplotype present in 40% of DM-affected vs. 4% of unaffected SOD1-homozygous PWCs, shifting clinical onset probability by age 11 from 18% to 77%."
        },
        {
          id: "pubmed-chang-2013-pwc-sod1-japan",
          role: "verified",
          locator: "J Vet Med Sci 2013 (PMID 23328634): Japanese PWC survey found 69.7% SOD1:c.118A mutant allele frequency (48.4% A/A, 42.6% G/A, 9.0% G/G)."
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "J Vet Intern Med 2014 (PMC4238831, PMID 24524809): Multi-breed SOD1:c.118G>A distribution confirming high DM susceptibility in Pembroke Welsh Corgis."
        },
        {
          id: "pubmed-haworth-2001-corgi-t-box-bobtail",
          role: "verified",
          locator: "Mamm Genome 2001 (PMID 11252170): T-box transcription factor T mutation causes natural bobtail in Pembroke Welsh Corgis and is embryonic lethal in homozygotes."
        },
        {
          id: "skk-welsh-corgi-pembroke-ras-2025",
          role: "verified",
          locator: "SKK RAS 2025–2029: Mandatory parental hip status effective January 2025; documents 'short ulna' elbow incongruity and lethal homozygous bobtail genetics."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Best Practice screening: BVA/KC Hip Dysplasia Scheme; natural bobtail veterinary certification recording."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes PWCCA, RKC, SKK RAS (2025–2029), and five peer-reviewed molecular genetics publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "canine-fgf4-ivdd-batcher-2019",
          role: "verified",
          locator: "12-FGF4RG and 18-FGF4RG retrogenes driving chondrodystrophy and Hansen Type I IVDD"
        },
        {
          id: "pmc-ivansson-2016-pwc-sp110-dm",
          role: "verified",
          locator: "SOD1 DM modified by chromosome-25 SP110 haplotype in PWCs"
        },
        {
          id: "pubmed-chang-2013-pwc-sod1-japan",
          role: "verified",
          locator: "69.7% SOD1:c.118A mutant allele prevalence in Japanese PWC survey"
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "SOD1:c.118G>A multi-breed distribution in Pembroke Welsh Corgis"
        },
        {
          id: "pubmed-haworth-2001-corgi-t-box-bobtail",
          role: "verified",
          locator: "Homozygous embryonic lethal T-box natural bobtail mutation"
        },
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "Hip dysplasia, hereditary eye disorders, Type I vWD, elbow/cardiac/DM screening, and reproductive/cancer/autoimmune awareness"
        },
        {
          id: "skk-welsh-corgi-pembroke-ras-2025",
          role: "verified",
          locator: "Hip dysplasia screening and 'short ulna' forelimb/elbow incongruity"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies dual-FGF4 IVDD risk, SOD1+SP110 DM genetics, screened orthopaedic/ocular/coagulation conditions (HD, short ulna, PRA/cataracts, vWD), and homozygous bobtail lethality."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "cited",
          locator: "Pre-breeding hip, eye, vWD, and thoughtful DM testing"
        },
        {
          id: "canine-fgf4-ivdd-batcher-2019",
          role: "cited",
          locator: "Lean weight and spinal-impact protection for chondrodystrophic backs"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Pembroke Welsh Corgis."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "PWCCA Code of Ethics requires normal hips (OFA/PennHIP) and certified ophthalmologist eye exams, with widespread DNA testing for vWD and optional elbow, cardiac, and DM testing."
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "verified",
          locator: "Best Practice: BVA/KC Hip Dysplasia Scheme."
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "verified",
          locator: "Mandatory known parental hip dysplasia status for Swedish registration effective January 2025."
        },
        {
          id: "pubmed-haworth-2001-corgi-t-box-bobtail",
          role: "verified",
          locator: "Avoiding bobtail-to-bobtail matings due to homozygous embryonic lethality."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes PWCCA, Royal Kennel Club, and SKK pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "cited",
          locator: "Strong jaws with perfect, regular, complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Check upright ears regularly to keep them clean and healthy."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Regular brushing and undercoat raking (drying fully after baths before brushing)."
        }
      ],
      verifiedOn: null,
      note: "General skin and dense-undercoat ventilation guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "cited",
          locator: "Among the most agreeable small housedogs, affectionate and loyal family pet, vigilant big-dog bark, shedding double coat"
        },
        {
          id: "rkc-welsh-corgi-pembroke-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise, grooming more than once weekly"
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "cited",
          locator: "Early training needed for heel-nipping and barking"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, apartment adaptability, family warmth, and trainability against heavy shedding, vigilant barking, heel-nipping instincts, and strict back/weight care."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pembroke-welsh-corgi-fun-facts-2025",
          role: "verified",
          locator: "Queen Elizabeth II ('Susan' 18th birthday gift, >30 corgis), Welsh 'cor'+'gi' etymology."
        },
        {
          id: "skk-welsh-corgi-pembroke-profile",
          role: "verified",
          locator: "Cattle-droving 'heeler' nipping hocks."
        },
        {
          id: "pubmed-haworth-2001-corgi-t-box-bobtail",
          role: "verified",
          locator: "Natural bobtail T-box mutation homozygous embryonic lethality."
        },
        {
          id: "pmc-ivansson-2016-pwc-sp110-dm",
          role: "verified",
          locator: "2016 SP110 modifier discovery for ALS-like canine degenerative myelopathy in PWCs."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified royal-history, etymological, working, and molecular-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-welsh-corgi-pembroke-official-standard",
          role: "verified",
          locator: "Origin (Great Britain / Wales), height (25-30 cm), weight (10-12 kg males / 9-11 kg females), four base colours, tail types"
        },
        {
          id: "pwcca-pembroke-welsh-corgi-health",
          role: "verified",
          locator: "Lifespan (12-15 years), hip/eye/vWD/DM health overview"
        },
        {
          id: "akc-pembroke-welsh-corgi-breed-profile",
          role: "verified",
          locator: "Housedog adaptability, heavy shedding, bathing/brushing care, big-dog bark"
        },
        {
          id: "skk-welsh-corgi-pembroke-ras-2025",
          role: "verified",
          locator: "1934 separation from Cardigan Welsh Corgi, short ulna, and bobtail genetics"
        },
        {
          id: "canine-fgf4-ivdd-batcher-2019",
          role: "verified",
          locator: "Dual FGF4 retrogenes and IVDD risk"
        },
        {
          id: "pmc-ivansson-2016-pwc-sp110-dm",
          role: "verified",
          locator: "SOD1 + SP110 degenerative myelopathy risk"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 39 (2026), RKC, AKC, PWCCA, SKK, and peer-reviewed veterinary genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
