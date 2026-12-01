import type { Breed } from "../schema/breed.types";

export const pomeranian: Breed = {
  slug: "pomeranian",
  name: "Pomeranian",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Pom",
    "Zwergspitz",
    "Toy Spitz",
    "Dwarf Spitz",
    "Loulou de Poméranie"
  ],

  group:
    "Spitz and primitive types; Section 4 — European Spitz (without working trial; also classified in the Toy group)",

  origin: {
    country: "Germany",
    region: "Pomerania (historical northeastern Germany and northwestern Poland)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pomeranian_orange_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pomeranian_orange_1.jpg",
      title: "Pomeranian orange 1.jpg",
      description:
        "An adult orange female Pomeranian photographed outdoors, clearly showcasing her square compact frame, abundant stand-off double coat with lush neck ruff, foxy wedge head, small high-set erect ears, and dark bright eyes.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 925,
      height: 1006,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Pomeranian_orange_1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pomeranian.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pomeranian.JPG",
      title: "Pomeranian.JPG",
      description:
        "An 18-month-old male Pomeranian outdoors in profile, highlighting its dainty cat-like feet, profuse fluffy neck frill, feathered hindquarters, and heavily plumed tail carried flat over its short back.",
      creator: "Blackoranges",
      uploader: "Blackoranges",
      capturedOn: "2008-12-12",
      uploadedOn: "2008-12-14",
      width: 768,
      height: 636,
      licenseId: "public-domain",
      attribution:
        "Photo by Blackoranges, Wikimedia Commons, released into the public domain by the copyright holder. Source: https://commons.wikimedia.org/wiki/File:Pomeranian.JPG.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "The smallest member of the historic German Spitz family—a buoyant, extroverted, and foxy-faced toy companion crowned by a plush stand-off double coat, lush neck frill, and plumed tail carried flat over its short back.",

    description:
      "The Pomeranian—fondly called the 'Pom' and known across German-speaking Europe as the Zwergspitz—packs commanding big-dog swagger and Nordic spitz resilience into a dainty, square-proportioned toy body. Built on a 1:1 length-to-height outline with a short level back, compact well-ribbed chest, fine-to-medium straight legs, and small cat-like feet, it moves with a brisk, smooth, buoyant stride and proud high head carriage. Its balanced wedge-shaped, foxy head pairs a slightly rounded non-domed skull and pronounced stop with a short straight muzzle (1:2 muzzle-to-skull ratio) free of lippiness, a regular scissor bite, bright dark almond eyes, and small high-set triangular ears carried upright. Draped in a glorious double coat—a soft, fluffy, dense undercoat supporting a long, straight, harsh-textured stand-off outer coat that forms a full neck ruff, feathered legs, hindquarter skirt, and signature heavily plumed tail laid flat along the back—the breed shines in nearly two dozen colours, most famously glowing orange and red. Playful, inquisitive, vocal, and intensely devoted to its family, the Pomeranian adapts seamlessly to city apartments and suburban homes while still demanding sensible training, careful physical handling, and regular coat maintenance.",

    history:
      "Named after the Baltic coastal province of Pomerania (spanning modern northeastern Germany and northwestern Poland), the Pomeranian descends from ancient Central European and Arctic spitz working dogs—larger sturdy canines originally used for herding, guarding homesteads, and pulling sledges. As the smallest of the five traditional German Spitz size varieties, the breed achieved its decisive miniaturization and modern glamour in nineteenth-century Great Britain. After encountering tiny Italian spitz dogs in Florence, Queen Victoria became an ardent patron, breeding and exhibiting notably smaller Pomeranians in London and inspiring breeders to shrink the breed dramatically from its heavier working ancestors down to modern toy proportions. The Pomeranian earned formal American recognition in 1888, gained its first British breed society and earliest written blueprint in 1891, and went on to become one of the world's most recognizable and beloved toy companions and competitive show dogs.",

    originalPurpose:
      "Bred down from larger northern herding, sledding, and farmyard-guarding spitz ancestors to serve as a lively, alert household watchdog and cherished royal and family lap companion.",

    currentRoles: [
      "Devoted, extroverted urban and suburban companion dog",
      "Alert, vocal household watchdog",
      "Agile miniature dog-sports competitor (obedience, rally, agility, nosework, and tricks)",
      "Therapy dog and popular conformation show dog"
    ]
  },

  physical: {
    sizeCategory: "Toy",

    height: {
      unit: "cm",
      male: {
        min: 18,
        max: 24
      },
      female: {
        min: 18,
        max: 24
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 1.8,
        max: 2
      },
      female: {
        min: 2,
        max: 2.5
      }
    },

    lifespanYears: {
      min: 12,
      max: 16
    },

    coatType:
      "Profuse double coat consisting of a short, soft, dense, fluffy undercoat supporting a long, straight, harsh-textured stand-off outer coat across the body. Forms an abundant mane-like ruff around the neck, chest, and shoulders, dense shorter velvety hair on the head, ears, and fronts of the legs, well-feathered forelegs, heavy hindquarter feathering down to the hocks ('skirt'), and a profusely plumed tail. Females often carry slightly less coat than males, and a soft, flat, open, or cottony adult coat is faulted.",

    coatLength: "Long",

    coatColors: [
      "Orange (ranging from bright to light or red-orange) and red—the most widely recognized shades",
      "Solid black, pure white, cream, chocolate/brown, blue, and beaver",
      "Sable variations including orange sable, red sable, cream sable, wolf sable, shaded sable, chocolate sable, and blue sable",
      "Parti-colour (white base with evenly distributed coloured patches), piebald, Irish marked, black-and-tan, brindle, and other variations (accepted in North American shows on an equal basis, whereas British standards prefer whole colours and exclude merle and mismatched markings)"
    ],

    sheddingLevel:
      "Moderate to high; the dense fluffy double coat sheds moderately throughout the year and blows its woolly undercoat heavily during seasonal coat changes (as well as during the dramatic 'puppy uglies' coat transition)",

    droolingLevel:
      "Low; a finely finished, short, straight foxy muzzle completely free of lippiness keeps drooling virtually absent",

    distinctiveFeatures: [
      "Compact, short-backed, square-proportioned toy spitz (1:1 body-length-to-height ratio) projecting buoyancy and big-dog command",
      "Height at the withers of 18 to 24 cm (ideal 21 cm) for both males and females",
      "Ideal adult weight of 1.8 to 2 kg for males and 2 to 2.5 kg for females",
      "Foxy wedge-shaped head broadening at the back skull and tapering smoothly to the nose, with a closed slightly rounded (non-domed) skull, well-pronounced stop, and short straight muzzle in a 1:2 muzzle-to-skull ratio",
      "Black nose and eye rims on most colours (self-coloured permitted in chocolate, beaver, and blue; never parti-coloured or flesh), and a neat scissor bite",
      "Medium-sized, bright, dark, slightly oval almond eyes set well into the skull (light blue, blue-marbled, or blue-flecked eyes disqualified)",
      "Small, triangular, high-set ears carried perfectly erect and framed cleanly by the lush neck ruff",
      "Level topline, compact well-ribbed barrel, fairly deep oval chest extending to the elbows, and straight parallel legs ending in small, compact, tight-toed cat feet",
      "Signature high-set tail turning straight over the back and lying flat, profusely clothed in long harsh spreading hair forming a dramatic plume",
      "Abundant stand-off double coat forming a lush neck frill, feathered forelegs, and full hindquarter skirt"
    ]
  },

  temperament: {
    traits: [
      "Extroverted, cheerful, vivacious, inquisitive, and brimming with big-dog boldness and cocky charm",
      "Deeply affectionate, gregarious, and strongly bonded to its human family—equally happy playing lively games or curling snugly on a lap",
      "Highly intelligent, alert, and quick to learn tricks, agility, rally, and nosework, though occasionally stubborn when it chooses",
      "Vigilant, territorial, and notably vocal—quick to sound a sharp alert bark at doorbell sounds, hallway footsteps, or unfamiliar visitors",
      "Virtually free of strong hunting instinct compared with scenting or terrier breeds, staying closely focused on its owners",
      "Can be cheekily fearless toward much larger dogs despite its fragile 1.8 to 2.5 kg frame, requiring careful supervision outdoors",
      "Strong attachment to its owner makes it poorly suited to being left completely alone for long stretches"
    ],

    scores: {
      affection: 5,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 3,
      independence: 2,
      trainability: 4,
      barking: 5,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Low to moderate; lively and playful yet easily satisfied by brisk short daily walks, indoor games, and fun brain exercises—always walked on a soft chest harness rather than a neck collar",

      minutesPerDay: {
        min: 30,
        max: 45
      },

      activities: [
        "Short brisk daily neighbourhood walks wearing a well-fitted chest harness (never a collar that presses on the delicate windpipe)",
        "Lively indoor fetch, trick-training sessions, and interactive food puzzles",
        "Miniature dog sports including agility, rally obedience, and nosework",
        "Supervised outdoor play in a tightly secured, predator-safe small garden or yard"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Although the harsh outer coat resists matting better than silky toy coats, line-brush thoroughly down to the skin two to three times weekly (daily during seasonal undercoat blows) using a slicker brush, pin brush, and metal comb—paying close attention behind the ears, armpits, chest frill, breeches, and tail to prevent compacted undercoat felting.",

      bathing:
        "Bathe every few weeks or when needed using a mild canine shampoo and conditioner, rinsing thoroughly and drying completely down to the skin while brushing out the coat.",

      notes: [
        "Never shave or clip a Pomeranian's double coat short—shaving damages natural thermal protection and can trigger poor or arrested coat regrowth in breeds prone to hair cycle arrest.",
        "Light neatening trims around the feet, hocks, sanitary areas, and outlines keep the silhouette tidy.",
        "Brush teeth daily or several times weekly using canine enzymatic toothpaste, as tiny toy jaws accumulate tartar and periodontal disease rapidly.",
        "Trim small nails regularly and inspect the small erect ears weekly for wax or debris."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; bright, eager to please, and fast-learning in tricks, rally, and agility, yet vocal and occasionally stubborn—needing firm, upbeat, consistent boundaries so tiny size never encourages 'small-dog syndrome'",

      tips: [
        "Treat a Pomeranian like a real dog from puppyhood—train polite manners, calm doorway habits, and a dependable 'quiet' cue early to manage enthusiastic barking.",
        "Use tiny, tasty, reward-based treats and short cheerful sessions; harshness intimidates tiny toy dogs while permissiveness fosters bossiness.",
        "Always use a snug, soft step-in or Y-shaped chest harness instead of a neck collar to protect the delicate trachea.",
        "Keep safe steps or ramps beside high sofas and beds, and teach calm handling so this tiny dog never jumps from unsafe heights."
      ],

      socialization:
        "Early, calm, positive exposure to varied visitors, hallway sounds, polite small dogs, and gentle grooming builds confident poise and helps curb reactive alert barking."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate indoor-focused urban apartments and suburban houses across four seasons",
        "Cool weather is handled well during brisk walks thanks to its insulating woolly undercoat and harsh outer coat",
        "Hot, humid summer weather requires shifting walks to cool morning or evening hours with air-conditioned indoor rest and cool fresh water, as the dense double coat traps warmth and tiny dogs overheat rapidly"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply attached to its owner and happiest participating in everyday household life, a Pomeranian can learn to rest calmly alone for a few hours with gradual conditioning but dislikes all-day isolation."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced toy-breed dog food formulated with tiny, nutrient-dense kibble suited to delicate miniature jaws.",

    feedingFrequency: {
      puppy:
        "Three to four small, frequent measured meals daily until roughly six months of age—crucial to prevent dangerous drops in blood sugar (juvenile hypoglycemia).",
      adult:
        "Two to three small measured meals daily to sustain steady energy without overtaxing a tiny stomach.",
      senior:
        "Two portion-controlled small meals daily tailored for dental comfort, heart wellness, and lean joint maintenance."
    },

    guidelines:
      "Measure every gram accurately with a digital kitchen scale—on a tiny 1.8 to 2.5 kg frame, even a couple of hundred extra grams represents substantial obesity that worsens patellar luxation, collapsing trachea, and heart workload. Some toy dogs can be slightly finicky eaters; avoid filling them up on rich table scraps, count every training crumb inside the daily calorie budget, and keep clean fresh water available at all times.",

    considerations: [
      "Monitor tiny puppies closely for signs of hypoglycemia (sudden lethargy, trembling, wobbliness, or weakness), ensuring they eat frequent, regular small meals.",
      "Choose small-bite kibble or veterinary dental-support diets paired with daily toothbrushing to help slow early tartar buildup.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Tiny 1.8 kg males and sturdier 2.5 kg females need very small, precise portions. Consult a veterinarian to establish exact gram quantities for each life stage."
  },

  health: {
    overview:
      "The Pomeranian is generally a long-lived toy breed with a typical life expectancy of 12 to 16 years (a UK veterinary mortality analysis reported a median age at death of 12.33 years). However, extreme miniaturization brings well-documented structural, endocrine, dermatological, and respiratory vulnerabilities that conscientious breeders and owners must manage carefully. Core screening and clinical priorities include medial patellar luxation (the breed's most common orthopaedic disorder, with small breeds facing roughly twelve times the incidence of large breeds and genomic studies identifying risk regions in Pomeranians), collapsing trachea (dorsoventral flattening of weak tracheal cartilage rings causing a characteristic 'honking' cough), congenital and degenerative heart disease (such as myxomatous mitral valve disease), hypothyroidism, periodontal disease and retained baby teeth, juvenile hypoglycemia, and Alopecia X (non-inflammatory hair cycle arrest, informally called 'Black Skin Disease'—a cosmetic coat-loss disorder linked in 2017–2024 peer-reviewed studies to downregulated Wnt/Shh hair-follicle pathways, altered local sex-hormone metabolism, and marked hair-shaft fragility, without systemic illness). Overly short-muzzled individuals can also experience upper-airway restriction monitored in Nordic respiratory screening.",

    commonConditions: [
      "Patellar luxation — intermittent or permanent slipping of the kneecap out of the femoral groove (most commonly medial in toy breeds); widely recognized as the most frequent orthopaedic disorder in Pomeranians and actively screened clinically prior to breeding",
      "Tracheal collapse — progressive weakening and dorsoventral flattening of the windpipe cartilage rings (frequently affecting miniature and toy breeds including Pomeranians), producing a classic goose-honk cough triggered by excitement, heat, obesity, or collar pressure",
      "Alopecia X (Hair Cycle Arrest / 'Black Skin Disease') — a non-inflammatory, cosmetically striking truncal coat-loss and skin-hyperpigmentation disorder strongly associated with plush-coated Nordic toy breeds; peer-reviewed studies (2017 and 2024) documented downregulated Wnt/Shh stem-cell pathways, altered local steroid-hormone metabolism, and pronounced hair-shaft fragility (trichorrhexis nodosa) in affected Pomeranians without systemic illness (euthanasia of otherwise healthy affected dogs is firmly opposed by breed welfare groups)",
      "Cardiac disease (myxomatous mitral valve disease and patent ductus arteriosus) — acquired age-related valve degeneration and congenital heart defects screened via pre-breeding veterinary cardiac evaluations and senior auscultation",
      "Hypothyroidism and idiopathic epilepsy — endocrine thyroid underactivity (monitored via autoimmune thyroiditis blood panels) and occasional inherited seizure disorders (typically appearing between 3 and 7 years of age)",
      "Legg-Calvé-Perthes disease and hip dysplasia — aseptic necrosis of the femoral head in young toy dogs (4 to 12 months) and developmental hip laxity monitored via optional pre-breeding radiographs",
      "Periodontal disease, retained deciduous teeth, juvenile hypoglycemia, and skeletal fragility — early dental crowding in tiny jaws, dangerous low blood sugar in small puppies, and fracture risk from falls or rough handling (plus upper-airway/BOAS screening in overly short-muzzled European lines)"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: veterinary patellar luxation certification, cardiac examination (basic or advanced), specialist veterinary ophthalmologist eye examination, and autoimmune thyroiditis lab panel—plus elective hip and Legg-Calvé-Perthes radiographs and respiratory checks where regionally practiced.",
      "Always walk a Pomeranian on a soft chest harness—never a neck collar—to protect the delicate trachea, and keep body weight strictly lean to minimise knee, airway, and heart strain.",
      "Brush teeth daily or several times weekly, check puppies for retained baby teeth around 6 months, and never shave the double coat short.",
      "Protect tiny puppies against hypoglycemia with frequent measured meals, block access to high furniture jumps or rough larger dogs, and schedule annual veterinary wellness checks (semi-annually in senior years)."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation orthopedic evaluation prior to breeding",
      "Cardiac examination (basic or advanced veterinary cardiac evaluation) prior to breeding",
      "Ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding",
      "Autoimmune thyroiditis laboratory panel prior to breeding",
      "Optional pre-breeding radiographic hip dysplasia and Legg-Calvé-Perthes evaluations (plus veterinary respiratory/BOAS grading where overly short muzzles are monitored)"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly using canine enzymatic toothpaste, monitor puppies for retained baby teeth, and schedule regular veterinary dental cleanings to combat toy-breed periodontal disease.",

    earCare:
      "Inspect the small, high-set erect ears weekly for wax buildup, dirt, or irritation, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Line-brush the dense double coat down to the skin two to three times weekly to prevent mats, never shave the coat short, and consult a veterinary dermatologist promptly if symmetrical trunk hair loss, hair brittleness, or darkened bare skin develops."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: false,
    seniorOwners: true,
    activeOwners: false,
    apartmentLiving: true,

    idealFor: [
      "Apartment and city dwellers wanting a tiny, cheerful, low-exercise-footprint companion full of lively personality",
      "Active seniors, singles, and couples who enjoy regular brushing, trick training, and close lap-companion togetherness",
      "Families with older, gentle children who understand how to handle a delicate 1.8 to 2.5 kg dog safely without dropping or squeezing it",
      "Committed first-time owners willing to train polite quiet manners early and use a protective chest harness"
    ],

    notIdealFor: [
      "Households with very young toddlers who might accidentally drop, squeeze, or injure a tiny, fragile toy dog",
      "Noise-sensitive apartment neighbours if alert spitz barking is left untrained",
      "Owners wanting a zero-grooming coat or unwilling to brush a dense double coat several times a week",
      "Homes where the dog will be left isolated all day or play unsupervised with boisterous large dogs"
    ]
  },

  funFacts: [
    "Queen Victoria fell so deeply in love with small Pomeranians during the nineteenth century—exhibiting her own diminutive dogs in London—that royal fashion sparked the selective shrinking of the breed from sturdy 20- to 30-pound northern working ancestors down to today's 1.8 to 2.5 kg toy companions.",
    "The breed's name honours the historic Baltic coastal region of Pomerania, spanning parts of modern northeastern Germany and northwestern Poland, where its German Spitz forebears were long refined.",
    "Pomeranians are the smallest of the five classic German Spitz sizes—sharing direct ancestry with the Keeshond (Wolfsspitz), Giant, Medium, and Miniature German Spitz.",
    "In British conformation standards, adult female Pomeranians are actually ideally slightly heavier than males (2 to 2.5 kg for females vs. 1.8 to 2 kg for males)—the opposite of most dog breeds—to support safer whelping.",
    "Because a Pomeranian's windpipe is tiny and prone to tracheal collapse, experienced owners and veterinarians strongly recommend walking them exclusively in a soft chest harness rather than a neck collar."
  ],

  faq: [
    {
      question: "What is a Pomeranian?",
      answer:
        "The Pomeranian ('Pom' or Zwergspitz) is a tiny, square-built, foxy-faced toy dog—the smallest member of the German Spitz family—famous for its plush stand-off double coat, lush neck ruff, plumed tail carried flat over its back, and extroverted, big-dog personality."
    },
    {
      question: "How tall and heavy is a Pomeranian?",
      answer:
        "Adult Pomeranians stand 18 to 24 cm at the withers (ideally 21 cm), with an ideal adult weight of 1.8 to 2 kg for males and 2 to 2.5 kg for females."
    },
    {
      question: "How long does a Pomeranian live?",
      answer:
        "Pomeranians are generally long-lived toy companions with a typical life expectancy of 12 to 16 years when kept strictly lean and supported with regular dental and veterinary care."
    },
    {
      question: "Can a Pomeranian live in an apartment?",
      answer:
        "Yes—its compact size and modest exercise needs (30 to 45 minutes of short harness walks and indoor play daily) fit apartment living very well, provided owners guide and curb its naturally vocal alert barking early."
    },
    {
      question: "Are Pomeranians good with children and other pets?",
      answer:
        "They are affectionate and playful with gentle older children and often coexist smoothly with cats and polite small dogs. However, because their tiny 1.8 to 2.5 kg bones are easily injured by drops, squeezing, or clumsy jumps, they are not ideal for unsupervised play with toddlers or boisterous large dogs."
    },
    {
      question: "Do Pomeranians shed, and should you shave their coat?",
      answer:
        "They shed moderately year-round and heavily during seasonal undercoat blows, needing thorough brushing two to three times a week (daily when shedding). Never shave a Pomeranian short: clipping ruins thermal insulation and can worsen poor coat regrowth or hair cycle arrest."
    },
    {
      question: "Are Pomeranians easy to train?",
      answer:
        "Yes—they are bright, inquisitive, and fast to learn tricks, rally, and agility with upbeat reward-based training. Early consistency is important to manage enthusiastic barking and prevent stubborn, bossy habits."
    },
    {
      question: "What are the main health concerns for a Pomeranian?",
      answer:
        "Key documented health priorities include medial patellar luxation, collapsing trachea, Alopecia X (non-inflammatory hair cycle arrest), heart valve disease, hypothyroidism, periodontal disease and retained baby teeth, juvenile hypoglycemia in tiny puppies, Legg-Calvé-Perthes disease, and occasional idiopathic epilepsy."
    }
  ],

  references: [
    "akc-pomeranian-official-standard",
    "akc-pomeranian-breed-profile",
    "akc-pomeranian-club-flier",
    "rkc-pomeranian-breed-standard",
    "rkc-pomeranian-breed-profile",
    "skk-pomeranian-profile",
    "apc-pomeranian-health-testing",
    "apc-pomeranian-health",
    "pmc-brunner-2017-pomeranian-alopecia-x",
    "pmc-brennan-2024-pomeranian-hair-fragility-hca",
    "pmc-tracheal-collapse-small-breeds-2024",
    "pmc-patellar-luxation-dogs-2018",
    "pmc-savsnet-2024-pet-longevity",
    "wikimedia-pomeranian-orange-1-canarian",
    "wikimedia-pomeranian-blackoranges"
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
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Historik: German name 'Zwergspitz'."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Uses common short form 'Pom'."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Pom and Zwergspitz verified directly via AKC and SKK; Toy Spitz, Dwarf Spitz, and Loulou de Poméranie are established international designations."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Rasgrupp: Grupp 5, Spetsar och raser av urhundstyp (Section 4 European Spitz, without working trial)."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "AKC Toy Group official breed standard"
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Toy Group breed standard"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tyskland (Germany); smallest variant of German Spitz."
        },
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "History: Breed name pays homage to Pomerania, an area now part of northern Germany and Poland."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Country (Germany) and historical Pomerania region verified from SKK and AKC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "General Appearance (compact short-backed active toy dog of Nordic descent, double coat, heavily plumed tail flat on back), Proportion (1:1 square), Head (foxy wedge, 1/3 to 2/3 muzzle:skull), Temperament (extrovert, vivacious)"
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Smallest spitz bred down from German Spitz; Victorian Era UK arrival and Queen Victoria patronage popularizing the breed"
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "1891 founding of The Pomeranian Club in England and first breed standard; agility, rally, and nosework roles"
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Recognized by AKC in 1888; nearly two dozen colours, most commonly orange or red"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesized in original prose from AKC Official Standard (2011), RKC Standard (2025), RKC profile, SKK, and AKC."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Proportion (1:1 square), Head (wedge, foxy expression, closed slightly round non-domed skull, 1/3:2/3 muzzle:skull, free of lippiness, black nose/rims except chocolate/beaver/blue, scissor bite), Eyes (dark bright almond; light blue/marbled/flecked disqualified), Ears (small high erect), Tail (heavily plumed set high flat on back), Feet (round tight cat-like), Coat (short dense undercoat + long harsh stand-off outer coat, neck ruff, foreleg feathering, hind skirt; soft/flat/open coat faulted), Color (all colours/patterns equal in AKC)"
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Confirms cat-like feet, flat tail carriage, double coat, whole colours/sables/parti-colour, and RKC exclusion of merle and non-standard markings"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "All proportions, head ratios, erect ears, flat plumed tail, stand-off double coat, and colour distinctions follow AKC Official Standard (2011) and RKC Standard (2025)."
    },

    "physical.height": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Storlek och utseende: Mankhöjd är 21 cm +/- 3 cm (i.e. 18 to 24 cm)."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 6-7 inches."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Preserved verbatim in published unit of centimetres (18 to 24 cm, ideal 21 cm, from 21 cm ± 3 cm) from the FCI-affiliated Swedish Kennel Club (SKK); AKC Official Standard and RKC Breed Standard omit height."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Size: Ideal weight: dogs: 1.8-2 kgs (4-4½ lbs); bitches: 2-2.5 kgs (4½-5½ lbs)."
        },
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately publishes 3 to 7 pounds (ideal show weight 4 to 6 pounds)."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Preserved verbatim in first-stated published unit of kilograms (males 1.8 to 2 kg, females 2 to 2.5 kg) from The Royal Kennel Club Breed Standard (April 2025)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-16 years."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "pmc-savsnet-2024-pet-longevity",
          role: "verified",
          locator: "SAVSNET UK mortality study (PMC11579424): Pomeranian median age at death 12.33 years (95% CI 12.1-12.56)."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified from AKC breed profile and corroborated by RKC and UK SAVSNET mortality data."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming More than once a week."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Skötsel: Double coat requires more frequent brushing during seasonal shedding."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Muzzle: Rather short, straight, free of lippiness."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Muzzle finishes finely and free from lippiness."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Fine, lippiness-free muzzle keeps drooling virtually absent."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "verified",
          locator: "Temperament: Extrovert, exhibiting great intelligence and a vivacious spirit; alert, buoyant, inquisitive, cocky, commanding."
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Temperament: Extrovert, lively and intelligent."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Cheerful, lively, positive, friendly, very attached to owner, quick to bark, almost no hunting drive, dislikes long periods alone."
        },
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "Gregarious family companion, playful yet loves curling in lap, territorial watchdog alert, strong desire to please yet can be stubborn."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "Inquisitive, lively, bold, affectionate, vigilant watchdog, vocal barking, trainable"
        },
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Very attached to owner, quick to bark, cautious around rough children and big dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented owner devotion, high vocal barking, bold toy confidence, and gentle-handling cautions around toddlers and large dogs."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Regular brushing (more often when shedding), agility/rally/nosework enrichment, gentle supervision around large dogs and small children"
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes daily baseline exercise, flat/apartment suitability, grooming more than once a week"
        }
      ],
      verifiedOn: null,
      note:
        "General toy-spitz care combining modest daily harness walks and trick training with thorough double-coat line-brushing (never shaving) and daily dental care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 30 minutes per day."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Active yet easily exercised with indoor play and short walks, content in city and suburbs."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes per day baseline walk guidance"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (30 to 45 minutes) combining short harness walks with lively indoor play."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Flat/Apartment; Town or country: Either."
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Content in both city and suburbs."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden; Town or country: Either."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Nordic spitz descent and dense insulating double coat"
        }
      ],
      verifiedOn: null,
      note: "General indoor-companion climate guidance inferred from dense woolly double coat and tiny body mass."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Om du funderar på pomeranian: Den vill inte vara ensam längre stunder då den är mycket bunden till sin ägare (does not want to be alone for long periods because it is very attached to its owner)."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Notes hypoglycemia risk in young Pomeranians."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Notes some Toy breeds can be finicky eaters."
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "Weight control is essential to reduce undue stress on stifle joints in patellar luxation."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Toy-breed feeding guidance grounded in documented juvenile hypoglycemia risk, finicky appetite traits, and strict weight control for knee and airway wellness."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "cited",
          locator: "Frequent puppy meals to guard against juvenile hypoglycemia."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed life-stage feeding schedule emphasizing frequent small puppy meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Common health concerns: Luxating patellas (most common), hypothyroidism, collapsing trachea, heart issues, juvenile hypoglycemia, Alopecia X ('Black Skin Disease'—APC opposes euthanasia), idiopathic epilepsy (3-7 yr), eyes, Legg-Calvé-Perthes (4-12 mo), and hip dysplasia."
        },
        {
          id: "apc-pomeranian-health-testing",
          role: "verified",
          locator: "CHIC requirements: Cardiac Exam (required), Patellar Luxation (required), Health Elective ACVO Eye Exam or Autoimmune Thyroiditis (required), plus optional Hip and Legg-Calvé-Perthes."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Notes patellar luxation, hormonal coat loss, BSI coat-quality attention, and RFG-S respiratory/BOAS screening programme."
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "PLoS One 2017 (PMC5655477): Alopecia X hair cycle arrest transcriptome showing Wnt/Shh downregulation and altered sex-hormone metabolism (CYP1A1, CYP1B1, HSD17B14), without systemic illness."
        },
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "verified",
          locator: "Vet Dermatol 2024 (PMC11696478): Median 66.0 hair fragility events (trichorrhexis nodosa) per 10 mg hair in alopecic HCA Pomeranians vs. 9.75 upper reference limit in unaffected Pomeranians."
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "verified",
          locator: "PMC11349713 (2024): Tracheal collapse predominantly affects toy/small breeds including Pomeranians."
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "PMC6055913 (2018): 12x higher medial patellar luxation incidence in small breeds vs. large breeds; chromosomal anomalies implicated in Pomeranians."
        },
        {
          id: "pmc-savsnet-2024-pet-longevity",
          role: "verified",
          locator: "PMC11579424: Median age at death of 12.33 years in UK Pomeranians."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesizes APC/OFA CHIC, RKC, SKK, and five peer-reviewed veterinary publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Patellar luxation, collapsing trachea, hypothyroidism, heart disease, Alopecia X, idiopathic epilepsy, hypoglycemia, Legg-Calvé-Perthes, hip dysplasia, eyes"
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "Alopecia X Wnt/Shh and sex-hormone pathway deregulation"
        },
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "verified",
          locator: "Trichorrhexis nodosa hair fragility in HCA Pomeranians"
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "verified",
          locator: "Tracheal collapse predisposition in Pomeranians"
        },
        {
          id: "pmc-patellar-luxation-dogs-2018",
          role: "verified",
          locator: "Medial patellar luxation genomic risk in Pomeranians"
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "BOAS respiratory monitoring in overly short-muzzled individuals"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Explicitly stratifies peer-reviewed dermatological/orthopaedic/respiratory disorders (patellar luxation, tracheal collapse, Alopecia X / HCA) and CHIC-screened cardiac/endocrine/ocular conditions from general toy-breed dental and fracture precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "apc-pomeranian-health-testing",
          role: "cited",
          locator: "Pre-breeding patella, cardiac, eye, thyroid, and optional hip/Legg-Calvé-Perthes clearances"
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "cited",
          locator: "Weight control and airway protection (chest harness instead of neck collar)"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Pomeranians."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pomeranian-health-testing",
          role: "verified",
          locator: "CHIC requirements: Cardiac Evaluation (required), Patellar Luxation (required), Health Elective ACVO Eye Exam or Autoimmune Thyroiditis (required), plus optional Hip Dysplasia and Legg-Calvé-Perthes radiographs."
        },
        {
          id: "rkc-pomeranian-breed-profile",
          role: "verified",
          locator: "Best Practice test: BVA/KC/ISDS Eye Scheme."
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Nordic RFG-S respiratory/BOAS health programme."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Summarizes APC/OFA CHIC, Royal Kennel Club, and SKK screening protocols without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Scissor bite (one tooth out of alignment acceptable; undershot/overshot/wry bite major faults)."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed daily dental hygiene and retained-deciduous-tooth guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pomeranian-official-standard",
          role: "cited",
          locator: "Small, high-mounted erect ears."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-brennan-2024-pomeranian-hair-fragility-hca",
          role: "cited",
          locator: "Hair-shaft fragility and hair cycle arrest (Alopecia X) dermatological awareness."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, and non-shaving coat-preservation guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-pomeranian-breed-profile",
          role: "cited",
          locator: "Flat/apartment suitability, up to 30 min daily exercise, grooming more than once a week"
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "cited",
          locator: "Best for families with children old enough to distinguish a toy dog from a toy; easily trained"
        },
        {
          id: "skk-pomeranian-profile",
          role: "cited",
          locator: "Careful around small children and larger dogs; dislikes long stretches alone; vocal barker"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing apartment adaptability, low exercise footprint, and trainability against skeletal fragility around toddlers, frequent barking, and regular coat brushing."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pomeranian-club-flier",
          role: "verified",
          locator: "Pomerania regional origin, 20-30 lb Nordic herding/sledding ancestors, and Queen Victoria's miniaturization and popularization"
        },
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Smallest of the five German Spitz size variants"
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "British ideal weight heavier for bitches (2-2.5 kg) than for dogs (1.8-2 kg)"
        },
        {
          id: "pmc-tracheal-collapse-small-breeds-2024",
          role: "cited",
          locator: "Tracheal collapse predisposition motivating chest-harness walks"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified historical, taxonomic, conformation, and welfare facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-pomeranian-profile",
          role: "verified",
          locator: "Height (18-24 cm, ideal 21 cm), careful handling with small children and large dogs, vocal barking"
        },
        {
          id: "rkc-pomeranian-breed-standard",
          role: "verified",
          locator: "Ideal weight (1.8-2 kg males / 2-2.5 kg females)"
        },
        {
          id: "akc-pomeranian-breed-profile",
          role: "verified",
          locator: "Lifespan (12-16 years), city/apartment suitability, easy training"
        },
        {
          id: "apc-pomeranian-health",
          role: "verified",
          locator: "Patellar luxation, collapsing trachea, Alopecia X, heart, hypothyroidism, hypoglycemia, Legg-Calvé-Perthes, epilepsy"
        },
        {
          id: "pmc-brunner-2017-pomeranian-alopecia-x",
          role: "verified",
          locator: "Alopecia X hair cycle arrest research"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "FAQ answers synthesize AKC Official Standard, RKC Standard, SKK, APC, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-01"
};
