import type { Breed } from "../schema/breed.types";

export const rottweiler: Breed = {
  slug: "rottweiler",
  name: "Rottweiler",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Rottie",
    "Rottweiler Metzgerhund",
    "Rottweil Butcher's Dog"
  ],

  group:
    "Pinscher and Schnauzer Type, Molossoid Breeds, and Swiss Mountain and Cattle Dogs; Section 2.1 — Molossian type, Mastiff type (with working trial; also classified in the Working group)",

  origin: {
    country: "Germany",
    region: "Rottweil (Baden-Württemberg)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rottweiler.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Rottweiler.jpg",
      title: "Rottweiler.jpg",
      description:
        "An adult male Rottweiler outdoors with a natural undocked tail, clearly displaying its compact powerful black coat with sharply defined rich tan markings, broad muscular chest, and alert confident stance.",
      creator: "Dr. Manfred Herrmann (Allgemeiner Deutscher Rottweiler-Klub e.V.)",
      uploader: "Caronna",
      capturedOn: null,
      uploadedOn: "2005-06-20",
      width: 1000,
      height: 760,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Dr. Manfred Herrmann (Allgemeiner Deutscher Rottweiler-Klub e.V.), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Rottweiler.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rottweiler_portrait.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Rottweiler_portrait.jpg",
      title: "Rottweiler portrait.jpg",
      description:
        "A close-up portrait of a Rottweiler outdoors in Portugal, highlighting its broad moderately arched skull, warm dark brown almond eyes, high-set triangular drop ears, black nose, and crisp tan cheek and brow markings.",
      creator: "Pedro Simões",
      uploader: "Flickr upload bot",
      capturedOn: "2006-04-08",
      uploadedOn: "2007-06-08",
      width: 3216,
      height: 2136,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Pedro Simões, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Rottweiler_portrait.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "A stalwart, powerfully muscled, and self-assured large German working Molossoid descending from Roman drover dogs in Rottweil, celebrated for its gleaming black-and-tan coat, effortless trotting endurance, calm protective devotion, and all-purpose service versatility.",

    description:
      "The Rottweiler—affectionately nicknamed the 'Rottie'—is a medium-to-large, compact, and powerfully built working dog combining abundant strength with noble proportion, agility, and endurance. Neither heavy and lumbering nor light and leggy, it stands slightly rectangular (body length exceeding withers height by at most 15 percent) with a roomy deep chest reaching roughly half shoulder height, a straight firm back, and muscular hindquarters propelling a steady, harmonious, energy-filled trot. Its medium-length head pairs a broad, moderately arched skull and relatively strong stop with a straight broad tapering muzzle (1:1.5 muzzle-to-skull ratio), broad always-black nose, tight black lips hiding the mouth corners, powerful jaws with a complete 42-tooth scissor bite, warm dark brown almond eyes, and medium-sized high-set triangular pendant ears lying close to the cheeks. Cloaked in a medium-length, coarse, dense, flat-lying black double coat accented by clearly defined rich tan markings over the eyes, cheeks, muzzle, throat, chest, legs, and tail base, the Rottweiler balances calm, devoted, even playful affection inside its family circle with fearless, observant, aloof vigilance toward unfamiliar outsiders—demanding experienced, consistent leadership and generous daily exercise.",

    history:
      "Among the oldest European working breeds, the Rottweiler traces its roots to Roman antiquity, when sturdy mastiff-type drover dogs marched across the Alps alongside Roman legions to herd live cattle rations and guard supply camps. In the southwestern German market town of Rottweil (modern Baden-Württemberg), these Roman drovers interbred naturally with local herding dogs. Over centuries, regional cattle dealers and butchers bred them strictly for working performance—driving stubborn herds to market, pulling heavy meat carts, and guarding farmers and their purses on the road—earning the breed its traditional German name, 'Rottweiler Metzgerhund' ('Rottweil butcher's dog'). When railways and industrialization curtailed cattle droving in the nineteenth century, breed numbers declined steeply until early twentieth-century German police and military trials revealed the Rottweiler's remarkable tracking, courage, and biddability, leading to official police-dog recognition in 1910. A combined breed club formed in Germany in 1901, American recognition arrived in 1931, British exhibition began in 1936, and definitive international recognition followed in January 1955. Today, the Rottweiler serves worldwide as a police, military, search-and-rescue, service, and carting worker as well as a steadfast guardian-companion for responsible, committed owners.",

    originalPurpose:
      "Driving and guarding herds of cattle, pulling butcher and supply carts, and protecting masters and property around the German market city of Rottweil.",

    currentRoles: [
      "Police, military, security, and search-and-rescue working dog",
      "Versatile dog-sports competitor (IGP/IPO, obedience, rally, tracking, herding, and carting/drafting)",
      "Devoted family companion and vigilant home protector for experienced, active households"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 61,
        max: 68
      },
      female: {
        min: 56,
        max: 63
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 50,
        max: 50
      },
      female: {
        min: 42,
        max: 42
      }
    },

    lifespanYears: {
      min: 9,
      max: 10
    },

    coatType:
      "Weather-resistant double coat consisting of a medium-length, coarse, dense, flat-lying outer coat over a soft undercoat (especially essential on the neck and thighs) that must never show through the top coat. Hair grows slightly longer on the backs of the forelegs and hindlegs, while long or wavy coats are disqualified.",

    coatLength: "Short",

    coatColors: [
      "Black with clearly defined rich tan (rust or mahogany) markings on the cheeks, muzzle, throat, chest, and legs, as well as distinct spots above both eyes and beneath the base of the tail",
      "White markings or any coat lacking classic black-and-tan patterning are disqualified"
    ],

    sheddingLevel:
      "Moderate; the dense flat double coat sheds moderately throughout most of the year and blows its undercoat more profusely twice annually in spring and autumn",

    droolingLevel:
      "Low to moderate; tight-fitting black lips concealing the mouth corners and a clean throat without excessive dewlap keep everyday drooling modest compared with looser-flewed mastiffs, though water drinking or excitement can produce mild drool",

    distinctiveFeatures: [
      "Medium-to-large, stalwart, compact, powerfully muscled trotting Molossoid whose body length exceeds height at the withers by at most 15 percent",
      "Height at the withers of 61 to 68 cm for males (65 to 66 cm ideal) and 56 to 63 cm for females (60 to 61 cm ideal)",
      "Working adult weight of approximately 50 kg for males and approximately 42 kg for females",
      "Broad, deep, roomy chest (approximately 50 percent of shoulder height) with well-developed forechest, well-sprung ribs, straight firm back, short deep loin, and non-tucked flanks",
      "Medium-length head broad between the ears with moderately arched forehead, tight head skin (wrinkling lightly only when alert), pronounced zygomatic arches, relatively strong stop, and straight broad tapering muzzle in a 1:1.5 muzzle-to-skull ratio (muzzle under 40 percent of head length faulted)",
      "Broad always-black nose, tight black lips with gums as dark as possible, and broad powerful jaws with complete 42-tooth scissor bite (missing any tooth, overshot/undershot bite, or wry mouth disqualified)",
      "Medium-sized, almond-shaped, dark brown eyes with close-fitting eyelids projecting a calm, good-humoured, self-assured gaze (entropion, ectropion, yellow eyes, or mismatched eye colours disqualified)",
      "Medium-sized, triangular, high- and wide-set pendant ears lying neatly forward against the cheeks, visually broadening the skull",
      "Strong natural tail continuing the topline levelly—reaching roughly to the hocks or slightly longer, hanging at ease and curving gently upward in excitement or movement (kinked, ring, strongly deviated, or natural bobtails disqualified)",
      "Straight parallel heavily boned limbs (45-degree shoulder blade slope), round tight arched feet with hard pads and short black nails, and a coarse flat black-and-tan double coat"
    ]
  },

  temperament: {
    traits: [
      "Good-natured, placid in basic disposition, steady-nerved, self-assured, and fearless—never anxious, cowardly, vicious, or gun-shy",
      "Deeply loyal, loving, and playful within its own family circle (often seeking close physical affection and leaning warmly against its people)",
      "Intelligent, obedient, biddable, and eager to work alongside a fair, confident human partner across demanding tasks",
      "Naturally watchful, territorial, and discerning—observing unfamiliar strangers with calm, self-assured aloofness while remaining ready to protect home and family",
      "Carries substantial working drive, courage, personal integrity, and a mildly stubborn streak that require early structure and firm, fair leadership",
      "Deeply people-oriented and unsuited to prolonged isolation; thrives when living inside the family home with daily mental and physical engagement",
      "Strong physical power and territorial instincts require diligent early socialization, clear boundaries, and careful supervision around unfamiliar dogs and young children"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 2,
      protectiveness: 5,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; a muscular, athletic working trotter needing consistent daily vigorous walking, swimming, trotting, and structured mental work (often two hours daily for fit adults) to preserve lean fitness and calm indoor manners",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Brisk daily walks, steady trotting, and countryside trail hikes on a secure leash",
        "Swimming (a joint-friendly favourite for muscular adult Rottweilers)",
        "Structured working and sporting disciplines including obedience, tracking, rally, carting/drafting, herding, and IGP/IPO",
        "Interactive puzzle work, scent searches, and supervised training inside a large, tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Straightforward coat care—brush once a week with a rubber curry brush or firm bristle brush to keep the coarse flat double coat glossy and clean, stepping up brushing during spring and autumn undercoat sheds.",

      bathing:
        "Bathe periodically as needed using a mild canine shampoo, drying the coat thoroughly afterward—especially around the neck and thighs—to help prevent moist skin irritation.",

      notes: [
        "Trim strong, thick black nails weekly (a rotary nail grinder works particularly well for dense claws).",
        "Inspect the high-set triangular pendant ears weekly—and after every swim—for wax buildup, trapped moisture, or redness, as outer ear infections are a frequent clinical concern.",
        "Brush teeth several times weekly using canine enzymatic toothpaste to keep the complete 42-tooth scissor bite and gums healthy."
      ]
    },

    training: {
      difficulty:
        "Moderate; highly intelligent, eager to please, and capable of elite working titles, yet powerful, protective, and occasionally stubborn—demanding early, lifelong, fair, consistent leadership starting from puppyhood",

      tips: [
        "Enrol in puppy socialization and structured basic obedience classes from eight weeks onward and continue consistent lifelong reinforcement.",
        "Use calm, firm, fair, reward-based discipline without physical roughness or harshness; avoid roughhousing games that can blur bite inhibition or encourage pushy behaviour.",
        "Provide purposeful daily mental jobs—obedience drills, tracking, or carting—so its working mind remains productively fulfilled.",
        "Protect developing large joints by avoiding forced repetitive jumping or endurance road running until skeletal growth plates close around 18 months."
      ],

      socialization:
        "Thorough, positive, ongoing socialization from early puppyhood with varied strangers, friendly dogs, children, and busy public settings is essential to channel strong guarding instincts into composed, safe confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool and temperate four-season climates, where its dense black-and-tan double coat handles brisk autumn and winter outings comfortably",
        "Large houses with sturdy, securely fenced yards where strong working power and guarding alertness can be managed safely",
        "Hot, humid summer weather requires shifting vigorous exercise to cool dawn or dusk hours with deep shade, cool swimming or drinking water, and air-conditioned indoor refuge, as the dark coat absorbs heat quickly"
      ],

      aloneTimeTolerance:
        "Low; a true people-oriented companion that does poorly isolated in outdoor kennels or left alone all day, thriving best living inside the home closely integrated into daily family life."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced large-breed dog food, using a controlled-calcium, moderate-calorie large-breed puppy formula during slow skeletal development.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled large-breed growth formula to support healthy hip and elbow joint development.",
      adult:
        "Two measured meals daily to maintain lean athletic muscle and help reduce acute stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint wellness."
    },

    guidelines:
      "Measure every meal accurately and keep the Rottweiler strictly lean—primary-care veterinary studies document overweight/obesity in over 7% of Rottweilers, and excess weight sharply increases strain on hips, elbows, and cranial cruciate ligaments. Divide adult rations into two smaller meals, allow calm rest before and after eating, count all training treats within the daily calorie budget, and provide cool fresh drinking water continuously.",

    considerations: [
      "Feed growing puppies a balanced large-breed puppy formula with controlled energy and calcium—never add unprescribed calcium supplements.",
      "Because large, deep-chested Rottweilers are susceptible to gastric dilatation-volvulus (GDV / bloat), divide daily adult rations into two meals, avoid vigorous exertion around mealtimes, and know emergency bloat signs.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Caloric demands vary considerably between active working or sporting Rottweilers and quieter household adults. Consult a veterinarian to establish individual feeding quantities."
  },

  health: {
    overview:
      "The Rottweiler is a relatively shorter-lived large breed with a typical life expectancy of 9 to 10 years—a 2017 UK primary-care veterinary study of 5,321 Rottweilers recorded an overall median longevity of 9.0 years (9.5 years in females vs. 8.7 years in males), with cancer/neoplasia (33.0%, notably appendicular osteosarcoma, lymphoma, and histiocytic sarcoma) and inability to stand (16.0%) as the leading causes of death, and overweight/obesity (7.06%), otitis externa (6.14%), and degenerative joint disease (4.69%) among the most frequent clinical diagnoses. Strict international breeding oversight prioritizes radiographic hip and elbow dysplasia clearances, cardiologist heart examinations (screening for congenital subvalvular aortic stenosis / SAS and dilated cardiomyopathy), specialist veterinary ophthalmologist exams (screening for cataracts and disqualifying entropion/ectropion), and DNA testing for two severe autosomal-recessive neurodegenerative disorders mapped in peer-reviewed studies: Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / NVSD, caused by RAB3GAP1:c.743delC) and Leukoencephalomyelopathy (LEMP, caused by NAPEPLD:c.345_346insC). Cranial cruciate ligament rupture, puppy parvovirus vigilance, and deep-chested bloat precautions round out essential veterinary care.",

    commonConditions: [
      "Neoplasia / cancer (especially osteosarcoma, lymphoma, and histiocytic sarcoma) — the leading cause of death in UK primary-care Rottweiler data (accounting for 33.0% of recorded deaths, with an additional 7.1% mass-associated disorders); large-breed bone cancer (osteosarcoma) typically presents as sudden limb lameness or swelling and warrants prompt veterinary imaging",
      "Hip dysplasia (HD), elbow dysplasia (ED), degenerative joint disease, and cranial cruciate ligament rupture (CCLR) — musculoskeletal disorders represent the most frequent clinical disorder group (12.01% overall, with degenerative joint disease at 4.69% in UK primary-care data); pre-breeding radiographic hip and elbow evaluations are mandatory in German and North American breeding rules",
      "Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / Neuronal Vacuolation & Spinocerebellar Degeneration, RAB3GAP1-related) — a fatal autosomal-recessive neurodegenerative disorder presenting around 3 to 4 months of age with noisy breathing/laryngeal paralysis, progressive hind-limb weakness/ataxia, and ocular defects; mapped in 2016 to RAB3GAP1:c.743delC (with 23 carriers identified among 128 clinically normal Rottweilers in the discovery study) and completely preventable via mandatory pre-breeding DNA testing",
      "Leukoencephalomyelopathy (LEMP, NAPEPLD-related) — a juvenile-to-young-adult autosomal-recessive progressive white-matter demyelinating disorder (typical onset 1 to 4 years) causing progressive hind-limb ataxia and weakness; mapped in 2018 to a Rottweiler frameshift variant in NAPEPLD (c.345_346insC; p.Glu116ArgfsTer186) and preventable via pre-breeding DNA testing",
      "Congenital Subvalvular Aortic Stenosis (SAS) and Dilated Cardiomyopathy (DCM) — fibrous narrowing below the aortic valve (for which Rottweilers show strongly elevated relative risk) and adult heart-muscle weakness, actively screened via pre-breeding veterinary cardiologist examinations and echocardiography",
      "Hereditary eye disorders and eyelid faults (entropion, ectropion, cataracts, and PRA) — ocular conditions screened via specialist veterinary ophthalmologist exams (entropion and ectropion are disqualifying structural faults)",
      "Overweight/obesity (7.06%), otitis externa (6.14%), moist skin hot spots (pyotraumatic dermatitis, higher in males at 4.05% vs. 1.76% in females), parvovirus susceptibility in young puppies, and gastric dilatation-volvulus (GDV / bloat)"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip and elbow evaluations (minimum age 24 months in North America; mandatory HD/ED certification in Germany and Britain), cardiac examination by a board-certified veterinary cardiologist (echocardiogram strongly preferred), board-certified veterinary ophthalmologist eye exam, and DNA tests for Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1) and Leukoencephalomyelopathy (LEMP / NAPEPLD).",
      "Keep puppies on a strict veterinarian-guided vaccination schedule (as young Rottweilers are notably vulnerable to severe canine parvovirus) and discuss optimal spay/neuter timing with your veterinarian, noting emerging oncology research on gonadal hormones and longevity.",
      "Keep puppies and adults strictly lean on measured rations to reduce hip, elbow, cruciate-ligament, and arthritis stress, and divide adult meals into two smaller portions with calm post-meal rest as a bloat (GDV) precaution.",
      "Inspect drop ears weekly, dry the double coat thoroughly after swimming or wet weather to prevent hot spots, brush teeth regularly, and seek prompt veterinary attention for any sudden limb lameness, swelling, exercise intolerance, or breathing noise."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation prior to breeding",
      "Radiographic elbow dysplasia (ED) evaluation prior to breeding",
      "Cardiac evaluation by a board-certified veterinary cardiologist (echocardiogram strongly recommended to screen for subvalvular aortic stenosis)",
      "Ophthalmic examination by a board-certified veterinary ophthalmologist prior to breeding",
      "DNA test for Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1:c.743delC) and DNA test for Leukoencephalomyelopathy (LEMP / NAPEPLD:c.345_346insC)"
    ],

    dentalCare:
      "Brush teeth weekly or several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the complete 42-tooth scissor bite and dark gums healthy.",

    earCare:
      "Inspect the high-set triangular drop ears weekly—and after every swim—for excess wax, moisture, odour, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Brush the dense double coat weekly (more often during spring and autumn sheds), dry the coat cleanly after swimming or rain, and watch for moist hot spots (pyotraumatic dermatitis), especially in males."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, confident, responsible dog owners committed to early socialization, lifelong structured training, and strong physical leadership",
      "Active households living in large houses with sturdy, securely fenced yards able to commit 90 to 120 minutes daily to brisk walking, swimming, and obedience or sport training",
      "Working-dog and dog-sport handlers interested in IGP/IPO, obedience, tracking, rally, herding, or carting/drafting",
      "Dog-savvy families with older, respectful children wanting a deeply loving, steady, fiercely loyal home guardian"
    ],

    notIdealFor: [
      "First-time dog owners, passive handlers, or people unable to invest consistently in puppy classes, socialization, and lifelong obedience",
      "Urban apartments, cramped living spaces, or households affected by local housing or insurance breed restrictions",
      "Owners seeking a hands-off outdoor kennel guard dog left isolated from family life",
      "Sedentary households or homes expecting automatic, unsupervised friendliness toward unfamiliar dogs and unannounced visitors"
    ]
  },

  funFacts: [
    "The Rottweiler's traditional German nickname, 'Rottweiler Metzgerhund' ('Rottweil butcher's dog'), recalls centuries when cattle dealers in the town of Rottweil relied on these stalwart dogs to drive herds, pull meat carts, and guard money pouches tied securely around their necks on market day.",
    "Its lineage stretches back nearly two millennia to the hardy Roman drover dogs that crossed the Alps alongside Roman legions to keep live cattle moving behind marching soldiers.",
    "In 1910, after trials proved its calm steadiness, courage, and keen tracking ability, the Rottweiler became one of Germany's earliest officially recognized police dogs.",
    "Despite a commanding 42 to 50 kg guardian silhouette that makes outsiders keep a respectful distance, Rottweilers are famous within their own families for gentle silliness—often leaning heavily against their owners' legs or attempting to climb onto laps like tiny lapdogs.",
    "In 2016 and 2018, veterinary geneticists mapped the exact recessive mutations behind two devastating hereditary neurological disorders in Rottweilers—JLPP (RAB3GAP1) and LEMP (NAPEPLD)—giving responsible breeders DNA tests that can prevent affected puppies altogether."
  ],

  faq: [
    {
      question: "What is a Rottweiler?",
      answer:
        "The Rottweiler ('Rottie') is a stalwart, powerfully built large German working Molossoid descending from Roman drover dogs in the town of Rottweil, renowned for its gleaming black-and-tan double coat, calm protective devotion, and versatility in police, rescue, carting, and companion roles."
    },
    {
      question: "How tall and heavy is a Rottweiler?",
      answer:
        "Adult males stand 61 to 68 cm at the withers (ideally 65 to 66 cm) and weigh approximately 50 kg, while adult females stand 56 to 63 cm (ideally 60 to 61 cm) and weigh approximately 42 kg."
    },
    {
      question: "How long does a Rottweiler live?",
      answer:
        "The typical life expectancy of a Rottweiler is 9 to 10 years (with a large 2017 UK veterinary study recording an overall median lifespan of 9.0 years, averaging slightly longer in females at 9.5 years than in males at 8.7 years)."
    },
    {
      question: "Can a Rottweiler live in an apartment or with first-time owners?",
      answer:
        "Generally no. Its powerful 42 to 50 kg build, high daily exercise needs (90 to 120 minutes), territorial guarding instincts, and need for confident lifelong training suit experienced owners in a large house with a securely fenced yard far better than apartments or first-time owners."
    },
    {
      question: "Are Rottweilers good family dogs and naturally aggressive?",
      answer:
        "A well-bred, thoroughly socialized, and properly trained Rottweiler is calm, steady-nerved, deeply loving, and playful with its own family (best with older, respectful children) while remaining politely aloof and watchful around strangers. However, strong guarding instincts and sheer power mean poor socialization, isolation, or rough handling can lead to serious behavioural problems."
    },
    {
      question: "Do Rottweilers shed, and how much grooming do they need?",
      answer:
        "They shed moderately for most of the year and more heavily twice a year in spring and autumn. Grooming is straightforward: weekly brushing, occasional baths, weekly nail trims (grinders work well on thick black claws), regular toothbrushing, and weekly drop-ear checks."
    },
    {
      question: "Are Rottweilers easy to train?",
      answer:
        "Yes, with the right handler—they are intelligent, biddable, and eager to work in obedience, tracking, carting, and protection sports. Training must begin at eight weeks with puppy socialization and stay fair, consistent, and positive without physical roughness or roughhousing."
    },
    {
      question: "What are the main health concerns for a Rottweiler?",
      answer:
        "Key documented health priorities include cancer (especially osteosarcoma, lymphoma, and histiocytic sarcoma), hip and elbow dysplasia, cruciate ligament tears, congenital subvalvular aortic stenosis (SAS), eye disorders (including entropion and ectropion), obesity, ear infections, bloat (GDV), and two DNA-testable recessive neurological disorders: Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1) and Leukoencephalomyelopathy (LEMP / NAPEPLD)."
    }
  ],

  references: [
    "fci-rottweiler-official-standard",
    "fci-rottweiler-nomenclature",
    "adrk-rottweiler-zuchtordnung-2026",
    "rkc-rottweiler-breed-standard",
    "rkc-rottweiler-breed-profile",
    "akc-rottweiler-breed-profile",
    "arc-rottweiler-mandatory-practices",
    "skk-rottweiler-profile",
    "pmc-oneill-2017-uk-rottweiler-epidemiology",
    "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
    "pmc-minor-2018-leonberger-napepld-lemp",
    "pmc-canine-sas-genetics-2021",
    "wikimedia-rottweiler-adrk-herrmann",
    "wikimedia-rottweiler-portrait-pedro-simoes"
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
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY: Known historically as the 'Rottweil butcher's dog' ('Rottweiler Metzgerhund')."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Historik: Traditional German name 'Rottweiler Metzgerhund'."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Uses common nickname 'Rottie'."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified across FCI Standard No. 147, SKK, and AKC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 2 Pinscher and Schnauzer type, Molossian type, Swiss Mountain- and Cattle Dogs. Section 2.1 Molossian type, Mastiff type. With working trial."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "AKC Working Group"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Working Group"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany; BRIEF HISTORICAL SUMMARY: Region and old free city of Rottweil."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Background: Town in southwest Germany called Rottweil."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Country (Germany) and regional origin (Rottweil, Baden-Württemberg) verified directly from FCI Standard No. 147 and VetCompass literature."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "UTILIZATION (Companion, service and working dog), BRIEF HISTORICAL SUMMARY (Roman legion drover dogs crossing Alps, Rottweil butcher's dog driving cattle and pulling carts, 1910 official police dog recognition), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (body length <= height + 15%)"
        },
        {
          id: "fci-rottweiler-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1955-01-01"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "1901 combined Rottweiler and Leonberger club, 1931 AKC recognition, gentle family protector / aloof with outsiders"
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "1936 UK exhibition at Crufts; police and armed-forces service"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesized in original prose from FCI Standard No. 147 (2018), FCI Nomenclature No. 147, AKC, and veterinary literature."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (body length <= height + 15%; chest depth ~50% height; muzzle:skull 1:1.5), HEAD (broad skull, tight head skin wrinkling slightly when alert, black nose, tight black lips hiding mouth corners, dark gums, complete 42-tooth scissor bite), EYES (almond dark brown, close lids), EARS (medium triangular high/wide pendant), NECK (clean, no excessive dewlap), TAIL (natural level to hocks, upward slight curve in excitement; kink/ring/deviated/bobtail disqualified), LIMBS (45° shoulder blade slope, round tight front feet, short black nails), COAT (medium coarse dense flat top coat + hidden undercoat; long/wavy disqualified), COLOUR (black with clearly defined rich tan markings; white markings disqualified), DISQUALIFYING FAULTS (missing any tooth, entropion/ectropion, yellow/mismatched eyes)"
        },
        {
          id: "rkc-rottweiler-breed-standard",
          role: "verified",
          locator: "Corroborates 50% brisket depth, undercoat essential on neck and thighs, slightly longer hair on foreleg backs and breeches, and dark brown almond eyes"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "All proportions, head ratios, 42-tooth scissor bite, natural tail carriage, coarse double coat, black-and-tan markings, and disqualifications follow FCI Standard No. 147 (2018) and RKC Standard (2025)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at withers: For males is 61 - 68 cm (65 - 66 cm is large - correct height). For bitches is 56 - 63 cm (60 - 61 cm is large - correct height)."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Hanhundar har en mankhöjd på mellan 61–68 cm och tikars mankhöjd är 56–63 cm."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "AKC separately publishes 24-27 inches (male) and 22-25 inches (female)."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Preserved verbatim in published unit of centimetres (males 61 to 68 cm, ideal 65–66 cm; females 56 to 63 cm, ideal 60–61 cm) from country-of-origin FCI Standard No. 147 and SKK."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Males Weight: 50 kg. Bitches Weight: Approximately 42 kg."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "UK primary-care adult median weight: 48.5 kg (IQR 43.0-54.0) for males and 41.5 kg (IQR 37.0-46.4) for females."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "AKC separately publishes 95-135 pounds (male) and 80-100 pounds (female)."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Preserved verbatim in published unit of kilograms (males 50 kg; females approximately 42 kg) from country-of-origin FCI Standard No. 147, closely aligning with UK primary-care medians (48.5 kg males, 41.5 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 9-10 years."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5698930): Overall median longevity 9.0 years (IQR 7.2-10.5); females 9.5 years vs. males 8.7 years (P=0.002)."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified from AKC breed profile and corroborated by large UK veterinary primary-care mortality data."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Grooming: Sheds only very moderately for most of the year, shedding more profusely twice a year in spring and fall."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Short; Grooming Once a week."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Lips: Black, close fitting, corner of the mouth not visible; NECK: clean, free from throatiness, without excessive dewlap."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Close-fitting lips and absence of excessive dewlap keep everyday drooling modest."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Good-natured, placid in basic disposition, very devoted, obedient, biddable, eager to work, self-assured, steady, fearless, alert and even-tempered; anxious/shy/cowardly/vicious/excessively suspicious disqualified."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Loyal, loving, confident guardian; gentle playful and silly with family, self-assured aloofness toward outsiders; people dogs that do poorly isolated."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Friendly basic nature, courageous, stable, strong drive/integrity/some dominance requiring early boundaries and activation."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Loyal/loving with family, aloof with strangers, vigilant guardian, intelligent/trainable yet occasionally stubborn"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Strong drive, integrity, dominance requiring early boundaries and socialization"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented protective vigilance, family loyalty, stranger aloofness, strong working drive, and need for supervised dog interactions."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Weekly brushing, regular baths, weekly toothbrushing and nail trims (grinder effective), swimming/walking/trotting/carting/herding/tracking, early training without roughhousing, indoor family living"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Start training and handling from 8 weeks and attend puppy and basic obedience classes"
        }
      ],
      verifiedOn: null,
      note:
        "General large working-guardian care combining vigorous daily exercise and lifelong positive training with simple weekly grooming."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Muscular athletic breed needing daily exercise; loves swimming, walking, trotting, carting, herding, tracking, and obedience."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for fit adult Rottweilers"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) for mature healthy adults; growing puppies require lower-impact exercise."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Exercise: More than 2 hours per day."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "German alpine/continental origin and dense black flat double coat with soft undercoat."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Training: Rottweilers are 'people dogs' who do not do well isolated from humans and life experiences; living in the owner's home is key."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Overweight/obesity recorded as the second most common specific disorder in UK primary-care Rottweilers (7.06%)."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Nutrition: Prone to getting overweight; watch calorie consumption, weight level, and training treats carefully."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Strict weight management is directly grounded in UK veterinary primary-care obesity prevalence and AKC nutrition guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5698930): 5,321 UK Rottweilers; median longevity 9.0 yr (9.5 yr females, 8.7 yr males); top deaths neoplasia (33.0%), inability to stand (16.0%), mass-associated disorder (7.1%); top diagnoses aggression (7.46%), overweight/obesity (7.06%), otitis externa (6.14%), degenerative joint disease (4.69%); male pyotraumatic dermatitis 4.05% vs. 1.76% female; mentions CCLR, osteosarcoma, lymphoma, histiocytic sarcoma, parvovirus, and DCM."
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "J Vet Intern Med 2016 (PMC4913561): Maps homozygous RAB3GAP1:c.743delC mutation in 8/8 Rottweilers with JLPP/NVSD (onset 3-4 months; 23 carriers among 128 normal Rottweilers)."
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "Sci Rep 2018 (PMC5895582): Identifies Rottweiler autosomal-recessive NAPEPLD frameshift variant (c.345_346insC; p.Glu116ArgfsTer186) causing leukoencephalomyelopathy (LEMP)."
        },
        {
          id: "pmc-canine-sas-genetics-2021",
          role: "verified",
          locator: "PMC8103588 (2021): Reviews canine subvalvular aortic stenosis (SAS) predisposition in Rottweilers."
        },
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "verified",
          locator: "ARC/OFA CHIC mandatory breeding clearances: Hips (>=24 mo), Elbows (>=24 mo), Cardiac Normal (>=24 mo, cardiologist echocardiogram strongly recommended), Ophthalmologist Eyes, and JLPP DNA."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "RKC Good Practice (JLPP DNA, Elbows, Hips) and Best Practice (LEMP-2 DNA, Eye Scheme); Breed Watch Category 2."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesizes UK primary-care epidemiology, German ADRK, UK RKC, US ARC/OFA CHIC screening protocols, and peer-reviewed molecular genetics papers without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Neoplasia (33.0% of deaths; osteosarcoma, lymphoma, histiocytic sarcoma), musculoskeletal disorders (12.01%; DJD 4.69%, CCLR), overweight/obesity (7.06%), otitis externa (6.14%), pyotraumatic dermatitis (4.05% males vs. 1.76% females), parvovirus, and DCM"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "RAB3GAP1:c.743delC Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / NVSD)"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "NAPEPLD:c.345_346insC Leukoencephalomyelopathy (LEMP)"
        },
        {
          id: "pmc-canine-sas-genetics-2021",
          role: "verified",
          locator: "Congenital Subvalvular Aortic Stenosis (SAS) predisposition"
        },
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Entropion and ectropion disqualifying structural faults"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Explicitly stratifies primary-care mortality and prevalence statistics, molecularly mapped recessive disorders (RAB3GAP1 JLPP, NAPEPLD LEMP), congenital cardiac disease (SAS), orthopaedic/ocular screenings, and deep-chested GDV precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "cited",
          locator: "Pre-breeding hip, elbow, cardiologist cardiac/echocardiogram, ophthalmologist eye, and JLPP clearances"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "JLPP, LEMP-2, hips, elbows, and eye screenings"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Careful vaccination regimen and veterinary oncology discussion regarding spay/neuter timing and longevity"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Rottweilers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "verified",
          locator: "CHIC/ARC mandatory tests: Hips (>=24 mo), Elbows (>=24 mo), Cardiac Normal (>=24 mo; cardiologist echocardiogram strongly recommended), Ophthalmologist Eyes, and JLPP DNA."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Good Practice (JLPP DNA, Elbows, Hips) and Best Practice (LEMP-2 DNA, Eye Scheme)."
        },
        {
          id: "adrk-rottweiler-zuchtordnung-2026",
          role: "verified",
          locator: "Mandatory German ADRK HD and ED radiographs (ED required simultaneously with HD since 1996) plus BH and ZTP breeding suitability evaluations."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Summarizes ADRK, Royal Kennel Club, and ARC/OFA CHIC pre-breeding screening panels without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed weekly."
        },
        {
          id: "fci-rottweiler-official-standard",
          role: "cited",
          locator: "Strong complete 42-tooth scissor bite with dark gums."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "Otitis externa recorded in 6.14% of UK primary-care Rottweilers."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "Dermatological disorders recorded in 10.96% of UK Rottweilers, with pyotraumatic dermatitis higher in males (4.05% vs. 1.76% females)."
        }
      ],
      verifiedOn: null,
      note: "General skin, coat-drying, and hot-spot prevention guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "Large house, more than 2 hours daily exercise, needs responsible intelligent owners"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Powerful working dog needing early boundaries from 8 weeks, puppy and obedience classes, and regular mental stimulation"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "People dog unsuited to isolation; loving with family, aloof with outsiders"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing steadfast family loyalty and simple coat care against commanding physical power, guarding instincts, high exercise needs, and necessity of experienced lifelong training."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Roman legion drover-dog ancestry, 'Rottweil butcher's dog' ('Rottweiler Metzgerhund') cattle-driving and carting heritage, and 1910 police-dog recognition"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Playful family silliness and lap-cuddling affection contrasting with imposing guardian presence"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "2016 mapping of RAB3GAP1:c.743delC JLPP mutation"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "2018 mapping of NAPEPLD:c.345_346insC LEMP mutation"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified historical, behavioural, and veterinary-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Origin (Germany / Rottweil), height (61-68 cm males / 56-63 cm females), weight (50 kg males / ~42 kg females), black-and-tan double coat, steady fearless temperament"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Lifespan (9-10 years), shedding/grooming (weekly brushing and nail grinding), training without roughhousing"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, JLPP/LEMP-2/HD/ED/Eye screenings"
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "9.0-year UK median longevity (9.5 yr female / 8.7 yr male), neoplasia, DJD, obesity, otitis externa"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "RAB3GAP1 JLPP DNA screening"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "NAPEPLD LEMP DNA screening"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "FAQ answers synthesize FCI Standard No. 147, ADRK, RKC, AKC, ARC, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-01"
};
