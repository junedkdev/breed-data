import type { Breed } from "../schema/breed.types";

export const miniature_pinscher: Breed = {
  slug: "miniature-pinscher",
  name: "Miniature Pinscher",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Zwergpinscher",
    "Min Pin",
    "Pinscher Nain",
    "Dvärgpinscher",
    "Reh Pinscher"
  ],

  group: "Pinschers (Toy and Companion Dogs)",

  origin: {
    country: "Germany",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Zwergpinscher.Denzo-vom-Reichsgraf-zu-Herrenheim_1500X1500.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Zwergpinscher.Denzo-vom-Reichsgraf-zu-Herrenheim_1500X1500.jpg",
      title: "Zwergpinscher.Denzo-vom-Reichsgraf-zu-Herrenheim 1500X1500.jpg",
      description:
        "Outdoor profile of an adult black-and-tan male Miniature Pinscher with natural ears and tail, showing its square athletic frame, sharp rust-tan points, and glossy smooth coat.",
      creator: "Kpt vernunft",
      uploader: "Kpt vernunft",
      capturedOn: null,
      uploadedOn: "2006-07-14",
      width: 1500,
      height: 1500,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Kpt vernunft, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Zwergpinscher.Denzo-vom-Reichsgraf-zu-Herrenheim_1500X1500.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Miniature_pinscher.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Miniature_pinscher.jpg",
      title: "Miniature pinscher.jpg",
      description:
        "Close outdoor view of a black-and-tan Miniature Pinscher with natural V-folded ears, highlighting its sleek elongated head, dark oval eyes, smooth coat, and confident expression.",
      creator: "Sebastian Wallin",
      uploader: "Sebwal",
      capturedOn: "2007-02-18",
      uploadedOn: "2009-03-31",
      width: 800,
      height: 532,
      licenseId: "cc-by-3.0",
      attribution:
        "Photo by Sebastian Wallin, Wikimedia Commons, CC BY 3.0. Source: https://commons.wikimedia.org/wiki/File:Miniature_pinscher.jpg. License: https://creativecommons.org/licenses/by/3.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A sleek, compact, and fearless small German pinscher nicknamed the 'King of Toys,' prized for its square athletic proportions, gleaming short coat, proud carriage, and energetic ratter-and-watchdog spirit.",

    description:
      "Known in Germany as the Zwergpinscher, the Miniature Pinscher is a scaled-down, well-proportioned counterpart of the German Pinscher without any trace of dwarfism or fragility. Standing squarely on straight muscular legs and neat cat feet, with a taut short back sloping gently from the withers and a graceful, dry arched neck, it carries itself with unmistakable poise. Its lean, wrinkle-free head pairs a flat forehead parallel to a blunt-wedged muzzle, tight dark lips, a full 42-tooth scissor bite, bright dark oval eyes, and high-set ears that stand upright or fold neatly forward in a V. Its short, dense, shiny coat lies flat over tight skin in solid deer-red shades or glossy black with crisp rust-red points—along with chocolate-and-tan and blue-and-tan in North American and British lines. Moving with lively drive—including the brisk, high-stepping hackney stride prized in North America and Britain—the Miniature Pinscher is bold, devoted, and happiest when given daily engagement, clear early rules, and close indoor companionship.",

    history:
      "Although often mistaken for a scaled-down Doberman Pinscher, the Miniature Pinscher is actually the older, separate breed. It developed in Germany over several centuries from traditional smooth- and rough-coated barnyard pinschers—particularly around farms, stables, and coach houses in Bavaria and Württemberg—where swift little ratters kept rodents away; breed historians also note possible early influence from small German Pinschers, Dachshunds, and Italian Greyhounds. Its red coat variety earned the historic German nickname 'Reh Pinscher' for its resemblance to the nimble roe deer. Formal German organization began in 1895 with the first Pinscher club, and popularity climbed rapidly—by 1925, the German studbook already listed over 1,300 dogs. The breed entered the United States in 1919 and gained a national club in 1929, reached Britain in the 1950s, and earned full international recognition in 1955. Continental European breeders favour a natural fluid trot alongside uncropped ears and natural sabre or sickle tails, whereas American and British lines cultivated the breed's famous high-stepping hackney action. Today, the 'King of Toys' thrives worldwide as a spirited home companion and nimble dog-sports partner.",

    originalPurpose:
      "Hunting rats, mice, and other vermin in German barns, stables, and coach houses while serving as a sharp-eyed household watchdog.",

    currentRoles: [
      "Lively, devoted home and apartment companion",
      "Alert, vocal household watchdog",
      "Nimble canine-sports competitor in agility, rally, obedience, barn hunt, and tracking"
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
        min: 4,
        max: 6
      },
      female: {
        min: 4,
        max: 6
      }
    },

    lifespanYears: {
      min: 12,
      max: 16
    },

    coatType:
      "Short, dense, smooth, hard, straight, close-lying, and glossy single coat fitting evenly over tight, wrinkle-free skin with no bald patches.",

    coatLength: "Short",

    coatColors: [
      "Solid red shades ranging from clear deer red to rich reddish-brown and dark stag red-brown",
      "Glossy black with sharply defined rust-red or tan markings above the eyes, on the cheeks, throat, twin separated chest triangles, lower legs, paws, inner thighs, and under the tail base",
      "Chocolate (brown) with tan markings and blue with tan markings (seen in North American and British lines; white chest patches are undesirable)"
    ],

    sheddingLevel:
      "Low to moderate; the short, sleek single coat sheds lightly year-round without heavy seasonal undercoat blows",

    droolingLevel:
      "Low; tight-fitting closed lips and a dry, dewlap-free throat prevent drooling",

    distinctiveFeatures: [
      "Compact, square, elegant athletic build (height at the withers closely matching body length) with no sign of dwarfism",
      "Height at the withers of 25 to 30 cm for both males and females",
      "Adult weight of 4 to 6 kg for both males and females",
      "Head length (nose tip to occiput) equal to half the length of the topline, with a flat wrinkle-free forehead parallel to a blunt-wedged muzzle and a light but clear stop",
      "Well-developed black nose (matching coat colour in chocolate or blue lines), tight closed lips, flat strong cheek muscles, and a complete 42-tooth scissor bite",
      "Dark, keen oval eyes framed by tight dark-pigmented eyelids (lighter rims matching coat in chocolate or blue lines)",
      "High-set ears carried upright or neatly folded forward as V-shaped drop ears resting close to the temples",
      "Gracefully arched, dry, dewlap-free neck leading into well-laid-back shoulders (50-degree layback; 95- to 100-degree shoulder-to-upper-arm angle), gently sloping taut back, oval chest reaching the elbows, and tucked underline",
      "Natural sabre- or sickle-shaped tail (docked where legally practiced, kept natural where restricted)",
      "Small, round, tight-toed cat feet with dark nails supporting either a brisk effortless continental trot or the high-stepping hackney stride prized in Anglo-American lines"
    ]
  },

  temperament: {
    traits: [
      "Spirited, bold, self-possessed, and energetic, carrying big-dog confidence inside a compact 4 to 6 kg frame",
      "Affectionate and loyal to its household, shifting happily from active outdoor exploration to burrowing snugly under blankets indoors",
      "Bright, inquisitive, and attentive, loving to stay right at the centre of family routines",
      "Watchful and territorial, quick to voice an alert when visitors or unfamiliar noises appear",
      "Holds strong personal pride and an independent, non-submissive streak—responding well to calm, consistent leadership while pushing back against harshness",
      "Clever escape artist and determined small-prey chaser outdoors, requiring secure latches, tight fencing, and reliable leashes",
      "Closely bonded to its owners and vulnerable to separation anxiety unless gently taught alone-time skills from puppyhood"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 4,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an energetic, agile small pinscher that enjoys brisk daily walks, indoor or yard fetch, and stimulating games, while its compact size keeps daily duration practical",

      minutesPerDay: {
        min: 30,
        max: 60
      },

      activities: [
        "Brisk daily neighbourhood walks on a secure harness and leash (always leashed in cities and unfenced spaces)",
        "Lively indoor fetch, chase, and nose-work games",
        "Canine sports including agility, rally, obedience, and barn hunt",
        "Supervised play inside a tightly secured, escape-proof yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Minimal coat care—wipe or brush once a week with a soft bristle brush, rubber hound glove, or damp cloth to lift loose fine hair and keep the sleek coat shining.",

      bathing:
        "Bathe only occasionally when dirty using a gentle canine shampoo, drying thoroughly right away so the short single coat does not chill.",

      notes: [
        "Trim strong dark nails every two to three weeks to keep the compact cat feet neat and comfortable.",
        "Brush teeth daily or several times a week with canine enzymatic toothpaste to slow small-breed tartar buildup.",
        "Check high-set erect or V-folded ears weekly for wax, debris, or redness.",
        "Use a fitted warm sweater or coat for cold winter walks because the short single coat provides very little insulation."
      ]
    },

    training: {
      difficulty:
        "Moderate; quick-witted and eager for engaging work, yet bold and independent enough to test permissive owners unless early rules are steady",

      tips: [
        "Set warm, consistent boundaries from early puppyhood so tiny 4 to 6 kg size never turns into bossy or reactive behaviour.",
        "Train with upbeat food rewards, play, and calm structure; harsh scolding erodes trust and invites stubbornness.",
        "Practice gradual alone-time conditioning early to help prevent separation anxiety.",
        "Keep doors, gates, and leashes secure outdoors—Miniature Pinschers are nimble escape artists with a fast chasing instinct."
      ],

      socialization:
        "Steady, positive early exposure to diverse people, friendly dogs, everyday city sounds, and calm handling throughout puppyhood and adolescence encourages poised confidence and keeps alert barking in check."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and indoor-focused living—well suited to city apartments and suburban houses",
        "Warm climates are comfortable during moderate walks with shade and fresh water",
        "Cold winter weather requires a snug dog sweater or coat outdoors and warm indoor bedding, as the short single coat has no insulating undercoat"
      ],

      aloneTimeTolerance:
        "Low to moderate; strongly attached to its people, a Miniature Pinscher left alone for long stretches without gradual early conditioning can develop separation anxiety or persistent barking."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-breed dog food formulated for active small companions.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until about six months old to keep blood sugar steady and support balanced growth.",
      adult:
        "Two measured meals per day on a regular timetable to fuel lively activity without adding excess weight.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism, dental comfort, and joint health."
    },

    guidelines:
      "Weigh or measure every portion carefully—on a compact 4 to 6 kg body, even slight excess weight places unnecessary load on knees, spine, and heart. Keep floors clear of tiny swallowable objects, count all training treats within daily calories, and keep fresh water available continuously.",

    considerations: [
      "Choose small-breed kibble sized appropriately for compact pinscher jaws.",
      "Avoid rich table scraps and keep small toys or household items out of reach, as curious Miniature Pinschers investigate everything with their mouths.",
      "Switch foods gradually over five to seven days to avoid stomach upset."
    ],

    note:
      "Daily calorie needs vary with age, metabolism, and activity level; ask a veterinarian to tailor exact portions."
  },

  health: {
    overview:
      "Miniature Pinschers are generally vigorous, long-lived small dogs with a typical lifespan of 12 to 16 years; a 2024 UK longevity study reported a median life expectancy of 13.7 years compared with 12.7 years across purebred dogs overall. Documented health and pre-breeding screening priorities include patellar luxation, hereditary eye disorders (monitored via specialist ophthalmologist exams), Legg-Calvé-Perthes disease, cervical intervertebral disc disease, epilepsy, cardiac murmurs, and thyroid function. Peer-reviewed veterinary genetics research has also identified two DNA-screenable metabolic disorders in the breed: autosomal-recessive Mucopolysaccharidosis Type VI (MPS VI, caused by an ARSB exon 5 variant c.910G>A; p.Gly304Arg, detected at a 0.133 allele frequency in a genotyping survey) and autosomal-dominant Type II-B Cystinuria (caused by an SLC7A9 exon 9 variant c.964G>A; p.Gly322Arg, identified in a European Miniature Pinscher family).",

    commonConditions: [
      "Patellar luxation — intermittent slipping of the kneecap out of its groove, a well-documented small-breed orthopaedic concern screened clinically prior to breeding",
      "Hereditary eye disorders (including cataracts and Progressive Retinal Atrophy / PRA) — monitored through periodic specialist veterinary ophthalmologist exams (including litter screening where regionally recommended)",
      "Legg-Calvé-Perthes disease — reduced blood flow and degeneration of the femoral head in young small-breed dogs (usually under one year old), causing hind-leg lameness that often responds well to surgery",
      "Mucopolysaccharidosis Type VI (MPS VI, ARSB-related) — an autosomal-recessive lysosomal storage disease mapped in Miniature Pinschers to ARSB c.910G>A (p.Gly304Arg), causing progressive eye and skeletal signs; preventable in breeding programmes through DNA testing",
      "Cystinuria Type II-B (SLC7A9-related) — an autosomal-dominant renal amino-acid transport defect mapped in a European Miniature Pinscher pedigree to SLC7A9 c.964G>A (p.Gly322Arg), predisposing affected dogs to urinary cystine stones; preventable via DNA screening",
      "Cervical intervertebral disc disease, epilepsy, cardiac murmurs, and hypothyroidism — spinal, neurological, cardiac, and endocrine conditions tracked in breed health oversight",
      "Small-breed periodontal disease and cold sensitivity — rapid tartar buildup on compact jaws and quick chilling in freezing weather due to the short single coat"
    ],

    preventiveCare: [
      "Request documented pre-breeding clearances for both parents: patellar luxation exam, specialist veterinary ophthalmologist eye exam, cardiac evaluation, and elective screening for thyroid function, Legg-Calvé-Perthes disease, MPS VI (ARSB DNA), and SLC7A9 cystinuria (particularly in European lines).",
      "Keep weight strictly trim throughout life to protect knees, hips, and neck, and use a fitted chest harness rather than a tight collar on walks.",
      "Brush teeth daily or several times weekly with canine enzymatic toothpaste and arrange periodic professional dental cleanings.",
      "Provide warm winter coats outdoors, keep tiny swallowable objects off floors, and maintain annual veterinary exams with routine vaccinations and parasite control."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation examination prior to breeding",
      "Periodic eye examination by a board-certified veterinary ophthalmologist (including litter screening where regionally advised)",
      "Cardiac evaluation and thyroid panel prior to breeding",
      "DNA test for Mucopolysaccharidosis VI (MPS VI / ARSB c.910G>A) and elective DNA test for Type II-B Cystinuria (SLC7A9 c.964G>A)"
    ],

    dentalCare:
      "Brush teeth daily or several times a week with canine enzymatic toothpaste and book regular veterinary dental checks to keep the 42-tooth scissor bite and gums healthy.",

    earCare:
      "Inspect the high-set erect or V-folded ears once a week for wax, dirt, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Check the smooth, tight skin during weekly brushing for dryness, minor scrapes, ticks, or winter cold irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Apartment or house residents seeking a sleek, clean, low-grooming small companion with big-dog spirit and long lifespan",
      "Active singles, couples, and energetic seniors ready to offer brisk daily walks, winter sweaters, and firm yet cheerful boundaries",
      "Families with older, respectful children who handle a compact 4 to 6 kg dog gently",
      "Canine-sports fans interested in agility, rally, obedience, or barn hunt with a bold little athlete"
    ],

    notIdealFor: [
      "Homes with very young toddlers who might accidentally drop or roughhouse a small 4 to 6 kg dog",
      "Permissive first-time owners reluctant to set steady early rules with a confident, assertive little dog",
      "Households leaving a dog alone all workday without early separation-anxiety training, or homes with unlatched doors and loose pet rodents",
      "Noise-sensitive apartments if alert watchdog barking is left unmanaged"
    ]
  },

  funFacts: [
    "Despite resembling a tiny Doberman, the Miniature Pinscher is actually the older breed—descending from German barnyard ratters well before Karl Friedrich Louis Dobermann developed the Doberman Pinscher in the late nineteenth century.",
    "Fondly nicknamed the 'King of Toys,' its sleek red variety was historically called the 'Reh Pinscher' in Germany because it recalled the small, graceful roe deer.",
    "The celebrated high-stepping 'hackney gait'—reminiscent of a high-stepping harness pony lifting its forelegs crisply—was cultivated chiefly in the United States and Britain, differing from the more fluid natural trot favoured in Germany.",
    "Miniature Pinschers were already widely popular in Germany a century ago, with more than 1,300 entries recorded in the 1925 German studbook.",
    "A 2024 UK longevity study found Miniature Pinschers achieved a median life expectancy of 13.7 years—a full year above the 12.7-year purebred dog average."
  ],

  faq: [
    {
      question: "What is a Miniature Pinscher?",
      answer:
        "The Miniature Pinscher (Zwergpinscher or Min Pin) is a compact, square, smooth-coated small German pinscher originally bred to hunt rats and vermin around farms and stables, famed today as the bold, energetic 'King of Toys.'"
    },
    {
      question: "Is a Miniature Pinscher a miniature Doberman?",
      answer:
        "No. Although both German breeds share distant pinscher roots and a sleek black-and-tan look, the Miniature Pinscher is an older, independent breed developed well before the Doberman Pinscher."
    },
    {
      question: "How tall and heavy is a Miniature Pinscher?",
      answer:
        "Both adult males and females stand 25 to 30 cm at the withers and weigh 4 to 6 kg."
    },
    {
      question: "How long does a Miniature Pinscher live?",
      answer:
        "Miniature Pinschers typically live 12 to 16 years, and a 2024 UK veterinary study recorded a median life expectancy of 13.7 years."
    },
    {
      question: "Can a Miniature Pinscher live in an apartment?",
      answer:
        "Yes. Its compact 25 to 30 cm frame, low-grooming coat, and practical 30 to 60 minutes of daily brisk walks and play suit apartment living well, provided early training addresses alert barking and alone time."
    },
    {
      question: "Do Miniature Pinschers shed, and how much grooming do they need?",
      answer:
        "They shed lightly to moderately and need minimal grooming: weekly brushing or wiping keeps the short coat glossy, along with occasional baths, frequent nail trims, regular toothbrushing, and a warm sweater in cold weather."
    },
    {
      question: "Are Miniature Pinschers easy to train and good with children?",
      answer:
        "They are smart, lively, and quick to learn with calm, firm, reward-based boundaries, though their independent nature resists harshness and needs early structure. They fit best with older, gentle children rather than roughhousing toddlers who could injure a 4 to 6 kg dog."
    },
    {
      question: "What are the main health concerns for a Miniature Pinscher?",
      answer:
        "Generally a hardy small breed, its main documented health priorities include patellar luxation, hereditary eye disorders (such as cataracts and PRA), Legg-Calvé-Perthes disease, cervical disc disease, epilepsy, cardiac and thyroid checks, and two DNA-screenable metabolic disorders: Mucopolysaccharidosis VI (ARSB) and Type II-B Cystinuria (SLC7A9)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-miniature-pinscher-official-standard",
    "fci-miniature-pinscher-nomenclature",
    "rkc-miniature-pinscher-breed-standard",
    "rkc-miniature-pinscher-breed-profile",
    "akc-miniature-pinscher-breed-profile",
    "akc-miniature-pinscher-history-2025",
    "skk-dvargpinscher-profile",
    "scc-pinscher-nain-profile",
    "pubmed-penngen-2020-minpin-mps6-arsb",
    "pmc-brons-2013-minpin-slc7a9-cystinuria",
    "pmc-mcmillan-2024-uk-dog-longevity",
    "the-dog-api",
    "wikimedia-zwergpinscher-denzo-kpt-vernunft",
    "wikimedia-miniature-pinscher-sebastian-wallin"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon record: Canis familiaris / Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified domestic dog taxonomic classification from NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-nomenclature",
          role: "verified",
          locator: "Official multilingual names: ZWERGPINSCHER (DE), MINIATURE PINSCHER (EN), PINSCHER NAIN (FR)"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Swedish official name: Dvärgpinscher"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names ('Min Pin', 'Zwergpinscher')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 185, SKK, AKC, and The Dog API; historic 'Reh Pinscher' confirmed in AKC history."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Group 2 Pinscher and Schnauzer - Molossoid breeds - Swiss Mountain and Cattle Dogs; Section 1.1 Pinscher; without working trial"
        },
        {
          id: "rkc-miniature-pinscher-breed-standard",
          role: "verified",
          locator: "Toy Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group ('Toy')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Classified in FCI Group 2 Section 1.1 (Pinscher) and AKC/RKC/The Dog API Toy Group."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tyskland"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin ('Germany')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "German origin confirmed across FCI, SKK, RKC, AKC, SCC, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "Official FCI, SKK, RKC, and AKC records specify Germany as a whole without limiting origin to one region (SCC notes Bavaria and Württemberg historically)."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "General Appearance, 1925 Stud Book (1,300 entries), Head, Body, Tail, Coat, Colour"
        },
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "1895 first German breed club, 1950s UK arrival, USA/UK hackney gait development"
        },
        {
          id: "akc-miniature-pinscher-history-2025",
          role: "verified",
          locator: "'King of Toys', Reh Pinscher, 1929 US club, Dachshund/Italian Greyhound/German Pinscher ancestry"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "verified",
          locator: "Historic Bavaria and Württemberg coach-house and stable rat-hunting heritage"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description; breed.history"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Rewritten in original prose grounded in FCI Standard No. 185, RKC, AKC, SKK, SCC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Proportions (square; head = 1/2 topline), Head (42-tooth scissor bite, tight black lips), Eyes, Ears, Neck, Body, Tail, Limbs (50° shoulder layback, 95-100° angle, cat feet), Coat, Colour, Size and Weight"
        },
        {
          id: "rkc-miniature-pinscher-breed-standard",
          role: "verified",
          locator: "Black, blue, and chocolate with tan markings plus solid red; hackneyed action; cat-like feet"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "All anatomical measurements, proportions, angles, coat rules, and colours follow FCI Standard No. 185 and RKC Standard."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Height at withers: Dogs and bitches 25-30 cm"
        },
        {
          id: "rkc-miniature-pinscher-breed-standard",
          role: "verified",
          locator: "Height: 25-30 cm (10-12 in) at withers"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Mankhöjden är 25-30 cm"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric (25-32 cm)"
        },
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "cited",
          locator: "AKC publishes 10-12.5 inches in its US profile"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Kept verbatim in official FCI/RKC/SKK/SCC centimetres (25-30 cm for both sexes). The Dog API gives 25-32 cm and AKC gives 10-12.5 inches."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Weight: Dogs and bitches 4-6 kg"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Vikten 4-6 kg"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "verified",
          locator: "Poids: 4 à 6 kg"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric (3.5-4.5 kg)"
        },
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "cited",
          locator: "AKC publishes 8-10 pounds in its US profile"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Kept verbatim in official FCI/SKK/SCC kilograms (4-6 kg for both sexes). The Dog API lists 3.5-4.5 kg and AKC lists 8-10 pounds."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-16 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span ('12 - 16 years')"
        },
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Lifespan: Over 12 years"
        },
        {
          id: "pmc-mcmillan-2024-uk-dog-longevity",
          role: "verified",
          locator: "Sci Rep 2024 (PMC10834484): Median UK life expectancy 13.7 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "AKC and The Dog API both list 12-16 years, corroborated by RKC and McMillan et al. (2024)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Self-coloured deer red to dark red-brown; black and tan"
        },
        {
          id: "rkc-miniature-pinscher-breed-standard",
          role: "verified",
          locator: "Black & Tan, Blue & Tan, Chocolate & Tan, Red"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (excluded generic 17-colour species list)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Follows FCI Standard No. 185 and RKC accepted colours. Excluded The Dog API's generic 17-colour species list because it includes non-breed colours and patterns (brindle, merle, pied, tricolour, white, cream, etc.)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Sheds Yes; Grooming Once a week; Coat length Short"
        },
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Short, dense, smooth, close, shiny single coat"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Tight-fitting closed black lips; dry neck without dewlap"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Tight-fitting closed lips and dry throat prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-standard",
          role: "verified",
          locator: "Fearless animation, complete self-possession, spirited presence, alert"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Cheerful, active, loyal, alerts to strangers, enjoys tracking and burrowing under blankets, quick to learn, strong integrity"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "verified",
          locator: "Affectionate, devoted, vigilant, lively, non-submissive"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament ('Energetic, alert, confident, intelligent, courageous, fearless')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Consistent across RKC, SKK, SCC, AKC, and The Dog API."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-dvargpinscher-profile",
          role: "cited",
          locator: "Active, fearless, loyal, strong integrity, alerts to strangers, quick learning"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "cited",
          locator: "Affectionate, vigilant, lively, non-submissive"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 estimates grounded in RKC, SKK, SCC, and AKC temperament profiles."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-dvargpinscher-profile",
          role: "cited",
          locator: "Easy-care short smooth coat; early firm friendly boundaries, alone-time training, broad socialization"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "cited",
          locator: "Adapts easily to apartments; keep on leash during urban walks"
        }
      ],
      verifiedOn: null,
      note: "General small-pinscher care combining brisk daily walks, secure containment, early training, and low-maintenance coat care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Exercise: Up to 30 minutes per day baseline"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Active, lively little dog enjoying tracking and varied daily activity"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes per day baseline"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "cited",
          locator: "Active energetic companion thriving on daily walks and enrichment"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range (30-60 minutes) combining brisk walks with interactive games."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Size of home: Flat/Apartment"
        },
        {
          id: "scc-pinscher-nain-profile",
          role: "verified",
          locator: "Vivre en ville: adapts easily to apartment living"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "cited",
          locator: "Short, smooth, close-lying single coat over tight skin"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from the breed's short single coat without an insulating undercoat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Early alone-time and social training emphasized as essential during puppyhood and adolescence"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General small-breed veterinary nutrition guidance emphasizing strict portion control on a 4-6 kg frame."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-breed canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Relatively healthy breed; eye diseases and patellar luxation occur"
        },
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Best Practice: BVA/KC/ISDS Eye Scheme (including litter screening); Breed Watch Category 1"
        },
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Patellar luxation, cervical disc disease, Legg-Calvé-Perthes disease, epilepsy"
        },
        {
          id: "pubmed-penngen-2020-minpin-mps6-arsb",
          role: "verified",
          locator: "Anim Genet 2020;51(6):982-986 (PMID 32985704): ARSB c.910G>A (p.Gly304Arg) MPS VI, 0.133 allele frequency in screened Miniature Pinschers"
        },
        {
          id: "pmc-brons-2013-minpin-slc7a9-cystinuria",
          role: "verified",
          locator: "PMC3946761: SLC7A9 c.964G>A (p.Gly322Arg) autosomal-dominant Type II-B cystinuria in a European Miniature Pinscher family"
        },
        {
          id: "pmc-mcmillan-2024-uk-dog-longevity",
          role: "verified",
          locator: "Sci Rep 2024 (PMC10834484): Median UK life expectancy 13.7 years vs 12.7 years purebred average"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Synthesizes SKK, RKC, AKC, and peer-reviewed veterinary genetics and longevity studies."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Patellar luxation and eye diseases"
        },
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Patellar luxation, cervical disc disease, Legg-Calvé-Perthes disease, epilepsy"
        },
        {
          id: "pubmed-penngen-2020-minpin-mps6-arsb",
          role: "verified",
          locator: "ARSB Mucopolysaccharidosis VI (c.910G>A; p.Gly304Arg)"
        },
        {
          id: "pmc-brons-2013-minpin-slc7a9-cystinuria",
          role: "verified",
          locator: "SLC7A9 autosomal-dominant Type II-B cystinuria (c.964G>A; p.Gly322Arg)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Distinguishes peer-reviewed molecularly mapped conditions (ARSB MPS VI, family-mapped SLC7A9 cystinuria) and kennel-club screening priorities from general small-breed dental and cold-sensitivity care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "cited",
          locator: "Pre-breeding eye screening including litter screening"
        },
        {
          id: "pubmed-penngen-2020-minpin-mps6-arsb",
          role: "cited",
          locator: "Pre-breeding DNA screening for ARSB MPS VI"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Miniature Pinschers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Best Practice: BVA/KC/ISDS Eye Scheme (including litter screening)"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Patellar luxation and eye-disease screening"
        },
        {
          id: "pubmed-penngen-2020-minpin-mps6-arsb",
          role: "verified",
          locator: "ARSB c.910G>A (MPS VI) DNA screening"
        },
        {
          id: "pmc-brons-2013-minpin-slc7a9-cystinuria",
          role: "verified",
          locator: "Elective SLC7A9 c.964G>A cystinuria DNA screening"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Summarizes kennel-club and peer-reviewed pre-breeding screening priorities."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "cited",
          locator: "Complete 42-tooth scissor bite"
        }
      ],
      verifiedOn: null,
      note: "Standard small-breed home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "cited",
          locator: "Prick ears or high-set V-shaped drop ears"
        }
      ],
      verifiedOn: null,
      note: "Routine ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "cited",
          locator: "Tight-fitting skin; short dense smooth single coat"
        }
      ],
      verifiedOn: null,
      note: "General skin and cold-weather care for a short single-coated small dog."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "cited",
          locator: "Flat/apartment suitability, weekly grooming, compact exercise baseline, over 12-year lifespan"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "cited",
          locator: "Needs friendly firm early boundaries and alone-time training"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment balancing apartment fit and low grooming against bold temperament, escape risk, cold sensitivity, and small-dog fragility around toddlers."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-miniature-pinscher-history-2025",
          role: "verified",
          locator: "'King of Toys', Reh Pinscher, and hackney gait heritage"
        },
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "USA and UK hackney gait cultivation differing from German country-of-origin standard"
        },
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "1925 German Stud Book recording more than 1,300 entries"
        },
        {
          id: "pmc-mcmillan-2024-uk-dog-longevity",
          role: "verified",
          locator: "2024 UK longevity study reporting 13.7-year median life expectancy vs 12.7-year purebred average"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, gait, studbook, and peer-reviewed longevity facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-miniature-pinscher-official-standard",
          role: "verified",
          locator: "Origin (Germany), height (25-30 cm), weight (4-6 kg), smooth coat"
        },
        {
          id: "akc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Lifespan (12-16 years), patellar luxation, Legg-Calvé-Perthes, cervical disc, epilepsy"
        },
        {
          id: "rkc-miniature-pinscher-breed-profile",
          role: "verified",
          locator: "Apartment suitability, weekly grooming, eye screening"
        },
        {
          id: "skk-dvargpinscher-profile",
          role: "verified",
          locator: "Early firm friendly training, alone-time conditioning, patella and eye health"
        },
        {
          id: "pubmed-penngen-2020-minpin-mps6-arsb",
          role: "verified",
          locator: "ARSB Mucopolysaccharidosis VI DNA testing"
        },
        {
          id: "pmc-brons-2013-minpin-slc7a9-cystinuria",
          role: "verified",
          locator: "SLC7A9 Type II-B Cystinuria DNA testing"
        },
        {
          id: "pmc-mcmillan-2024-uk-dog-longevity",
          role: "verified",
          locator: "13.7-year UK median lifespan"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "All FAQ answers rewritten in original wording and verified against official FCI, RKC, AKC, SKK, SCC, and peer-reviewed veterinary sources."
    }
  },

  updatedOn: "2026-12-13"
};
