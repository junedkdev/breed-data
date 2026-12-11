import type { Breed } from "../schema/breed.types";

export const leonberger: Breed = {
  slug: "leonberger",
  name: "Leonberger",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Leo",
    "Chien de Leonberg",
    "Gentle Lion"
  ],

  group: "Mountain-type Molossoids (also grouped as Working Dogs)",

  origin: {
    country: "Germany",
    region: "Leonberg (Baden-Württemberg)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Leonberger_dog_001.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Leonberger_dog_001.jpg",
      title: "Leonberger dog 001.jpg",
      description:
        "A mature Leonberger striding outdoors, displaying its big yet agile lion-yellow coat, bold black facial mask, feathered front legs, and full plumed tail.",
      creator: "t f",
      uploader: "Ltshears",
      capturedOn: "2008-09-14",
      uploadedOn: "2008-11-02",
      width: 3008,
      height: 2000,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by t f, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Leonberger_dog_001.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Leonberger_g%C5%82owa40tt.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Leonberger_g%C5%82owa40tt.jpg",
      title: "Leonberger głowa40tt.jpg",
      description:
        "A close-up portrait of a Leonberger showing its smooth rectangular head, dark black mask framing warm brown oval eyes, snug black lips, high-set fleshy drop ears, and full neck ruff.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2006-10-01",
      uploadedOn: "2006-10-04",
      width: 2628,
      height: 2040,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Leonberger_g%C5%82owa40tt.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A grand, lion-maned giant German mountain dog from Leonberg, Baden-Württemberg, pairing webbed swimming paws, water-rescue strength, and clear masculine-feminine grace with a calm, patient, child-loving family nature.",

    description:
      "Affectionately nicknamed the 'Leo,' the Leonberger is a massive, powerfully muscled yet surprisingly agile working giant immediately recognized by its warm lion-yellow, golden, reddish-brown, or sandy double coat and striking black facial mask. Slightly longer than tall in a balanced 9:10 height-to-length frame, the breed shows clear differences between the sexes: mature males display commanding substance and a full lion-like mane framing the neck and chest, while females remain distinctly lighter and unmistakably feminine. Its long, rectangular, wrinkle-free head pairs equal skull and muzzle lengths with a gently arched bridge, snug dry black lips without heavy flews, a strong dewlap-free neck, kind medium-to-dark brown oval eyes with tight rims, and fleshy high-set drop ears resting close to the cheeks. Built for smooth, ground-covering movement on land and buoyant swimming through webbed feet and a water-resistant double coat, the Leonberger is treasured above all as a steady, self-assured, deeply affectionate family dog—gentle with children, friendly yet discerning with guests, and capable in water rescue, carting, therapy, and obedience.",

    history:
      "Developed in the late 1830s and early 1840s in Leonberg near Stuttgart (modern Baden-Württemberg, Germany), the Leonberger began as the project of town councillor and entrepreneur Heinrich Essig. Wanting an impressive companion resembling the lion on Leonberg's town crest, Essig crossed a black-and-white Landseer-type Newfoundland female with a 'Barry' mountain dog from the Great St. Bernard hospice, later adding Pyrenean Mountain Dog lines. The first litters officially called 'Leonbergers' arrived in 1846. Early dogs were often predominantly white and were promoted widely across Europe as prestigious companions for royalty and public figures; after Essig's death, breeders focused on the modern tawny, black-masked, lion-maned look while late-19th-century Baden-Württemberg farmers valued the breed for guarding and cart-pulling. Both World Wars nearly wiped out German stock, leaving only a small number of survivors from which dedicated post-war breeders rebuilt the breed. Full international recognition came in February 1955, followed by full working-breed recognition in the United States in January 2010. Today, the Leonberger is prized worldwide as a gentle giant companion, therapy partner, and water-rescue and drafting athlete.",

    originalPurpose:
      "Acting as a grand household and estate companion alongside all-purpose German farm guarding, draught carting, and water-rescue work.",

    currentRoles: [
      "Gentle, deeply devoted family companion",
      "Water-rescue and swimming working dog",
      "Carting, agility, obedience, and tracking competitor",
      "Therapy dog and composed household watchdog"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "cm",
      male: {
        min: 72,
        max: 80
      },
      female: {
        min: 65,
        max: 75
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 110,
        max: 170
      },
      female: {
        min: 90,
        max: 140
      }
    },

    lifespanYears: {
      min: 8,
      max: 10
    },

    coatType:
      "Medium-soft to coarse, abundant, long, close-lying water-resistant double coat that hangs straight (slight wave allowed) without parting down the spine and without hiding body outline over its dense, soft undercoat. Adult males grow a full lion-like mane across the neck and chest, complemented by feathered front legs, lush hindquarter breeches, shorter hair on the face and front limbs, and a richly plumed tail. Kept completely natural without sculpting or clipping.",

    coatLength: "Long",

    coatColors: [
      "Lion yellow, golden, red, and reddish brown, always with a black facial mask",
      "Sandy (pale yellow or cream) and all intermediate blends, always with a black facial mask",
      "Black outer-coat hair tips are allowed so long as black never becomes the main ground colour; a small white chest patch or stripe and white hairs on the toes are tolerated (solid black, black-and-tan, brown with a brown nose, white, silver, or absence of mask are excluded)"
    ],

    sheddingLevel:
      "High; sheds steadily all year and blows its thick, soft undercoat heavily twice a year",

    droolingLevel:
      "Low; unlike looser-lipped alpine giants, tight, dry black lips with closed corners and a clean dewlap-free neck keep drooling surprisingly light",

    distinctiveFeatures: [
      "Clearly dimorphic, muscular yet graceful giant frame pairing powerful males (crowned with a lion-like neck and chest mane) with unmistakably feminine females",
      "Adult shoulder height of 72 to 80 cm for males (recommended average 76 cm) and 65 to 75 cm for females (recommended average 70 cm)",
      "Typical adult weight of 110 to 170 pounds for males and 90 to 140 pounds for females",
      "Balanced 9:10 height-to-length ratio with chest depth nearly 50 percent of shoulder height reaching at least to the elbows, firm level back, broad oval ribs, and modest tuck-up",
      "Long, deeper-than-broad rectangular wrinkle-free head with a 1:1 skull-to-muzzle ratio, moderate stop, gently arched nasal bridge, and full black mask extending over the eyes",
      "Always-black nose, snug dry black lips with closed corners, clean dewlap-free neck, and strong jaws meeting in a complete 42-tooth scissor bite (pincer bite allowed; missing M3 tolerated)",
      "Medium oval light-to-dark brown eyes with close-fitting rims showing no loose inner lid and a calm, kindly gaze",
      "High-set, fleshy, medium-sized triangular drop ears hanging flat beside the cheeks",
      "Lushly feathered tail reaching at least to the hock—hanging straight at rest and lifted in a gentle curve never above the topline when moving",
      "Compact, rounded, well-arched webbed cat feet with black pads driving an elastic, ground-covering, single-tracking stride"
    ]
  },

  temperament: {
    traits: [
      "Calm, gentle, self-assured, and remarkably even-tempered indoors—valued first and foremost as a loyal family companion",
      "Notably warm, patient, and tolerant with children (though its sheer bulk can easily topple toddlers by accident)",
      "Neither timid nor aggressive; steady, playful, confident, and unbothered by everyday noise",
      "Bright, alert, and eager to cooperate with sound judgment, serving as a reassuring, discerning watchdog",
      "Deeply people-oriented and happiest included in daily household life rather than left outside alone",
      "Generally amiable with other dogs when properly socialized, while puppies and teenagers can be notably exuberant",
      "Instinctive swimmer eager for lakes, rivers, and water-rescue activities"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 4,
      barking: 2,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; relaxed and settled indoors, mature Leonbergers still need energetic daily outdoor walks, swimming, or working tasks—while fast-growing puppies need carefully limited low-impact play to protect giant joints",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk daily walks, trail hikes, or steady cool-weather jogging once fully mature",
        "Swimming and organized water-rescue practice (outstanding joint-friendly exercise)",
        "Carting, agility, obedience, rally, and tracking work",
        "Supervised play inside a large, tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Line-brush and comb down to the skin several times each week—and daily during spring and autumn undercoat blows—using a long-pin brush, slicker brush, undercoat rake, and metal comb, paying close attention behind the ears, mane, armpits, belly, and breeches to stop dense mats from forming.",

      bathing:
        "Bathe every six to eight weeks (or after muddy swims) using a mild dog shampoo; comb out all tangles before bathing and dry thoroughly down to the skin to prevent damp hot spots.",

      notes: [
        "Never shave or clip the water-resistant double coat short; leave the coat natural, tidying only stray hairs around the webbed paws and sanitary areas.",
        "Check and dry the fleshy, close-hanging drop ears weekly—and after every swim—to prevent moisture-driven ear infections.",
        "Trim strong nails every two weeks so the rounded feet stay compact under giant body weight.",
        "Brush teeth several times a week using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, sensitive, and eager to please with upbeat positive training—though early leash manners are vital because lively adolescents quickly outweigh their owners",

      tips: [
        "Join group puppy socialization and obedience classes early so your Leonberger learns loose-leash walking, polite four-paws-on-the-floor greetings, and steady focus well before reaching 90 to 170 pounds.",
        "Use warm, calm reward-based training with praise and measured treats; harsh corrections quickly undermine confidence in this sensitive giant.",
        "Channel its intelligence into purposeful jobs like carting, water rescue, rally, or therapy visits.",
        "Introduce puppies early to grooming routines, high-velocity dryers, paw handling, ear checks, and vehicle ramps."
      ],

      socialization:
        "Broad, upbeat early exposure to varied people, friendly dogs, children, indoor flooring, and busy settings supports its confident, noise-steady, sociable nature."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and cool temperate regions where its thick water-resistant double coat thrives outside",
        "Four-season areas with reliable air-conditioned indoor space during summer",
        "Hot, humid climates carry a real overheating risk; limit exercise to cool dawn or evening hours, keep cool indoor air conditioning available, and offer cold fresh water continuously"
      ],

      aloneTimeTolerance:
        "Low; bred primarily as a devoted family companion, a Leonberger thrives on daily human company and grows lonely or restless if left outside or alone through long workdays."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality giant-breed dog food, using a controlled-calcium, moderate-calorie giant-breed growth formula throughout puppyhood.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day during rapid growth on a controlled giant-breed puppy diet to encourage slow, steady, lean bone development.",
      adult:
        "Two measured meals a day to sustain condition and avoid heavy single-meal stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for slower giant-breed metabolism, heart support, and joint comfort."
    },

    guidelines:
      "Measure every meal accurately and check weekly beneath the thick coat that ribs remain easily felt without extra fat. Keeping a Leonberger lean is one of the best protections against hip dysplasia, elbow arthritis, and joint strain across a 90- to 170-pound frame. Split adult rations into two smaller meals, enforce calm rest for an hour before and after eating, and supply cool fresh water continuously.",

    considerations: [
      "Because deep-chested giants face a serious risk of gastric dilatation-volvulus (GDV / bloat), divide daily adult food into two meals, avoid vigorous activity around meals, and discuss preventive gastropexy with a veterinarian.",
      "Feed growing puppies a balanced giant-breed growth diet with controlled calcium and calories—never add unprescribed calcium supplements.",
      "Avoid high-impact jumping, forced jogging, and frequent steep stairs until giant growth plates close around 18 to 24 months.",
      "Switch foods gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Giant-breed puppy nutrition and adult joint- and bloat-safe feeding routines should always be planned with a veterinarian."
  },

  health: {
    overview:
      "The Leonberger is a deeply cherished giant breed with a relatively brief life expectancy—commonly cited as 8 to 10 years in breed guides, while peer-reviewed demographic studies report median lifespans around 7 to 8 years, heavily influenced by giant-breed cancers (such as osteosarcoma and hemangiosarcoma) and heart disease. Because 20th-century wartime population bottlenecks narrowed genetic diversity, veterinary geneticists have identified four DNA-screenable inherited neurological conditions in the breed: three forms of Leonberger polyneuropathy / laryngeal paralysis (LPN1 via ARHGEF10, LPN2 via GJA9, and LPPN3 via CNTNAP1) and juvenile-onset Leukoencephalomyelopathy (LEMP via NAPEPLD). Responsible breeding programs pair all four neurological DNA tests with pre-breeding hip and elbow X-rays, specialist eye exams (including gonioscopy where advised), thyroid panels, and veterinary cardiac clearances.",

    commonConditions: [
      "Inherited Leonberger Polyneuropathy and Laryngeal Paralysis (LPN1, LPN2, and LPPN3) — progressive peripheral-nerve degeneration causing exercise intolerance, noisy breathing or voice changes from laryngeal paralysis, hind-leg weakness, and high-stepping gait; mapped to a 10-bp deletion in ARHGEF10 (LPN1, juvenile onset), an autosomal incomplete-dominant frameshift variant in GJA9 (LPN2, c.1107_1108delAG), and an autosomal-recessive missense variant in CNTNAP1 (LPPN3, c.2810G>A), all detectable via DNA testing",
      "Leukoencephalomyelopathy (LEMP, NAPEPLD-related) — a severe juvenile-onset autosomal-recessive white-matter neurodegenerative disease (usually starting between 1 and 4 years of age) causing progressive loss of coordination, linked in Leonbergers to a missense variant in NAPEPLD (c.538G>C; p.A180P) and preventable through pre-breeding DNA testing",
      "Cancers (including osteosarcoma and hemangiosarcoma) — leading giant-breed causes of premature death reported in demographic mortality studies (cancer accounting for over 40% of recorded deaths in UK pedigree cohorts)",
      "Hip dysplasia and elbow dysplasia — developmental joint malformation leading to painful arthritis in heavy giants; tracked via pre-breeding radiographic evaluations",
      "Gastric dilatation-volvulus (GDV / bloat) — acute, life-threatening stomach gas buildup and twisting needing immediate emergency surgery in deep-chested giants",
      "Dilated Cardiomyopathy (DCM), hypothyroidism, and Addison's disease — heart-muscle weakening and autoimmune endocrine conditions monitored through veterinary cardiac and thyroid checks",
      "Hereditary eye disorders (such as cataracts, entropion/ectropion, and pectinate ligament abnormality) and moisture-linked ear or skin infections — managed through periodic specialist eye exams, thorough post-swim drying, and weekly ear care"
    ],

    preventiveCare: [
      "Request documented pre-breeding clearances on both parents: hip and elbow X-rays, specialist veterinary ophthalmologist eye exam, thyroid panel, cardiac check, and DNA tests for LPN1 (ARHGEF10), LPN2 (GJA9), LPPN3 (CNTNAP1), and LEMP (NAPEPLD).",
      "Safeguard developing giant joints during the first 18 to 24 months by avoiding forced running, high jumping, and repeated stairs while keeping the dog strictly lean.",
      "Split daily adult food into two meals, enforce calm rest after eating, learn emergency bloat symptoms (unproductive retching, swollen tight belly, restlessness), and ask your veterinarian about preventive gastropexy.",
      "Dry the thick double coat and fleshy drop ears completely after every swim to prevent ear infections and moist hot spots, and guard carefully against overheating in warm weather.",
      "Schedule yearly veterinary wellness visits (every six months from age 6 onward) to spot early lameness, breathing changes, or heart murmurs."
    ],

    recommendedScreenings: [
      "DNA test for Leonberger Polyneuropathy Type 1 (LPN1 / ARHGEF10)",
      "DNA test for Leonberger Polyneuropathy Type 2 (LPN2 / GJA9)",
      "DNA test for Laryngeal Paralysis and Polyneuropathy Type 3 (LPPN3 / CNTNAP1)",
      "DNA test for Leukoencephalomyelopathy (LEMP / NAPEPLD)",
      "Pre-breeding radiographic hip dysplasia evaluation and radiographic elbow dysplasia evaluation",
      "Specialist veterinary ophthalmologist eye examination (including gonioscopy where regionally advised), plus thyroid panel and cardiac evaluation"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the complete 42-tooth scissor or level bite and gums healthy.",

    earCare:
      "Check and thoroughly dry the high-set, fleshy, close-hanging drop ears every week—and after every swim—to remove moisture, wax, or debris and prevent ear infections.",

    skinCare:
      "Dry the lush double coat completely to the skin after baths or swims and inspect beneath the thick mane and breeches during regular line-brushing for mats, ticks, or moist dermatitis ('hot spots')."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families in spacious homes with large, tall, securely fenced yards wanting a calm, patient, child-friendly gentle giant",
      "Owners in cool or temperate areas who enjoy daily walks, hiking, swimming, water rescue, or carting",
      "Dedicated handlers ready to spend substantial weekly time brushing a thick double coat, attend early group obedience classes, and budget for giant-breed care",
      "Households seeking a friendly, steady giant with noticeably less drool than heavier-flewed alpine mastiffs"
    ],

    notIdealFor: [
      "Apartment dwellers, small-lot homes, or households without space and vehicle capacity for a 90- to 170-pound giant",
      "Very tidy housekeepers unwilling to live with heavy year-round shedding and dramatic twice-yearly undercoat blows",
      "Hot, humid outdoor lifestyles without dependable air-conditioned indoor refuge",
      "Owners who leave a family-centered companion alone all day or are unprepared for a shorter giant-breed lifespan and thorough genetic screening research"
    ]
  },

  funFacts: [
    "Town councillor Heinrich Essig developed the Leonberger in the 1840s to echo the lion on the coat of arms of Leonberg, Germany—and promoted the first litters (born in 1846) so effectively that European royalty and notable figures soon prized them as status companions.",
    "Although its warm tawny, black-masked, lion-maned coat is iconic today, Essig's earliest Leonbergers were mostly white—the modern golden-red look with a mandatory black mask was established only after his death in 1899.",
    "Unlike looser-lipped giant mountain dogs, the Leonberger has snug, dry black lips and a dewlap-free neck—delivering the presence of a giant alpine lion with surprisingly light drooling.",
    "Webbed feet and a buoyant, water-resistant double coat make Leonbergers gifted natural swimmers actively trained for coastal water-rescue work across Europe and North America.",
    "Between 2014 and 2020, international veterinary genetics teams mapped four separate causal gene variants in Leonbergers—ARHGEF10 (LPN1), GJA9 (LPN2), NAPEPLD (LEMP), and CNTNAP1 (LPPN3)—making safer breeding possible through simple DNA tests."
  ],

  faq: [
    {
      question: "What is a Leonberger?",
      answer:
        "The Leonberger ('Leo') is a giant, lion-maned German mountain dog created in Leonberg in 1846 to resemble the town's heraldic lion, celebrated for its rich tawny coat, black facial mask, webbed swimming feet, and remarkably gentle family temperament."
    },
    {
      question: "How tall and heavy is a Leonberger?",
      answer:
        "Adult males measure 72 to 80 cm at the shoulder (averaging 76 cm) and typically weigh 110 to 170 pounds, while adult females measure 65 to 75 cm (averaging 70 cm) and typically weigh 90 to 140 pounds."
    },
    {
      question: "How long does a Leonberger live?",
      answer:
        "Like most giant breeds, the Leonberger has a relatively short life expectancy—commonly listed as 8 to 10 years in breed guides, while large veterinary demographic studies report median lifespans around 7 to 8 years."
    },
    {
      question: "Do Leonbergers shed and drool a lot?",
      answer:
        "They shed heavily—steadily all year and dramatically twice a year when blowing their thick undercoat—requiring thorough line-brushing several times a week (and daily during moults). Thanks to snug dry lips and no dewlap, however, they drool far less than heavier-flewed giants like St. Bernards or Newfoundlands."
    },
    {
      question: "Can a Leonberger live in an apartment?",
      answer:
        "No. Their huge 90- to 170-pound size, lively puppy phase, need to limit constant staircases during giant growth, and daily exercise demands make a spacious house with a large, strongly fenced yard essential."
    },
    {
      question: "Are Leonbergers good family dogs and easy to train?",
      answer:
        "Yes. Bred above all as family companions, they are notably gentle, patient, playful, and warm with children (always supervised so toddlers are not accidentally knocked down). They are bright and eager to please with positive group obedience classes started early before they reach giant adult strength."
    },
    {
      question: "What coat colours do Leonbergers come in?",
      answer:
        "Accepted shades are lion yellow, golden, red, reddish brown, and sandy (pale yellow or cream) in any intermediate mix—always paired with a mandatory black facial mask (black hair tips and small white chest or toe hairs are tolerated)."
    },
    {
      question: "What are the main health concerns for a Leonberger?",
      answer:
        "Major breed-associated health priorities include four DNA-screenable inherited neurological conditions—Leonberger Polyneuropathy types LPN1 (ARHGEF10), LPN2 (GJA9), and LPPN3 (CNTNAP1), plus Leukoencephalomyelopathy (LEMP / NAPEPLD)—alongside hip and elbow dysplasia, giant-breed cancers (osteosarcoma and hemangiosarcoma), acute bloat (GDV), Dilated Cardiomyopathy, hypothyroidism, and hereditary eye conditions."
    }
  ],

  references: [
    "fci-leonberger-official-standard",
    "fci-leonberger-nomenclature",
    "akc-leonberger-official-standard",
    "akc-leonberger-breed-profile",
    "rkc-leonberger-breed-standard",
    "rkc-leonberger-breed-profile",
    "lca-leonberger-health-glossary",
    "lca-leonberger-find-a-leo",
    "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
    "pmc-becker-2017-leonberger-gja9-lpn2",
    "pmc-minor-2018-leonberger-napepld-lemp",
    "pmc-letko-2020-st-bernard-cntnap1-lppn3",
    "pmc-letko-2020-leonberger-genomic-diversity",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-leonberger-dog-001-tf",
    "wikimedia-leonberger-glowa40tt-pleple2000"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic classification (Canis lupus familiaris / Canis familiaris)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified standard domestic-dog scientific name via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Uses common short name 'Leo' and pronunciation 'Lee-uhn-berger'"
        },
        {
          id: "fci-leonberger-nomenclature",
          role: "verified",
          locator: "Official breed name: LEONBERGER"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: Leo"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Leo verified via AKC, LCA, and The Dog API; Chien de Leonberg and Gentle Lion are widely used French and English nicknames."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "CLASSIFICATION F.C.I.: Group 2 Pinscher and Schnauzer, Molossoid breeds, Swiss Mountain and Cattle Dogs. Section 2.2 Molossoid breeds, Mountain type. Without working trial."
        },
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "AKC Working Group official standard"
        },
        {
          id: "rkc-leonberger-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Working Group breed standard"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification formulated without prohibited registry or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany; BRIEF HISTORICAL SUMMARY: Leonberg near Stuttgart, Baden-Württemberg"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (Germany) and region (Leonberg, Baden-Württemberg) verified directly from FCI Standard No. 145."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (late 1830s/early 1840s Heinrich Essig cross of black-and-white Newfoundland bitch, Grand St. Bernard 'Barry' male, and Pyrenean Mountain Dog; first Leonbergers born 1846; town lion heraldry; Baden-Württemberg farm watch/draft dog; World War bottlenecks), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (9:10)"
        },
        {
          id: "fci-leonberger-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1955-02-17"
        },
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "Strong sexual dimorphism, lion-like male mane, untrimmed natural coat, gentle family companion temperament"
        },
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "2010 AKC Working Group recognition, drafting/agility/therapy versatility"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 145, FCI Nomenclature No. 145, AKC Standard, and AKC profile."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (9:10 height:length, chest ~50% height, 1:1 muzzle:skull), HEAD (wrinkle-free, slightly arched nasal bridge, close-fitting black lips, 42-tooth scissor bite / pincer accepted), EYES (close-fitting lids, no conjunctiva), EARS (high-set fleshy drop), NECK (no dewlap), BODY, LIMBS, FEET, GAIT, COAT (medium-soft to coarse, never parted, male mane), COLOUR (lion yellow/red/red-brown/sandy with mandatory black mask; small white chest/toe hairs tolerated), SIZE"
        },
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "Sexual dimorphism, untrimmed natural presentation (no sculpting), cat feet, chest white patch <=5 in limit, single-tracking convergence at speed"
        },
        {
          id: "rkc-leonberger-breed-standard",
          role: "verified",
          locator: "Confirming all conformation details, 9:10 ratio, tight dry lips, and dewlap-free neck"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All proportions, wrinkle-free head, tight dry black lips, dewlap-free neck, mandatory black mask, natural untrimmed coat, and colour exclusions follow FCI Standard No. 145, AKC Official Standard, and 2025 RKC Standard. The Dog API's generic 17-colour species list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: Dogs 72 to 80 cm (recommended average 76 cm). Bitches 65 to 75 cm (recommended average 70 cm)."
        },
        {
          id: "rkc-leonberger-breed-standard",
          role: "verified",
          locator: "Size: Height at withers: dogs 72-80cms; bitches 65-75cms."
        },
        {
          id: "akc-leonberger-official-standard",
          role: "cited",
          locator: "Separately publishes height in inches: males 28 to 31.5 inches (30 in preferred), females 25.5 to 29.5 inches (27.5 in preferred)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 71–80 cm (male), 65–75 cm (female)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of centimetres (72 to 80 cm males, 65 to 75 cm females) from country-of-origin FCI Standard No. 145 and RKC Standard. AKC publishes 28–31.5 in / 25.5–29.5 in and The Dog API lists 71–80 cm / 65–75 cm."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Weight: 110-170 pounds (male), 90-140 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 50–77 kg (male), 41–64 kg (female)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 145 and RKC do not publish numerical weight bounds; stored verbatim in published unit of pounds (110 to 170 lb males, 90 to 140 lb females) from the AKC breed profile. The Dog API lists 50 to 77 kg (males) and 41 to 64 kg (females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "lca-leonberger-find-a-leo",
          role: "verified",
          locator: "Leonbergers average lifespan is 8 to 10 years."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Under 10 years."
        },
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "AKC profile lists Life Expectancy: 7 years (single figure)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 7–9 years."
        },
        {
          id: "pmc-letko-2020-leonberger-genomic-diversity",
          role: "cited",
          locator: "Peer-reviewed longevity data reporting mean male lifespan 7.9 years (females higher)."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Stored verbatim as 8 to 10 years from the Leonberger Club of America, with peer-reviewed median lifespans (~7–8 years), The Dog API (7–9 years), and AKC's 7-year figure transparently explained in health and FAQ text."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Grooming: Leonbergers shed a lot—and twice a year, they shed even more."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "Lips: Close fitting, black, corners of lips closed; NECK: without throatiness or dewlap."
        },
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "Lips: Tight, corners closed and dry, outer lips black in color."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight, dry, closed-corner lips and a dewlap-free neck keep drooling noticeably lower than heavier-flewed alpine giants."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Marked friendliness towards children, neither shy nor aggressive, agreeable, obedient and fearless in all situations, insensitive to noise."
        },
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "Temperament: Gentle character and even temperament of utmost importance; confident, steady, playful, willing to please, good capacity for learning."
        },
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Friendly yet discriminating watchdog; exuberant puppies/adolescents; calm subdued adults; strong therapy-dog potential."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Gentle, calm, loyal, friendly, intelligent, confident"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "Gentle serene family affection, high child friendliness, good dog/stranger sociability, willing trainability, moderate adult energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family devotion, steady confidence, low nuisance barking, and moderate-to-high working energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "Frequent brushing with metal comb, undercoat rake, pin and slicker brush; biweekly nail trims; daily vigorous adult exercise; drafting/agility; group obedience classes"
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "cited",
          locator: "Large house requirement, shedding, and active exercise needs"
        }
      ],
      verifiedOn: null,
      note:
        "General giant mountain-dog care combining daily adult exercise and puppy joint protection with intensive double-coat line-brushing and early group obedience."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Exercise: Adult Leonbergers are calm indoors yet need vigorous daily exercise—hiking, jogging, cycling, drafting, or agility—and a large securely fenced yard."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Breed characteristics: High outdoor exercise capacity (up to/over 2 hours daily for fit adults)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "Daily vigorous adult exercise paired with puppy joint moderation"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) for fully mature adults; growing giant puppies require strictly moderated low-impact exercise."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Exercise: If you live in a city apartment or a house on a small suburban lot, this may not be the breed for you."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "A large yard with a tall, strong fence is the ideal place for a Leo to run around."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Town or country: Country."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-leonberger-official-standard",
          role: "verified",
          locator: "Water-resistant double coat with soft, dense undercoat (lighter in summer/warmer climates); German mountain-dog heritage."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Dense double coat excels in cool/cold climates and requires air-conditioned indoor refuge in hot, humid weather."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "Developed first and foremost as companions relishing the company of the whole family"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "General giant-breed veterinary nutrition guidance emphasizing slow controlled puppy growth, lean adult body condition, and bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard giant-breed life-stage feeding schedule dividing adult rations into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "PLOS Genetics 2014 (PMID 25275565): ARHGEF10 10-bp deletion causing juvenile-onset Leonberger Polyneuropathy Type 1 (LPN1)."
        },
        {
          id: "pmc-becker-2017-leonberger-gja9-lpn2",
          role: "verified",
          locator: "BMC Genomics 2017 (PMC5574090, PMID 28841859): GJA9 frameshift variant (c.1107_1108delAG) causing autosomal incomplete-dominant Leonberger Polyneuropathy Type 2 (LPN2)."
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "Genes 2020 (PMC7761076, PMID 33261176): CNTNAP1 missense variant (c.2810G>A) causing autosomal-recessive LPPN3 in Leonbergers and Saint Bernards."
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "Sci Rep 2018 (PMC5895582, PMID 29643404): NAPEPLD missense variant (c.538G>C; p.A180P) causing autosomal-recessive juvenile Leukoencephalomyelopathy (LEMP, onset ages 1–4) in Leonbergers."
        },
        {
          id: "pmc-letko-2020-leonberger-genomic-diversity",
          role: "verified",
          locator: "PMC7557023 (2020): Genomic diversity, wartime bottleneck history, and longevity in Leonbergers."
        },
        {
          id: "lca-leonberger-health-glossary",
          role: "verified",
          locator: "LCA/CHIC required pre-breeding screenings: hips, elbows, eyes, thyroid, LPN1, LPN2, and LEMP, plus recommended cardiac."
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Good Practice tests (Elbows, Eyes with gonioscopy for PLA, Hips) and Best Practice DNA tests (LPPN3, LPN1, LPN2, LEMP)."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes four molecularly mapped neurological DNA disorders, population-longevity research, and LCA/RKC screening schemes without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "LPN1 (ARHGEF10 10-bp deletion)"
        },
        {
          id: "pmc-becker-2017-leonberger-gja9-lpn2",
          role: "verified",
          locator: "LPN2 (GJA9 c.1107_1108delAG frameshift)"
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "LPPN3 (CNTNAP1 c.2810G>A missense)"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "LEMP (NAPEPLD c.538G>C; p.A180P, onset ages 1–4)"
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, hereditary eye disease (including gonioscopy for PLA), and Breed Watch Category 2"
        },
        {
          id: "lca-leonberger-health-glossary",
          role: "verified",
          locator: "Hips, elbows, eyes, thyroid, cardiac, LPN1, LPN2, LEMP"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Explicitly stratifies the four molecularly mapped neurological conditions (LPN1, LPN2, LPPN3, LEMP) and CHIC/RKC-screened orthopaedic/ocular/thyroid/cardiac conditions from giant-breed cancer, bloat, and moisture-linked ear/skin precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "lca-leonberger-health-glossary",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, thyroid, cardiac, and neurological DNA clearances"
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "cited",
          locator: "Good Practice and Best Practice pre-breeding tests"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Leonbergers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "Good Practice tests (BVA/KC Elbows, BVA/KC/ISDS Eye Scheme with gonioscopy for PLA, BVA/KC Hips) and Best Practice DNA tests (LPPN3, LPN1, LPN2, LEMP)."
        },
        {
          id: "lca-leonberger-health-glossary",
          role: "verified",
          locator: "LCA/CHIC required tests (OFA/PennHIP hips, OFA elbows, OFA/CERF eye exam, OFA thyroid, LPN1, LPN2, LEMP) and recommended OFA cardiac evaluation."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes Royal Kennel Club and LCA/OFA CHIC health screening panels without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Strong jaws with perfect, regular and complete scissor bite (42 sound teeth; missing M3 tolerated; pincer bite accepted)."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "cited",
          locator: "EARS: Set on high and not far back, pendant, of medium size, hanging close to the head, fleshy."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol for swimming dogs."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "cited",
          locator: "Medium-soft to coarse, profusely long, close-fitting coat with thick undercoat."
        }
      ],
      verifiedOn: null,
      note: "General skin drying, mat-prevention, and hot-spot prevention guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-leonberger-breed-profile",
          role: "cited",
          locator: "Unsuited to city apartments or small lots; needs frequent brushing, large fenced yard, early obedience, and constant family companionship"
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "cited",
          locator: "Large house, country environment, high exercise capacity, shedding"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene child-friendly affection and modest drool against colossal size, heavy shedding, intensive brushing, heat sensitivity, and short giant-breed lifespan."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "Heinrich Essig 1846 creation resembling Leonberg's heraldic lion; earliest dogs predominantly white; tight dry black lips and dewlap-free neck"
        },
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "2014 discovery of ARHGEF10 (LPN1)"
        },
        {
          id: "pmc-becker-2017-leonberger-gja9-lpn2",
          role: "verified",
          locator: "2017 discovery of GJA9 (LPN2)"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "2018 discovery of NAPEPLD (LEMP)"
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "2020 discovery of CNTNAP1 (LPPN3)"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical, anatomical, water-work, and veterinary-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-leonberger-official-standard",
          role: "verified",
          locator: "Origin (Leonberg, Germany, 1846), height (72-80 cm males / 65-75 cm females), colours with mandatory black mask, tight dry lips"
        },
        {
          id: "akc-leonberger-breed-profile",
          role: "verified",
          locator: "Weight (110-170 lb males / 90-140 lb females), heavy shedding, apartment unsuitability, family friendliness, group obedience"
        },
        {
          id: "lca-leonberger-find-a-leo",
          role: "verified",
          locator: "Average lifespan 8 to 10 years"
        },
        {
          id: "pmc-becker-2017-leonberger-gja9-lpn2",
          role: "verified",
          locator: "LPN2 (GJA9) polyneuropathy"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "LEMP (NAPEPLD) leukoencephalomyelopathy"
        },
        {
          id: "rkc-leonberger-breed-profile",
          role: "verified",
          locator: "LPN1, LPN2, LPPN3, LEMP, hips, elbows, and eye screenings"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 145, AKC, RKC, LCA, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
