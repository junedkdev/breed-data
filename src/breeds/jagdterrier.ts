import type { Breed } from "../schema/breed.types";

export const jagdterrier: Breed = {
  slug: "jagdterrier",
  name: "Jagdterrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Deutscher Jagdterrier",
    "German Jagdterrier",
    "German Hunting Terrier",
    "German Hunt Terrier",
    "Terrier de Chasse Allemand",
    "Terrier Cazador Alemán",
    "Tysk Jaktterrier",
    "DJT"
  ],

  group: "Large and Medium-Sized Working Terriers",

  origin: {
    country: "Germany",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg",
      title: "Deutscher Jagdterrier Maxi, FCI-Standard Nr. 103.jpg",
      description:
        "Outdoor portrait of an adult black-and-tan Jagdterrier showing its compact working proportions, slightly wedge-shaped head with crisp yellow-red markings, deep-set dark eyes, high-set V-shaped semi-drop ears, and dense hard coat.",
      creator: "Barbara Arand",
      uploader: "Nadar13a",
      capturedOn: "2026-10-05",
      uploadedOn: "2026-10-08",
      width: 2048,
      height: 1872,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Barbara Arand, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagdterrier_223.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Jagdterrier_223.jpg",
      title: "Jagdterrier 223.jpg",
      description:
        "Standing portrait of a rough-coated black-and-tan Jagdterrier highlighting its strong square-muscled jaws, dense weather-resistant wire jacket, deep ribcage, straight parallel legs, and alert, fearless posture.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2007-03-16",
      uploadedOn: "2007-03-27",
      width: 2442,
      height: 2084,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Jagdterrier_223.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "A compact, dark-coated, fearless all-around hunting terrier forged in Germany after World War I to work underground on fox and badger, drive wild boar, track wounded deer, and retrieve from cold water—suited almost exclusively to active hunters and seasoned working-dog handlers.",

    description:
      "Known in its homeland as the Deutscher Jagdterrier and in English as the German Hunting Terrier (pronounced 'Yahk Terrier'), the Jagdterrier is a small, tightly muscled specialist shaped strictly for field performance above and below ground. Measuring 33 to 40 cm at the shoulder with a body only slightly longer than its height, it pairs a deep chest narrow enough for burrows (chest depth 55 to 60% of shoulder height and chest girth 10 to 12 cm greater than height) with a straight firm back, strong loin, flat croup, parallel well-boned legs, thick-padded tight paws, and a tail carried level or in a mild sabre curve (left natural or traditionally shortened by about a third where permitted by law). Its elongated, lightly wedge-shaped head features a flat skull broad between the ears, a slight stop, powerful deep jaws, a pronounced chin, large teeth in a full 42-tooth scissor bite, small deep-set dark oval eyes full of grit, and high-set V-shaped semi-drop ears. Protected by thick fold-free skin and a dense, weather-resistant hard rough or coarse smooth coat in black, dark brown, or greyish-black with sharp yellow-red markings, this tireless, devoted hunter carries far too much working intensity for casual house-pet life.",

    history:
      "After World War I, German hunters Rudolf Frieß, Walter Zangenberg, and Carl-Erich Grünewald left the appearance-focused Fox Terrier circle to create a dark-coated terrier bred strictly for hunting utility. A turning point came when zoo director Lutz Heck gave Zangenberg four black-and-tan terriers said to come from pure Fox Terrier ancestry. Soon joined by Dr. Herbert Lackner, the group crossed these foundation dogs with Old English Wirehaired Terriers and Welsh Terriers—with some historical accounts also noting possible Dachshund and Pinscher input—to produce a hardy, water-loving, voice-giving, trainable all-purpose hunter. A German breed society was formed in 1926, and full international recognition followed in December 1954. Its working focus remains strict today: German breeding rules still limit official breeding approval to licensed hunters, and roughly 99% of dogs in France (where imports began in 1965 and about 1,100 puppies are recorded each year) actively hunt, while U.S. foundation-stock recording opened in June 2014 and earthdog event eligibility started in January 2016.",

    originalPurpose:
      "All-around German hunting specialist bred to bolt fox and badger underground, flush and short-drive wild boar and deer with carrying voice, blood-track wounded game, and retrieve from water.",

    currentRoles: [
      "Versatile working hunting dog for underground earthwork (fox and badger), wild boar, deer short-driving, blood-tracking wounded game, and water retrieving",
      "Working competitor in hunting-aptitude and earthdog events",
      "Demanding canine-sports partner (earthdog, tracking, barn hunt, nosework, and agility) strictly for experienced handlers"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 33,
        max: 40
      },
      female: {
        min: 33,
        max: 40
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 9,
        max: 10
      },
      female: {
        min: 7.5,
        max: 8.5
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Dense, plain, weatherproof double coat occurring in two accepted textures—hard rough (wire) hair or coarse smooth hair—layered over a protective undercoat and thick, tight, fold-free skin. Thin, open, woolly, or overly short coats—as well as bare skin on the belly or inner thighs—are serious faults.",

    coatLength: "Short",

    coatColors: [
      "Black with crisp yellow-red (tan) markings on the eyebrows, muzzle, chest, legs, and base of the tail",
      "Dark brown with crisp yellow-red markings (a brown nose is accepted when brown is the main coat colour)",
      "Greyish-black with crisp yellow-red markings (light or dark facial masks are equally accepted, and minor white on the chest and toes is tolerated; other colours are not accepted)"
    ],

    sheddingLevel:
      "Moderate; both dense rough and coarse smooth coats shed moderately throughout the year, with wire-coated dogs dropping less loose hair indoors when dead coat is hand-stripped periodically",

    droolingLevel:
      "Low; tight, well-pigmented lips keep everyday drooling minimal",

    distinctiveFeatures: [
      "Compact, powerfully built small working terrier whose body length only slightly exceeds its shoulder height",
      "Shoulder height strictly 33 to 40 cm for both males and females",
      "Typical working weight of 9 to 10 kg for males and 7.5 to 8.5 kg for females, kept proportionate to frame",
      "Purpose-built burrow ribcage: chest depth measuring 55 to 60% of shoulder height and chest girth 10 to 12 cm greater than height",
      "Elongated, slightly wedge-shaped (never snipy) head with a flat broad skull, slight stop, muzzle just shorter than skull, strong jaw muscles and chin, tight dark lips, and black nose (brown allowed in brown-coated dogs)",
      "Large vertical teeth closing in a complete, regular 42-tooth scissor bite (missing teeth other than M3 or bite misalignment are not accepted)",
      "Small, dark, deep-set oval eyes with tight rims expressing grit and determination (eyelid roll or blue/spotted eyes are not accepted)",
      "High-set, V-shaped semi-drop ears resting lightly against the head",
      "Well-set tail carried horizontally or in a mild sabre curve when natural—or traditionally shortened by about one-third where lawful—never curled over the back",
      "Thick, tight, fold-free skin beneath a dense hard rough or coarse smooth double coat in black, dark brown, or greyish-black with defined yellow-red markings"
    ]
  },

  temperament: {
    traits: [
      "Bold, tough, tireless, and intensely driven—tackling underground quarry, wild boar, and cold water with steady courage",
      "Loyal, dependable, and affectionate toward its own handler and household when given firm, consistent guidance from puppyhood",
      "Sharp, alert, and eager to train for real tasks, yet strong-willed and demanding—needing a calm, energetic, seasoned leader",
      "Naturally guarded and watchful with unfamiliar people, making a keen, vocal watchdog",
      "Driven by extraordinarily strong prey and game instincts ('viltskärpa')—unsafe around cats, rabbits, rodents, poultry, and small pets, and needing careful supervision around unfamiliar dogs",
      "Unsuited to idle pet life; without demanding daily work and firm structure, frustration quickly turns into noise and unruly behaviour"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 2,
      protectiveness: 4,
      independence: 4,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a relentless working hunter needing substantial daily physical and mental exertion through hunting, tracking, earthdog work, swimming, or demanding interactive training",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Active hunting work (earthwork, flushing, blood-tracking wounded game, and water retrieving where legally practised)",
        "Organized scent and earth activities such as earthdog events, tracking, barn hunt, and nosework",
        "High-energy dog sports including agility, obedience, rally, hiking, swimming, and intense fetch",
        "Supervised vigorous play inside a tall, dig-proof fenced yard (never off leash near wildlife or traffic)"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Brush once a week with a stiff bristle brush or rubber hound mitt to remove loose hair and field dust; rough-coated dogs with thicker wire coats benefit from periodic hand-stripping to keep the weatherproof jacket neat.",

      bathing:
        "Bathe only occasionally after muddy fieldwork using a mild canine shampoo.",

      notes: [
        "Check the high-set V-shaped semi-drop ears weekly—and after every woodland or burrow outing—for soil, wax, thorns, or ticks.",
        "Trim strong, fast-growing nails regularly with clippers or a grinder so they do not crack or split.",
        "Examine thick-padded paws, skin, and eyes after brush or earth work, and brush teeth several times weekly with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; bright, willing, and capable of crisp obedience with skilled coaching, yet intense, independent, and hardwired to hunt—requiring calm, firm, consistent leadership from day one",

      tips: [
        "Start structured obedience, impulse control, and calm handling the day the puppy comes home, setting clear boundaries before teenage drive surges.",
        "Give its powerful hunting instinct real outlets (hunting, tracking, earthdog, barn hunt, or agility) instead of expecting idleness to quiet it.",
        "Use a secure leash or a tall, dig-proof fenced area outside approved hunting grounds, since fresh wildlife scent easily overrides casual recall.",
        "Commit to steady, calm exposure to unfamiliar people and controlled neutral dog interactions early on to prevent reactivity."
      ],

      socialization:
        "Thorough, structured, positive socialization from early puppyhood with varied people, calm dogs, household life, and everyday sounds is essential to keep working-line intensity composed."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, damp, rugged four-season northern and European climates where its thick skin and dense weatherproof double coat excel",
        "Rural or spacious suburban homes with tall, dig-proof fencing and daily access to woods, trails, or hunting grounds",
        "Poorly suited to city apartments; its vocal intensity and nonstop working drive belong in active country settings"
      ],

      aloneTimeTolerance:
        "Low to moderate; left idle and under-exercised for long stretches, excess energy quickly fuels loud barking, digging, or destructive chewing."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced active-working small-breed dog food matched to age and daily hunting or sporting workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until about six months of age to support steady working-terrier growth.",
      adult:
        "Two measured meals daily on a set schedule, scaling portions up during heavy autumn-winter hunting seasons.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and lean joint support."
    },

    guidelines:
      "Measure every meal carefully to keep this muscular 7.5-to-10-kg hunter lean and agile—less active dogs can gain extra weight if overfed or given too many treats. Hard-working dogs hunting in cold water and heavy cover need much higher calorie and protein intake than off-season adults. Keep clean drinking water available continuously, and see a veterinarian promptly if exercise triggers stiffness, muscle soreness, weakness, or dark-brownish urine (warning signs of ACADVL metabolic myopathy).",

    considerations: [
      "Maintain a lean adult build to protect underground agility and reduce wear on joints.",
      "Avoid heavy hunting right after a full meal; split daily food into two portions and adjust calories seasonally.",
      "For any dog diagnosed with exercise-induced metabolic myopathy (ACADVL deficiency), veterinary follow-up research shows dietary changes and supplements such as L-carnitine or CoQ10 do not stop episodes—strict exercise limits and veterinary supervision are critical.",
      "Change foods gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie requirements differ sharply between active autumn-winter hunting dogs and off-season adults. Confirm exact daily portions with a veterinarian."
  },

  health: {
    overview:
      "Widely known as a rugged, hardy working terrier with a typical lifespan of 10 to 12 years and relatively few general illnesses, the Jagdterrier has two scientifically documented autosomal-recessive hereditary conditions that anchor modern pre-breeding DNA screening across Germany and Scandinavia. The first is exercise-induced metabolic myopathy (EIMM / VLCAD deficiency), traced in a 2018 genetic study to a breed-specific nonsense mutation in the ACADVL gene (c.1728C>A; p.Tyr576*) that disrupts mitochondrial very-long-chain fatty-acid breakdown, causing post-exercise muscle pain, stiffness, limb weakness, rhabdomyolysis, and dark-brown urine (myoglobinuria); the initial German cohort found a 26.4% carrier rate (29 of 110 control dogs), and a 2019 follow-up study confirmed that dietary and supplement therapy did not resolve symptoms, making DNA testing before breeding vital. The second is primary lens luxation (PLL), a painful, sight-threatening inherited dislocation of the eye lens linked to the ADAMTS17 c.1473+1G>A splice mutation (found in 3 of 22, or 13.6%, of tested German Hunting Terriers in a 2016 panel study, with carriers also facing a small elevated risk). Formal breeding plans in Germany (updated April 2026) and Nordic countries use DNA testing for both PLL and myopathy to prevent affected puppies, alongside routine fieldwork injury checks, parasite control, and eye and dental care.",

    commonConditions: [
      "Exercise-induced metabolic myopathy (EIMM / VLCAD deficiency; ACADVL:c.1728C>A, p.Tyr576*) — autosomal-recessive mitochondrial fatty-acid metabolism disorder identified in German Hunting Terriers in 2018 (29 of 110 control dogs, or 26.4%, were carriers); causes post-exercise muscle pain, stiff gait, weakness, rhabdomyolysis, and dark-brown urine, with a 2019 follow-up showing poor response to L-carnitine, CoQ10, and low-long-chain-fat diets—preventable through pre-breeding DNA testing",
      "Primary lens luxation (PLL; ADAMTS17:c.1473+1G>A) — painful inherited eye-lens dislocation that can trigger secondary glaucoma and blindness; detected in 13.6% (3 of 22) of tested German Hunting Terriers in a 2016 multi-breed study (with heterozygous carriers also carrying a slight elevated risk); managed through formal pre-breeding DNA plans so two carriers are never paired",
      "Fieldwork and hunting injuries — cuts, punctures, broken teeth, eye scratches, and earth-collapse or wild-boar trauma associated with bold underground and big-game hunting",
      "Woodland parasites and rural infections — elevated exposure to ticks, fleas, intestinal worms, and hunting-area pathogens such as leptospirosis or pseudorabies (Aujeszky's disease) where wild boar are present",
      "Eyelid faults (entropion and ectropion), tooth wear or fractures, ear-canal debris from digging, and weight gain in under-exercised dogs"
    ],

    preventiveCare: [
      "Verify documented pre-breeding DNA results for both parents covering exercise-induced metabolic myopathy (ACADVL:c.1728C>A — ideally both parents clear, never two carriers) and primary lens luxation (ADAMTS17:c.1473+1G>A — if one parent is a carrier, the other must be clear).",
      "Check eyes, ears, skin, paws, and teeth after every hunting or woodland trip, seeking urgent veterinary eye care for sudden squinting, redness, or cloudiness (possible lens luxation).",
      "Stay current on core vaccines (including rabies and leptospirosis for working hunters), deworm two to three times a year, use year-round tick, flea, and heartworm prevention, and never feed raw wild-boar meat in pseudorabies-endemic areas.",
      "Keep adults trim with measured meals, trim nails regularly, brush teeth several times a week, and schedule yearly veterinary exams."
    ],

    recommendedScreenings: [
      "Pre-breeding DNA test for primary lens luxation (PLL; ADAMTS17:c.1473+1G>A — formal breeding control plan in Germany and Scandinavia requiring at least one clear parent)",
      "Pre-breeding DNA test for exercise-induced metabolic myopathy (EIMM / VLCAD deficiency; ACADVL:c.1728C>A — formal breeding control plan in Germany and Scandinavia, ideally both parents clear)",
      "Veterinary eye check (eyelid alignment and lens stability) and full 42-tooth scissor-bite check before breeding"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and check regularly for fieldwork wear or chips to protect the strong 42-tooth scissor bite.",

    earCare:
      "Inspect the high-set V-shaped semi-drop ears weekly—and after every burrow or woodland outing—to clear dirt, burrs, moisture, and wax before infections start.",

    skinCare:
      "Brush weekly (periodically hand-stripping denser wire coats) and check the thick, tight fold-free skin after outdoor work for ticks, briar scratches, or puncture wounds."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active licensed hunters seeking a fearless, compact 7.5-to-10-kg all-purpose specialist for underground earthwork, wild boar, deer driving, blood-tracking, and water retrieving",
      "Seasoned working-dog or terrier handlers living in rural or securely fenced homes able to provide 90 to 120 minutes or more of daily fieldwork, tracking, or earthdog training",
      "Calm, firm, consistent, energetic leaders who want a deeply loyal, rugged, no-nonsense working partner"
    ],

    notIdealFor: [
      "Casual companion pet seekers, first-time dog owners, or low-activity households—working-breed authorities advise against keeping a Jagdterrier purely as a house pet",
      "City apartments, noise-sensitive neighbours, or busy owners unable to supply demanding daily physical and scent work",
      "Homes with cats, rabbits, poultry, or small pets, or owners expecting relaxed off-leash dog-park play with strange dogs",
      "Households with rough or unsupervised young children"
    ]
  },

  funFacts: [
    "Created in Germany after World War I when hunters split from appearance-focused Fox Terrier lines, the breed's foundation began with four black-and-tan terriers gifted by zoo director Lutz Heck to co-founder Walter Zangenberg.",
    "The German word 'Jagd' means 'hunt' (pronounced 'Yahk Terrier'), and its working identity stays strict: German breeding rules still limit official breeding approval to licensed hunters, and roughly 99% of French Jagdterriers hunt actively.",
    "Built to enter tight fox and badger dens without losing stamina, its ribcage follows precise working proportions: chest depth equals 55 to 60% of shoulder height, and chest girth sits 10 to 12 cm larger than height.",
    "In 2018, Swiss and German geneticists solved a puzzling post-exercise muscle-pain condition in Jagdterriers by pinpointing the first known canine ACADVL mutation (c.1728C>A), enabling preventive DNA testing and offering a comparative model for human VLCAD deficiency.",
    "Since the first imports reached France from Germany in 1965, France has grown into Europe's largest breeding centre for the breed, recording roughly 1,100 puppies across 200 litters annually."
  ],

  faq: [
    {
      question: "What is a Jagdterrier?",
      answer:
        "Also called the Deutscher Jagdterrier or German Hunting Terrier, it is a compact, fearless, dark-coated all-purpose working terrier developed in Germany after World War I for underground earthwork on fox and badger, wild boar, flushing, blood-tracking, and water retrieving."
    },
    {
      question: "How tall and heavy is a Jagdterrier?",
      answer:
        "Both males and females measure 33 to 40 cm at the shoulder, with working males generally weighing 9 to 10 kg and females weighing 7.5 to 8.5 kg."
    },
    {
      question: "How long does a Jagdterrier live?",
      answer:
        "A rugged, hardy working terrier, the Jagdterrier typically lives 10 to 12 years with preventive veterinary care, genetic screening, and careful fieldwork safety."
    },
    {
      question: "Is a Jagdterrier a good family pet or apartment dog for first-time owners?",
      answer:
        "No. Although deeply devoted to its own handler, its extreme hunting drive, very high exercise needs (90 to 120 minutes or more daily), vocal alertness, and strong will make it poorly suited to first-time owners, apartments, or purely companion pet homes."
    },
    {
      question: "How much grooming and shedding should I expect?",
      answer:
        "Coat care is simple: both the dense hard rough (wire) and coarse smooth coats shed moderately and stay tidy with weekly brushing, occasional baths when muddy, regular nail trims, ear checks after woodland outings, and periodic hand-stripping for thicker wire coats."
    },
    {
      question: "Are Jagdterriers good with other dogs, cats, and strangers?",
      answer:
        "They require vigilant management: bred for intense prey and game drive, they are unsafe with cats, rabbits, rodents, or poultry, naturally cautious around strangers, and can be intense with unfamiliar dogs—making firm, calm early socialization essential."
    },
    {
      question: "What coat types and colours do Jagdterriers come in?",
      answer:
        "They have two dense weatherproof coat varieties—hard rough (wire) and coarse smooth—in black, dark brown, or greyish-black with sharp yellow-red (tan) markings on the eyebrows, muzzle, chest, legs, and tail base, with minor white on the chest and toes tolerated."
    },
    {
      question: "What are the main health concerns for a Jagdterrier?",
      answer:
        "Generally a tough, rustic breed, its two main DNA-testable inherited disorders are exercise-induced metabolic myopathy (ACADVL:c.1728C>A, causing post-exercise muscle pain, weakness, and dark-brown urine) and primary lens luxation (ADAMTS17:c.1473+1G>A, a painful eye-lens dislocation)—both managed through pre-breeding DNA screening—alongside fieldwork injuries and woodland parasite risks."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-jagdterrier-official-standard",
    "fci-jagdterrier-nomenclature",
    "djt-club-zuchtordnung-2026",
    "skk-tysk-jaktterrier-profile",
    "scc-terrier-de-chasse-allemand-profile",
    "akc-jagdterrier-breed-profile",
    "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
    "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
    "danish-swedish-farmdog-pll-adamts17-study-2011",
    "pubmed-gould-2011-adamts17-lens-luxation",
    "wikimedia-deutscher-jagdterrier-maxi-arand",
    "wikimedia-jagdterrier-223-pleple2000",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic classification: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified domestic dog scientific name from NatureServe Explorer taxonomic record."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: DEUTSCHER JAGDTERRIER (DE), GERMAN HUNTING TERRIER (EN), TERRIER DE CHASSE ALLEMAND (FR), TERRIER CAZADOR ALEMÁN (ES)"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Also known as German Hunt Terrier."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Tysk jaktterrier."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Uses official German club abbreviation 'DJT'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: German Jagdterrier, German Hunt Terrier"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across FCI Nomenclature No. 103, AKC, SKK, DJT-Club, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "FCI CLASSIFICATION: Group 3 Terriers; Section 1 Large and medium sized Terriers; With working trial."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "AKC Foundation Stock Service (assigned Terrier Group designation)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group classification formulated without prohibited registry, section, or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany."
        },
        {
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GERMANY."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Germany"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country of origin (Germany) verified directly from FCI Standard No. 103, FCI Nomenclature No. 103, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 103, DJT-Club, SKK, SCC, nor The Dog API restricts origin to a single German federal state or sub-region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (post-WWI split from Fox-Terrier Club; Rudolf Frieß, Walter Zangenberg, Carl-Erich Grünewald, Dr. Herbert Lackner; Lutz Heck's 4 black-and-tan terriers; Old English Wirehaired & Welsh Terrier crosses; 1926 club founding), UTILIZATION, GENERAL APPEARANCE, IMPORTANT PROPORTIONS"
        },
        {
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-12-02"
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Requires German kennel-registered breeders to hold a valid German hunting licence (Jahresjagdschein) and pass hunting breeding trials."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "99% hunting utilization in France; 1965 first imports; ~1,100 LOF births / 200 litters per year since 1994; notes Dachshund and Pinscher historical influence."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Pronunciation 'Yahk Terrier'; AKC FSS since June 2014; Earthdog eligibility January 1, 2016."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate post-WWI German origin from Fox Terrier and other terrier lines for hunting utility"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Rewritten in original prose from FCI Standard No. 103 (2015), FCI Nomenclature No. 103, DJT-Club Zuchtordnung (2026), SCC, SKK, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (chest circumference 10-12 cm > height; body insignificantly longer than height; chest depth 55-60% of height), HEAD (elongated slightly wedge-shaped, flat skull broad between ears, slightly marked stop, strong jaw/chin, tight pigmented lips, black nose or brown in brown dogs, big teeth in complete 42-tooth scissor bite; missing teeth except M3 disqualified), EYES (dark small oval deep tight lids; entropion/ectropion/heterochromia/blue/spotted disqualified), EARS (high-set V-shaped semi-drop), TAIL (docked ~1/3 where legal or natural horizontal/slightly sabre, never over back), SKIN (thick tight fold-free), COAT (plain dense; hard rough or coarse smooth), COLOUR (black, dark-brown, or greyish-black with yellow-red markings; light/dark mask; minor chest/toe white tolerated; departures disqualified)"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, ribcage metrics, complete 42-tooth dentition, coat textures, colours, and disqualifications follow FCI Standard No. 103 (2015)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "COLOUR: Black, dark-brown, or greyish-black with clearly defined yellow-red markings; light/dark mask; minor white on chest and toes tolerated; any other colour disqualified."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide array (including Blue, Brindle, Cream, Merle, Pied, White, etc.) that conflicts with FCI Standard No. 103."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Official FCI Standard No. 103 coat colours take precedence; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Males: 33 to 40 cm. Females: 33 to 40 cm. (Over- and undersized disqualified.)"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Mankhöjd är ca 33–40 cm."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Taille: 33 à 40 cm."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 13-16 inches."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists 33-40 cm for males and 33-39.5 cm for females (slight 0.5 cm female upper-bound difference vs FCI 33-40 cm)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published unit of centimetres (33 to 40 cm for both sexes) from country-of-origin FCI Standard No. 103 (2015); FCI takes precedence over The Dog API's 39.5 cm female cap."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Storlek och utseende: Vikt är för hanar 9–10 kg och tikar 7,5–8,5 kg."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "SCC description notes 7 to 10 kg overall."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "FCI Standard No. 103 (2015) states weight should be according to build, neither too light nor too heavy, omitting numeric bounds."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 17-22 pounds."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric lists 9-10 kg (males) and 7.5-9 kg (females), slightly above SKK's 7.5-8.5 kg female range."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published unit of kilograms (males 9 to 10 kg, females 7.5 to 8.5 kg) from the official Swedish Kennel Club (SKK) profile, noting FCI Standard No. 103 (2015) omits numeric weight and The Dog API lists 7.5-9 kg for females."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-12 years."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span lists a broader 10-15 years range."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified from AKC breed profile (10–12 years); The Dog API separately lists 10–15 years."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Plain, dense; hard rough hair or coarse smooth hair."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Some rough-coated dogs require regular trimming/hand-stripping."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from dense double-coated rough and smooth terrier jackets."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Lips: Tight and well pigmented."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Tight, well-pigmented lips keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Courageous and hard, takes pleasure in work, enduring, vital, full of temperament, reliable, sociable and trainable, neither shy nor aggressive."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Very high hunting drive and game sharpness ('viltskärpa'); tough, lively, willing to work, demanding; unsuitable solely as a companion pet; difficult if under-stimulated or untrained."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Strong-willed, wary with strangers, good guardian, devoted to owner, energetic and firm handler needed from puppyhood; lack of early socialization fuels aggressive reputation."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Courageous, intelligent, energetic, work-focused, independent"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Very high hunting drive, high activity, demanding working terrier"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Strong-willed, wary of strangers, devoted to handler, good guardian, overflow of energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting extreme working energy, intense prey/dog drive, stranger watchfulness, handler loyalty, and high trainability in experienced hands."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Weekly grooming, occasional bath, regular nail trims, regular ear checks and toothbrushing, high-energy play/swimming/hiking/agility/obedience/rally"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Regular trimming/hand-stripping for some rough coats, consistent experienced upbringing, intense hunting/activity needs"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Firm energetic leadership and early socialization from day one"
        }
      ],
      verifiedOn: null,
      note:
        "General working-terrier care emphasizing intense daily fieldwork/sport outlets, firm early socialization, and straightforward coat and post-field hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); needs extensive activity and legitimate outlets for hunting instincts to thrive."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Possesses an overflow of energy that must be channelled through demanding daily exercise."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "High-drive working hunting terrier requiring extensive daily physical and mental work"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active hunting days far exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Vivre en ville: Notes cities are not its preferred terrain and it remains an all-game hunting dog above all."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Explicitly states the breed is unsuitable as a purely companion pet ('inte lämplig som enbart sällskapshund')."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Recommends fenced backyard play alongside vigorous daily outings."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural or suburban house with tall, dig-proof fencing suits this high-drive hunting terrier."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Alimentation & Santé: Rustic dog unaffected by harsh climatic conditions."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Thick tight skin and plain dense hard rough or coarse smooth double coat."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Under-stimulated Jagdterriers become difficult for their surroundings."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on intense working energy and boredom-driven restlessness."
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Nutrition: Quality age-appropriate food; some dogs are prone to getting overweight so monitor calories and treats; fresh water always available."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Alimentation: Adjust rations to age and seasonal hunting activity level."
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Demonstrates that oral L-carnitine, CoQ10, and low-long-chain-fatty-acid / high-carbohydrate diets did not improve clinical signs in ACADVL-affected dogs."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Grounded in AKC, SCC seasonal working-ration guidance, and the 2019 EIMM clinical follow-up study."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small working-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "G3 2018 (PMC5940147, PMID 29491033): Identifies autosomal-recessive ACADVL:c.1728C>A (p.Tyr576*) nonsense variant causing Exercise-Induced Metabolic Myopathy (EIMM / VLCAD deficiency) in German Hunting Terriers (10/10 affected A/A; 29/110 controls = 26.4% C/A carriers)."
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Tierarztl Prax 2019 (PMID 31814088): 1-year follow-up of 9 affected Jagdterriers confirming persistent post-exercise stiffness/myalgia/myoglobinuria despite L-carnitine/CoQ10/diet therapy."
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "PLoS ONE 2016 (PMC4985128): Detects ADAMTS17 c.1473+1G>A Primary Lens Luxation mutation in 3/22 (13.6%) tested German Hunting Terriers."
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "Vet Ophthalmol 2011 (PMID 22050825): Characterizes widespread terrier ADAMTS17 PLL splice mutation and notes low elevated PLL risk even in heterozygous carriers."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "DJT-Club Zuchtordnung (2026-04-25): Anlage 3 (Zuchtplan Primäre Linsenluxation / PLL) and Anlage 11 (Zuchtplan Myopathie-PCR)."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Hälsa: Highlights DNA-testable Primary Lens Luxation (carrier only mated to clear) and Myopathy (club recommends both parents DNA-clear)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes peer-reviewed ACADVL EIMM and ADAMTS17 PLL genetics publications alongside DJT-Club (2026) and SKK breeding-hygiene plans without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "ACADVL:c.1728C>A Exercise-Induced Metabolic Myopathy (26.4% carrier rate in 110 German controls)"
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Persistent clinical myopathy/myoglobinuria in affected dogs"
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "ADAMTS17 Primary Lens Luxation (3/22 = 13.6% in tested German Hunting Terriers)"
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "ADAMTS17 PLL clinical risk and low heterozygote risk"
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Entropion and ectropion listed as disqualifying ocular faults"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Rustic hardiness with routine deworming (2-3x/year) and hunting vaccination vigilance"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Explicitly stratifies the two DNA-tested hereditary disorders (ACADVL EIMM and ADAMTS17 PLL) alongside hunting trauma, woodland pathogens, and ocular/weight precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Check parental DNA status for PLL and Myopathy before purchasing a puppy"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Deworm 2-3 times per year and maintain veterinary vaccinations"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trims, toothbrushing, and weight monitoring"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to working Jagdterriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Formal DJT-Club breeding plans: Anlage 3 (Primary Lens Luxation / PLL DNA control plan) and Anlage 11 (Myopathy PCR control plan)."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "DNA screening for PLL (carrier only mated to DNA-clear) and Myopathy (club recommends both parents DNA-clear)."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Complete 42-tooth scissor bite and eyelid soundness (no entropion/ectropion) checked for breeding."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes German DJT-Club (2026) and Swedish SKK pre-breeding DNA screening protocols without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed regularly."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Big teeth in a complete 42-tooth scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Check ears regularly to prevent wax buildup, debris, and infection."
        }
      ],
      verifiedOn: null,
      note: "Routine semi-drop ear inspection guidance, especially after earthwork."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Thick, tight, fold-free skin under dense rough or smooth coat."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Periodic trimming/hand-stripping for some rough-coated dogs."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and fieldwork wound-inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Not suitable solely as a companion pet; needs high activity, hunting outlets, and consistent experienced owner"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "99% hunting use; not suited to city life; requires energetic firm owner from puppyhood"
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "cited",
          locator: "German kennel breeding restricted to licensed hunters"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting intense working-hunter specialization and clear unsuitability for novice owners, apartments, or purely sedentary pet homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Post-WWI origin, Lutz Heck's 4 black-and-tan foundation terriers gifted to Walter Zangenberg, and exact earthdog ribcage metrics (55-60% chest depth; circumference 10-12 cm > height)."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "German 'Jagd' = to hunt; pronounced 'Yahk Terrier'."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "German kennel breeding restricted to holders of a valid German annual hunting licence."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "99% hunting use in France; ~1,100 annual LOF births across ~200 litters since 1994 (largest in Europe)."
        },
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "2018 discovery of the first known canine ACADVL mutation (c.1728C>A) providing a DNA test and comparative human VLCAD model."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified historical, etymological, anatomical, demographic, and molecular-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Origin (Germany), height (33-40 cm), two coat textures (hard rough / coarse smooth), black/dark-brown/greyish-black with yellow-red markings"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Weight (9-10 kg males / 7.5-8.5 kg females), unsuitability solely as companion pet, PLL and myopathy DNA testing"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Lifespan (10-12 years), weekly brushing, nail/ear/dental upkeep"
        },
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "ACADVL:c.1728C>A Exercise-Induced Metabolic Myopathy"
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "ADAMTS17 Primary Lens Luxation"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Firm early socialization, stranger wariness, and working hunting focus"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize FCI Standard No. 103, DJT-Club (2026), SKK, SCC, AKC, and peer-reviewed ACADVL/ADAMTS17 studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
