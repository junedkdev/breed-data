import type { Breed } from "../schema/breed.types";

export const slovensky_kopov: Breed = {
  slug: "slovensky-kopov",
  name: "Slovenský kopov",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Slovensky Kopov",
    "Slovakian Hound",
    "Slovak Hound",
    "Slovakian Black Forest Hound",
    "Black Forest Hound",
    "Chien Courant Slovaque",
    "Slowakischer Laufhund",
    "Slowakische Schwarzwildbracke",
    "Sabueso Eslovaco",
    "Gończy Słowacki",
    "Kopov"
  ],

  group: "Medium-sized Scenthounds and Mountain Hunting Hounds",

  origin: {
    country: "Slovakia",
    region: "Carpathian and Tatra mountain regions of Slovakia"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Slovakianhound.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Slovakianhound.jpg",
      title: "Slovakianhound.jpg",
      description:
        "Portrait of a grown Slovenský kopov displaying its jet-black coat accented with warm reddish-brown markings over the brows, cheeks, chest, and legs, set off by deep-set dark almond eyes and flat-hanging rounded ears.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2022-04-24",
      uploadedOn: "2022-04-27",
      width: 1573,
      height: 1408,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Slovakianhound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Go%C5%84czy_s%C5%82owacki_profil_33.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Go%C5%84czy_s%C5%82owacki_profil_33.jpg",
      title: "Gończy słowacki profil 33.jpg",
      description:
        "Side profile of an adult Slovenský kopov showing its slightly elongated rectangular silhouette, athletic yet sturdy bone, level topline, clean throat without loose skin, moderately tucked belly, and hock-length tapering tail.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2007-03-16",
      uploadedOn: "2007-03-27",
      width: 1815,
      height: 1419,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Go%C5%84czy_s%C5%82owacki_profil_33.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "A nimble, black-and-tan Carpathian scenthound and Slovakia's oldest national hunting dog, prized for bold solo wild-boar tracking, persistent vocal trailing over rugged mountain forests, and a remarkable instinct for navigation.",

    description:
      "Known internationally as the Slovakian Hound and pronounced 'Slovensky Cop-of', the Slovenský kopov is a lean, sure-footed mountain scenthound that blends a lighter athletic silhouette with sturdy bone for steep woodland terrain. Its proportions form a slightly elongated rectangle—ideally 55 cm in body length against 46 cm ideal male height and 43 cm ideal female height—combining a level back, strong muscled loin, well-sprung slanting ribs (31.5 cm ideal chest depth and 54 cm girth), tight oval black-nailed feet free of hind dewclaws, and a low-set tapering tail reaching the hock that hangs down at rest and lifts into a sabre curve up to 150 degrees in motion. The clean rectangular head has parallel skull and muzzle planes joined by a 45-degree stop, a straight bridge ending in a black nose, tight thin lips without overhang, strong regular jaws with a full bite, a muscular short neck free of loose throat skin, dark deep-set almond eyes full of grit, and rounded medium-length ears resting flat against the head. Dressed in a weather-tight 2 to 5 cm black coat with mahogany-to-brown tan points and a permanent undercoat, this determined working hound belongs with active hunters and serious tracking handlers rather than in a quiet urban home.",

    history:
      "As Slovakia's sole native driving scenthound and oldest national hunting breed, the Slovenský kopov traces its lineage to early Central European Celtic-type black-and-tan mountain hounds found from the Tatra peaks throughout the forested Carpathian arc. Surviving documents from the 1600s and 1700s already barred crossing these dogs with outside types so their endurance, home-guarding devotion, and tenacity on wild boar and predators would remain intact. Formal selective breeding took shape after World War I under Slovak hunting advocate Koloman Slimák, highlighted by the breed's first organized breeding evaluation in Banská Bystrica on September 12–13, 1936, followed by steady post-World War II consolidation among breeders in Central Slovakia and Spiš. Full international recognition arrived in April 1963, and U.S. foundation recording opened in October 2015. Across Slovakia, Germany, the Czech Republic, France, and the Nordic countries, the breed remains a top specialist for wild-boar hunting and wounded-game recovery.",

    originalPurpose:
      "Finding, driving, and baying wild boar and forest predators—frequently working alone for hours across steep, wooded Carpathian slopes—while giving carrying voice, trailing wounded game, and keeping watch over mountain farms.",

    currentRoles: [
      "Solo and small-team wild-boar hunting and predator-tracking specialist in wooded mountain country",
      "Blood-tracking and wounded-game recovery hound",
      "Structured scent-tracking and hunting-aptitude partner",
      "Devoted outdoor companion for active rural hunting households"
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
        min: 40,
        max: 45
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 15,
        max: 20
      },
      female: {
        min: 15,
        max: 20
      }
    },

    lifespanYears: {
      min: 12,
      max: 13
    },

    coatType:
      "Tight-lying, thick, medium-coarse outer hair 2 to 5 cm in length—slightly fuller over the neck, back, and tail—paired with a dense undercoat that grows heavier in winter and stays present year-round. Excessively short, wavy, overly long, or undercoat-deficient coats are undesirable.",

    coatLength: "Short",

    coatColors: [
      "Solid black with sharp brown to mahogany tan markings on the legs, muzzle, cheeks, chest, and over the eyes; white patches, blurred markings, or any base coat other than black are undesirable"
    ],

    sheddingLevel:
      "Moderate; the 2 to 5 cm double coat drops light hair throughout the year and sheds more heavily during seasonal undercoat blowouts, staying tidy with regular brushing",

    droolingLevel:
      "Low; tight, thin, non-overlapping lips and a dry, fold-free throat keep slobber to a minimum",

    distinctiveFeatures: [
      "Slightly elongated rectangular mountain scenthound combining a relatively light agile build with solid bone and pronounced male-female height difference (ideal body length 55 cm, chest depth 31.5 cm, chest girth 54 cm)",
      "Shoulder height of 45 to 50 cm in males (ideal 46 cm) and 40 to 45 cm in females (ideal 43 cm)",
      "Working weight of 15 to 20 kg (ideal 16 kg)",
      "Flat-crowned rectangular skull with distinct brow ridges and frontal groove, minimal occiput, parallel skull and muzzle axes, and a roughly 45-degree stop (ideal head length 22 cm)",
      "Solid black tapering nose, straight nasal bridge, thin tight lips with a clear open corner, and strong regular jaws with a complete bite",
      "Dark, fairly deep-set almond eyes rimmed in black skin conveying alertness and fearless resolve",
      "Medium-length rounded ears set just above eye level and lying flat along the cheeks",
      "Short, well-muscled neck carried at roughly 135 degrees without loose skin, straight back, muscled broad loin, rounded croup, broad forechest, and moderately tucked belly",
      "Low-set tapering tail reaching the hock (hanging down at rest and rising in a sabre curve up to 150 degrees when alert), tight arched oval feet with dark pads and black nails, no hind dewclaws, and balanced angulation (roughly 110-degree shoulder and 150-degree hock)",
      "Weatherproof 2 to 5 cm double coat over dark, tight-fitting skin, always solid black with crisp brown-to-mahogany tan points"
    ]
  },

  temperament: {
    traits: [
      "Bold, spirited, and tireless on a warm trail—able to pursue wild boar alone for hours with a carrying voice and sharp game instinct",
      "Gifted with a sharp, methodical nose and an exceptional built-in sense of direction valued in wounded-game blood-tracking",
      "Warm, social, loyal, and child-friendly with its own household when properly led, while remaining an alert watchdog on home ground",
      "Independent and strong-willed; adolescent hounds—especially young males—can be fiery and push boundaries without calm, consistent leadership",
      "Poorly suited to an inactive pet routine; needs genuine hunting, tracking, or demanding scent work to stay settled",
      "Powerful hunting and trailing instincts make casual off-leash outings around wild game unsafe without thorough control"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 4,
      independence: 4,
      trainability: 3,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a tireless mountain wild-boar and tracking hound that needs open ground, vigorous daily endurance activity, and meaningful scent jobs rather than short neighbourhood strolls",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Legal wild-boar hunting, driving, and wounded-game blood-tracking",
        "Structured scent-tracking tests, nosework, and long-line woodland trailing",
        "Brisk countryside hikes, trail running, swimming, or energetic retrieving",
        "Focused canine sports such as agility, rally, and obedience paired with outdoor fieldwork"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Low-maintenance 2 to 5 cm coat—go over it weekly with a rubber curry glove or bristle brush, increasing sessions during spring and autumn undercoat sheds.",

      bathing:
        "Bathe only when truly muddy or soiled after forest outings using a gentle dog shampoo.",

      notes: [
        "Check the flat-hanging pendant ears every week—and after every woodland outing—for burrs, moisture, or wax buildup to help prevent ear infections.",
        "Keep the hard black nails trimmed regularly so they do not overgrow or split.",
        "Examine the oval paws, pads, and dark skin after rough ground or boar hunts for thorns, ticks, or scrapes, and brush teeth several times a week with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; clever, observant, and eager to work for a trusted handler, yet fiery and independent—especially in young males—requiring steady, fair guidance from the start",

      tips: [
        "Begin calm, consistent reward-based obedience, impulse control, and recall work in early puppyhood before adolescent stubbornness sets in.",
        "Give the hound regular scenting and tracking outlets—boredom quickly turns into loud barking, digging, or testing limits.",
        "Use a sturdy leash or long tracking line outside securely fenced ground or legal hunting areas, as fresh wildlife scent triggers immediate pursuit.",
        "Lead with quiet firmness rather than harsh corrections so natural courage stays paired with reliable teamwork."
      ],

      socialization:
        "Broad, positive early exposure to different people, children, calm dogs, and everyday sights and sounds fosters steady adult composure alongside bold field confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, snowy, wooded mountain and four-season temperate climates—its dense 2 to 5 cm coat and year-round undercoat shield it well from cold, wet weather and thick brush",
        "Rural or spacious suburban homes with a tall, escape-proof fenced yard and easy access to forests, trails, or hunting territory",
        "Poor fit for city flats or dense urban neighbourhoods because of its high endurance needs and carrying hound voice"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded to its people and driven to work, an under-exercised Slovenský kopov left alone for long stretches easily becomes noisy, restless, or destructive."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced medium-breed working dog food tailored to life stage and seasonal hunting workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until about six months of age on a balanced puppy diet to support steady hip and bone development.",
      adult:
        "Two measured meals a day on a regular routine, raising calorie and protein density during heavy autumn and winter hunting seasons.",
      senior:
        "Two portion-controlled meals daily adjusted for lower output and lean joint support."
    },

    guidelines:
      "Weigh or measure portions carefully so this athletic 15 to 20 kg hound stays lean and hard-muscled—less active individuals can put on excess weight quickly if overfed or given too many treats, putting extra load on the hips. Active hunting hounds covering steep terrain for hours burn far more energy than off-season dogs. Split adult food into two meals, allow quiet rest around mealtimes, and provide fresh water at all times.",

    considerations: [
      "Keep growing puppies lean and avoid repetitive high-impact jumping or over-exertion between 4 and 12 months while hip joints mature.",
      "Adjust daily calories between demanding autumn-winter hunting schedules and quieter off-season months.",
      "Switch food formulas gradually over five to seven days."
    ],

    note:
      "Daily energy requirements vary sharply between active boar-hunting hounds and off-season adults; ask a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "Across Slovakia, Germany, France, Scandinavia, and North America, the Slovenský kopov is regarded as a hardy, rustic, generally healthy medium scenthound with a typical lifespan of 12 to 13 years and no widespread breed-specific inherited disorder currently documented in peer-reviewed veterinary literature. Formal European pre-breeding checks concentrate on two areas: hip dysplasia (mandatory radiographic hip scoring from 12 months in Slovakia, admitting only grades A/A, A/B, B/A, or B/B, and from 15 months in Germany, permitting A through C1 with C1 paired only to A) and heart health (mandatory specialist veterinary cardiology examination in German breeding rules), alongside Slovak DNA identification and working-aptitude and physical soundness evaluations. Everyday veterinary care focuses on keeping joints lean, checking pendant ears weekly against moisture- and debris-driven outer ear infections, managing fieldwork injuries (especially wild-boar tusk wounds), and keeping up with hunting-dog parasite and infectious-disease protection.",

    commonConditions: [
      "Hip dysplasia (HD / DBK) — the main recognized orthopaedic screening priority across Slovak, German, and Swedish health guidance; managed in Slovakia via mandatory hip radiographs from 12 months (grades A/A, A/B, B/A, and B/B only) and in Germany from 15 months",
      "Cardiac screening priority — specialist veterinary cardiology clearance is required before breeding in Germany to guard heart health",
      "Hunting and fieldwork injuries — cuts, brush punctures, paw tears, and potentially serious wild-boar tusk trauma linked to fearless solo boar work",
      "Outer ear infections (otitis externa) — practical risk from medium-length flat-hanging ears trapping forest debris, burrs, or dampness",
      "Woodland parasites and infectious risks — elevated exposure to ticks, fleas, internal worms, and regional hunting-area pathogens such as leptospirosis or Aujeszky's disease (pseudorabies) in wild-boar zones",
      "Weight gain in under-exercised homes, along with routine medium-breed dental and periodic eye care"
    ],

    preventiveCare: [
      "Ask for documented health clearances on both parents—especially official hip dysplasia radiographs (ideally A or B grades), specialist cardiac evaluation where practiced, proven field soundness, and DNA parentage verification.",
      "Support developing puppy hips with lean feeding and controlled exercise during the first year, and keep adults trim at 15 to 20 kg.",
      "Check the hanging ears, oval feet, eyes, and dark coat after every woodland or hunting trip, and get prompt veterinary attention for any wild-boar injuries.",
      "Keep core vaccinations current (including rabies and leptospirosis where advised for hunting dogs), maintain year-round tick, flea, and worm control, never feed raw wild-boar meat in pseudorabies-endemic regions, and stay consistent with nail trims and toothbrushing."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD / DBK) scoring before breeding (mandatory from 12 months in Slovakia—grades A/B only—and from 15 months in Germany)",
      "Specialist veterinary cardiology examination before breeding (mandatory under German breeding rules)",
      "DNA genetic identification profile before breeding (mandatory in Slovak breeding approval)",
      "Routine veterinary eye, dental, and general orthopaedic evaluations before breeding"
    ],

    dentalCare:
      "Brush teeth several times a week with enzymatic dog toothpaste and book routine veterinary dental checks to maintain healthy gums and a strong full bite.",

    earCare:
      "Inspect the flat-lying pendant ears weekly and after every forest outing, gently clearing burrs, moisture, or wax with a vet-approved ear cleaner to help prevent infection.",

    skinCare:
      "Brush the dense 2 to 5 cm double coat weekly (more often during seasonal sheds) and check the dark, fold-free skin closely after woodland hunts for ticks, thorns, or cuts."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active hunters seeking a fearless, tireless 15 to 20 kg specialist for wild-boar hunting, predator work, and wounded-game blood-tracking",
      "Experienced rural owners with a spacious, securely fenced yard who can provide 90 to 120 minutes or more of daily tracking, scent work, and vigorous outdoor exercise",
      "Active hunting families wanting an affectionate, low-grooming hound that settles warmly indoors once its strong working needs are met"
    ],

    notIdealFor: [
      "Sedentary companion homes or first-time dog owners—European hunting and canine health bodies note that this breed does not flourish purely as a casual house pet",
      "City apartments, close noise-sensitive neighbours, or owners unready for a resonant trailing voice and intense daily exercise needs",
      "People wanting relaxed off-leash walks around deer or wildlife, or households keeping free-roaming small pets",
      "Inconsistent handlers unprepared for fiery, headstrong adolescent energy, particularly in young males"
    ]
  },

  funFacts: [
    "Written records from 17th- and 18th-century Slovakia already forbade crossbreeding the Slovenský kopov with outside dogs, acting as an early safeguard for the stamina and grit of Slovakia's oldest national hunting breed.",
    "In a 2012 peer-reviewed study measuring 6,221 dogs across 74 breeds, the Slovakian Hound recorded the highest male-over-female shoulder-height dimorphism ratio in the dataset (Lovich-Gibbons ratio 1.099), reflecting its clear 45 to 50 cm male versus 40 to 45 cm female height gap.",
    "Modern purebred selection was spearheaded by Slovak hunting pioneer Koloman Slimák, with the breed's first organized breeding evaluation held in Banská Bystrica on September 12–13, 1936.",
    "Central European hunters rely on its remarkable sense of direction—a solo Slovenský kopov can trail wild boar for hours across dense Carpathian ridges and still return straight to where it started.",
    "In Germany, the breed is popularly called the 'Slowakische Schwarzwildbracke'—literally 'Slovak Wild-Boar Hound'—highlighting its specialist reputation on boar."
  ],

  faq: [
    {
      question: "What is a Slovenský kopov?",
      answer:
        "The Slovenský kopov (Slovakian Hound) is a sleek, black-and-mahogany medium-sized scenthound and Slovakia's oldest national hunting breed, valued for courageous solo wild-boar hunting, hours-long vocal trailing, wounded-game blood-tracking, and an uncanny sense of direction."
    },
    {
      question: "How big is a Slovenský kopov?",
      answer:
        "Adult males measure 45 to 50 cm at the shoulder (ideally 46 cm) and adult females measure 40 to 45 cm (ideally 43 cm), with adult working weight ranging from 15 to 20 kg (ideally 16 kg)."
    },
    {
      question: "How long does a Slovenský kopov live?",
      answer:
        "A tough, rustic medium hunting breed, the Slovenský kopov typically lives 12 to 13 years when kept lean, healthy, and safe during fieldwork."
    },
    {
      question: "Is a Slovenský kopov suited to apartment living or first-time owners?",
      answer:
        "No. Although warm and social with its family, its intense wild-boar hunting drive, heavy daily exercise needs (90 to 120 minutes or more), carrying voice, and strong-willed youth make it a poor match for apartments, inactive homes, or novice owners."
    },
    {
      question: "How much grooming does a Slovenský kopov need?",
      answer:
        "Coat care is straightforward: its dense 2 to 5 cm double coat sheds moderately (more heavily during seasonal undercoat changes) and needs only weekly brushing and occasional baths, along with weekly ear checks, regular nail trims, and toothbrushing."
    },
    {
      question: "Are Slovenský kopov dogs good with families and easy to train?",
      answer:
        "They are loyal, affectionate, and willing to learn with their own family, though young hounds—especially males—can be fiery and headstrong. Calm, firm, positive training from early puppyhood and real hunting or scent-tracking work are vital."
    },
    {
      question: "What colours can a Slovenský kopov be?",
      answer:
        "Only one coat pattern is accepted: solid black with crisp brown-to-mahogany tan markings on the legs, muzzle, cheeks, chest, and above the eyes. White patches or any other base colour are undesirable."
    },
    {
      question: "What health issues should Slovenský kopov owners watch for?",
      answer:
        "Generally a tough, healthy breed with no widespread inherited genetic disorder documented, its main formal screening priorities are hip dysplasia (mandatory hip radiographs from 12 months in Slovakia, admitting only A or B grades) and specialist cardiac screening (mandatory in Germany), alongside wild-boar hunting injuries, pendant-ear infections, and woodland parasite prevention."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-slovensky-kopov-official-standard",
    "fci-slovensky-kopov-nomenclature",
    "kchsk-slovensky-kopov-breeding-rules",
    "sbv-schwarzwildbracke-zucht",
    "sbv-schwarzwildbracke-geschichte",
    "skk-slovensky-kopov-profile",
    "scc-chien-courant-slovaque-profile",
    "akc-slovensky-kopov-breed-profile",
    "pmc-frynta-2012-canine-sexual-dimorphism",
    "wikimedia-slovakianhound-canarian",
    "wikimedia-gonczy-slowacki-profil-33-pleple2000"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Scientific Name: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Domestic dog taxonomic name verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-nomenclature",
          role: "verified",
          locator: "Official multilingual names: SLOVENSKÝ KOPOV (SK), SLOVAKIAN HOUND (EN), CHIEN COURANT SLOVAQUE (FR), SLOWAKISCHER LAUFHUND (DE), SABUESO ESLOVACO (ES)"
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Uses ASCII 'Slovensky Kopov', 'Slovakian Hound', and 'Slovak Hound'."
        },
        {
          id: "sbv-schwarzwildbracke-geschichte",
          role: "verified",
          locator: "German breed-club name: Slowakische Schwarzwildbracke (short name: Kopov)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Slovakian Hound, Slovakian Black Forest Hound, Black Forest Hound."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified across FCI Nomenclature No. 244, AKC, SBV (VDH), Central European usage, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds; Section 1.2 Medium sized hounds; With working trial."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "AKC Foundation Stock Service (assigned Hound Group designation)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group label kept free of registry, section, and trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "ORIGIN: Slovakia."
        },
        {
          id: "sbv-schwarzwildbracke-geschichte",
          role: "verified",
          locator: "Native to the mountainous regions of Slovakia from the Tatra Mountains across the Carpathian arc."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Slovakia."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (Slovakia) and Carpathian/Tatra mountainous regional origin verified from FCI Standard No. 244, SBV, SKK, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "UTILIZATION (hours-long warm trail giving tongue, wild boar & predators), GENERAL APPEARANCE, IMPORTANT MEASURES (55 cm body length, 46/43 cm ideal height, 31.5 cm chest depth, 54 cm chest girth), COAT, COLOUR"
        },
        {
          id: "fci-slovensky-kopov-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-04-16"
        },
        {
          id: "sbv-schwarzwildbracke-geschichte",
          role: "verified",
          locator: "Tatra-to-Carpathian range, ancient Keltenbracke roots, Koloman Slimák after WWI, first breeding review Sept 12–13, 1936 in Banská Bystrica, post-WWII refinement in Central Slovakia and Spiš."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "17th- and 18th-century written references forbidding crossbreeding; pronunciation 'Slovensky Cop-of'; AKC FSS since October 2015."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.description / breed.history: Matches Slovak mountainous wild-boar hunting role and 1963 milestone, but describes 1950s crossbreeding development rather than post-WWI purebred selection and 1936 Banská Bystrica review."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Rewritten in original prose from FCI Standard No. 244, FCI Nomenclature No. 244, SBV, SKK, SCC, and AKC; official/historical record kept over The Dog API's 1950s crossbreeding summary."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (lightish solid-boned longish rectangle), HEAD (flat-domed rectangular skull, parallel axes, 45° stop, always black nose, close-fitting non-overlapping lips with open corner, complete firm bite), EYES (dark deep-set almond, black lids), EARS (above eye line, flat rounded medium), NECK (135°, dewlap-free), BODY (straight back, arched slanting ribs, moderately tucked-up underline), TAIL (low-set to hock, sabre up to 150° when alert), LIMBS/FEET (oval tight feet, black nails, dark pads, no rear dewclaws; shoulder ~110°, hock ~150°), SKIN (dark brown to black, fold-free), COAT (2-5 cm medium coarse close-fitting dense, year-round undercoat), COLOUR (always solid black with brown-to-mahogany tan; white markings faulted), IMPORTANT MEASURES (16 kg, 46/43 cm, 55 cm body, 54 cm girth, 31.5 cm depth, 22 cm head)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 17 generic species-wide colours (including Blue, Brindle, Cream, Merle, White, etc.) that conflict with FCI Standard No. 244's strict solid black-and-tan-only coat rule."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical details, coat length (2-5 cm), and strict solid black with brown-to-mahogany tan colour rule follow FCI Standard No. 244 (1996); generic species-wide colours from The Dog API are excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at withers for dogs 45 to 50 cm (ideal 46 cm); bitches 40 to 45 cm (ideal 43 cm)."
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Mankhöjden för hanar är 45–50 cm och för tikar 40–45 cm."
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Mâles 45-50 cm; Femelles 40-45 cm."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 16-20 inches."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists 45-50 cm for males (matches) but 40-48 cm for females (conflicts with FCI/SKK/SCC 40-45 cm)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published centimetres (males 45 to 50 cm, ideal 46 cm; females 40 to 45 cm, ideal 43 cm) from country-of-origin FCI Standard No. 244; official female upper limit (45 cm) kept over The Dog API's 48 cm."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Weight: 15 to 20 kg (ideal 16 kg)."
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Vikten är mellan 15 och 20 kg."
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Poids: 15-20 kg."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 15-20 kg."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 33-44 pounds."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published kilograms (15 to 20 kg, ideal 16 kg) from country-of-origin FCI Standard No. 244, corroborated by SKK, SCC, and The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Average sizes and life expectancy: Life Expectancy: 12-13 years."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span: 12-14 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Kept AKC's 12 to 13 years; The Dog API lists a slightly wider 12 to 14 year range."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Grooming: Short close-fitting coat with dense undercoat; sheds seasonally requiring more regular brushing during shedding."
        },
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "Undercoat dense especially in winter, must not be lacking in summer."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "Lips: Not overlapping, close fitting; NECK: without loose skin; FAULTS: Lips overlapping, throatiness."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Close-fitting non-overlapping lips and clean dewlap-free neck keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Spirited temperament; extraordinarily developed sense of direction; UTILIZATION: enduring hours-long voice-giving trailing and keenness on wild boar and predators."
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Energetic, courageous, willing to work, enduring, social, trainable, loyal and affectionate in family; young dogs (especially males) can be fiery, headstrong, and cheeky requiring experienced consistent owners; unsuitable solely as a family pet."
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Hunts wild boar solo; spirited, very independent, strong character, good watchdog; needs firm upbringing."
        },
        {
          id: "sbv-schwarzwildbracke-geschichte",
          role: "verified",
          locator: "Affectionate and child-friendly despite spirited hunting temperament."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Courageous, energetic, intelligent, loyal, alert, work-focused."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-slovensky-kopov-profile",
          role: "cited",
          locator: "High activity, courageous wild-boar specialist, social/loyal with family, fiery headstrong youth"
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "cited",
          locator: "Very independent, strong character, vocal trailing, good watchdog"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting intense trailing energy and voice, strong independence, family loyalty, watchdog alertness, and demanding trainability."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "Occasional brushing (more during seasonal undercoat shed), occasional bath, regular nail trims, occasional ear checks, toothbrushing"
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "cited",
          locator: "Easy-care short coat, high hunting/tracking activity, consistent experienced upbringing"
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "cited",
          locator: "Needs space, abundant exercise, and firm upbringing"
        }
      ],
      verifiedOn: null,
      note:
        "General European hunting-scenthound care emphasizing heavy daily tracking/hunting outlets, firm early training, and easy short-coat upkeep."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); demanding specialist in wild-boar hunting and wounded-game tracking."
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Vivre en ville: Needs space and abundant exercise ('beaucoup d'exercice')."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "cited",
          locator: "Bred for enduring hours-long scent trailing across mountainous terrain"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active hunting days readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Allmänt: Pronounced hunting dog that does not thrive solely as a family pet."
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Vivre en ville: Needs wide space and abundant exercise; poorly suited as a purely companion dog."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "verified",
          locator: "Needs open space and substantial daily exercise."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Recommends fenced backyard space alongside vigorous outdoor outings."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "2-5 cm dense medium-coarse coat with dense winter undercoat that must not be lacking in summer; Slovak Carpathian mountain heritage."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-slovensky-kopov-profile",
          role: "cited",
          locator: "High-drive working hound requiring substantial daily engagement and experienced leadership"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on high working energy and vocal scenthound restlessness when under-exercised."
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Nutrition: Quality age-appropriate food; some dogs are prone to getting overweight so watch calories and treats carefully; clean fresh water always available."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Grounded in AKC weight-monitoring guidance and standard working-hound seasonal ration principles."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium working-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "kchsk-slovensky-kopov-breeding-rules",
          role: "verified",
          locator: "KCHSK Podmienky chovnosti: Mandatory radiographic hip dysplasia (DBK) evaluation from 12 months of age (only grades A/A, A/B, B/A, B/B eligible for breeding) plus mandatory DNA profile and working/conformation tests."
        },
        {
          id: "sbv-schwarzwildbracke-zucht",
          role: "verified",
          locator: "SBV (VDH) Zuchtvoraussetzungen: Mandatory HD radiographs (>=15 months, A–C1 with C1 only bred to A) and mandatory specialist cardiology exam (Collegium Cardiologicum e.V.)."
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Hälsa: Considered a relatively healthy breed; hip dysplasia (HD) occurs."
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Health: Majority of Slovakian Hounds are healthy dogs; notes ear-infection checks and weight management."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes Slovak KCHSK mandatory DBK/DNA rules, German SBV HD/cardiology rules, SKK, and AKC without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "kchsk-slovensky-kopov-breeding-rules",
          role: "verified",
          locator: "Hip dysplasia (DBK) actively managed via mandatory radiographic screening from 12 months (grades A/B only)"
        },
        {
          id: "sbv-schwarzwildbracke-zucht",
          role: "verified",
          locator: "Hip dysplasia (HD) screening (>=15 months) and mandatory specialist cardiology screening"
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Hip dysplasia (HD) occurs in an otherwise relatively healthy breed"
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Ear infections from wax/debris buildup and overweight tendency"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Distinguishes formally screened hip dysplasia and cardiac soundness from practical wild-boar hunting trauma, drop-ear otitis externa, woodland pathogens, and weight care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kchsk-slovensky-kopov-breeding-rules",
          role: "cited",
          locator: "Parental hip dysplasia (A/B) and DNA profile verification"
        },
        {
          id: "sbv-schwarzwildbracke-zucht",
          role: "cited",
          locator: "Specialist veterinary cardiac evaluation prior to breeding"
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trims, toothbrushing, and weight control"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to working Slovenský kopov hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "kchsk-slovensky-kopov-breeding-rules",
          role: "verified",
          locator: "Mandatory radiographic hip dysplasia (DBK) evaluation from 12 months of age (A/A, A/B, B/A, B/B eligible) and mandatory DNA identification profile for Slovak breeding approval."
        },
        {
          id: "sbv-schwarzwildbracke-zucht",
          role: "verified",
          locator: "Mandatory HD radiographs (>=15 months) and specialist veterinary cardiology examination (Collegium Cardiologicum e.V.) for German breeding approval."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes native Slovak KCHSK and German SBV mandatory pre-breeding requirements alongside routine clinical wellness evaluations without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed as needed."
        },
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "cited",
          locator: "Firm regular jaws with well-developed complete bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "cited",
          locator: "Check ears regularly to avoid buildup of wax and debris that can cause infection."
        },
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "cited",
          locator: "Medium-length rounded pendant ears lying flat along the head."
        }
      ],
      verifiedOn: null,
      note: "Routine pendant-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "cited",
          locator: "Dark brown to black close-fitting skin without folds under dense 2-5 cm double coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and fieldwork-scrape inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-slovensky-kopov-profile",
          role: "cited",
          locator: "Unsuitable solely as a family pet; requires active hunter/tracking interest and experienced consistent owner"
        },
        {
          id: "scc-chien-courant-slovaque-profile",
          role: "cited",
          locator: "Not well suited to companion-only role; needs firm upbringing, wide space, and abundant exercise"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting specialist wild-boar hunting and tracking focus and clear unsuitability for apartments, sedentary lifestyles, or novice owners."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "17th- and 18th-century written references forbidding crossbreeding."
        },
        {
          id: "pmc-frynta-2012-canine-sexual-dimorphism",
          role: "verified",
          locator: "PLoS ONE 2012 (PMC3458007): Highest measured shoulder-height sexual size dimorphism among 74 breeds (Lovich-Gibbons ratio 1.099)."
        },
        {
          id: "sbv-schwarzwildbracke-geschichte",
          role: "verified",
          locator: "Koloman Slimák's purebred breeding leadership, first formal breeding inspection Sept 12–13, 1936 in Banská Bystrica, and German name 'Slowakische Schwarzwildbracke'."
        },
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "Extraordinarily developed sense of direction and hours-long trailing endurance."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified historical, morphometric, navigation, and naming facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-slovensky-kopov-official-standard",
          role: "verified",
          locator: "Origin (Slovakia), height (45-50 cm males / 40-45 cm females), weight (15-20 kg), 2-5 cm dense double coat, always solid black with brown-to-mahogany tan"
        },
        {
          id: "akc-slovensky-kopov-breed-profile",
          role: "verified",
          locator: "Lifespan (12-13 years), seasonal undercoat shedding, ear/nail/dental upkeep"
        },
        {
          id: "skk-slovensky-kopov-profile",
          role: "verified",
          locator: "Unsuitability solely as family pet, fiery headstrong youth (especially males), hip dysplasia"
        },
        {
          id: "kchsk-slovensky-kopov-breeding-rules",
          role: "verified",
          locator: "Mandatory radiographic hip dysplasia (DBK) screening from 12 months (grades A/B only)"
        },
        {
          id: "sbv-schwarzwildbracke-zucht",
          role: "verified",
          locator: "Mandatory specialist veterinary cardiology screening in Germany"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize FCI Standard No. 244, KCHSK, SBV, SKK, SCC, AKC, and Frynta et al. (2012) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
