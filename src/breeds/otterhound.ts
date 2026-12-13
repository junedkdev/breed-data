import type { Breed } from "../schema/breed.types";

export const otterhound: Breed = {
  slug: "otterhound",
  name: "Otterhound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien à loutre",
    "Otterhund",
    "Perro de nutria",
    "OH"
  ],

  group: "Scenthounds (Large-sized Hounds)",

  origin: {
    country: "Great Britain",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Otter-liver%26tan4.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Otter-liver%26tan4.jpg",
      title: "Otter-liver&tan4.jpg",
      description:
        "An adult liver-and-tan male Otterhound standing outdoors, showing his rough-coated bearded head, long inward-folding pendulous ears, sturdy straight forelegs, broad webbed feet, and dense waterproof double coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2018-12-15",
      uploadedOn: "2019-01-31",
      width: 1374,
      height: 1268,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Otter-liver%26tan4.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Otterhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Otterhound.jpg",
      title: "Otterhound.jpg",
      description:
        "An adult black-and-tan female Otterhound photographed outdoors in side profile, showing her strong rectangular frame, level back, deep oval ribcage, shaggy waterproof coat, and feathered high-set sabre tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2016-11-12",
      uploadedOn: "2016-11-14",
      width: 600,
      height: 491,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Otterhound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "One of Great Britain's oldest and rarest native scenthounds—a large, shaggy, web-footed aquatic tracker shaped to swim cold rivers for hours and gallop steadily on land, known for its deep musical bay, cheerful boisterous charm, and imposing bearded head.",

    description:
      "The Otterhound is a substantial, heavily boned, straight-limbed British scenthound built for a full day's work in icy rivers while remaining athletic enough to cover miles at a gallop across land. Slightly rectangular in outline with a level back, broad loin, deep oval ribcage extending to the elbows for lung capacity, muscular hindquarters, and large, round, thick-padded webbed feet that fan out like paddles in water, it moves with a loose, shambling walk that opens smoothly into an unusually long-striding trot and gallop. Its stately, deep, clean-cheeked head—framed by rough hair forming a modest moustache and beard—combines a gently domed skull peaking slightly at the occiput, a deep muzzle with wide nostrils and generous flews, a regular scissor bite, deeply set open eyes, and its signature feature: long, pendulous, richly fringed ears whose front edge rolls inward into a distinctive draped fold. Clad in a natural, untrimmed 4 to 8 cm rough, dense, slightly oily waterproof double coat over a woolly undercoat in recognized hound shades, this critically scarce breed is a warm, vocal, affectionate companion best suited to roomy country homes.",

    history:
      "Among Britain's oldest scenthound breeds, otter hunting in England appears in records as early as the 1100s during King Henry II's reign, when water-working hound packs guarded monastery and estate fishponds. Blending old English hound types with influential French rough-coated hounds—notably documented in the 1889 Dumfriesshire pack, where an imported French Griffon Vendéen female named Frivole mated with a Bloodhound named Baxter produced the landmark black-and-tan sire Boatman, alongside J. C. Carrick's well-known Carlisle grizzle line of the 1860s and 1870s—the classic rough-coated Otterhound was well established by 1800 and first presented publicly at Leeds in 1861. Early Otterhounds also helped shape the Airedale Terrier. Recognized in the United States in 1909 and granted full international recognition in September 1974, the breed nearly vanished when falling wild otter numbers led to a voluntary end to hunting in 1977 and a legal ban in England in 1978 (followed by Scotland three years later). Dedicated enthusiasts rescued remaining purebred dogs from the final two pure packs—the Dumfriesshire and the Kendal & District—to preserve the breed as a companion and heritage hound. Today, with fewer than 800 Otterhounds estimated worldwide and as few as 10 puppies recorded in Britain in 2025, it stands among the world's most critically vulnerable native dog breeds.",

    originalPurpose:
      "Following otter trails along riverbanks ('drag') for up to twelve hours and swimming cold water scents ('wash') for up to five hours to protect medieval and historic British fisheries.",

    currentRoles: [
      "Friendly, boisterous, devoted companion for active rural and country homes",
      "Scent-tracking, variable-surface tracking, and nosework sporting dog",
      "Enthusiastic recreational swimmer and countryside hiking partner",
      "Living heritage-conservation breed and ambassador for rare native hounds"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 69,
        max: 69
      },
      female: {
        min: 61,
        max: 61
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 115,
        max: 115
      },
      female: {
        min: 80,
        max: 80
      }
    },

    lifespanYears: {
      min: 10,
      max: 13
    },

    coatType:
      "Rough, dense, waterproof double coat measuring 4 to 8 cm long—coarse, harsh, and crisp with a broken look (never wiry, soft, or woolly) over a clear short woolly undercoat. Both layers may carry a light natural oiliness that sheds cold river water (and can bring a noticeable hound scent), with slightly softer hair on the head and lower legs. Kept strictly natural without trimming, clipping, or scissoring.",

    coatLength: "Medium",

    coatColors: [
      "Solid grizzle, sandy, red, wheaten, or blue (allowing minor white markings on the head, chest, feet, and tail tip)",
      "Black and tan, blue and tan, black and cream, liver, tan and liver, or tan and white",
      "White hounds carrying modest lemon, blue, or badger-pied markings",
      "Matching dark nose and eye-rim pigment (slight butterfly nose allowed); liver-and-white or white-bodied hounds with distinctly separate black and tan patches are not accepted in British and international guidelines, whereas North American guidelines accept all colours equally"
    ],

    sheddingLevel:
      "Moderate to high; the dense, rough 4 to 8 cm double coat sheds steadily year-round and drops heavy undercoat during seasonal changes",

    droolingLevel:
      "Moderate to high; deep flews, generous lips, a slight throat dewlap, and a long bearded muzzle trap water and cause noticeable drool after drinking or active play",

    distinctiveFeatures: [
      "Large, sound, heavy-boned British aquatic scenthound slightly rectangular in frame with powerful muscling and loose, long-striding movement",
      "Approximate shoulder height of 69 cm for males and 61 cm for females",
      "Approximate adult working weight of 115 pounds for males and 80 pounds for females",
      "Imposing head deep rather than wide (nose-to-stop slightly shorter than stop-to-occiput), with a nicely domed skull peaking slightly at the occiput, clean cheeks, deep muzzle, wide nostrils, generous flews, and a complete regular scissor bite",
      "Moderately deep-set, intelligent eyes showing only slight haw and harmonizing with coat pigment",
      "Unmistakable hallmark ears—long, pendulous, set at eye level, reaching the tip of the nose, heavily fringed, with the leading edge rolling inward into a draped fold",
      "Long strong neck with slight permissible dewlap, level back, broad loin, and deep oval ribcage extending well back for five-hour swimming stamina",
      "High-set feathered tail (stern) thick at the base and tapering to the hock, carried up sabre-like in motion without curling over the back",
      "Large, round, well-knuckled, thick-padded webbed paws that sit compactly on land yet spread wide as paddles in water",
      "Natural untrimmed 4 to 8 cm rough, broken, slightly oily waterproof double coat"
    ]
  },

  temperament: {
    traits: [
      "Amiable, kindly, even-tempered, and boisterous—aggression or nervousness is completely out of character",
      "Deeply affectionate, playful, and sociable with household members, guests, and other dogs, shaped by centuries of pack life",
      "Famously vocal and expressive, possessing a deep carrying bay and a fondness for 'singing' with varied resonant hound sounds",
      "Driven by an extraordinary nose and intense curiosity for scents on land and water, making off-leash wandering near trails or rivers a serious risk",
      "Bright yet sensitive and occasionally headstrong, responding best to patient, upbeat food-and-praise training while shutting down under harsh corrections",
      "Bold, eager swimmer that happily plunges into rivers, lakes, puddles, or mud whenever given the chance"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 5,
      withStrangers: 4,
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
        "Very high; a large, enduring aquatic and land-running scenthound needing generous daily physical and mental outlets—typically up to two hours or more of brisk walks, swimming, and scent exploration for fit adults",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Long brisk daily walks on a sturdy leash with ample time for sniffing",
        "Swimming in safe lakes, rivers, or dog-friendly pools for joint-friendly conditioning",
        "Scent-tracking events, variable-surface tracking, nosework, and obedience or agility classes",
        "Owner-engaged play and scent games in a large, tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Kept completely natural without clipping or sculpting, the rough 4 to 8 cm double coat still needs thorough brushing and combing two to three times weekly with a slicker brush and medium metal comb to prevent mats behind the ears, along the chest, belly, legs, and tail.",

      bathing:
        "Bathe occasionally as needed using a mild dog shampoo that preserves the coat's protective natural oils—bearing in mind that the oily waterproof double coat carries a natural hound odour and dries slowly after swims.",

      notes: [
        "Rinse and wipe the long beard regularly, since Otterhounds often drag it through damp grass, mud, and food bowls.",
        "Check, clean, and gently dry the long, inward-folding, heavily fringed ears weekly—and after every swim—to prevent trapped moisture and ear infections.",
        "Trim strong nails every one to two weeks and check between the webbed toes for burrs or mud clumps.",
        "Brush the teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; intelligent and eager for approval yet sensitive, scent-distracted, and occasionally stubborn—flourishing with patient, cheerful positive reinforcement using tasty treats and praise",

      tips: [
        "Use upbeat, reward-based training (food rewards paired with praise or clicker work) and avoid harsh reprimands, which discourage this sensitive hound.",
        "Teach loose-leash manners and calm greetings early before an exuberant puppy grows into an 80- to 115-pound adult.",
        "Keep the dog on a sturdy leash outside secure fencing, because a compelling scent trail easily overrides recall.",
        "Try tracking, nosework, or obedience classes to channel its curious scenting drive."
      ],

      socialization:
        "Early, positive exposure to varied people, calm dogs, children, grooming sessions, and gentle ear handling shapes its boisterous friendliness into steady everyday manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, four-season British, northern European, and temperate rural climates—its oily 4 to 8 cm double coat and webbed feet were made for cold water and wet fields",
        "Large country or suburban homes with spacious, securely fenced gardens suited to a heavy, wet, shaggy hound",
        "In hot, humid summers, shift long walks to cool morning or evening hours and offer shade, fresh water, and safe swimming"
      ],

      aloneTimeTolerance:
        "Moderate; shaped by pack companionship and warmly attached to its family, an Otterhound appreciates steady company and daily exercise, becoming bored or vocal if left alone too long."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large- or giant-breed dog food, using a controlled-calcium large-breed puppy formula during slow skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until around six months old on a controlled large-breed growth diet supporting healthy hip and elbow formation.",
      adult:
        "Two to three smaller measured meals daily to help reduce acute stomach distension and maintain lean working muscle.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint comfort."
    },

    guidelines:
      "Measure every meal carefully to keep this heavy-boned 80-to-115-pound hound lean and muscular, as extra weight aggravates hip and elbow stress. Because its deep oval chest puts it at elevated risk for life-threatening bloat (gastric dilatation-volvulus), divide daily adult rations into two or more smaller meals, slow down fast eaters, and ensure calm rest before and after eating. Keep cool water available at all times and wipe the wet beard afterward.",

    considerations: [
      "Split daily adult food into two or three smaller meals and avoid vigorous activity right before or after eating to help reduce bloat (GDV) risk.",
      "Feed puppies a controlled-calcium large-breed growth formula to support steady hip and elbow joint development.",
      "Keep food bags and kitchen counters clear—tall, nose-driven Otterhounds are determined counter-surfers.",
      "Transition between food formulas gradually over five to seven days."
    ],

    note:
      "Daily calorie needs vary markedly between an 80-pound female and a 115-pound active male; consult a veterinarian to set exact portions."
  },

  health: {
    overview:
      "For a massive 80-to-115-pound hound, the Otterhound is generally sturdy with a typical lifespan of 10 to 13 years, though its critically small global population (fewer than 800 dogs worldwide) makes careful genetic-diversity planning and targeted pre-breeding screening vital. Its best-documented peer-reviewed inherited disorder is Type I Glanzmann's Thrombasthenia (GT), an autosomal-recessive platelet bleeding condition mapped in 2001 to an exon-12 missense mutation in ITGA2B (platelet glycoprotein GPIIb, substituting histidine for aspartic acid in the third calcium-binding domain). Completely preventable through DNA testing, it is part of core North American screening and—effective 6 January 2025—required for imported Otterhounds brought into Great Britain to keep the variant out of the UK gene pool. Core joint priorities are radiographic hip dysplasia and elbow dysplasia screening, alongside active tracking of idiopathic epilepsy (seizures, monitored closely in international semen-bank and breed health records), acute deep-chested bloat (GDV), senior cancers (such as splenic tumours), outer ear infections, and rare kidney or pancreatic reports.",

    commonConditions: [
      "Type I Glanzmann's Thrombasthenia (GT, ITGA2B-related) — an established autosomal-recessive platelet-aggregation bleeding disorder (causing prolonged mucosal, gum, or surgical bleeding) mapped in 2001 to an exon-12 missense variant in ITGA2B (p.Asp398His); preventable via pre-breeding DNA screening (carriers may only be paired with clear mates, and testing is required for imported breeding stock in Great Britain effective January 2025)",
      "Hip dysplasia and elbow dysplasia — developmental joint conditions targeted by core pre-breeding radiographic evaluations in Great Britain and North America",
      "Gastric dilatation-volvulus (GDV / bloat) — acute, life-threatening stomach gas buildup and twisting requiring emergency veterinary surgery, a major clinical risk in deep-chested 80- to 115-pound Otterhounds",
      "Idiopathic epilepsy (seizures) — hereditary seizure risk tracked closely in British and North American breed health records and frozen-semen conservation banks (seizing dogs are excluded from semen banking, and unaffected relatives undergo multi-year holding periods)",
      "Critically narrow global gene pool — with fewer than 800 dogs worldwide (and only 10 to 44 annual UK puppy births recorded in recent years), prioritizing genetic diversity, international breeding exchanges, and frozen-semen banking is essential to limit inbreeding",
      "Senior cancers (including splenic tumours and leukaemia), outer ear infections (otitis externa in long, inward-folding, heavily fringed water-working ears), and isolated reports of kidney dysplasia or exocrine pancreatic insufficiency (EPI)"
    ],

    preventiveCare: [
      "Request documented pre-breeding health clearances for both parents: DNA test for Glanzmann's Thrombasthenia (ITGA2B), official hip and elbow radiographs, DNA repository banking, and open multi-generation family seizure and longevity records.",
      "Learn emergency bloat (GDV) symptoms (unproductive retching, tight swollen abdomen, restlessness, pale gums), split adult meals into smaller portions, and enforce calm rest around feeding.",
      "Inspect, clean, and dry the long inward-folding ears weekly—and thoroughly after every swim—to prevent trapped moisture and ear infections.",
      "Keep puppies lean on a controlled large-breed growth diet, protect developing joints from repetitive high-impact jumping, and schedule annual veterinary wellness checks (twice yearly in senior years, watching promptly for sudden weakness or abdominal signs)."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic evaluation for hip dysplasia",
      "Pre-breeding radiographic evaluation for elbow dysplasia",
      "Pre-breeding DNA test for Type I Glanzmann's Thrombasthenia (ITGA2B) — mandatory for imported breeding stock in Great Britain since January 2025",
      "DNA repository banking, pedigree genetic-diversity review, and multi-generation seizure-history disclosure prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the large teeth, regular scissor bite, and gums healthy.",

    earCare:
      "Inspect, clean with a veterinarian-approved cleanser, and gently dry the long, inward-folding, heavily haired pendulous ears weekly—and after every swim—to prevent ear infections.",

    skinCare:
      "Brush and comb the rough, slightly oily 4 to 8 cm double coat two to three times a week so mats do not trap river moisture against the skin, rinse muddy beards cleanly, and check for ticks after walks."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active country or rural families in large houses with spacious, securely fenced yards who enjoy outdoor walks, swimming, and shaggy boisterous company",
      "Patient, easygoing owners who do not mind drool, damp muddy beards, natural hound scent, brushing two to three times weekly, and a deep musical bay",
      "Scent-tracking, nosework, and heritage-breed enthusiasts keen to help preserve one of Britain's rarest native hounds",
      "Multi-dog homes wanting an amiable, pack-friendly large scenthound"
    ],

    notIdealFor: [
      "City apartments, small houses, or noise-sensitive neighbours unable to accommodate a huge, boisterous, baying hound",
      "Fastidious housekeepers bothered by muddy webbed paws, wet shaggy fur, slobber, and food-catching beards",
      "Sedentary owners or handlers expecting effortless off-leash recall near rivers, parks, or wildlife trails",
      "Buyers unwilling to join a patient breeder waitlist, as fewer than 800 Otterhounds exist worldwide"
    ]
  },

  funFacts: [
    "With fewer than 800 dogs estimated worldwide—and as few as 10 puppies recorded in Great Britain in 2025—the Otterhound is scarcer than many endangered wild mammals and ranks among the world's most vulnerable native dog breeds.",
    "Built for cold rivers like a natural wetsuit, the Otterhound pairs a slightly oily waterproof double coat with broad webbed paws, historically enabling it to track an otter's land scent ('drag') for up to twelve hours and swim a water trail ('wash') for five hours.",
    "One of its signature physical traits is its long, pendulous ears whose front edge rolls inward into a draped fold—matched with a deep, carrying voice that owners affectionately call 'singing.'",
    "Nineteenth-century Yorkshire breeders crossed Otterhounds with local working terriers to help create the Airedale Terrier.",
    "To protect the breed's tiny global gene pool, North American Otterhound stewards run a non-profit frozen semen reproduction bank preserving lines from health-tested, seizure-free males for future generations."
  ],

  faq: [
    {
      question: "What kind of dog is an Otterhound?",
      answer:
        "The Otterhound is an ancient, critically rare large British scenthound originally bred to hunt otters along rivers. It is immediately recognizable by its shaggy 4 to 8 cm waterproof double coat, bearded head, long inward-folding ears, webbed paws, deep musical bay, and kindly boisterous nature."
    },
    {
      question: "How big does an Otterhound get?",
      answer:
        "Adult males stand roughly 69 cm at the shoulder and weigh roughly 115 pounds, while adult females stand roughly 61 cm and weigh roughly 80 pounds."
    },
    {
      question: "What is the typical lifespan of an Otterhound?",
      answer:
        "For a large 80- to 115-pound hound, the Otterhound typically lives 10 to 13 years with lean nutrition, bloat precautions, and attentive veterinary care."
    },
    {
      question: "Why is the Otterhound so scarce today?",
      answer:
        "When otter hunting ended in England in 1978 (and Scotland three years later), most working packs disbanded and the breed nearly died out. Dedicated stewards rescued dogs from the final two pure packs, yet fewer than 800 Otterhounds exist worldwide today."
    },
    {
      question: "Can an Otterhound live in an apartment?",
      answer:
        "No. Its massive 80- to 115-pound frame, carrying baying voice, high daily exercise needs (90 to 120 minutes or more), and boisterous shaggy habits fit best in a large house with a roomy, securely fenced yard in a suburban or country setting."
    },
    {
      question: "How much grooming, shedding, and drooling does an Otterhound involve?",
      answer:
        "Expect moderate to high shedding and noticeable drool from its deep flews and water-catching beard. Although its rough 4 to 8 cm double coat is never clipped or sculpted, it needs thorough brushing and combing two to three times a week to prevent mats, occasional gentle baths, beard rinsing, regular nail trims, and thorough ear drying after swimming."
    },
    {
      question: "Are Otterhounds good with families, children, and training?",
      answer:
        "Yes—they are famously amiable, affectionate family dogs that generally get along wonderfully with other dogs, though toddlers need supervision around a bouncy 115-pound hound. Sensitive and easily distracted by scents, they learn best with patient, upbeat food-and-praise training."
    },
    {
      question: "What health concerns should Otterhound owners know about?",
      answer:
        "Primary documented concerns include DNA-testable Type I Glanzmann's Thrombasthenia (an inherited ITGA2B platelet bleeding disorder), hip and elbow dysplasia, acute deep-chested bloat (GDV), idiopathic epilepsy (seizures), critically low global genetic diversity, senior cancers (such as splenic tumours), and outer ear infections in its long folded ears."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-otterhound-official-standard",
    "fci-otterhound-nomenclature",
    "rkc-otterhound-breed-standard",
    "rkc-otterhound-breed-profile",
    "rkc-vulnerable-native-breeds",
    "akc-otterhound-official-standard",
    "akc-otterhound-breed-profile",
    "ohca-otterhound-chic-awards",
    "ohca-otterhound-reproduction-bank",
    "otterhound-club-uk-history",
    "otterhound-club-uk-health-report-2024",
    "skk-otterhound-profile",
    "pubmed-boudreaux-2001-otterhound-glanzmann",
    "wikimedia-otterhound-liver-tan-canarian",
    "wikimedia-otterhound-black-tan-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris (Domestic Dog) taxonomic record"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Domestic dog subspecies scientific name verified from NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-nomenclature",
          role: "verified",
          locator: "Official multilingual names: OTTERHOUND (EN), CHIEN A LOUTRE (FR), OTTERHUND (DE), PERRO DE NUTRIA (ES)"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Uses common breed abbreviation 'OH'"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official multilingual names and abbreviation verified directly from FCI Nomenclature No. 294 and AKC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds; Section 1.1 Large-sized hounds; Without working trial."
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Hound Group"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "AKC Hound Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "fci-otterhound-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GREAT BRITAIN."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: England"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country of origin (Great Britain) verified directly from FCI Standard No. 294 and FCI Nomenclature No. 294."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 294, FCI Nomenclature No. 294, The Royal Kennel Club, AKC, and SKK designate Great Britain as a whole (with historic packs spanning northern England and southern Scotland) without restricting official origin to a single British county."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "UTILIZATION (long day's work in water and land gallop), BRIEF HISTORICAL SUMMARY (French + English hound ancestry, drag up to 12 hours, wash swimming up to 5 hours, oily coat, webbed feet, loud baying call), GENERAL APPEARANCE, HEAD, EARS, COAT"
        },
        {
          id: "fci-otterhound-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1974-09-12"
        },
        {
          id: "otterhound-club-uk-history",
          role: "verified",
          locator: "Henry II 1100s fishpond records, 1700s/1800 classic rough-coated type, 1861 Leeds first show, Carlisle strain (J. C. Carrick), 1889 Dumfriesshire pack (Frivole x Baxter -> Boatman), 1977 hunt cessation / 1978 England ban (+3 yr Scotland), rescue from Dumfriesshire & Kendal and District packs"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "AKC recognition 1909, Airedale Terrier foundation breed, fewer than 800 Otterhounds worldwide"
        },
        {
          id: "rkc-vulnerable-native-breeds",
          role: "verified",
          locator: "UK Vulnerable Native Breed registrations: 10 in 2025 (42 in 2024, 18 in 2023, 30 in 2022)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (medieval England otter hunting, webbed feet, oily double coat, 1978 ban, rarest British breeds)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesized in original prose from FCI Standard No. 294 (2026), FCI Nomenclature No. 294, RKC, Otterhound Club UK, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTION (nose-to-stop slightly shorter than stop-to-occiput), HEAD (deep rather than wide, nicely domed skull peaking at occiput, slight moustache and beard, plenty of lip and flew, regular scissor bite), EYES (moderately deep-set, slight haw, yellow undesirable), EARS (long pendulous eye-level reaching nose with inward-rolling leading edge draped fold), NECK (slight dewlap permissible), BODY (level topline, broad back, short strong loin, deep oval ribcage), TAIL (high-set sabre to hock, never curling over back, longer underside feathering), FEET (large round well-knuckled thick-padded webbed feet), GAIT (loose shambling walk, very long-striding trot and gallop), COAT (4-8 cm dense rough harsh waterproof not wiry broken coat, evident undercoat, slight oily texture, natural untrimmed), COLOUR (all recognized hound colours; liver-and-white or white with separate black & tan patches unacceptable)"
        },
        {
          id: "rkc-otterhound-breed-standard",
          role: "verified",
          locator: "Identical country-of-origin British conformation, 4-8 cm oily waterproof broken double coat, draped ear fold, webbed feet, and colour rules"
        },
        {
          id: "akc-otterhound-official-standard",
          role: "verified",
          locator: "Corroborates slightly rectangular proportion, deep flews, natural untrimmed hunting coat, and US acceptance of all coat colours"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, inward-rolling draped ears, webbed feet, 4 to 8 cm rough oily double coat, and colour rules follow FCI Standard No. 294 (2026), RKC Standard (2025), and AKC Standard (1995)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "COLOUR: Whole-coloured grizzle, sandy, red, wheaten, blue; black and tan, blue and tan, black and cream, liver, tan and liver, tan and white; white with slight lemon, blue, or badger-pied markings."
        },
        {
          id: "rkc-otterhound-breed-standard",
          role: "verified",
          locator: "Colour: All recognized hound colours, excluding liver-and-white or white with distinctly separate black and tan patches."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 17 broad species-wide labels (including Brindle and Merle) that are not accepted breed colours."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official FCI and RKC breed standards govern accepted hound colours; broad species-wide labels from The Dog API are excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: Males approximately: 69 cm; Females approximately: 61 cm."
        },
        {
          id: "rkc-otterhound-breed-standard",
          role: "verified",
          locator: "Size: Approximate height at shoulder: dogs: 69 cms (27 ins); bitches: 61 cms (24 ins)."
        },
        {
          id: "akc-otterhound-official-standard",
          role: "cited",
          locator: "AKC Official Standard lists equivalent imperial values of approximately 27 inches (males) and 24 inches (females)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists wider ranges of 66-74 cm (males) and 58-69 cm (females) rather than the single approximate target heights published in official standards."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in first-stated published unit of centimetres (males approximately 69 cm, females approximately 61 cm) from country-of-origin FCI Standard No. 294 (2026) and The Royal Kennel Club Breed Standard (2025)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-otterhound-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Males ... weigh approximately 115 pounds. Bitches ... weigh approximately 80 pounds."
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Weight: 115 pounds (male), 80 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric lists 43-54 kg (males) and 34-45 kg (females)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Neither FCI Standard No. 294 nor The Royal Kennel Club Breed Standard publishes numerical weight bounds; preserved verbatim in published unit of pounds (males approximately 115 lb, females approximately 80 lb) from the AKC Official Standard and breed profile."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-13 years."
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 10 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-13 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across AKC breed profile, The Dog API, and The Royal Kennel Club."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Medium; Grooming More than once a week."
        },
        {
          id: "skk-otterhound-profile",
          role: "verified",
          locator: "Requires brushing 2-3 times weekly to keep dense double coat tangle-free."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "Lips: Plenty of lip and flew, but not exaggerated; NECK: Slight dewlap permissible; moustache and beard."
        },
        {
          id: "akc-otterhound-official-standard",
          role: "verified",
          locator: "Jaws are powerful with deep flews."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Generous deep flews, slight dewlap, and shaggy beard produce moderate-to-high drool."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Amiable and even tempered; signs of aggression or nervousness unacceptable; loud baying call."
        },
        {
          id: "akc-otterhound-official-standard",
          role: "verified",
          locator: "Temperament: Amiable, boisterous, and even-tempered; inquisitive and perseverant in investigating scents."
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Big, boisterous, affectionate, sensitive to harsh training, thrives on food and praise."
        },
        {
          id: "skk-otterhound-profile",
          role: "verified",
          locator: "Famous for 'singing' and vocal range; loves swimming; good-natured friendly family dog that can be stubborn at times."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Friendly, gentle, independent, energetic, amiable"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Even-tempered, amiable, boisterous, affectionate, sociable, vocal baying, scent-driven"
        },
        {
          id: "skk-otterhound-profile",
          role: "cited",
          locator: "Vocal 'singing', high exercise need, occasionally stubborn"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented pack sociability, family affection, resonant vocalization, scent-driven independence, and high endurance."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Natural untrimmed coat brushed 1-2x/week with slicker and medium comb, beard cleaning, nail trims every 1-2 weeks, securely fenced yard plus active walks/tracking/agility, sensitive positive food-and-praise training"
        },
        {
          id: "skk-otterhound-profile",
          role: "cited",
          locator: "Brush 2-3 times weekly without trimming to avoid mats; loves swimming"
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "cited",
          locator: "Oily (and often odorous) waterproof double coat, >2 hours daily exercise, large house/garden"
        }
      ],
      verifiedOn: null,
      note:
        "General large water-scenthound care combining high daily exercise, scent work, and sensitive positive training with frequent natural-coat brushing, beard hygiene, and thorough post-swim ear drying."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "skk-otterhound-profile",
          role: "verified",
          locator: "Great stamina and high exercise requirements ('stort behov av motion')."
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Needs both mental and physical exercise via long walks, tracking, obedience, and agility."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for fit adult Otterhounds"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active swimming/hiking adults readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Town or country: Country; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Large securely fenced yard recommended as a foundation alongside active walks."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "British origin, long 4-8 cm dense rough waterproof oily double coat, evident woolly undercoat, and webbed feet built for cold river work."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Pack-bred, affectionate, social hound needing active owner engagement rather than solitary backyard confinement"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Deep-chested bloat (GDV) awareness and large-breed dietary management."
        }
      ],
      verifiedOn: null,
      note:
        "General large/giant deep-chested hound veterinary nutrition guidance emphasizing controlled puppy growth, lean weight, and bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two to three smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-boudreaux-2001-otterhound-glanzmann",
          role: "verified",
          locator: "Am J Vet Res 2001 (PMID 11703027): Maps exon-12 single-nucleotide mutation in ITGA2B (platelet GPIIb, Asp398His in 3rd calcium-binding domain) causing autosomal-recessive Type I Glanzmann's thrombasthenia in Otterhounds (57 dogs studied: 13 affected, 23 carriers, 17 unaffected)."
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Good Practice (Prioritising genetic diversity, Elbow Dysplasia, Hip Dysplasia) and Best Practice (Glanzmann's thrombasthenia DNA test); mandatory GT testing for UK imported Otterhounds effective 6 January 2025."
        },
        {
          id: "ohca-otterhound-chic-awards",
          role: "verified",
          locator: "OHCA/OFA CHIC testing requirements: OFA Hip Certification, OFA Elbow Certification, Glanzmann's Thrombasthenia DNA test, and OFA DNA Bank."
        },
        {
          id: "ohca-otterhound-reproduction-bank",
          role: "verified",
          locator: "Excludes seizing and cryptorchid males from semen banking; holds semen from unaffected relatives of seizing dogs for 10 years."
        },
        {
          id: "otterhound-club-uk-health-report-2024",
          role: "verified",
          locator: "UK Breed Health Coordinator 2024 report noting seizure tracking ('Fitters' list), splenic tumours/ruptures, T-cell leukaemia, occasional kidney dysplasia, pancreatitis/EPI, and DCM monitoring."
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Highlights acute bloat (GDV) awareness and fewer than 800 hounds worldwide."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes Boudreaux & Catalfamo (2001), RKC health schemes and 2025 import rule, OHCA/OFA CHIC and Reproduction Bank protocols, Otterhound Club UK 2024 Health Report, and AKC without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-boudreaux-2001-otterhound-glanzmann",
          role: "verified",
          locator: "ITGA2B exon-12 Type I Glanzmann's thrombasthenia"
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, Glanzmann's thrombasthenia (2025 import restriction), and genetic-diversity priority"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Gastric dilatation-volvulus (GDV / bloat) and <800 global population"
        },
        {
          id: "ohca-otterhound-reproduction-bank",
          role: "verified",
          locator: "Seizures / epilepsy and cryptorchidism screening"
        },
        {
          id: "otterhound-club-uk-health-report-2024",
          role: "verified",
          locator: "Seizures, splenic tumours, leukaemia, and occasional kidney dysplasia / EPI reports"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly stratifies molecularly mapped Type I Glanzmann's thrombasthenia (ITGA2B), core screened orthopaedic/seizure/bloat concerns, small-population genetic vulnerability, and isolated UK breed health reports."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ohca-otterhound-chic-awards",
          role: "cited",
          locator: "Pre-breeding hip, elbow, Glanzmann's thrombasthenia DNA, and DNA bank clearances"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Bloat warning-sign awareness and regular grooming"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Otterhounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ohca-otterhound-chic-awards",
          role: "verified",
          locator: "CHIC requirements: OFA Hip Certification, OFA Elbow Certification, Glanzmann's Thrombasthenia DNA test, and OFA DNA Bank."
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Good Practice (Prioritising genetic diversity, BVA/KC Elbow Dysplasia, Hip Dysplasia) and Best Practice (Glanzmann's thrombasthenia DNA—mandatory for UK imports effective 6 January 2025)."
        },
        {
          id: "ohca-otterhound-reproduction-bank",
          role: "verified",
          locator: "Multi-generation seizure-history disclosure and frozen-semen diversity banking."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes OHCA/OFA CHIC and Royal Kennel Club pre-breeding screening protocols without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "cited",
          locator: "Strong jaws, large well-placed teeth with perfect regular scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard large-breed home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "cited",
          locator: "Long pendulous inward-rolling draped ears well covered and fringed with hair."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear cleaning and thorough post-swim drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "cited",
          locator: "Weather-resistant oily double coat requiring brushing more than once a week."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, beard-rinsing, and tick-inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-otterhound-breed-profile",
          role: "cited",
          locator: "Large size, >2 hours daily exercise, large house and large garden in country, vulnerable native breed, oily odorous coat"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "cited",
          locator: "Boisterous affectionate family dog, <800 worldwide, strong scenting drive requiring leash/fencing"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing amiable pack-friendly affection against massive 80-to-115-pound size, wet shaggy beards, baying voice, high exercise demands, and extreme rarity."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Fewer than 800 Otterhounds worldwide and role as foundation breed for the Airedale Terrier"
        },
        {
          id: "rkc-vulnerable-native-breeds",
          role: "verified",
          locator: "Only 10 UK puppy registrations in 2025"
        },
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "12-hour land 'drag' and 5-hour water 'wash' endurance, oily coat, webbed feet, and inward-rolling draped ears"
        },
        {
          id: "skk-otterhound-profile",
          role: "verified",
          locator: "Known for 'singing' and wide vocal range"
        },
        {
          id: "ohca-otterhound-reproduction-bank",
          role: "verified",
          locator: "Non-profit frozen semen Reproduction Bank preserving seizure-free, health-tested Otterhound genetics"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified conservation, historical, anatomical, vocal, and genetic-preservation facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-otterhound-official-standard",
          role: "verified",
          locator: "Origin (Great Britain), height (~69 cm males / ~61 cm females), 4-8 cm rough waterproof coat, inward-folding ears, webbed feet"
        },
        {
          id: "akc-otterhound-official-standard",
          role: "verified",
          locator: "Weight (~115 lb males / ~80 lb females)"
        },
        {
          id: "akc-otterhound-breed-profile",
          role: "verified",
          locator: "Lifespan (10-13 years), <800 worldwide, bloat awareness, sensitive food-and-praise training"
        },
        {
          id: "otterhound-club-uk-history",
          role: "verified",
          locator: "1978 England otter-hunting ban and rescue from Dumfriesshire & Kendal and District packs"
        },
        {
          id: "rkc-otterhound-breed-profile",
          role: "verified",
          locator: "Large house/garden, >2 hours daily exercise, hip/elbow/Glanzmann screenings"
        },
        {
          id: "pubmed-boudreaux-2001-otterhound-glanzmann",
          role: "verified",
          locator: "ITGA2B Type I Glanzmann's thrombasthenia"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 294 (2026), RKC, AKC, OHCA, Otterhound Club UK, SKK, and Boudreaux & Catalfamo (2001) without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
