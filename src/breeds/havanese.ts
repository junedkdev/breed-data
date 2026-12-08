import type { Breed } from "../schema/breed.types";

export const havanese: Breed = {
  slug: "havanese",
  name: "Havanese",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Bichon Havanais",
    "Bichón Habanero",
    "Havaneser",
    "Havana Silk Dog",
    "Chien de soie de la Havane",
    "Havannankoira"
  ],

  group:
    "Companion and Toy Dogs; Section 1.1 — Bichons and related breeds, Bichons (without working trial; also classified in the Toy group)",

  origin: {
    country: "Cuba",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Havanese_Image_1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Havanese_Image_1.jpg",
      title: "Havanese Image 1.jpg",
      description:
        "An adult white Havanese outdoors, clearly displaying its long silky wavy untrimmed coat, large dark almond-shaped eyes with black rims, solid black nose, dropped fringed ears, and cheerful expressive charm.",
      creator: "Brent Soderberg",
      uploader: "Flickr upload bot",
      capturedOn: "2006-07-20",
      uploadedOn: "2008-03-30",
      width: 2592,
      height: 1944,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Brent Soderberg, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Havanese_Image_1.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Jazzy_Havanezer.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Jazzy_Havanezer.JPG",
      title: "Jazzy Havanezer.JPG",
      description:
        "An adult female Havanese photographed outdoors, showcasing her sturdy slightly rectangular small frame, abundant soft flowing double coat, feathered high-set tail, and lively alert stance.",
      creator: "Scheepers100",
      uploader: "Scheepers100",
      capturedOn: "2011-10-16",
      uploadedOn: "2013-04-11",
      width: 4912,
      height: 3264,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Scheepers100, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Jazzy_Havanezer.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "The national dog of Cuba—a sturdy, low-set, and vivacious little bichon celebrated for its long silky wavy coat in a rainbow of colours, buoyant springy gait, minimal shedding, quick trick-learning wit, and irresistibly affectionate clownish charm.",

    description:
      "The Havanese—known across Europe as the Bichon Havanais—is a small, sturdy, moderately boned companion dog brimming with lively charm and athletic agility without ever appearing coarse or fragile. Slightly longer than tall in a crisp rectangular outline (4:3 body-length-to-height ratio), it features a straight topline that rises subtly over a short muscular loin to a gently inclined croup, a deep well-sprung ribcage, straight parallel medium-boned legs with a short upper arm that drives its hallmark elastic, springy gait, small tight slightly elongated feet, and a high-set silky plumed tail curving gracefully over the back. Its broad, slightly rounded skull (with a moderate stop and flat cheeks) pairs with a clean tapering muzzle, solid black pigment on the nose, lips, and eye rims (brown permitted on chocolate dogs), a regular scissor bite, large warm dark brown almond eyes radiating mischievous kindness, and high-set dropped ears covered in long fringes that lift lightly at the base when alert. Wrapped in an abundant, feather-light, silky 12 to 18 cm flat or wavy untrimmed coat—which can also form natural tassel-like cords and appears across rich fawns, blacks, chocolates, sables, reds, creams, whites, and particolours—the Havanese is a bright, sociable, adaptable extrovert equally content entertaining city apartment dwellers or shining in obedience and agility.",

    history:
      "The only dog breed native to Cuba, the Havanese descends from the ancient bichon family that evolved along the Spanish and Italian coasts of the Western Mediterranean—making it a close historical cousin of the Bolognese, Bichon Frise, Maltese, and Coton de Tulear. Carried across the Atlantic to Cuba during the colonial era by Spanish settlers and ocean-going Italian captains, these silky lapdogs became treasured companions of aristocratic Havana families (with their characteristic warm tobacco-brown shade reinforcing the breed's link to Havana). When political upheaval swept Cuba in the mid-twentieth century, the original island lines nearly vanished; however, a small handful of dogs brought out by families fleeing to the United States—and later shared with European enthusiasts via the Netherlands—saved the breed from extinction. Granted definitive international recognition in September 1963 and full American recognition in 1996 (after a dedicated U.S. society formed in 1979), the Havanese has surged in popularity worldwide as a cheerful, long-lived, city-friendly family companion.",

    originalPurpose:
      "Devoted aristocratic lapdog, lively household companion, and alert family alarm dog in colonial Cuba.",

    currentRoles: [
      "Cheerful, adaptable urban and suburban family companion",
      "Natural trick dog and canine-sports competitor (agility, obedience, rally, musical freestyle, and tracking)",
      "Sensitive, people-loving therapy and assistance companion"
    ]
  },

  physical: {
    sizeCategory: "Toy",

    height: {
      unit: "cm",
      male: {
        min: 23,
        max: 27
      },
      female: {
        min: 23,
        max: 27
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 7,
        max: 13
      },
      female: {
        min: 7,
        max: 13
      }
    },

    lifespanYears: {
      min: 14,
      max: 16
    },

    coatType:
      "Abundant, soft, silky, lightweight coat measuring 12 to 18 cm long in adults—lying flat or in soft waves (or naturally separating into tassel-like cords) over a light, undeveloped, or occasionally absent woolly undercoat. Naturally shown untrimmed (aside from tidying hair on the feet and sanitary areas, though many household pets wear a shorter clip for ease); harsh, wiry, or short smooth coats are disqualifying.",

    coatLength: "Long",

    coatColors: [
      "Fawn in all shades (from pale cream and gold to deep red and sable, with or without slight black overlay)",
      "Havana-brown, chocolate, tobacco, and reddish-brown (chocolate dogs carry solid brown pigment on nose, lips, and eye rims)",
      "Black, silver, black-and-tan, and rarely pure white",
      "Particolour, Irish pied, tricolour, and patched or tan-marked combinations across accepted colours (merle is unacceptable in British rings; complete lack of pigment on nose or eye rims is disqualifying)"
    ],

    sheddingLevel:
      "Low; the long silky coat sheds minimally compared with dense double-coated breeds, trapping loose hairs inside the coat until brushed out",

    droolingLevel:
      "Low; fine, lean, tight-fitting lips keep everyday drooling virtually absent",

    distinctiveFeatures: [
      "Sturdy, low-set, moderately boned little bichon with a rectangular 4:3 body-length-to-withers-height ratio—neither coarse nor fragile",
      "Height at the withers of 23 to 27 cm (tolerance of 21 to 29 cm; outside limits disqualified)",
      "Adult weight typically 7 to 13 pounds in proportion to bone and frame",
      "Signature straight topline rising slightly over a short muscular loin to a higher, noticeably inclined croup, paired with a short upper arm producing a uniquely buoyant, springy gait",
      "Medium-length head (3:7 ratio to trunk length) with broad flat-to-slightly-rounded skull, moderate stop, flat cheeks, progressive slightly tapering muzzle, and regular scissor bite (complete dentition desirable; missing PM1/M3 tolerated; over-/undershot bite disqualified)",
      "Solid black nose, lips, and eye rims across all colours except chocolate/brown dogs, which carry solid brown pigment (depigmented nose or eye rims disqualified)",
      "Large, dark brown, almond-shaped eyes projecting a soft, kind, slightly mischievous gaze (entropion and ectropion disqualified)",
      "Relatively high-set, broad-based dropped ears covered in long silky fringes, folding neatly along the cheeks without sticking sideways ('propeller ears') or lying plastered flat",
      "High-set tail profusely plumed with long silky hair, carried arched forward over the back in a crozier or loose roll (never docked)",
      "Very long (12 to 18 cm), soft, silky, wavy untrimmed coat—also able to cord naturally—occurring across a wide spectrum of colours and patterns"
    ]
  },

  temperament: {
    traits: [
      "Cheerful, outgoing, vivacious, and irresistibly affectionate—a born charmer with the playful comic timing of a natural clown",
      "Deeply people-oriented and devoted to its household, thriving on close companionship with children, adults, and seniors alike",
      "Exceptionally bright, observant, and eager to please—one of the easiest toy breeds to train for tricks, obedience, and agility",
      "Sociable, sweet, and non-quarrelsome with friendly dogs, household pets, and welcomed visitors",
      "Attentive and conscientious alarm watchdog that alerts its family to unusual sounds yet typically keeps nuisance barking to a minimum",
      "Sensitive to prolonged solitary isolation; happiest tucked closely into daily family routines rather than left alone all day"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 5,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Low to moderate; an adaptable, spirited toy companion easily satisfied by 30 to 45 minutes of daily brisk walks, interactive indoor play, and trick training—yet sturdy enough to shine in agility and lively outdoor strolls",

      minutesPerDay: {
        min: 30,
        max: 45
      },

      activities: [
        "Daily neighbourhood walks and relaxed park outings on a light harness and leash",
        "Playful indoor fetch, trick-training sessions, and interactive puzzle games",
        "Beginner-friendly dog sports including agility, obedience, rally, musical freestyle, and tracking",
        "Supervised yard romps inside a securely fenced garden"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "A full-length 12 to 18 cm silky coat demands consistent upkeep—comb and brush thoroughly several times a week (and daily during the 12-to-18-month puppy-to-adult coat transition when heavy tangling peaks) using a pin brush and metal comb to prevent painful mats; many pet owners opt for a shorter puppy trim to simplify daily brushing, while corded coats require careful cord separation and thorough drying.",

      bathing:
        "Bathe every two weeks—or as needed—using a gentle moisturizing canine shampoo and conditioner, rinsing thoroughly and drying completely while combing to prevent tight skin mats.",

      notes: [
        "Wipe the eye corners gently each day to minimize tear staining and keep long forehead hair neat or lightly tied away from the large almond eyes.",
        "Inspect the dropped fringed ears weekly for excess hair, trapped moisture, or wax buildup, cleaning gently with a veterinarian-approved solution when needed.",
        "Trim nails regularly and neaten hair between the foot pads for safe indoor traction.",
        "Brush teeth daily or several times weekly using canine enzymatic toothpaste, as toy breeds readily accumulate tartar."
      ]
    },

    training: {
      difficulty:
        "Easy; exceptionally intelligent, attentive, and eager to win praise, responding enthusiastically to gentle, fun, reward-based training from early puppyhood",

      tips: [
        "Start upbeat, gentle, reward-based puppy training and early house-training immediately (small toy bladders benefit from frequent scheduled outdoor breaks).",
        "Keep lessons playful and varied—Havanese love learning creative tricks, rally cues, and agility obstacles.",
        "Begin calm brushing, combing, and drying habits from early puppyhood so lifelong coat care becomes a relaxing bonding ritual.",
        "Use gentle crate and gradual alone-time practice early to help prevent separation anxiety."
      ],

      socialization:
        "Early, positive exposure to varied people, polite dogs, children, noises, and grooming tables nurtures its naturally bold, outgoing, non-shy charm."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Adaptable to city apartments, small houses, and suburban or country homes across warm and temperate climates—its lightweight silky coat was bred to shade against tropical Cuban sun without overheating",
        "Chilly, wet winter walks benefit from a light waterproof sweater or coat (especially if clipped short) and drying long wet belly and leg hair afterward",
        "Hot humid summer walks belong in cooler morning or evening hours with fresh drinking water"
      ],

      aloneTimeTolerance:
        "Low; bred exclusively as a close human companion, a Havanese left alone for long workdays quickly grows lonely and may develop separation anxiety or vocal restlessness."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced small- or toy-breed dog food formulated with tiny kibble sizes and omega fatty acids for silky coat and skin health.",

    feedingFrequency: {
      puppy:
        "Three to four small measured meals daily until roughly six months of age to maintain steady blood sugar and support healthy growth.",
      adult:
        "Two measured meals daily at consistent times in a quiet spot to maintain lean conditioning.",
      senior:
        "Two portion-controlled meals daily tailored for slower senior metabolism, dental health, and cardiac/joint comfort."
    },

    guidelines:
      "Measure every meal accurately for a compact 7-to-13-pound toy dog—even a single extra pound noticeably burdens its patellas, elbows, hips, and spine. Keep tiny training treats counted inside the daily calorie budget, avoid rich table scraps, and keep cool fresh water continuously available (consulting a veterinarian promptly if unexplained excessive thirst appears).",

    considerations: [
      "Keep adults strictly lean to reduce mechanical stress on kneecaps (patellas), elbows, and hips.",
      "Tiny puppies require frequent small meals to guard against toy-breed hypoglycemia.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Caloric needs differ between active agility Havanese and quieter lap companions. Consult a veterinarian to establish exact gram portions."
  },

  health: {
    overview:
      "The Havanese is widely regarded as a hardy, long-lived toy breed with a typical life expectancy of 14 to 16 years and relatively few severe hereditary conditions, supported by proactive international eye and orthopaedic screening. Two peer-reviewed genetic priorities merit special attention. First, Hereditary Cataracts—documented in 5.0% of 2,581 Norwegian ECVO exams (11.57% in a North American survey), with a 2023 genome-wide association study identifying two significant loci on CFA20 and CFA21 linked to posterior polar cataract (alongside cortical and anterior suture-line cataracts, average onset 4.8 years, underscoring why annual ophthalmologist exams must continue well into maturity). Second, Foreleg Conformational Abnormalities / Chondrodystrophy—a 2020 study of 355 Havanese revealed that the chromosome-18 FGF4 retrogene segregates at a 0.975 allele frequency (vs. 0.025 taller non-chondrodystrophic wild type), contributing to shortened/bowed forelegs, short ulna syndrome, and 3.5-fold higher elbow-incongruity risk. Core pre-breeding screening covers radiographic hips, clinical patellar luxation, and annual board-certified ophthalmologist exams (plus British elbow screening), alongside optional BAER hearing (congenital deafness is very rare), congenital and adult-onset cardiac auscultation, thyroid panels, Legg-Calvé-Perthes disease, rare portosystemic liver shunts, and low-incidence sebaceous adenitis (0.8±0.2% in a 2014 breed survey).",

    commonConditions: [
      "Hereditary Cataracts (cortical, anterior suture-line, and posterior polar) — a leading documented ocular priority in Havanese (5.0% prevalence across 2,581 Norwegian ECVO exams; 11.57% in a North American cohort; average onset 4.8 years); a 2023 GWAS mapped two significant loci on CFA20 and CFA21 associated with posterior polar cataract; monitored via mandatory annual board-certified veterinary ophthalmologist exams (alongside lower-incidence cherry eye, retinal atrophy, distichia, and persistent pupillary membranes)",
      "Chondrodysplasia / FGF4-linked Foreleg Abnormalities & Elbow Incongruity ('short ulna') — uneven premature forelimb growth-plate closure causing shortened or bowed forelegs and elbow joint wear; a 2020 study of 355 Havanese found the CFA18 FGF4 retrogene at 0.975 frequency (linked to 3.5x higher elbow-disease risk vs. non-chondrodystrophic dogs), and a 2007 U.S. study noted osteochondrodysplasia as the most frequently observed skeletal anomaly; monitored via careful conformation selection and elbow radiographs",
      "Patellar luxation (slipped kneecaps) — medial or lateral kneecap displacement common in toy breeds, screened via mandatory pre-breeding veterinary clinical patella evaluations (after 1 year of age)",
      "Hip dysplasia (HD) and Legg-Calvé-Perthes Disease (LCPD) — developmental hip-joint laxity (screened via mandatory pre-breeding hip radiographs after age 2 in North American protocols) and juvenile avascular necrosis of the femoral head (onset typically 4 to 12 months, also detected on hip X-rays)",
      "Congenital and adult-onset cardiac disease (heart murmurs / valve disease) and portosystemic liver shunts — developmental and aging-related internal conditions noted in a 2007 breed genetics study and breed club health guidance; annual veterinary cardiac auscultation is strongly advised after age 5 to 6",
      "Autoimmune thyroiditis / hypothyroidism, sebaceous adenitis (low incidence: 0.8±0.2% in a 2014 health survey), rare congenital deafness (screened via optional BAER testing), back pain / intervertebral disc herniation, missing incisors, and toy-breed periodontal disease"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip evaluation (plus elbow evaluation where recommended), veterinary patellar luxation evaluation, and current annual board-certified veterinary ophthalmologist eye examination (ideally backed by repeat eye exams in mature breeding dogs), alongside optional BAER hearing, cardiac, and thyroid clearances.",
      "Avoid breeding dogs exhibiting bowed or shortened chondrodysplastic forelegs or missing dentition, and keep adults strictly lean on measured rations to protect kneecaps, elbows, hips, and back.",
      "Brush teeth daily or several times weekly, comb the long silky coat frequently to prevent skin mats, wipe eye corners daily, and check dropped ears weekly.",
      "Schedule annual veterinary wellness exams—including careful cardiac auscultation each year after age 5 to 6—and maintain core vaccinations and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding (continuing into mature adulthood due to typical 3-to-5-year cataract onset)",
      "Clinical veterinary patellar luxation evaluation (at 1 year of age or older) prior to breeding",
      "Radiographic hip dysplasia evaluation (at 2 years of age or older, also screening for Legg-Calvé-Perthes changes) prior to breeding",
      "Recommended/best-practice radiographic elbow dysplasia evaluation (monitoring FGF4-linked foreleg/elbow incongruity) prior to breeding",
      "Optional pre-breeding screenings: congenital and adult-onset veterinary cardiologist cardiac evaluation, periodic autoimmune thyroiditis laboratory panel, and BAER hearing evaluation (at 6 weeks or older)"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental cleanings to protect the scissor bite and prevent toy-breed periodontal disease.",

    earCare:
      "Inspect the high-set, fringed drop ears weekly for trapped moisture, excess ear-canal hair, wax buildup, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Comb the long, silky coat several times weekly (daily during the 12-to-18-month adult-coat transition) and bathe every couple of weeks with gentle moisturizing products, watching for any unexplained dorsal hair thinning or crusting (evaluating common allergies first and rare sebaceous adenitis if persistent)."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: false,
    apartmentLiving: true,

    idealFor: [
      "First-time dog owners, city apartment dwellers, active seniors, and families with gentle children wanting a cheerful, affectionate, low-shedding 7-to-13-pound companion",
      "Work-from-home or retiree households able to provide close daily company, 30 to 45 minutes of walks/play, and upbeat trick training",
      "Owners who enjoy regular coat brushing and bathing—or visiting a professional groomer for a neat shorter trim",
      "Multi-pet homes and canine-sports beginners looking for a sociable, clownish, highly trainable little dog"
    ],

    notIdealFor: [
      "Households leaving a deeply people-bonded companion alone indoors for long eight-to-ten-hour workdays",
      "Owners unwilling to commit to frequent brushing/combing or routine professional grooming for a fast-tangling silky coat",
      "Endurance runners or extreme outdoor sports enthusiasts wanting a long-distance jogging partner",
      "Homes with rough, unsupervised toddlers who could accidentally injure a delicate 7-to-13-pound toy dog"
    ]
  },

  funFacts: [
    "The Havanese is the only dog breed native to Cuba—descended from Mediterranean bichons carried across the ocean by Spanish and Italian seafarers, and rescued from near-extinction in the mid-twentieth century by a tiny handful of dogs brought to the United States.",
    "Thanks to its uniquely short upper arm combined with lively rear drive, a moving Havanese displays a hallmark elastic, springy bounce in its step that sets its gait apart from other toy breeds.",
    "Although most people picture the Havanese in a flowing brushed silky coat (12 to 18 cm long), the breed's wavy hair can also be allowed to cord naturally into tassel-like cords similar to a miniature Puli.",
    "Historically nicknamed the 'Havana Silk Dog' (*Chien de soie de la Havane*), its lightweight, airy double coat actually evolved to insulate against tropical Cuban sunshine rather than heavy Arctic snow.",
    "Naturally comedic, outgoing, and wickedly smart, Havanese were historically popular circus trick performers and remain standout stars in modern dog agility, rally, musical freestyle, and therapy work."
  ],

  faq: [
    {
      question: "What is a Havanese?",
      answer:
        "The Havanese (Bichon Havanais) is a small, sturdy, silky-coated bichon-type toy dog and the national breed of Cuba, prized worldwide for its cheerful clownish charm, springy gait, minimal shedding, quick trainability, and affectionate family devotion."
    },
    {
      question: "How tall and heavy is a Havanese?",
      answer:
        "Adults stand 23 to 27 cm at the withers (with a tolerance of 21 to 29 cm) and typically weigh between 7 and 13 pounds."
    },
    {
      question: "How long does a Havanese live?",
      answer:
        "A generally robust, long-lived toy breed, the Havanese has a typical life expectancy of 14 to 16 years with lean nutrition, daily dental hygiene, and routine veterinary care."
    },
    {
      question: "Can a Havanese live in an apartment and with first-time owners?",
      answer:
        "Yes—its compact 7-to-13-pound frame, adaptable disposition, low-to-moderate exercise needs (30 to 45 minutes daily), typically restrained watchdog barking, and eager trainability make it one of the finest breeds for apartments, seniors, and first-time owners—provided it is not left alone all day."
    },
    {
      question: "Do Havanese shed, and how much grooming do they need?",
      answer:
        "They shed minimally, making them tidy indoor companions, but their long 12 to 18 cm silky coat requires high grooming commitment: comb several times a week (daily during the 12-to-18-month adult-coat change) and bathe roughly every two weeks to prevent painful mats—or keep the coat in a shorter pet trim."
    },
    {
      question: "Are Havanese good with children, other dogs, and training?",
      answer:
        "Yes—they are famously gentle, playful, sociable, and non-quarrelsome with respectful children and other dogs, and their eager-to-please intelligence makes them easy to train for obedience, tricks, agility, and therapy work."
    },
    {
      question: "What coat colours do Havanese come in?",
      answer:
        "Unlike pure-white bichon cousins, Havanese appear across an extraordinary palette including fawn, cream, gold, red, sable, havana-brown/chocolate, tobacco, black, silver, rare pure white, and endless patched, pied, or tricolour combinations (always with solid black pigment—or solid brown on chocolate dogs)."
    },
    {
      question: "What are the main health concerns for a Havanese?",
      answer:
        "Overall a sturdy long-lived toy breed, its main documented screening and clinical priorities are hereditary cataracts (requiring annual veterinary ophthalmologist exams into maturity), chondrodysplasia / FGF4-linked foreleg bowing and elbow incongruity, patellar luxation, hip dysplasia and Legg-Calvé-Perthes disease, congenital or senior heart murmurs, autoimmune thyroiditis, rare liver shunts or sebaceous adenitis, and toy-breed dental tartar."
    }
  ],

  references: [
    "fci-havanese-official-standard",
    "fci-havanese-nomenclature",
    "akc-havanese-official-standard",
    "akc-havanese-breed-profile",
    "rkc-havanese-breed-standard",
    "rkc-havanese-breed-profile",
    "hca-havanese-health-testing-2024",
    "skk-bichon-havanais-profile",
    "scc-bichon-havanais-profile",
    "pmc-bellamy-2023-havanese-cataracts",
    "pmc-bellamy-2020-havanese-fgf4-forelegs",
    "pubmed-starr-2007-havanese-abnormalities",
    "wikimedia-havanese-image-1-soderberg",
    "wikimedia-jazzy-havanezer-scheepers100"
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
          id: "fci-havanese-nomenclature",
          role: "verified",
          locator: "Official multilingual names: BICHON HAVANAIS (FR), HAVANESE (EN), HAVANESER (DE), BICHON HABANERO (ES)"
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Historical French name: 'Chien de soie de la Havane' (Havana Silk Dog)."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Official multilingual and historical names verified from FCI Nomenclature No. 250 and SCC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-nomenclature",
          role: "verified",
          locator: "Group n°9 - Companion and Toy Dogs; Section Bichons and related breeds; Subsection Bichons; Not subject to a working trial."
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "AKC Toy Group."
        },
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Toy Group."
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
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "ORIGIN: Cuba; PATRONAGE: FCI; BRIEF HISTORICAL SUMMARY: Developed from Western Mediterranean coastal bichons imported early to Cuba."
        },
        {
          id: "fci-havanese-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: CUBA; Country of development: WESTERN MEDITERRANEAN BASIN."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country of origin (Cuba) and Mediterranean development lineage verified directly from FCI Standard No. 250 and FCI Nomenclature No. 250."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "cited",
          locator: "Explicitly notes Havana's origin attribution arose erroneously as a legend from the tobacco-brown coat colour, without restricting official breed origin to a single Cuban province."
        }
      ],
      verifiedOn: null,
      note:
        "FCI Standard No. 250 designates Cuba as country of origin (with Western Mediterranean Basin development) and cautions that linking origin strictly to Havana city arose as a legend; left null rather than guessing."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (Western Mediterranean Spanish/Italian coastal origin, early import to Cuba by Italian captains, disappearance in Cuba after political events, survival in the U.S.A.), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (4/3 body length to height)"
        },
        {
          id: "fci-havanese-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-09-24"
        },
        {
          id: "akc-havanese-official-standard",
          role: "verified",
          locator: "Native dog of Cuba, short upper arm producing characteristic springy gait, untrimmed brushed or corded double coat, slight topline rise from withers to croup"
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "AKC recognition 1996, Havanese Club of America founded 1979, city adaptability, natural trick dog"
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Survival via U.S.A. and reintroduction to Europe via the Netherlands; cousin of Coton de Tulear"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesized in original prose from FCI Standard No. 250 (2016), FCI Nomenclature No. 250, AKC Standard (2011), AKC Profile, RKC, and SCC."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (4/3 body length:height; muzzle = skull; head:trunk 3/7), HEAD (flat-to-slightly-rounded broad skull, moderate stop, black or brown nose, fine lean tight lips, scissor bite tolerating missing PM1/M3, flat cheeks), EYES (quite big almond dark brown, dark brown/black rims; entropion/ectropion/depigmented rims disqualified), EARS (relatively high, discreet fold, long fringes, neither propeller nor flat), BODY (straight topline slightly arched over loin, inclined croup, well-sprung ribs, well tucked up), TAIL (high crozier or rolled over back, long silky plume), LIMBS/FEET (straight parallel forelegs, ground-to-elbow <= elbow-to-withers, small tight slightly elongated feet), COAT (very long 12-18 cm soft flat/wavy topcoat, undeveloped/absent woolly undercoat; untrimmed except minor feet/forehead/muzzle tidying), COLOUR (rarely pure white, fawn, black, havana-brown, tobacco, reddish-brown, patches, tan markings)"
        },
        {
          id: "akc-havanese-official-standard",
          role: "verified",
          locator: "Confirms short upper arm and rear drive creating springy gait, natural corded coat option, undocked plumed tail, solid black pigment (solid brown in chocolate dogs), and disqualifications for coarse/wiry or short/smooth coats and depigmented rims/nose/lips."
        },
        {
          id: "rkc-havanese-breed-standard",
          role: "verified",
          locator: "Confirms merle colour is unacceptable in British rings."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All proportions, 12 to 18 cm silky untrimmed/corded coat, springy gait mechanics, pigmentation rules, colour variety, and disqualifications follow FCI Standard No. 250 (2016), AKC Standard (2011), and RKC Standard (2025)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: From 23 to 27 cm. Tolerance: from 21 to 29 cm."
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "verified",
          locator: "Mankhöjd är 23–27 cm."
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Taille: 23 à 27 cm."
        },
        {
          id: "rkc-havanese-breed-standard",
          role: "cited",
          locator: "RKC Standard lists ideal height 23-28 cm (9-11 in)."
        },
        {
          id: "akc-havanese-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately lists 8.5 to 11.5 inches (ideal 9 to 10.5 in)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of centimetres (23 to 27 cm; tolerance 21 to 29 cm) from FCI Standard No. 250, SKK, and SCC."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Average sizes: Weight: 7-13 pounds."
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "cited",
          locator: "SCC notes approximately 5 kg for females and 6 kg for males."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Neither FCI Standard No. 250, RKC Standard, nor AKC Official Standard publishes formal weight bounds; preserved verbatim in published unit of pounds (7 to 13 lb) from the AKC breed profile."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 14-16 years."
        },
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified directly from AKC breed profile and corroborated by RKC, SKK, and SCC."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds No; Grooming Every day."
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "verified",
          locator: "Om du funderar på bichon havanais: Coat requires heavy grooming but does not shed ('fäller inte')."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Low-shedding long silky coat trapping loose hair until combed out."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "Lips: Fine, lean, tight."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Fine, lean, tight-fitting lips keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Exceptionally bright, easy to train as alarm dog; affectionate, happy, amiable, charmer, playful, bit of a clown; loves children and plays endlessly with them; aggressive or overly shy disqualified."
        },
        {
          id: "akc-havanese-official-standard",
          role: "verified",
          locator: "Temperament: Friendly, playful, alert, intelligent, sweet non-quarrelsome disposition."
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Natural trick dog, attentive watchdog keeping barking to a minimum, vivacious sociable extrovert."
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Very sociable with humans and other dogs, little barker by nature yet alerts when needed, eager to please."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-havanese-breed-profile",
          role: "cited",
          locator: "Intelligent, outgoing, funny, affectionate with family, great with children and dogs, easy to train, restrained alarm barking"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented maximum family affection, child and dog sociability, high trainability, low independence, and moderate energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-bichon-havanais-profile",
          role: "cited",
          locator: "Heavy coat care: regular combing (daily at 1-1.5 years adult-coat transition to prevent painful mats), bath every 14 days; agility/obedience/tracking/tricks"
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "cited",
          locator: "Comb several times weekly, bathe twice monthly with thorough drying; early grooming habituation; adapts to apartments and houses"
        },
        {
          id: "akc-havanese-breed-profile",
          role: "cited",
          locator: "Option to brush full coat, cord naturally, or clip short for pets; moderate daily walks and interactive play"
        }
      ],
      verifiedOn: null,
      note:
        "General companion toy-breed care pairing high silky-coat combing/bathing upkeep and close daily family time with gentle positive training and moderate exercise."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 30 minutes per day."
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Låg (low-to-moderate), yet enjoys agility, obedience, tracking, and tricks."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "cited",
          locator: "Up to 30 minutes per day baseline"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (30 to 45 minutes) suited to a sturdy, playful small companion."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Flat/Apartment."
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Vivre en ville: Happy in both apartment and house, city and country."
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Ideal city dog adapting smoothly to urban living."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden."
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Adapts equally well to houses and countryside."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "Cuban and Western Mediterranean origin with lightweight silky long coat and undeveloped/absent undercoat."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-havanese-breed-profile",
          role: "cited",
          locator: "Bred specifically as a close human companion craving attention and togetherness."
        }
      ],
      verifiedOn: null,
      note: "General toy companion-breed behavioural guidance regarding prolonged solitary hours."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-bichon-havanais-profile",
          role: "cited",
          locator: "Alimentation: Age- and weight-appropriate complete food fed in one or two quiet scheduled meals with continuous fresh water (consult vet for excessive thirst)."
        }
      ],
      verifiedOn: null,
      note:
        "General toy-breed veterinary nutrition guidance emphasizing lean portion control and frequent puppy meals."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-bichon-havanais-profile",
          role: "cited",
          locator: "Recommends scheduled adult feeding at consistent times."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hca-havanese-health-testing-2024",
          role: "verified",
          locator: "HCA/OFA CHIC requirements (Hips >=2 yr, Patellas >=1 yr, annual CAER Eye exams); optional TOP PAW tests (BAER hearing, congenital & adult-onset Cardiac, Thyroid); documents LCPD, Chondrodysplasia (CD), and Sebaceous Adenitis (0.8+/-0.2% in 2014 Health Survey)."
        },
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Good Practice (BVA/KC/ISDS Eye Scheme) and Best Practice (BVA/KC Elbow Dysplasia Scheme)."
        },
        {
          id: "pmc-bellamy-2023-havanese-cataracts",
          role: "verified",
          locator: "Canine Med Genet 2023 (PMC10142750, PMID 37118843): 5.0% cataract prevalence in 2,581 Norwegian ECVO exams (11.57% in North American study); average onset 4.8 yr; two significant GWAS loci on CFA20 and CFA21 for posterior polar cataract; stresses repeat eye exams in older breeding dogs."
        },
        {
          id: "pmc-bellamy-2020-havanese-fgf4-forelegs",
          role: "verified",
          locator: "Canine Med Genet 2020 (PMC7720493, PMID 33372642): 355 Havanese tested for CFA18 FGF4 retrogene (allele frequency 0.975 mutant vs. 0.025 wild type); wild-type carriers taller (31.3 vs. 26.4 cm); links chondrodystrophy to bowed forelegs, short ulna, and 3.5x elbow disease risk."
        },
        {
          id: "pubmed-starr-2007-havanese-abnormalities",
          role: "verified",
          locator: "J Hered 2007 (PMID 17621585): Documents osteochondrodysplasia (OCD), cataracts, portosystemic liver shunts, heart murmurs, and missing incisors in Havanese."
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "verified",
          locator: "Notes patellar luxation, back pain, and intervertebral disc herniation alongside long lifespan."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes HCA/OFA CHIC (2024), Royal Kennel Club, SKK, and three peer-reviewed Havanese genetics publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-bellamy-2023-havanese-cataracts",
          role: "verified",
          locator: "Hereditary cataracts (5.0% Norway ECVO / 11.57% North America; CFA20 & CFA21 loci for posterior polar cataract)"
        },
        {
          id: "pmc-bellamy-2020-havanese-fgf4-forelegs",
          role: "verified",
          locator: "CFA18 FGF4 retrogene (0.975 frequency) and bowed forelegs / short ulna / elbow incongruity"
        },
        {
          id: "hca-havanese-health-testing-2024",
          role: "verified",
          locator: "Patellar luxation, hip dysplasia, LCPD, chondrodysplasia, congenital/adult-onset cardiac disease, autoimmune thyroiditis, sebaceous adenitis (0.8+/-0.2%), and rare congenital deafness"
        },
        {
          id: "pubmed-starr-2007-havanese-abnormalities",
          role: "verified",
          locator: "OCD, cataracts, liver shunts, heart murmurs, and missing incisors"
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "verified",
          locator: "Patellar luxation, back pain, and disc herniation"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies peer-reviewed cataract and CFA18 FGF4 foreleg/elbow findings, CHIC-screened orthopaedic and ocular priorities, developmental cardiac/liver-shunt reports, and low-incidence thyroid/SA/BAER conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hca-havanese-health-testing-2024",
          role: "cited",
          locator: "CHIC hip, patella, annual eye clearances; annual cardiac auscultation after age 5-6; avoiding chondrodysplastic breeding stock"
        },
        {
          id: "pmc-bellamy-2023-havanese-cataracts",
          role: "cited",
          locator: "Repeat eye exams into mature adulthood"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Havanese."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hca-havanese-health-testing-2024",
          role: "verified",
          locator: "CHIC required: OFA Hips (>=2 yr), OFA Patellas (>=1 yr), annual CAER Eye exams; Recommended TOP PAW additional tests: BAER hearing (>=6 wk), Congenital & Annual Adult-Onset Cardiologist Cardiac exams, and periodic Thyroid panels."
        },
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Good Practice (BVA/KC/ISDS Eye Scheme) and Best Practice (BVA/KC Elbow Dysplasia Scheme)."
        },
        {
          id: "pmc-bellamy-2023-havanese-cataracts",
          role: "verified",
          locator: "Supports repeat eye screenings in older breeding Havanese due to 4.8-year average cataract onset."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes HCA/OFA CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "cited",
          locator: "Scissor bite; complete dentition desirable."
        },
        {
          id: "pubmed-starr-2007-havanese-abnormalities",
          role: "cited",
          locator: "Notes missing incisors among developmental traits in Havanese."
        }
      ],
      verifiedOn: null,
      note: "Standard toy-breed home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "cited",
          locator: "Dropped fringed ears falling along the cheeks with a discreet fold."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hca-havanese-health-testing-2024",
          role: "cited",
          locator: "Notes allergies and low-incidence sebaceous adenitis (0.8+/-0.2% in 2014 survey) as dermatological considerations."
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "cited",
          locator: "Daily combing during 12-to-18-month adult-coat transition prevents painful matting."
        }
      ],
      verifiedOn: null,
      note: "General silky-coat mat-prevention and skin-monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-havanese-breed-profile",
          role: "cited",
          locator: "Small size, flat/apartment suitability, up to 30 min daily exercise, daily grooming, non-shedding"
        },
        {
          id: "akc-havanese-breed-profile",
          role: "cited",
          locator: "Ideal city dog, playful sociable extrovert, easy to train, restrained barking"
        },
        {
          id: "skk-bichon-havanais-profile",
          role: "cited",
          locator: "Ideal family companion requiring substantial coat upkeep"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing apartment adaptability, minimal shedding, child/dog friendliness, and easy trainability against high coat-grooming demands and low alone-time tolerance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "Only breed native to Cuba, Western Mediterranean coastal bichon ancestry, rescue of lines via the U.S.A., 12-18 cm silky coat"
        },
        {
          id: "akc-havanese-official-standard",
          role: "verified",
          locator: "Short upper arm producing hallmark springy gait, and natural corded-coat option"
        },
        {
          id: "scc-bichon-havanais-profile",
          role: "verified",
          locator: "Historical nickname 'Chien de soie de la Havane' (Havana Silk Dog)"
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Natural trick-dog instincts and agility/therapy versatility"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified historical, biomechanical, coat, and performance facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-havanese-official-standard",
          role: "verified",
          locator: "Origin (Cuba), height (23-27 cm; 21-29 cm tolerance), 12-18 cm silky coat, wide colour range"
        },
        {
          id: "akc-havanese-breed-profile",
          role: "verified",
          locator: "Weight (7-13 lb), lifespan (14-16 years), apartment/city suitability, restrained barking, corded/clipped pet coat options"
        },
        {
          id: "rkc-havanese-breed-profile",
          role: "verified",
          locator: "Low shedding, daily grooming, up to 30 min daily exercise, eye/elbow screenings"
        },
        {
          id: "hca-havanese-health-testing-2024",
          role: "verified",
          locator: "CHIC hip/patella/annual eye clearances, cardiac, thyroid, LCPD, CD, SA"
        },
        {
          id: "pmc-bellamy-2023-havanese-cataracts",
          role: "verified",
          locator: "Hereditary cataracts GWAS and mature-dog eye screening"
        },
        {
          id: "pmc-bellamy-2020-havanese-fgf4-forelegs",
          role: "verified",
          locator: "CFA18 FGF4 foreleg bowing / elbow incongruity"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 250, AKC, RKC, HCA, SKK, SCC, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
