import type { Breed } from "../schema/breed.types";

export const irish_wolfhound: Breed = {
  slug: "irish-wolfhound",
  name: "Irish Wolfhound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Cú Faoil",
    "Irish Wolf Dog",
    "Wolfhound",
    "Lévrier Irlandais",
    "Irischer Wolfshund"
  ],

  group: "Sighthounds",

  origin: {
    country: "Ireland",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Irish_Wolfhound_brindle_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Irish_Wolfhound_brindle_1.jpg",
      title: "Irish Wolfhound brindle 1.jpg",
      description:
        "A mature brindle male Irish Wolfhound standing outdoors, displaying its towering sighthound outline, harsh rough coat, arched loin, and remarkably deep chest.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 1907,
      height: 1432,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Irish_Wolfhound_brindle_1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Irish_Wolfhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Irish_Wolfhound.jpg",
      title: "Irish Wolfhound.jpg",
      description:
        "An Irish Wolfhound outdoors, showing its long proud head, wiry eyebrows and jaw beard, dark oval eyes, and small folded rose ears.",
      creator: "D.Schoen",
      uploader: "Connection reset by peer",
      capturedOn: "2007-09-02",
      uploadedOn: "2007-12-28",
      width: 1410,
      height: 1910,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by D.Schoen, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Irish_Wolfhound.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "The tallest of all sighthounds and a towering yet deeply serene Irish giant, blending rough-coated athletic grace and historic wolf-coursing strength with a famously gentle, quiet, and dignified home nature.",

    description:
      "Built on the sleek, sweeping lines of a Greyhound scaled to colossal proportions, the Irish Wolfhound pairs immense height and powerful muscle with agile, ground-covering speed rather than ponderous mastiff bulk. Its long, level head sits high on a strong, arched, dewlap-free neck, accented by dark oval eyes beneath wiry brows, a rough underjaw beard, black nose and lips, and small velvet rose ears folded neatly back. A remarkably deep chest, broad breast, long back, arched muscular loins, and tucked belly transition into heavily boned straight forelegs and driving hindquarters. Dressed in a harsh, weatherproof coat in grey, brindle, red, black, fawn, wheaten, or pure white, the Irish Wolfhound contrasts sharply with its formidable outline once indoors: calm, warm, quiet, and devoted to its people, it epitomizes the gentle giant—even though its keen sighthound urge to chase distant motion outdoors remains alive.",

    history:
      "Few dog breeds trace a recorded history as deep as the Irish Wolfhound. Bred by Celtic peoples in Ireland to course wolves, wild boar, and deer—and woven into the legends of Ireland's early kings—giant Irish hounds entered written history in 391 AD when Roman consul Quintus Aurelius Symmachus described Rome's amazement upon receiving seven Irish hounds as a gift. Treasured as royal diplomatic presents across medieval Europe, their numbers dwindled dramatically after wolves disappeared from Ireland by the late 1700s, worsened by the Irish famine of the 1840s. By the 1860s the ancient breed stood near extinction. Starting in 1862, Scottish army officer Captain George Augustus Graham spent decades restoring the breed by gathering the last Irish bloodlines and outcrossing carefully with Scottish Deerhounds, Great Danes, Borzois, and a Tibetan Mastiff-type wolfdog before line-breeding back to classic type. The first formal breed description appeared in 1885, international recognition followed in 1955, and Ireland later granted the breed official heritage status. Today it is admired worldwide as a serene family companion and lure-coursing athlete.",

    originalPurpose:
      "Coursing and bringing down wolves, wild boar, and deer by sight across Ireland, while also serving historically as a battlefield war hound and estate guardian.",

    currentRoles: [
      "Calm, devoted family companion",
      "Lure-coursing and sighthound-sport athlete",
      "Therapy dog",
      "Imposing visual deterrent around the home"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "cm",
      male: {
        min: 79,
        max: null
      },
      female: {
        min: 71,
        max: null
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 54.5,
        max: null
      },
      female: {
        min: 40.5,
        max: null
      }
    },

    lifespanYears: {
      min: 6,
      max: 8
    },

    coatType:
      "Rough, hard, wiry weather-resistant coat across the body, legs, and head, growing particularly long and wiry over the eyes (eyebrows) and beneath the jaw (beard).",

    coatLength: "Medium",

    coatColors: [
      "Grey and steel grey",
      "Brindle (from pale to dark black-brindle)",
      "Red and wheaten",
      "Fawn",
      "Black",
      "Pure white"
    ],

    sheddingLevel:
      "Moderate; the harsh wiry coat sheds moderately throughout the year and benefits from regular brushing and twice-yearly hand-stripping of dead hair",

    droolingLevel:
      "Low; tight black lips and a clean, dewlap-free arched neck keep slobber minimal, though the wiry beard drips water after drinking",

    distinctiveFeatures: [
      "Tallest of all coursing sighthounds, uniting colossal stature and commanding presence with graceful, muscular Greyhound-like symmetry",
      "Minimum withers height of 79 cm for males (desired average 81 to 86 cm) and 71 cm for females, with no upper height limit",
      "Minimum expected weight of 54.5 kg for a 79 cm male and 40.5 kg for a 71 cm female, rising proportionally with height",
      "Long, level head held proudly with a barely raised brow, slight indentation between the eyes, moderately pointed muzzle, black nose and lips, and a complete scissor bite",
      "Dark, full, elliptical oval eyes framed by black rims and long wiry eyebrows",
      "Small, fine velvet-textured rose ears folded back like a Greyhound's",
      "Long, very strong, muscular arched neck completely free of dewlap or loose throat skin",
      "Very deep chest, wide breast, long back, arched muscular loins, broad hips, and well-tucked belly",
      "Long, slightly curved, well-coated tail of moderate thickness carried low with a gentle upward curve near the tip",
      "Heavily boned straight forelegs, long muscular thighs and second thighs, well-let-down hocks, and moderately large round feet with arched closed toes and strong curved nails"
    ]
  },

  temperament: {
    traits: [
      "Serene, dignified, gentle, and sweet-natured indoors",
      "Deeply loyal, warm, and devoted to its household",
      "Notably quiet around the house, rarely barking without cause",
      "Friendly, kind, and patient with people, making a poor aggressive guard dog despite its towering frame",
      "Emotionally sensitive and responsive to calm, encouraging guidance rather than harsh reprimands",
      "Gentle with respectful children, though its massive body and long tail can accidentally knock over toddlers",
      "Retains a swift sighthound chasing instinct outdoors toward fleeing rabbits, wildlife, or running small animals"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 3,
      trainability: 3,
      barking: 1,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; relaxed indoors, adult Irish Wolfhounds need steady daily walks and room to stretch their stride in spacious fenced areas—while growing puppies need careful exercise moderation to protect developing giant joints",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Steady daily leash walks over level countryside or open trails",
        "Occasional free galloping inside a very large, securely fenced paddock or yard",
        "Lure coursing and sighthound straight-racing for fit, fully mature adults",
        "Calm obedience work, therapy visits, and gentle mental enrichment"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush thoroughly once or twice weekly using a stiff bristle brush and metal comb to clear dead wiry hair and prevent tangles in the beard, brows, and leg furnishings, hand-stripping dead coat twice yearly if desired.",

      bathing:
        "Bathe only when genuinely dirty using a gentle dog shampoo; wipe the wiry beard clean after meals and drinking.",

      notes: [
        "Provide thick, supportive orthopedic bedding to prevent painful pressure sores and elbow calluses on bony giant joints.",
        "Check the small rose ears weekly for wax buildup or debris.",
        "Keep strong curved nails trimmed regularly so the round feet support giant body weight evenly.",
        "Brush teeth several times per week with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; gentle and eager to please, though more deliberate in responding to repetitive drills than herding breeds—early leash manners are vital before the dog reaches full giant size",

      tips: [
        "Start loose-leash walking, polite greetings, and calm handling immediately in puppyhood while the dog is still easy to guide.",
        "Use warm, patient, reward-based training with praise and food rewards; harsh corrections upset this sensitive giant.",
        "Never assume reliable off-leash recall near unfenced roads or open wildlife country—coursing instinct can override verbal commands in seconds when distant movement flashes past.",
        "Teach polite kitchen boundaries early, since an adult Irish Wolfhound can easily reach counters without lifting a paw."
      ],

      socialization:
        "Calm, positive early exposure to diverse people, friendly dogs, slick indoor flooring, cars, and veterinary visits builds a poised, easy-to-handle giant adult."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool and temperate maritime climates resembling Ireland's damp, breezy weather, where its rough wiry coat protects well",
        "Cold winters are handled comfortably on active walks, though dry, draft-free indoor resting space with thick bedding is essential",
        "Hot, humid summers require moving exercise to cool dawn or dusk hours with air-conditioned indoor rest and plenty of fresh water"
      ],

      aloneTimeTolerance:
        "Moderate; calm and content napping indoors once exercised, though deeply people-bonded and unhappy if isolated outdoors away from family company."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial giant-breed dog food, strictly using a controlled-calcium, moderate-calorie large/giant-breed growth diet during puppyhood.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily during rapid skeletal growth, carefully moderated so puppies grow slowly and leanly without joint overload.",
      adult:
        "Two (or three) measured smaller meals daily to support steady energy and help lower acute stomach distension risk.",
      senior:
        "Two portion-controlled meals daily tuned for older giant-breed heart, joint, and metabolic care."
    },

    guidelines:
      "Measure every meal accurately and avoid overfeeding puppies in pursuit of rapid height, since accelerated growth raises developmental bone and elbow risks. Keep mature adults lean and athletically muscled with ribs easy to feel under the rough coat. Split daily rations into at least two smaller meals, enforce calm rest for an hour before and after eating, and keep clean water available without encouraging rapid gulping right after hard running.",

    considerations: [
      "Because Irish Wolfhounds rank among the highest-risk giant breeds for life-threatening gastric dilatation-volvulus (GDV / bloat), split daily food into two or more meals, restrict hard running around meals, and discuss preventive gastropexy with a veterinarian.",
      "Feed puppies a balanced giant-breed growth diet with controlled calcium and phosphorus—never add unprescribed calcium supplements.",
      "Avoid high-impact jumping, forced distance running, or repetitive stairs until growth plates close around 18 to 24 months old.",
      "Switch food formulas gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Giant-breed puppy growth nutrition and adult cardiac or bloat feeding plans should always be guided by a veterinarian experienced with giant sighthounds."
  },

  health: {
    overview:
      "The Irish Wolfhound is a cherished giant breed whose hardest reality is its brief lifespan—typically 6 to 8 years, with peer-reviewed UK demographic data reporting a median age at death of 7.04 years. Primary veterinary-documented health threats include inherited Dilated Cardiomyopathy (DCM) and atrial fibrillation (AF), highly heritable bone cancer (osteosarcoma, estimated heritability 0.65), acute gastric dilatation-volvulus (bloat), recurrent bacterial pneumonia and rhinitis/bronchopneumonia syndrome, and congenital intrahepatic portosystemic liver shunts in puppies. Responsible care relies on puppy dynamic serum bile acid screening, yearly adult cardiac checks (ECG and echocardiogram), hip and elbow radiographs, specialist eye exams, and careful sighthound anesthesia.",

    commonConditions: [
      "Dilated Cardiomyopathy (DCM) and Atrial Fibrillation (AF) — the leading specific cardiac cause of death in the breed, involving polygenic inheritance and weakened heart pumping; peer-reviewed clinical trials show that early preclinical detection via ECG/echocardiography and medical treatment (such as pimobendan) markedly delays congestive heart failure and sudden death",
      "Osteosarcoma (bone cancer) — an aggressive malignant bone tumor typically striking the long limb bones; a 2021 pedigree analysis of 5,110 Irish Wolfhounds estimated high heritability (0.65) and found that 93% of osteosarcoma deaths occur before age 10",
      "Gastric dilatation-volvulus (GDV / bloat) — sudden, life-threatening stomach gas buildup and twisting demanding immediate emergency surgery; a major hazard in deep-chested giant hounds",
      "Congenital intrahepatic portosystemic shunt (liver shunt) — an abnormal vessel allowing digestive-tract blood to bypass liver filtration, causing poor growth and neurological signs; puppies should be screened via dynamic (fasting and post-meal) serum bile acids before placement",
      "Rhinitis / bronchopneumonia syndrome and recurrent bacterial pneumonia — a documented breed vulnerability to sudden, fast-progressing bacterial pneumonia (needing prompt, extended antibiotic treatment) and young-dog respiratory inflammation",
      "Hip dysplasia, elbow dysplasia, and developmental bone conditions — giant-breed orthopedic concerns monitored via pre-breeding hip and elbow radiographs",
      "Hereditary eye disorders (including Progressive Retinal Atrophy / PRA), lymphoma, von Willebrand disease, and sighthound anesthetic sensitivity — warranting periodic specialist eye checks, awareness of lower anesthetic induction doses (often one-half to two-thirds of calculated doses), and monitoring for delayed post-operative bleeding"
    ],

    preventiveCare: [
      "Require puppy dynamic serum bile acid clearance for liver shunt before bringing a puppy home, and confirm parental cardiac, eye, hip, and elbow screening clearances.",
      "Schedule annual (or twice-yearly in older adults) veterinary cardiac exams combining an electrocardiogram (ECG) and board-certified cardiologist echocardiogram to spot preclinical atrial fibrillation or DCM early.",
      "Know the emergency warning signs of both bloat (unproductive retching, tight swollen belly, restlessness) and acute pneumonia (sudden high fever, labored breathing, extended head and neck), and discuss preventive gastropexy with a veterinarian.",
      "Alert your veterinarian to giant sighthound physiology before surgery, as Irish Wolfhounds often need lower anesthetic induction doses and post-operative bleeding monitoring.",
      "Shield developing puppy joints from forced running and jumping until 18 to 24 months old, keep body weight lean, and keep vaccinations and parasite prevention current."
    ],

    recommendedScreenings: [
      "Dynamic (fasting and postprandial) serum bile acids blood test in puppies for congenital intrahepatic portosystemic liver shunt",
      "Board-certified veterinary cardiologist evaluation (echocardiogram plus annual ECG screening for DCM and atrial fibrillation)",
      "Board-certified veterinary ophthalmologist eye examination (annual screening including PRA)",
      "Pre-breeding radiographic hip dysplasia evaluation",
      "Pre-breeding radiographic elbow dysplasia evaluation"
    ],

    dentalCare:
      "Brush teeth several times per week with enzymatic dog toothpaste and schedule regular veterinary dental exams to keep the strong scissor bite and gums healthy.",

    earCare:
      "Inspect the small velvet rose ears weekly for wax buildup, dirt, or redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Check elbows, hocks, and bony pressure points regularly for calluses or sores (minimized with thick supportive bedding), and part the rough coat during brushing to spot ticks or irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Spacious suburban or rural homes with a large, securely fenced yard and room for a sofa-sized giant companion",
      "Calm, warm families wanting a serene, quiet, gentle-natured dog who are ready for higher giant-breed food and veterinary budgets",
      "Owners committed to early puppy leash manners, slow-growth joint protection, and proactive yearly cardiac monitoring",
      "People drawn to the noble, understated grace of a rough-coated giant sighthound"
    ],

    notIdealFor: [
      "Small apartments, homes with unavoidable steep stairs, or compact cars unable to transport a 55+ kg dog comfortably",
      "Anyone wanting a sharp-barking, aggressive guard dog",
      "Owners expecting reliable off-leash walks near unfenced roads, small wildlife, or loose small pets",
      "Prospective owners unprepared for a brief 6- to 8-year lifespan and substantial giant-breed medical costs"
    ]
  },

  funFacts: [
    "In 391 AD, Roman consul Quintus Aurelius Symmachus wrote thanking his brother for seven Irish hounds, marveling that all of Rome viewed them in astonishment and wondered if they had traveled in iron cages.",
    "Standing taller than any other coursing sighthound—with males desired to average 81 to 86 cm at the withers—an adult Irish Wolfhound can rest its chin effortlessly on a dining table.",
    "Nearly wiped out by the mid-1800s after wolves vanished from Ireland, the breed was painstakingly rebuilt starting in 1862 by Captain George Augustus Graham using the last Irish lines alongside Scottish Deerhound and Great Dane outcrosses.",
    "Recognized as one of the five official cultural symbols of Ireland, the Irish Wolfhound holds formal heritage status from the Government of Ireland.",
    "Since 1902, the Irish Guards regiment of the British Army has paraded with an Irish Wolfhound as its ceremonial regimental mascot."
  ],

  faq: [
    {
      question: "What is an Irish Wolfhound?",
      answer:
        "The Irish Wolfhound is an ancient, towering rough-coated sighthound from Ireland—the tallest of all coursing hounds—originally bred to hunt wolves and large game and cherished today as a calm, quiet, affectionate gentle giant."
    },
    {
      question: "How tall and heavy is an Irish Wolfhound?",
      answer:
        "Adult males stand at least 79 cm at the withers (with an average of 81 to 86 cm desired) and weigh at least 54.5 kg, while adult females stand at least 71 cm and weigh at least 40.5 kg, with weight rising proportionally with height and no upper limit."
    },
    {
      question: "How long does an Irish Wolfhound live?",
      answer:
        "Like many giant breeds, the Irish Wolfhound has a brief life expectancy of 6 to 8 years, with peer-reviewed UK demographic data reporting a median lifespan around 7 years."
    },
    {
      question: "Can an Irish Wolfhound live in an apartment?",
      answer:
        "Generally no. Even though it is remarkably calm and quiet indoors, its colossal size, long stride, need for stretching space, and stair avoidance during giant growth make a spacious house with a large fenced yard far more practical."
    },
    {
      question: "Are Irish Wolfhounds good family dogs and good guard dogs?",
      answer:
        "They make wonderful, gentle, patient family dogs (with supervision around toddlers who could be bumped by a giant body or swinging tail). However, they are usually too friendly and serene to act as aggressive guard dogs, serving mainly as a visual deterrent."
    },
    {
      question: "How much grooming and shedding should I expect from an Irish Wolfhound?",
      answer:
        "They shed moderately and carry a rough, wiry coat that is fairly easy to maintain: thorough brushing once or twice weekly, beard wiping after meals, twice-yearly hand-stripping of dead hair, and routine nail trims keep them neat."
    },
    {
      question: "Are Irish Wolfhounds easy to train?",
      answer:
        "They are gentle, sensitive, and cooperative with warm, patient positive training, though more deliberate than fast-paced herding breeds. Early loose-leash manners are essential, and off-leash reliability near unfenced wildlife or roads should never be assumed."
    },
    {
      question: "What are the main health priorities for an Irish Wolfhound?",
      answer:
        "Primary breed health concerns include inherited heart disease (Dilated Cardiomyopathy and atrial fibrillation), osteosarcoma (bone cancer), acute bloat (gastric dilatation-volvulus), congenital liver shunts in puppies (screened via serum bile acids), recurrent bacterial pneumonia, hip and elbow dysplasia, and hereditary eye conditions such as PRA."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-irish-wolfhound-official-standard",
    "fci-irish-wolfhound-nomenclature",
    "rkc-irish-wolfhound-breed-standard",
    "akc-irish-wolfhound-official-standard",
    "akc-irish-wolfhound-breed-profile",
    "iwca-chic-health-testing",
    "iwca-adult-health-issues",
    "pmc-simpson-2016-iw-dcm-genetics",
    "pmc-vollmar-2016-iw-dcm-clinical-trial",
    "pmc-iw-osteosarcoma-heritability-2021",
    "pubmed-kerr-1999-iw-portosystemic-shunt",
    "pubmed-urfer-2007-iw-lifespan-diseases",
    "the-dog-api",
    "wikimedia-irish-wolfhound-brindle-1-canarian",
    "wikimedia-irish-wolfhound-dschoen"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Verified domestic dog subspecies taxonomy via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-nomenclature",
          role: "verified",
          locator: "Official multilingual names: IRISH WOLFHOUND, LEVRIER IRLANDAIS, IRISCHER WOLFSHUND"
        },
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "Standard heading: IRISH WOLFHOUND"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Irish Wolf Dog"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 160, FCI Standard No. 160, and The Dog API; Cú Faoil is the traditional Irish Gaelic name and Wolfhound is a common short name."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-nomenclature",
          role: "verified",
          locator: "Group 10 Sighthounds; Section 2 Rough-haired Sighthounds; Not subject to a working trial"
        },
        {
          id: "akc-irish-wolfhound-official-standard",
          role: "verified",
          locator: "AKC Hound Group classification"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group simplified to 'Sighthounds' without section numbers, registry names, or working-trial qualifiers per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: IRELAND"
        },
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "ORIGIN: Ireland"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Ireland"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country of origin (Ireland) verified across FCI Nomenclature No. 160, FCI Standard No. 160, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 160, RKC, AKC, and The Dog API specify Ireland as a whole without attributing the breed to a single founding county or province."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, CHARACTERISTICS, TEMPERAMENT, COAT, SIZE, BRIEF HISTORICAL SUMMARY (391 AD, 1885 standard, official heritage status of Ireland)"
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "General appearance, Characteristics, Temperament (gentle, kind and friendly nature), Size (average 81-86 cm desired in dogs)"
        },
        {
          id: "fci-irish-wolfhound-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1955-04-26"
        },
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Ancient Irish heritage (391 AD Symmachus record, Captain George Augustus Graham 1862 revival, 1885 standard, 1897 AKC recognition)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: tallest giant sighthound, rough coat, gentle giant temperament, 1860s Graham revival"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Rewritten in original prose from FCI Standard No. 160 (2026), RKC Standard, FCI Nomenclature, AKC profile, and cross-checked with The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Head and skull, Eyes (dark, elliptical oval, black rims), Ears (small rose-shaped, fine velvet), Mouth (complete scissor bite), Neck (no dewlap), Forequarters, Body, Hindquarters, Feet, Tail, Gait, Coat (rough and harsh, wiry over eyes and under jaw), Colour (grey, brindle, red, black, pure white, fawn, wheaten, steel grey), Size (81-86 cm desired average in dogs)"
        },
        {
          id: "akc-irish-wolfhound-official-standard",
          role: "verified",
          locator: "General Appearance, Head, Neck, Chest, Back, Loins, Tail, Limbs, Feet, Hair, Color and Markings, List of Points in Order of Merit"
        },
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "Size and minimum height/weight requirements (79 cm / 54.5 kg males; 71 cm / 40.5 kg females)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All conformation proportions, rose ears, dewlap-free neck, rough wiry coat, and accepted colours follow FCI Standard No. 160, RKC Standard, and AKC Standard; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "SIZE: Minimum height: males 79 cm, females 71 cm (desired minimum average 86 cm in males)."
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Size: Minimum height for dogs: 79 cms (31 ins), bitches: 71 cms (28 ins); desired to average from 81-86 cms in dogs."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: Males 81–89 cm, Females 76–84 cm"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Minimum heights preserved verbatim in centimetres (79 cm males, 71 cm females, no upper cap) from FCI Standard No. 160 and RKC Standard; The Dog API lists typical adult ranges of 81–89 cm (males) and 76–84 cm (females), while AKC sets minimums of 32 in / 30 in."
    },

    "physical.height.male.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "cited",
          locator: "Specifies minimum height (79 cm) with no upper height limit"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 160, RKC, nor AKC sets an upper height limit for males (The Dog API lists an indicative upper figure of 89 cm)."
    },

    "physical.height.female.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "cited",
          locator: "Specifies minimum height (71 cm) with no upper height limit"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 160, RKC, nor AKC sets an upper height limit for females (The Dog API lists an indicative upper figure of 84 cm)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "Minimum weight expected: males 54.5 kg for 79 cm of size; females 40.5 kg for 71 cm of size. Weight must increase proportionally with height."
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "cited",
          locator: "Minimum weight: 54.5 kgs (120 lbs) for dogs, 40.9 kgs (90 lbs) for bitches."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: Males 64–82 kg, Females 52–64 kg"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Minimum weights preserved verbatim in kilograms (54.5 kg males, 40.5 kg females, no upper cap) from FCI Standard No. 160; The Dog API lists typical adult ranges of 64–82 kg (males) and 52–64 kg (females), while RKC sets 54.5 kg / 40.9 kg and AKC sets 120 lb / 105 lb."
    },

    "physical.weight.male.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "cited",
          locator: "Specifies minimum weight (54.5 kg) increasing proportionally with size, with no upper weight limit"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 160, RKC, nor AKC sets an upper weight limit for males (The Dog API lists an indicative upper figure of 82 kg)."
    },

    "physical.weight.female.max": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "cited",
          locator: "Specifies minimum weight (40.5 kg) increasing proportionally with size, with no upper weight limit"
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 160, RKC, nor AKC sets an upper weight limit for females (The Dog API lists an indicative upper figure of 64 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 6-8 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 6–8 years"
        },
        {
          id: "pmc-simpson-2016-iw-dcm-genetics",
          role: "verified",
          locator: "Reports UK median age at death of 7.04 years (maximum reported 11.83 years)"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified identically across AKC breed profile and The Dog API (6–8 years), and consistent with peer-reviewed UK demographic longevity data (median 7.04 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Shedding rating: 3/5 (Moderate)"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Neck: without dewlap or loose skin about throat; Head: clean black lips."
        },
        {
          id: "akc-irish-wolfhound-official-standard",
          role: "verified",
          locator: "Neck: without dewlap or loose skin about the throat."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Clean lips and dewlap-free throat keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Temperament: Gentle, kind and friendly nature."
        },
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Dignified, courageous, calm; Vocalization rating 1/5 (very quiet); strong family affection."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, calm, dignified, courageous, loyal"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "cited",
          locator: "Breed Traits: Affection (5/5), Energy (3/5), Trainability (3/5), Vocalization (1/5), Openness to Strangers (3/5)"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented serene, quiet, affectionate gentle-giant nature and moderate indoor energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "cited",
          locator: "Grooming frequency (2/5), moderate daily exercise, gentle positive training, secure fencing for sighthounds"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-sighthound care combining steady daily exercise, strict puppy joint protection, thick orthopaedic bedding, and rough-coat brushing."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Energy Level: 3/5 (Moderate); calm indoors with daily outdoor walks and safe fenced running."
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Characteristics: Of great power, activity, speed and courage; Gait: Easy and active."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) for fully mature adults, noting puppies require strict exercise moderation during rapid skeletal growth."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial assessment that colossal adult size, long stride, and stair-avoidance during giant growth make apartments impractical."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Best suited to spacious homes with large, securely fenced yards for safe sighthound movement."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "cited",
          locator: "Rough and harsh weatherproof coat; Irish maritime origin"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Irish origin, rough coat, and giant-breed heat-dissipation needs."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "cited",
          locator: "Deeply people-bonded household companion"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "iwca-adult-health-issues",
          role: "cited",
          locator: "GDV/bloat risk awareness in adult Irish Wolfhounds"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-breed veterinary nutrition guidance emphasizing slow controlled puppy growth and mealtime bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard giant-breed life-stage feeding schedule dividing adult food into two or more smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-simpson-2016-iw-dcm-genetics",
          role: "verified",
          locator: "BioMed Res Int 2016 (PMC5187458): UK median age at death 7.04 years; DCM as most common cardiac cause of death alongside osteosarcoma, bronchopneumonia, and GDV; polygenic DCM associations."
        },
        {
          id: "pmc-iw-osteosarcoma-heritability-2021",
          role: "verified",
          locator: "Canine Med Genet 2021 (PMC8502365): Pedigree analysis of 5,110 Irish Wolfhounds estimating osteosarcoma heritability at 0.65 (93% of OSA deaths before age 10)."
        },
        {
          id: "pubmed-kerr-1999-iw-portosystemic-shunt",
          role: "verified",
          locator: "Vet Rec 1999 (PMID 10420483): Mass screening of Irish Wolfhound puppies for congenital portosystemic shunts via dynamic bile acid testing."
        },
        {
          id: "pubmed-urfer-2007-iw-lifespan-diseases",
          role: "verified",
          locator: "Vet Q 2007 (PMID 17970287): Review of lifespan and breed predispositions (DCM, OSA, GDV, intrahepatic portosystemic shunt, rhinitis, PRA, vWD)."
        },
        {
          id: "iwca-chic-health-testing",
          role: "verified",
          locator: "CHIC screening panel: hereditary heart disease (cardiologist echo + annual ECG), hereditary eye disease (PRA), hip dysplasia, elbow dysplasia."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes peer-reviewed veterinary studies and parent-club screening protocols without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-simpson-2016-iw-dcm-genetics",
          role: "verified",
          locator: "Polygenic Dilated Cardiomyopathy (DCM), osteosarcoma, bronchopneumonia, and GDV"
        },
        {
          id: "pmc-vollmar-2016-iw-dcm-clinical-trial",
          role: "verified",
          locator: "Preclinical DCM and Atrial Fibrillation clinical trial showing significant delay to CHF/sudden death with early pimobendan therapy (1,991 days vs. 858 days benazepril, P = 0.002)"
        },
        {
          id: "pmc-iw-osteosarcoma-heritability-2021",
          role: "verified",
          locator: "Osteosarcoma high heritability (h² = 0.65) in 5,110 Irish Wolfhounds"
        },
        {
          id: "pubmed-kerr-1999-iw-portosystemic-shunt",
          role: "verified",
          locator: "Congenital intrahepatic portosystemic liver shunt in puppies"
        },
        {
          id: "iwca-adult-health-issues",
          role: "verified",
          locator: "GDV/bloat, acute rapid-onset pneumonia, lymphoma, and lower anesthetic induction dosing (1/2 to 2/3 standard calculated dose)"
        },
        {
          id: "pubmed-urfer-2007-iw-lifespan-diseases",
          role: "verified",
          locator: "Rhinitis, PRA, von Willebrand disease"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Stratifies leading peer-reviewed causes of mortality (DCM/AF, osteosarcoma, GDV, pneumonia, congenital liver shunt) alongside orthopedic, ocular, and sighthound surgical precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "iwca-adult-health-issues",
          role: "cited",
          locator: "Annual/semi-annual ECG monitoring, prompt pneumonia recognition, bloat emergency readiness, anesthetic dosing awareness"
        },
        {
          id: "iwca-chic-health-testing",
          role: "cited",
          locator: "Pre-breeding cardiac, eye, hip, and elbow screening"
        },
        {
          id: "pubmed-kerr-1999-iw-portosystemic-shunt",
          role: "cited",
          locator: "Puppy dynamic serum bile acids screening"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Irish Wolfhounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "iwca-chic-health-testing",
          role: "verified",
          locator: "Four required adult CHIC screenings: cardiologist echocardiogram (+ recommended annual ECG), board-certified ophthalmologist eye exam (PRA), hip dysplasia radiograph, and elbow dysplasia radiograph."
        },
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Recommended screenings: Hip Evaluation, Elbow Evaluation, Cardiac Exam, Ophthalmologist Evaluation, and Serum Bile Acids."
        },
        {
          id: "pubmed-kerr-1999-iw-portosystemic-shunt",
          role: "verified",
          locator: "Supports dynamic serum bile acid testing in puppies for congenital portosystemic shunts."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes IWCA/OFA CHIC health screening panel and puppy serum bile acids testing without naming registries or clubs in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "cited",
          locator: "Mouth: Strong jaws with a perfect, regular and complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "cited",
          locator: "Ears: Small, rose shaped, of fine velvet texture."
        }
      ],
      verifiedOn: null,
      note: "Routine rose-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "cited",
          locator: "Coat: Rough and harsh on body, legs and head."
        }
      ],
      verifiedOn: null,
      note: "General giant-breed pressure-point/callus prevention and skin inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "cited",
          locator: "Colossal size, gentle calm home nature, poor aggressive guard dog, large fenced yard needs, short 6-8 year lifespan"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene gentle-giant devotion against colossal space/cost requirements, sighthound prey drive, and short lifespan."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "391 AD Quintus Aurelius Symmachus gift of seven Irish hounds to Rome; 1862 Captain George Augustus Graham revival; Irish Guards regimental mascot since 1902"
        },
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "One of five official cultural symbols of Ireland with heritage status granted by the Government of Ireland"
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Desired average height of 81 to 86 cm in males; tallest coursing sighthound"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified historical, anatomical, and cultural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-irish-wolfhound-official-standard",
          role: "verified",
          locator: "Origin (Ireland), minimum height (79 cm males / 71 cm females), minimum weight (54.5 kg males / 40.5 kg females)"
        },
        {
          id: "rkc-irish-wolfhound-breed-standard",
          role: "verified",
          locator: "Desired male average 81-86 cm; gentle, kind, friendly temperament"
        },
        {
          id: "akc-irish-wolfhound-breed-profile",
          role: "verified",
          locator: "Lifespan (6-8 years), moderate shedding, training, space needs"
        },
        {
          id: "pmc-simpson-2016-iw-dcm-genetics",
          role: "verified",
          locator: "DCM, osteosarcoma, GDV, pneumonia, and 7.04-year UK median lifespan"
        },
        {
          id: "iwca-chic-health-testing",
          role: "verified",
          locator: "Heart, eye (PRA), hip, elbow, and liver-shunt screening priorities"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 160, RKC, AKC, IWCA, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
