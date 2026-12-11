import type { Breed } from "../schema/breed.types";

export const st_bernard: Breed = {
  slug: "st-bernard",
  name: "St. Bernard",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Saint Bernard",
    "St. Bernhardshund",
    "Bernhardiner",
    "Chien du Mont Saint-Bernard",
    "Cane di San Bernardo",
    "Barry-dog",
    "Alpine Mastiff"
  ],

  group: "Molossoid Breeds — Mountain-type Molossoids and Working Dogs",

  origin: {
    country: "Switzerland",
    region: "Great St. Bernard Pass (Valais, Swiss Alps)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/St_Bernard_Dog_001.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:St_Bernard_Dog_001.jpg",
      title: "St Bernard Dog 001.jpg",
      description:
        "Outdoor portrait of an adult long-haired St. Bernard, showing its broad massive head, dark facial shading with a white blaze, gentle dark brown eyes, and plush red-and-white coat.",
      creator: "Cassie J",
      uploader: "Ltshears",
      capturedOn: "2008-10-04",
      uploadedOn: "2008-11-02",
      width: 1024,
      height: 768,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Cassie J, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:St_Bernard_Dog_001.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bernardyn_kr%C3%B3tkow%C5%82osy_339.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Bernardyn_kr%C3%B3tkow%C5%82osy_339.jpg",
      title: "Bernardyn krótkowłosy 339.jpg",
      description:
        "Side profile of an adult short-haired St. Bernard standing outdoors, highlighting its giant muscular frame, smooth dense double coat, red mantle with white collar and feet, and heavy low-set tail.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2006-11-11",
      uploadedOn: "2006-11-21",
      width: 2502,
      height: 1764,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Bernardyn_kr%C3%B3tkow%C5%82osy_339.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "Switzerland's beloved national dog and iconic Alpine gentle giant, famed for historic snow rescues at the Great St. Bernard Pass and a calm, patient, deeply affectionate nature at home.",

    description:
      "The St. Bernard is a massive, powerfully built Swiss mountain dog that appears in two recognized coat types—a dense, smooth short-haired coat ('Stockhaar') and a straight, medium-length long-haired coat—both combining heavy bone, balanced proportions, and a warm, kindly expression. Slightly longer than tall in an ideal 9:10 height-to-length ratio, it features a huge broad head, crisp stop, square black nose, well-developed throat dewlap, dark brown eyes, and soft triangular drop ears resting close to the cheeks. Its classic coat pairs bright white markings on the chest, paws, tail tip, muzzle band, blaze, and neck collar with clear red, dark red, or reddish-brown brindle mantle or splash patches, ideally framed by dark shading on the face and ears. Beneath its imposing build and deep alert bark lies a tender, steady, emotionally sensitive companion that moves with an unhurried, ground-covering stride outdoors and settles quietly beside its family indoors.",

    history:
      "High at the 2,473-metre summit of the Great St. Bernard Pass in the Swiss Alps, Augustinian monks built a mountain hospice during the eleventh century to shelter pilgrims and travellers crossing dangerous snowbound routes between Switzerland and Italy. By at least the mid-1600s—recorded in artwork by 1695 and in hospice archives by 1707—the monks kept large local Alpine farm dogs to guard the monastery and search for travellers lost in blizzards and fog. Stories of these 'Barry-dogs' spread across Europe after Napoleon Bonaparte's forces crossed the pass in 1800, led by the famous hospice rescue dog Barry, who died in Bern in 1814 and is credited with saving more than forty lives. When Switzerland launched its national dog studbook in February 1884, the very first entry was a St. Bernard named Léon, followed immediately by twenty-eight more; the Swiss St. Bernard club was organized in Basel on March 15, 1884, and an international canine congress on June 2, 1887 recognized the St. Bernard as Switzerland's national dog, with full international recognition granted in August 1954. Although today's heavier St. Bernard is less agile in deep avalanche snow than its leaner ancestors, it remains cherished worldwide as a family companion, carting partner, and therapy dog.",

    originalPurpose:
      "Guarding the Great St. Bernard Pass hospice and finding travellers stranded in Alpine snow and avalanches, alongside farm guarding and draught pulling.",

    currentRoles: [
      "Calm, devoted family companion",
      "Carting, drafting, and weight-pulling working dog",
      "Mantrailing, scent-search, mobility, and therapy partner",
      "Watchful, steady homestead guardian"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "cm",
      male: {
        min: 70,
        max: 90
      },
      female: {
        min: 65,
        max: 80
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 140,
        max: 180
      },
      female: {
        min: 120,
        max: 140
      }
    },

    lifespanYears: {
      min: 8,
      max: 10
    },

    coatType:
      "Comes in two double-coated varieties: the Short-haired variety ('Stockhaar') carries a dense, smooth, close-fitting harsh outer coat over abundant undercoat, slight breeches on the thighs, and a thickly furred tail; the Long-haired variety carries a straight medium-length topcoat with dense undercoat, short smooth hair on the face and ears, slight wave over the haunches and croup, feathered forelegs, fuller thigh breeches, and a bushy tail.",

    coatLength: "Medium",

    coatColors: [
      "White with clear red to dark red unbroken mantle over the back and flanks (mantle dogs) or scattered red patches (splash-coated dogs)",
      "White with a broken reddish-brown mantle or reddish-brown brindle patches (brownish-yellow tolerated)",
      "Required white markings on the chest, feet, tail tip, nose band, blaze, and neck patch (a full white collar and balanced dark shading on the face and ears are prized)"
    ],

    sheddingLevel:
      "Moderate to high; both short-haired and long-haired double coats shed steadily all year and blow thick undercoat heavily twice a year",

    droolingLevel:
      "High; deep, heavy upper lips and pronounced throat and neck dewlaps produce abundant drool, especially after drinking, eating, excitement, or warm weather",

    distinctiveFeatures: [
      "Massive, heavy-boned, balanced giant mountain build available in both Short-haired ('Stockhaar') and Long-haired coat types",
      "Withers height of 70 to 90 cm in males and 65 to 80 cm in females (balanced, sound dogs above the upper figure are not penalized)",
      "Adult weight typically ranges from 140 to 180 lb for males and 120 to 140 lb for females",
      "Ideal 9:10 height-to-body-length ratio with a wide firm level back, moderately deep chest never dipping below the elbow, and slight belly tuck-up",
      "Imposing broad head measuring slightly over one-third of withers height, with an abrupt stop, light forehead wrinkles when alert, and a short deep square muzzle (depth-to-length nearly 2:1)",
      "Wide square black nose, dark-rimmed deep upper lips, clear throat dewlap, and strong jaws meeting in a regular scissor or level bite",
      "Medium-sized, moderately deep-set dark brown to nut-brown eyes with a kindly expression and reasonably tight eyelids",
      "Medium-sized, high- and broad-set supple triangular drop ears with rounded tips and strong ear burrs resting close to the cheeks",
      "Broad, heavy, long tail reaching at least to the hock, hanging straight or slightly curved at rest and rising gently in motion without curling over the back",
      "Large, compact feet with strong, tight, well-arched toes supporting an unhurried, smooth, far-reaching gait"
    ]
  },

  temperament: {
    traits: [
      "Gentle, kindly, serene, and remarkably calm inside the home",
      "Patient, watchful, and careful around children when well socialized and supervised",
      "Deeply affectionate and people-focused, wanting close daily companionship with its family",
      "Trustworthy and friendly with polite visitors while keeping an alert, reassuring protective instinct",
      "Smart and willing to please once guided clearly, yet emotionally sensitive and occasionally strong-willed",
      "Quiet indoors for the most part, usually barking mainly to announce visitors or unusual activity",
      "Thrives on regular human and canine companionship rather than long periods left alone"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 4,
      independence: 2,
      trainability: 3,
      barking: 2,
      energy: 2
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; despite giant size and strength, mature St. Bernards have modest daily exercise needs—enjoying unhurried walks, cool-weather outings, or carting—while puppies need careful exercise limits to protect growing joints",

      minutesPerDay: {
        min: 30,
        max: 60
      },

      activities: [
        "Unhurried daily walks on leash during cooler morning or evening hours",
        "Carting, wagon drafting, and organized weight-pulling for fully grown adults",
        "Mantrailing, scent games, calm obedience, and therapy visits",
        "Cool-weather strolling and relaxed outdoor time in a spacious fenced yard"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Brush thoroughly two to three times a week—and daily during spring and autumn undercoat blows—using a slicker brush, undercoat rake, and metal comb. Long-haired dogs need extra combing behind the ears, chest, foreleg feathering, and thigh breeches to clear burrs and prevent mats.",

      bathing:
        "Bathe every six to eight weeks or when muddy with a mild dog shampoo; remove tangles beforehand and dry completely to the skin to avoid damp hot spots.",

      notes: [
        "Keep soft towels ready to wipe drool from the deep lips, chin, and neck folds after drinking and meals to prevent skin irritation.",
        "Check the close-lying triangular drop ears every week for trapped moisture, wax, or odour.",
        "Inspect eyes daily for discharge or lid irritation and wipe gently with a clean damp cloth.",
        "Offer thick orthopaedic bedding to guard giant elbows and hocks against pressure calluses, trim nails routinely, and brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; good-natured, smart, and cooperative when guided patiently, yet sensitive and occasionally stubborn—early puppy manners are vital well before the dog reaches 120 to 180 lb",

      tips: [
        "Teach loose-leash walking, polite greetings without jumping, and calm doorway habits in early puppyhood while the dog is still easy to guide.",
        "Use patient, upbeat, reward-based training with praise and measured treats; harsh corrections shut down this sensitive giant and fuel stubbornness.",
        "Keep training sessions short and varied so the dog stays engaged as a willing partner.",
        "Introduce brushing, paw handling, ear and eye wiping, and walking up sturdy car ramps early in life."
      ],

      socialization:
        "Broad, positive early exposure to varied people, children, friendly dogs, indoor flooring, and everyday sights builds a calm, confident, easygoing adult giant."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and Alpine mountain climates where the thick double coat and dense undercoat excel outdoors",
        "Cool temperate regions with roomy indoor resting spaces",
        "Hot, humid weather brings a high risk of heatstroke; provide reliable air conditioning indoors during midday heat, keep cool water available continuously, and walk only in the coolest dawn or evening hours"
      ],

      aloneTimeTolerance:
        "Low; strongly bonded to its family, a St. Bernard left by itself for long stretches can easily develop stress or unwanted habits."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced giant-breed dog food, using a controlled-calcium, moderate-calorie large/giant-breed puppy diet throughout rapid skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day during the first year on a controlled giant-breed puppy formula to support slow, lean growth.",
      adult:
        "Two measured meals daily to maintain steady body condition and help limit stomach distension.",
      senior:
        "Two portion-controlled meals daily tailored for slower giant-breed metabolism, heart health, and joint comfort."
    },

    guidelines:
      "Measure every meal carefully and check beneath the thick coat each week so ribs stay easy to feel without excess fat. Even modest extra weight puts heavy strain on the hips and elbows of a 120 to 180 lb dog. Split adult rations into at least two meals, enforce quiet rest for an hour before and after eating, and keep clean cool water available at all times.",

    considerations: [
      "As a deep-chested giant breed at elevated risk for life-threatening gastric dilatation-volvulus (GDV / bloat), divide daily food into two or more meals, restrict vigorous exercise around mealtimes, and ask a veterinarian about prophylactic gastropexy.",
      "Feed puppies a balanced giant-breed growth formula with controlled energy and calcium—never add unprescribed calcium supplements.",
      "Avoid high-impact jumping, forced jogging, and frequent steep stairs until giant growth plates close around 18 to 24 months.",
      "Switch foods gradually over five to seven days to prevent digestive upset."
    ],

    note:
      "Work with a veterinarian to tailor giant-breed puppy growth rations and adult bloat-safe feeding schedules."
  },

  health: {
    overview:
      "The St. Bernard is a giant working breed with a typical lifespan of 8 to 10 years and several well-documented joint, heart, eye, neurological, and emergency health risks that call for careful breeding and proactive veterinary care. Key priorities include hip and elbow dysplasia, eyelid conformation defects (entropion and ectropion), acute gastric dilatation-volvulus (bloat), Dilated Cardiomyopathy (DCM) and congenital heart defects, osteosarcoma (bone cancer, with peer-reviewed pedigree studies showing higher familial risk), epilepsy, and two genetically mapped inherited polyneuropathies shared with the Leonberger—juvenile-onset ARHGEF10-related polyneuropathy (LPN1) and CNTNAP1-related laryngeal paralysis and polyneuropathy (LPPN3)—alongside Degenerative Myelopathy (DM) DNA testing.",

    commonConditions: [
      "Hip dysplasia and elbow dysplasia — developmental joint malformation leading to discomfort and osteoarthritis in heavy-boned giants; monitored via pre-breeding radiographic evaluations",
      "Gastric dilatation-volvulus (GDV / bloat) — acute, life-threatening stomach gas buildup and twisting requiring immediate emergency surgery, a major emergency hazard in deep-chested giant breeds",
      "Eyelid conformation issues (entropion and ectropion) and hereditary eye disease — inward or outward rolling of the eyelids that can irritate the eye surface, alongside ocular conditions checked by specialist veterinary ophthalmologists",
      "Dilated Cardiomyopathy (DCM) and congenital heart defects — progressive heart-muscle weakening and structural heart abnormalities screened via board-certified veterinary cardiologist exams",
      "Osteosarcoma (bone cancer) — aggressive malignant bone tumour of giant breeds, with peer-reviewed pedigree research documenting significantly elevated familial incidence among first-degree St. Bernard relatives",
      "Inherited polyneuropathies (LPN1 / ARHGEF10 and LPPN3 / CNTNAP1) and Degenerative Myelopathy (DM) — progressive nerve and laryngeal-paralysis disorders mapped in St. Bernards to a 10-bp ARHGEF10 deletion (c.1955_1958+6del) and a CNTNAP1 missense variant (c.2810G>A; p.Gly937Glu), alongside SOD1-linked Degenerative Myelopathy, all detectable through DNA testing",
      "Epilepsy, autoimmune thyroiditis, heatstroke sensitivity, lip-fold dermatitis, and outer ear infections — neurological, endocrine, heat-management, and moisture-fold concerns requiring steady preventive care"
    ],

    preventiveCare: [
      "Request documented pre-breeding clearances for both parents: hip and elbow radiographs (at 24+ months), specialist veterinary eye exam, board-certified cardiologist heart exam, Degenerative Myelopathy DNA test (plus optional LPN1/LPPN3 polyneuropathy DNA tests), and thyroid screening.",
      "Protect developing giant joints by limiting forced running, jumping, and frequent stairs until 18 to 24 months, and keep body weight strictly lean for life.",
      "Split daily adult food into two or more meals, keep activity calm around mealtimes, recognize emergency bloat signs (unproductive retching, swollen tight belly, sudden restlessness), and discuss prophylactic gastropexy with a veterinarian.",
      "Prevent heatstroke with cool indoor spaces in warm weather, wipe drool from lip folds daily, dry the double coat completely after baths, and inspect drop ears weekly.",
      "Keep up with annual veterinary wellness exams (twice yearly for seniors), core vaccinations, and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia evaluation prior to breeding (at 24 months of age or older)",
      "Radiographic elbow dysplasia evaluation prior to breeding (at 24 months of age or older)",
      "Eye examination by a board-certified veterinary ophthalmologist",
      "Cardiac examination by a board-certified veterinary cardiologist (at 24 months of age or older)",
      "DNA test for Degenerative Myelopathy (DM), plus optional DNA tests for ARHGEF10 (LPN1) and CNTNAP1 (LPPN3) polyneuropathies and an autoimmune thyroiditis panel"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and arrange routine veterinary dental checkups to maintain strong teeth and healthy gums.",

    earCare:
      "Inspect the close-lying triangular drop ears weekly for moisture, wax, odour, or redness, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Wipe drool from lip folds and neck dewlaps daily to discourage moist fold irritation, dry the thick coat thoroughly after baths, and check elbows and hocks for pressure calluses."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Families in roomy ground-level or rural homes with fenced yards looking for a calm, patient, child-friendly gentle giant",
      "Owners in cool or temperate climates wanting a relaxed, moderate-energy partner for cool-weather walks or carting",
      "Households happy to handle generous drool, heavy seasonal shedding, frequent brushing, and giant-breed food and veterinary budgets",
      "Handlers dedicated to early positive puppy training and careful slow-growth joint protection"
    ],

    notIdealFor: [
      "Small apartments, stair-heavy walk-ups, or households with small cars unable to transport a 120 to 180 lb dog",
      "Spotless-home perfectionists unwilling to keep drool towels handy and manage heavy seasonal fur",
      "Hot, humid outdoor lifestyles lacking reliable air-conditioned indoor cooling",
      "Owners who leave a deeply social dog alone for long workdays or are unprepared for an 8 to 10 year lifespan and giant-breed veterinary expenses"
    ]
  },

  funFacts: [
    "Despite popular cartoons and postcards, the rescue dogs of the Great St. Bernard Pass never carried little brandy barrels around their necks—that romantic myth was invented by Victorian painter Sir Edwin Landseer in an 1820 painting.",
    "The most famous St. Bernard in history, a hospice rescue dog named Barry who died in Bern in 1814, is credited with saving more than forty people lost in Alpine snow; his preserved mount is displayed at the Natural History Museum in Bern.",
    "When Switzerland opened its national dog studbook in February 1884, the very first dog registered was a St. Bernard named Léon, followed by twenty-eight more St. Bernards.",
    "On June 2, 1887, an international canine congress recognized the St. Bernard as a Swiss breed, establishing its lasting place as Switzerland's national dog.",
    "The breed comes in two recognized coat varieties—smooth short-haired ('Stockhaar') and long-haired—and early hospice rescuers actually favoured the short-haired coat because wet snow did not clump and freeze onto it."
  ],

  faq: [
    {
      question: "What is a St. Bernard?",
      answer:
        "The St. Bernard (St. Bernhardshund or Bernhardiner) is a giant Swiss Alpine mountain dog—Switzerland's national dog—famous for historic snow rescues at the Great St. Bernard Pass and loved today as a calm, affectionate family companion."
    },
    {
      question: "How tall and heavy is a St. Bernard?",
      answer:
        "Adult males stand 70 to 90 cm at the withers and typically weigh 140 to 180 lb, while adult females stand 65 to 80 cm and typically weigh 120 to 140 lb."
    },
    {
      question: "How long does a St. Bernard live?",
      answer:
        "Like most giant breeds, the St. Bernard typically lives 8 to 10 years, supported by lean weight control, joint care, and proactive veterinary monitoring."
    },
    {
      question: "Did St. Bernards really carry brandy barrels around their necks?",
      answer:
        "No. That famous image is a romantic myth popularized by nineteenth-century painter Sir Edwin Landseer; real hospice dogs at the Great St. Bernard Pass never carried brandy casks."
    },
    {
      question: "Can a St. Bernard live in an apartment?",
      answer:
        "No. Even though it is quiet and calm indoors, its 120 to 180 lb frame, need to avoid frequent stairs while growing, and space requirements suit a roomy ground-level house with a fenced yard much better."
    },
    {
      question: "Do St. Bernards drool and shed a lot?",
      answer:
        "Yes. Both short-haired and long-haired varieties shed steadily with heavy twice-yearly undercoat blows needing regular brushing (daily during moulting), and their deep lips produce generous drool after drinking, eating, or excitement."
    },
    {
      question: "Are St. Bernards good with children and easy to train?",
      answer:
        "They are famously patient, gentle, and watchful with children (always supervised so toddlers are not accidentally bumped). They are smart and cooperative with calm positive training, though occasionally strong-willed—making early puppy leash training essential before they reach giant size."
    },
    {
      question: "What are the main health concerns for a St. Bernard?",
      answer:
        "Key breed health priorities include hip and elbow dysplasia, acute bloat (gastric dilatation-volvulus), eyelid defects (entropion and ectropion), heart disease such as Dilated Cardiomyopathy, osteosarcoma (bone cancer), epilepsy, Degenerative Myelopathy (DM), and DNA-screenable inherited polyneuropathies (ARHGEF10 and CNTNAP1)."
    }
  ],

  references: [
    "fci-st-bernard-official-standard",
    "fci-st-bernard-nomenclature",
    "skg-st-bernhardshund-profile",
    "akc-st-bernard-official-standard",
    "akc-st-bernard-breed-profile",
    "rkc-st-bernard-breed-standard",
    "rkc-st-bernard-breed-profile",
    "sbca-breeder-referral-health-2024",
    "pmc-letko-2020-st-bernard-cntnap1-lppn3",
    "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
    "pubmed-bech-nielsen-1978-st-bernard-osteosarcoma",
    "wikimedia-st-bernard-dog-001-cassie-j",
    "wikimedia-bernardyn-krotkowlosy-339-pleple2000",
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
          locator: "Taxon: Canis familiaris / Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Domestic dog taxonomy verified via NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-nomenclature",
          role: "verified",
          locator: "Official multilingual names: ST. BERNHARDSHUND - BERNHARDINER, ST. BERNARD, CHIEN DU MONT SAINT-BERNARD - SAINT-BERNARD"
        },
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "Historic 19th-century name: Barry-dog"
        },
        {
          id: "akc-st-bernard-official-standard",
          role: "verified",
          locator: "Official AKC name: Saint Bernard"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Saint Bernard, St. Bernard, Alpine Mastiff, Bernhardiner"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified across FCI Standard No. 61, FCI Nomenclature No. 61, AKC, and The Dog API (added historical name Alpine Mastiff); Cane di San Bernardo is the official Italian Swiss Kennel Club name."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-nomenclature",
          role: "verified",
          locator: "Group 2 Pinscher and Schnauzer - Molossoid and Swiss Mountain and Cattledogs; Section 2.2 Molossian type, Mountain type; Without working trial"
        },
        {
          id: "rkc-st-bernard-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Working Group breed standard"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification phrased without registry, section, or working-trial labels."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "ORIGIN: Switzerland; BRIEF HISTORICAL SUMMARY: Great St. Bernard Pass hospice"
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Switzerland (Great St. Bernard Pass at 2,473 m altitude in the Alps)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Switzerland"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (Switzerland) and Alpine Great St. Bernard Pass origin verified directly from FCI Standard No. 61 and SKG."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (11th-century hospice, 1800 Bonaparte pass crossing, Barry, February 1884 SHSB #1 Léon + 28 registrations, March 15 1884 Basel club, June 2 1887 Swiss national dog recognition), GENERAL APPEARANCE (short-haired and long-haired varieties), IMPORTANT PROPORTIONS (9:10)"
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "2,473 m hospice altitude, 1695 pictorial and 1707 archival hospice records, Barry (>40 lives saved, died 1814 in Bern), definitive FCI recognition 1954-08-28, modern sport roles (mobility, search, mantrailing)"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Patient, watchful family companion and carting/drafting abilities"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 61, SKG, and AKC records."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (9:10 height:length, head >1/3 height, muzzle depth:length ~2:1), HEAD, EYES, EARS, BODY (chest not below elbow), TAIL, LIMBS, GAIT, COAT (Short-haired Stockhaar & Long-haired varieties), COLOUR (mantle and splash-coated with required white markings), SIZE"
        },
        {
          id: "akc-st-bernard-official-standard",
          role: "verified",
          locator: "Scissors or even bite (scissors preferred), well-pronounced dewlap, bushy tail without flag, short-haired and long-haired coat varieties"
        },
        {
          id: "rkc-st-bernard-breed-standard",
          role: "verified",
          locator: "Confirming chest never below elbows, reasonably tight lids without excessive haw, and sound unhurried gait"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All proportions, dual coat varieties, required white markings, head geometry, and anatomical details follow FCI Standard No. 61, AKC Standard, and RKC Standard. The Dog API's generic 19-colour species list was excluded in favour of the official breed colours."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: For males minimum 70 cm, maximum 90 cm; For females minimum 65 cm, maximum 80 cm."
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Die Widerristhöhe beträgt bei Hündinnen 65 bis 80 cm und bei Rüden 70 bis 90 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 71–76 cm, females 66–71 cm"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published centimetres (70 to 90 cm males, 65 to 80 cm females) from FCI Standard No. 61 and SKG. AKC separately publishes 28–30 in (males) / 26–28 in (females), The Dog API lists converted 71–76 cm / 66–71 cm, and RKC sets minimums of 75 cm / 70 cm; the country-of-origin FCI/SKG standard takes precedence."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Weight: 140-180 pounds (male), 120-140 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 64–82 kg, females 54–64 kg"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 61, SKG, and RKC do not publish a numerical weight range; stored verbatim in published pounds (140 to 180 lb males, 120 to 140 lb females) from the AKC breed profile (The Dog API lists converted metric equivalents of 64–82 kg / 54–64 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 8-10 years."
        },
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Under 10 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 8–10 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across AKC breed profile and The Dog API (8–10 years) and consistent with Royal Kennel Club guidance (SKG separately cites approx. 8–12 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming more than once a week."
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Daily brushing necessary during seasonal shedding (Fellwechsel) for both short- and long-haired varieties."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "High drooling level characteristic of heavy-flewed St. Bernards."
        },
        {
          id: "akc-st-bernard-official-standard",
          role: "verified",
          locator: "Well-developed flews and pronounced throat/neck dewlap."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-st-bernard-breed-standard",
          role: "verified",
          locator: "Temperament: Steady, kindly, intelligent, courageous, trustworthy and benevolent."
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Friendly, calm to lively, balanced, sensitive, gentle, occasionally stubborn ('Dickkopf'), trustworthy with strangers yet carries an alert protective instinct, strongly people- and dog-oriented."
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Playful, charming, inquisitive, watchful, patient, careful with children, barks mainly to alert."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Gentle, friendly, calm, patient, loyal, protective"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "cited",
          locator: "Good with children, affectionate with family, alert watchdog barking, moderate exercise level"
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "cited",
          locator: "Gentle, sensitive, occasionally stubborn, strong protective instinct, affectionate"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented gentle child-friendly devotion, low barking, modest energy, and occasional giant-breed stubbornness."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skg-st-bernhardshund-profile",
          role: "cited",
          locator: "Daily brushing during coat changes, extra brushing for long-haired variety, spacious rural/garden living rather than stair-heavy apartments"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "cited",
          locator: "Moderate exercise, carting/drafting activities, family togetherness, early training"
        }
      ],
      verifiedOn: null,
      note:
        "General giant mountain-dog care combining moderate cool-weather exercise and puppy joint protection with regular double-coat brushing and drool/fold hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Exercise: Despite being a large and powerful breed, the St. Bernard only requires a moderate amount of exercise."
        },
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-st-bernard-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day exercise baseline for mature adults"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (30 to 60 minutes) for mature adults; growing giant-breed puppies require strictly moderated low-impact activity."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Un appartement urbain étroit avec beaucoup d'escaliers n'est pas adapté (narrow city apartments with many stairs are unsuitable)."
        },
        {
          id: "rkc-st-bernard-breed-profile",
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
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Recommends a house in the countryside with sufficient space and a garden."
        },
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "Swiss Alpine Great St. Bernard Pass heritage and dense double coat with abundant undercoat."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Dense Alpine double coat provides exceptional cold insulation and requires strict heat protection in hot, humid climates."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "A Saint wants to be with his family, and undesirable behaviors can result if he is regularly left alone for long periods of time."
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Affectionate dog needing abundant contact with people and other dogs."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-st-bernard-breed-profile",
          role: "cited",
          locator: "Large, deep-chested bloat risk awareness"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-breed veterinary nutrition guidance emphasizing slow controlled puppy growth, lean adult weight, and bloat precautions."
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
          id: "sbca-breeder-referral-health-2024",
          role: "verified",
          locator: "Lists common hereditary defects (hip and elbow dysplasia, entropion, epilepsy, heart defects) and CHIC screening requirements (hips, elbows, eyes, cardiac, DM DNA test, optional thyroid)."
        },
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Good Practice tests (BVA/KC Elbow Dysplasia, Eye Scheme, Hip Dysplasia) and Breed Watch Category 3 conformation monitoring."
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "Genes 2020 (PMC7761076, PMID 33261176): CNTNAP1 missense variant (c.2810G>A; p.Gly937Glu) associated with LPPN3 in Saint Bernards and Leonbergers."
        },
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "PLOS Genetics 2014 (PMID 25275565): ARHGEF10 10-bp deletion (c.1955_1958+6del) associated with juvenile-onset inherited polyneuropathy (LPN1) in Leonbergers and Saint Bernards."
        },
        {
          id: "pubmed-bech-nielsen-1978-st-bernard-osteosarcoma",
          role: "verified",
          locator: "J Natl Cancer Inst 1978 (PMID 271748): Elevated familial frequency of osteosarcoma among first-degree relatives of St. Bernard dogs."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes SBCA/CHIC and RKC screening protocols alongside peer-reviewed genetics and oncology publications."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "sbca-breeder-referral-health-2024",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, entropion, epilepsy, heart defects, Degenerative Myelopathy (DM), autoimmune thyroiditis"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Bloat (GDV), hip dysplasia, and eye disease"
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "CNTNAP1-related laryngeal paralysis and polyneuropathy (LPPN3)"
        },
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "ARHGEF10-related juvenile-onset inherited polyneuropathy (LPN1)"
        },
        {
          id: "pubmed-bech-nielsen-1978-st-bernard-osteosarcoma",
          role: "verified",
          locator: "Familial osteosarcoma predisposition in St. Bernards"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Stratifies molecularly characterized polyneuropathies (ARHGEF10, CNTNAP1), familial osteosarcoma, and CHIC-screened orthopaedic/ocular/cardiac/DM conditions from conformation-linked heat, drool-fold, and ear precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "sbca-breeder-referral-health-2024",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, cardiac, DM DNA, and thyroid clearances"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "cited",
          locator: "Bloat warning-sign readiness"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to St. Bernards."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "sbca-breeder-referral-health-2024",
          role: "verified",
          locator: "SBCA/CHIC basic requirements: Hip Dysplasia (min 24 mo, OFA/PennHIP), Elbow Dysplasia (min 24 mo, OFA), ACVO Eye Exam (min 22 mo), Boarded Cardiologist Cardiac Exam (min 24 mo), DM DNA test; optional Autoimmune Thyroiditis."
        },
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Good Practice tests: BVA/KC Elbow Dysplasia, Eye Scheme, and Hip Dysplasia."
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "Supports DNA testing for CNTNAP1 (LPPN3) alongside ARHGEF10 (LPN1) in Saint Bernards."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes SBCA/OFA CHIC, Royal Kennel Club, and peer-reviewed polyneuropathy DNA screenings."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-st-bernard-official-standard",
          role: "cited",
          locator: "Sound strong teeth meeting in a scissors or even bite (scissors preferable)."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "cited",
          locator: "Medium-sized, high- and broad-set triangular drop ears with rounded tips lying close to the cheeks."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-st-bernard-official-standard",
          role: "cited",
          locator: "Well-pronounced throat/neck dewlap and deep upper lips."
        }
      ],
      verifiedOn: null,
      note: "General skin-fold hygiene, moisture drying, and giant-breed pressure-callus prevention guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skg-st-bernhardshund-profile",
          role: "cited",
          locator: "Unsuited to stair-heavy apartments; thrives in spacious homes with gardens"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "cited",
          locator: "Watchful, patient with children, moderate exercise, dislikes long isolation, heavy drool/shedding"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene child-friendly affection against massive space needs, drool, shedding, heat sensitivity, and giant-breed costs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-st-bernard-breed-profile",
          role: "verified",
          locator: "Brandy-cask myth created by Victorian artist Sir Edwin Landseer"
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Barry (>40 lives saved, died 1814, Natural History Museum Bern display); February 1884 SHSB Entry #1 Léon + 28 St. Bernards; June 2 1887 Swiss national dog recognition"
        },
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "Two equally recognized varieties (Short-haired Stockhaar and Long-haired)"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical, museum, cultural, and coat-variety facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-st-bernard-official-standard",
          role: "verified",
          locator: "Origin (Switzerland), height (70-90 cm males / 65-80 cm females), two coat varieties"
        },
        {
          id: "akc-st-bernard-breed-profile",
          role: "verified",
          locator: "Weight (140-180 lb males / 120-140 lb females), lifespan (8-10 years), brandy-cask myth debunked, child friendliness, bloat/hip/eye awareness"
        },
        {
          id: "skg-st-bernhardshund-profile",
          role: "verified",
          locator: "Unsuitability for narrow stair-heavy apartments, daily shedding-season brushing"
        },
        {
          id: "sbca-breeder-referral-health-2024",
          role: "verified",
          locator: "Hip/elbow dysplasia, entropion, epilepsy, heart defects, DM"
        },
        {
          id: "pmc-letko-2020-st-bernard-cntnap1-lppn3",
          role: "verified",
          locator: "CNTNAP1 polyneuropathy"
        },
        {
          id: "pubmed-ekenstedt-2014-st-bernard-arhgef10-lpn1",
          role: "verified",
          locator: "ARHGEF10 polyneuropathy"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 61, SKG, AKC, RKC, SBCA, and peer-reviewed genetics research."
    }
  },

  updatedOn: "2026-12-11"
};
