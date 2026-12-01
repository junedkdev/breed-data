import type { Breed } from "../schema/breed.types";

export const labrador_retriever: Breed = {
  slug: "labrador-retriever",
  name: "Labrador Retriever",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Lab",
    "Labrador",
    "Retriever (Labrador)",
    "Retriever du Labrador"
  ],

  group:
    "Retrievers, Flushing Dogs, and Water Dogs; Section 1 — Retrievers (with working trial; also classified in the Sporting and Gundog groups)",

  origin: {
    country: "Great Britain",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retriever_yellow_portrait.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labrador_Retriever_yellow_portrait.jpg",
      title: "Labrador Retriever yellow portrait.jpg",
      description:
        "An adult yellow Labrador Retriever outdoors, displaying its broad clean-cut skull, defined stop, warm brown eyes radiating kindly intelligence, close-hanging ears, and short dense double coat.",
      creator: "Franca",
      uploader: "Pharaoh Hound",
      capturedOn: "2006-12-06",
      uploadedOn: "2007-05-07",
      width: 1280,
      height: 960,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Franca, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Labrador_Retriever_yellow_portrait.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retrievers_black_and_chocolate.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labrador_Retrievers_black_and_chocolate.jpg",
      title: "Labrador Retrievers black and chocolate.jpg",
      description:
        "Two adult Labrador Retrievers—one wholly black and one rich chocolate—outdoors together, showcasing their sturdy short-coupled build, smooth weather-resistant double coats, and friendly attentive expressions.",
      creator: "dmealiffe",
      uploader: "Pharaoh Hound",
      capturedOn: "2006-03-05",
      uploadedOn: "2007-03-22",
      width: 1024,
      height: 768,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by dmealiffe, Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Labrador_Retrievers_black_and_chocolate.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-01"
    }
  ],

  overview: {
    summary:
      "A sturdy, short-coupled, and endlessly good-natured British retrieving gundog descending from Newfoundland water dogs, famous worldwide for its thick rounded 'otter' tail, weatherproof double coat in black, yellow, or chocolate, keen love of water, and unmatched versatility as a family companion, guide dog, and working retriever.",

    description:
      "The Labrador Retriever—universally nicknamed the 'Lab'—is an athletic, strongly built, and remarkably adaptable large retriever combining substance and cold-water endurance with an unmistakably warm, outgoing heart. Short-coupled with a broad deep chest, well-sprung barrel ribs, level topline, and powerful hindquarters driving straight, effortless movement, it balances sturdy working bone with lively agility (never lumbering or overweight). Its clean-cut head pairs a broad skull and defined stop with a powerful non-snipy muzzle, wide well-developed nostrils, neat curving non-pendulous lips, a complete regular scissor bite, medium-sized brown or hazel eyes brimming with kindly intelligence, and close-hanging drop ears set rather far back. Instantly set apart by two signature water-working hallmarks—a short, dense, fairly hard double coat backed by a weather-resistant undercoat in wholly black, yellow (from light cream to fox red), or liver/chocolate, and a medium-length, feather-free 'otter' tail thick at the base and clothed densely all around—the Labrador thrives equally as a soft-mouthed waterfowl retriever, assistance and search-and-rescue partner, and joyful, high-spirited family dog.",

    history:
      "Although perfected as a distinct breed in Great Britain, the Labrador Retriever traces its ancestry across the Atlantic to the traditional St. John's Water Dogs of Newfoundland, where hardy short-coated water dogs helped coastal fishermen haul nets, retrieve escaped cod, and fetch downed ducks from icy North Atlantic waters. In the early 1800s, visiting British aristocrats—notably the Earls of Malmesbury and the Dukes of Buccleuch—admired these tireless dogs and imported them to sporting estates in England and Scotland, with the Earl of Malmesbury credited for giving the breed its name. Early British patrons selectively refined its retrieving skills, soft mouth, and steady temperament, establishing the first dedicated British Labrador society in 1916, securing American recognition in 1917, and earning definitive international recognition in December 1954. Over the past century, while subtle stylistic variations emerged between slightly stockier show-type dogs and leaner, longer-legged field-type dogs (both remaining a single breed), the Labrador Retriever rose to become one of the world's most popular family companions and the foremost breed for guide, assistance, detection, and search-and-rescue work.",

    originalPurpose:
      "Retrieving waterfowl and upland game with a soft mouth across icy coastal waters, marshes, and fields—descending from Newfoundland fishermen's water-retrieving dogs.",

    currentRoles: [
      "Devoted, outgoing family companion",
      "Guide, service, mobility, medical-alert, and therapy assistance dog",
      "Search-and-rescue, narcotics, explosives, and conservation scent-detection dog",
      "Working waterfowl and upland retrieving gundog",
      "Versatile canine-sports competitor (hunt tests, field trials, dock diving, obedience, rally, agility, and tracking)"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 56,
        max: 57
      },
      female: {
        min: 54,
        max: 56
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 65,
        max: 80
      },
      female: {
        min: 55,
        max: 70
      }
    },

    lifespanYears: {
      min: 11,
      max: 13
    },

    coatType:
      "Distinctive short, straight, very dense double coat free of wave or feathering that feels fairly hard to the touch, layered over a soft, thick, weather-resistant undercoat engineered to repel freezing water and shield against dense ground cover.",

    coatLength: "Short",

    coatColors: [
      "Wholly black",
      "Wholly yellow (ranging smoothly from light cream to rich fox red, with subtle shading permitted on ears, back, and underparts)",
      "Wholly liver / chocolate (ranging from light to dark chocolate)",
      "A small white spot on the chest and the rear of the front pasterns is permissible; dilute shades (silver, charcoal, champagne), brindle, tan points, or any other colour combination are unacceptable"
    ],

    sheddingLevel:
      "High; the thick, water-repellent double coat sheds steadily year-round and blows its dense undercoat heavily during seasonal coat changes",

    droolingLevel:
      "Low; clean-cut cheeks, curving non-pendulous lips, and a clean throat free of heavy dewlap keep drooling minimal (though excited food anticipation can briefly trigger drool)",

    distinctiveFeatures: [
      "Strongly built, short-coupled, very active large retriever with sturdy bone and athletic substance—precluding excessive body fat or cloddiness",
      "Ideal height at the withers of 56 to 57 cm for males and 54 to 56 cm for females",
      "Working adult weight typically ranging from 65 to 80 pounds for males and 55 to 70 pounds for females",
      "Broad, deep chest with well-sprung barrel ribs (achieved through rib structure rather than excess weight), level topline, wide strong short-coupled loin, and muscular non-sloping hindquarters",
      "Signature 'otter' tail—very thick at the base, tapering gradually to medium length (no longer than the hock), completely free of feathering and densely clothed all around for a rounded profile; carried gaily without curling over the back (docking disqualified)",
      "Clean-cut broad skull without fleshy cheeks, defined stop, powerful non-snipy muzzle of matching length, wide nostrils, and strong jaws meeting in a perfect regular complete scissor bite (black nose/eye rims on black and yellow dogs; brown on chocolates; completely pink unpigmented nose or eye rims disqualified)",
      "Medium-sized, wide-set brown or hazel eyes projecting an unmistakably kind, friendly, intelligent gaze",
      "Medium-sized, neither large nor heavy drop ears set rather far back and hanging neatly close to the head",
      "Long well-laid-back shoulders roughly matching upper-arm length (~90-degree angulation), straight well-boned forelegs placed well under the body, well-let-down hocks, and round compact feet with well-arched toes and thick pads",
      "Short, dense, weather-resistant double coat in wholly black, yellow (light cream to fox red), or liver/chocolate"
    ]
  },

  temperament: {
    traits: [
      "Kindly, outgoing, good-tempered, and deeply affectionate toward family, children, and strangers alike—with zero trace of aggression or undue shyness",
      "Highly intelligent, keen, biddable, and driven by a strong will to please, making it one of the most versatile service and working breeds",
      "Exuberant, playful, and puppy-like well into adulthood, thriving on active participation in family life",
      "Possesses an exceptional scenting nose, a famously gentle 'soft mouth' for carrying objects, and an enthusiastic passion for swimming and retrieving",
      "Generally sociable and amiable with other dogs when properly socialized",
      "Intensely food-motivated—helpful during positive reward training, yet requiring diligent management against counter-surfing and obesity",
      "Barks moderately to alert or greet rather than incessantly, making a friendly announcer rather than a fierce guard dog"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 5,
      withStrangers: 5,
      protectiveness: 2,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an exuberant, athletic working retriever needing generous daily running, swimming, and retrieving outlets (typically up to two hours or more for fit adults) to avoid hyperactivity or destructive chewing",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Vigorous swimming and water- or land-retrieving sessions with bumpers, balls, or toys",
        "Long brisk daily hikes, jogging (once skeletally mature), and countryside trail walks",
        "Structured canine sports including hunt tests, field trials, dock diving, obedience, rally, agility, and scent tracking",
        "Interactive puzzle feeders, scent searches, and upbeat obedience drills to engage its sharp mind"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Simple, dirt-repelling short coat—brush once a week with a rubber curry brush or slicker brush to clear loose hair, increasing to daily brushing during heavy spring and autumn undercoat blows.",

      bathing:
        "Bathe only occasionally when visibly muddy or odorous using a mild canine shampoo (avoiding frequent detergent shampoos that strip natural water-repelling coat oils).",

      notes: [
        "Inspect and thoroughly dry the close-hanging drop ears weekly—and after every swim—because outer ear infections are one of the breed's most frequent clinical issues.",
        "Trim strong nails regularly whenever pavement or rough trails do not wear them down naturally.",
        "Brush teeth several times weekly using canine enzymatic toothpaste to curb periodontal tartar.",
        "Dry the dense double coat cleanly after swimming or rain to help prevent moist skin hot spots."
      ]
    },

    training: {
      difficulty:
        "Easy; eager to please, highly intelligent, and intensely motivated by food and retrieving rewards—though boisterous puppy strength and enthusiastic mouthiness demand early, consistent manners training",

      tips: [
        "Enrol in positive, reward-based puppy socialization and obedience classes early to teach polite loose-leash walking and calm greetings before this muscular retriever reaches full adult strength.",
        "Provide safe durable chew toys and structured retrieve games to satisfy its natural soft-mouthed desire to carry items.",
        "Use measured portions of its daily kibble as training rewards rather than extra high-calorie treats to protect lean body condition.",
        "Protect growing large-breed joints by avoiding forced endurance running or repetitive high jumping until skeletal growth plates close around 14 to 18 months."
      ],

      socialization:
        "Early, calm exposure to varied people, polite dogs, children, and busy public settings harnesses its naturally exuberant friendliness into poised, gentle manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, wet, coastal, and temperate four-season climates—its dense, weather-resistant double coat excels in icy water and brisk autumn fields",
        "Spacious suburban or rural homes with securely fenced yards and easy access to trails or safe swimming water",
        "Hot, humid summer weather calls for scheduling vigorous fetch and running during cool dawn or dusk hours with reliable shade, cool drinking water, and swimming breaks"
      ],

      aloneTimeTolerance:
        "Low; strongly human-oriented and happiest in the middle of family life, a Labrador Retriever left isolated and under-exercised for long stretches readily develops boredom chewing, digging, or separation stress."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced large-breed dog food, using a controlled-calcium large-breed puppy formula during growth and strictly portion-controlled adult rations to guard against obesity.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled large-breed growth diet to support steady joint development.",
      adult:
        "Two measured meals daily (often served in a slow-feeder bowl) to curb rapid gulping and help reduce acute stomach distension.",
      senior:
        "Two portion-controlled, lower-calorie meals daily tailored for slower metabolism and senior joint comfort."
    },

    guidelines:
      "Strict calorie management is essential for the Labrador Retriever: peer-reviewed canine genetics research revealed that a 14-base-pair deletion in the POMC appetite-regulation gene (carrying roughly a 12% allele frequency in studied Labradors, and even higher in assistance-dog lines) impairs satiety signalling and drives relentless food motivation and weight gain. Measure every meal accurately with a scale, feel ribs easily beneath the dense coat without excess fat, count every training treat inside the daily budget, and keep fresh water continuously available.",

    considerations: [
      "Keep puppies and adults strictly lean—excess body weight markedly accelerates hip dysplasia, elbow dysplasia, cranial cruciate ligament tears, and osteoarthritis.",
      "Because this large, deep-chested breed is susceptible to gastric dilatation-volvulus (GDV / bloat), divide adult meals into two smaller portions, use a slow-feeder bowl for fast eaters, and enforce calm rest before and after eating.",
      "Store all dog food bags, pantry bins, and household rubbish securely out of reach, as food-driven Labs readily ingest unsafe items or overeat.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Caloric needs differ substantially between lean working field dogs, assistance dogs carrying the POMC variant, and lower-activity house companions. Consult a veterinarian to establish exact daily portions."
  },

  health: {
    overview:
      "The Labrador Retriever has a typical life expectancy of 11 to 13 years (a landmark 2018 UK veterinary primary-care study of 33,320 Labradors reported a median lifespan of 12.0 years overall—12.1 years in non-chocolate dogs vs. 10.7 years in chocolate dogs—with musculoskeletal disorders and cancer as the leading causes of death, and otitis externa at 10.4%, overweight/obesity at 8.8%, and degenerative joint disease at 5.5% as the most frequently recorded clinical diagnoses). Thanks to extensive global veterinary research, responsible breeding programmes combine radiographic hip and elbow evaluations and specialist veterinary ophthalmologist exams with targeted DNA screening for several well-characterized Mendelian disorders: Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt retinal disease (STGD / ABCA4), Macular Corneal Dystrophy (MCD), and the dilute coat locus (D locus). Cranial cruciate ligament rupture, POMC-linked obesity, cardiac conditions, ear/skin infections (notably elevated in chocolate dogs in UK primary-care data), and deep-chested bloat precautions complete proactive veterinary care.",

    commonConditions: [
      "Hip dysplasia, elbow dysplasia, degenerative joint disease, and cranial cruciate ligament rupture (CCLR) — major orthopaedic concerns in active large retrievers (degenerative joint disease recorded in 5.5% of primary-care UK Labradors; musculoskeletal disorders accounted for 24.5% of recorded deaths); hip and elbow radiographs are core pre-breeding requirements, and keeping dogs lean reduces joint strain (preliminary evidence also suggests early neutering at <=1 year may elevate CCLR risk, particularly in females)",
      "Overweight / obesity (POMC-associated) — recorded in 8.8% of primary-care UK Labradors (and higher in neutered males); a 2016 landmark study identified a 14-bp POMC exon-3 frameshift deletion (~12% allele frequency in studied cohorts, higher in assistance lines) that disrupts satiety peptides and strongly increases appetite and adiposity",
      "Otitis externa (outer ear infections) and moist skin hot spots (pyo-traumatic dermatitis) — otitis externa was the single most common primary-care diagnosis in UK Labradors (10.4% overall); in that 2018 UK study, chocolate Labradors experienced significantly higher rates of both otitis externa (23.4% vs. 12.8% in black and 17.0% in yellow) and pyo-traumatic dermatitis (4.0% vs. 1.1% in black and 1.6% in yellow)",
      "Exercise-Induced Collapse (EIC, DNM1-related) — an autosomal-recessive neuromuscular syndrome first mapped in Labrador Retrievers in 2008 to a dynamin-1 (DNM1) mutation, triggering non-painful hind-limb weakness and collapse after 5 to 20 minutes of strenuous excitement or exercise; preventable via mandatory pre-breeding DNA testing",
      "Centronuclear Myopathy (CNM, PTPLA/HACD1-related) — an autosomal-recessive early-onset progressive skeletal muscle-wasting myopathy caused by a founder SINE insertion in PTPLA (2012 multi-country testing found a 13.9% global carrier rate across 1,757 Labradors: 19% UK, 13% USA, 11.5% Canada); completely preventable via DNA screening",
      "Hereditary eye disorders (prcd-PRA, Stargardt disease / ABCA4 c.4176insC, Macular Corneal Dystrophy / MCD, and cataracts) — progressive retinal and corneal disorders actively prevented through periodic veterinary ophthalmologist exams and pre-breeding DNA tests",
      "Hereditary Nasal Parakeratosis (HNPK, SUV39H2-related) and Skeletal Dysplasia 2 (SD2, COL11A2-related) — autosomal-recessive breed-specific conditions causing dry crusting/fissuring of the nose tip (SUV39H2 c.972T>G; p.N324K) or mild short-legged disproportionate dwarfism predominantly in working lines (COL11A2 c.143G>C; p.R48P, ~12% European carrier rate at discovery); both preventable via DNA testing",
      "Gastric dilatation-volvulus (GDV / bloat), neoplasia (cancer), and cardiac anomalies — acute life-threatening stomach twisting in deep-chested dogs, senior cancers (accounting for 21.1% of deaths in UK primary-care data), and congenital/acquired heart conditions"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip and elbow evaluations, periodic board-certified veterinary ophthalmologist eye examination, DNA tests for Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), and the dilute coat locus (D locus)—plus regional/line-relevant DNA tests for Stargardt disease (ABCA4), Skeletal Dysplasia 2 (SD2), Macular Corneal Dystrophy (MCD), and a veterinary cardiologist heart exam.",
      "Keep puppies and adults strictly lean throughout life using measured rations and slow-feeder bowls to lower obesity, arthritis, cruciate-ligament, and bloat risks.",
      "Inspect and dry the drop ears thoroughly after every swim (paying particular attention to chocolate-coated dogs), dry the dense double coat after wet outings, and maintain regular toothbrushing.",
      "Avoid forced high-impact jumping or distance running until skeletal maturity, discuss optimal spay/neuter timing with your veterinarian, and maintain annual wellness exams, core vaccinations, and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia evaluation and radiographic elbow dysplasia evaluation prior to breeding",
      "Periodic ophthalmic examination by a board-certified veterinary ophthalmologist",
      "DNA tests for Exercise-Induced Collapse (EIC / DNM1) and Centronuclear Myopathy (CNM / PTPLA)",
      "DNA tests for Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt disease (STGD / ABCA4), and Macular Corneal Dystrophy (MCD)",
      "Dilute coat locus (D locus) DNA test to confirm standard pigmentation and congenital/advanced cardiac examination by a veterinary cardiologist"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to prevent periodontal disease (recorded in 4.2% of primary-care UK Labradors) and protect the complete scissor bite.",

    earCare:
      "Inspect and gently dry the close-hanging drop ears weekly—and thoroughly after every swim or bath—to prevent excess moisture, wax buildup, and outer ear infections.",

    skinCare:
      "Brush the dense double coat weekly (daily during heavy moults), dry the undercoat completely after swimming, and check the skin for moist hot spots (pyo-traumatic dermatitis), ticks, or fatty benign lipomas in mature dogs."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families with children wanting a joyful, patient, outgoing, deeply affectionate companion",
      "Committed first-time dog owners prepared to invest in puppy obedience classes, strict meal measuring, and 90 to 120 minutes of vigorous daily exercise",
      "Waterfowl hunters, outdoor swimmers, hikers, and dog-sport enthusiasts competing in hunt tests, dock diving, obedience, rally, or agility",
      "Assistance, therapy, and search-and-rescue programmes seeking an extraordinarily biddable, food-motivated, gentle-mouthed partner"
    ],

    notIdealFor: [
      "Sedentary households or small apartments unable to meet high daily running, swimming, and retrieving energy",
      "Fastidious housekeepers unwilling to manage abundant year-round shedding and heavy seasonal undercoat blows",
      "Owners who leave a deeply social dog alone indoors for long workdays without daytime exercise or companionship",
      "People seeking a suspicious, fierce territorial guard dog rather than a friendly greeter"
    ]
  },

  funFacts: [
    "Despite its name, the Labrador Retriever's ancestors came primarily from Newfoundland—where coastal fishermen used short-coated St. John's Water Dogs to retrieve fishing nets and icy-water ducks—before British aristocrats like the Earl of Malmesbury refined and named the breed in Great Britain.",
    "Its thick, feather-free, densely furred 'otter' tail acts as an active rudder while swimming through cold choppy water, steering the dog effortlessly during long retrieves.",
    "In 2016, University of Cambridge researchers discovered why so many Labradors seem endlessly hungry: a 14-base-pair deletion in the POMC appetite gene—present at roughly 12% allele frequency overall and even more common in assistance-dog lines—blunts fullness signals while boosting food-reward trainability.",
    "Only three wholly solid coat colours are authentic to the breed—black, yellow (spanning light cream to deep fox red), and liver/chocolate—and a single litter can naturally contain puppies of all three colours.",
    "A landmark 2018 UK veterinary study of over 33,000 Labrador Retrievers found that chocolate-coated Labradors had a shorter median lifespan (10.7 years vs. 12.1 years in black and yellow dogs) and roughly twice the prevalence of ear infections and skin hot spots, likely reflecting narrower breeding pools used to select for the recessive brown gene."
  ],

  faq: [
    {
      question: "What is a Labrador Retriever?",
      answer:
        "The Labrador Retriever ('Lab') is a sturdy, short-coupled, outgoing large retrieving gundog perfected in Great Britain from Newfoundland water dogs, famous for its water-repelling double coat, thick rounded 'otter' tail, gentle mouth, and exceptional versatility as a family pet, hunter, and service dog."
    },
    {
      question: "How tall and heavy is a Labrador Retriever?",
      answer:
        "Adult males ideally stand 56 to 57 cm at the withers and typically weigh 65 to 80 pounds in working condition, while adult females ideally stand 54 to 56 cm and typically weigh 55 to 70 pounds."
    },
    {
      question: "How long does a Labrador Retriever live?",
      answer:
        "The typical life expectancy of a Labrador Retriever is 11 to 13 years, with a large 2018 UK veterinary study reporting an overall median lifespan of 12.0 years (longer in black and yellow dogs than in chocolate dogs). Keeping a Lab strictly lean is one of the best ways to support a longer, healthier life."
    },
    {
      question: "What colours do Labrador Retrievers come in—are 'silver' or 'fox red' Labradors recognized?",
      answer:
        "Only three solid colours are accepted: wholly black, wholly yellow, and wholly liver/chocolate. Fox red is a rich dark shade of yellow and is completely accepted, whereas dilute shades such as silver, charcoal, and champagne are not accepted."
    },
    {
      question: "Can a Labrador Retriever live in an apartment?",
      answer:
        "Generally no. Although adaptable and affectionate indoors once tired out, its substantial 55- to 80-pound frame, exuberant energy, and need for 90 to 120 minutes of vigorous daily running, swimming, or retrieving suit a large house with a securely fenced yard far better than an apartment."
    },
    {
      question: "Do Labrador Retrievers shed a lot, and how much grooming do they need?",
      answer:
        "Yes—they shed heavily throughout the year and blow their dense undercoat seasonally, though coat care itself is simple: weekly brushing (daily during heavy moults), occasional baths, regular nail trims, frequent toothbrushing, and diligent ear drying after every swim."
    },
    {
      question: "Are Labrador Retrievers good for first-time owners and families with children?",
      answer:
        "Yes—their kindly, outgoing, patient, and eager-to-please nature makes them outstanding companions for active families and committed first-time owners, provided owners invest in early puppy obedience classes to manage boisterous teenage strength and measure meals strictly."
    },
    {
      question: "What are the main health concerns for a Labrador Retriever?",
      answer:
        "Key documented health priorities include hip and elbow dysplasia, cruciate ligament tears, POMC-linked obesity, outer ear infections and hot spots (especially in chocolate dogs), deep-chested bloat (GDV), senior cancers, and several DNA-testable recessive conditions: Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), prcd-PRA, Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt disease (ABCA4), and Macular Corneal Dystrophy (MCD)."
    }
  ],

  references: [
    "fci-labrador-retriever-official-standard",
    "fci-labrador-retriever-nomenclature",
    "rkc-retriever-labrador-standard",
    "rkc-retriever-labrador-profile",
    "akc-labrador-retriever-official-standard",
    "akc-labrador-retriever-breed-profile",
    "lrc-labrador-retriever-health",
    "lrc-labrador-retriever-faqs",
    "skk-labrador-retriever-profile",
    "pmc-raffan-2016-labrador-pomc-obesity",
    "pmc-mcgreevy-2018-uk-labrador-epidemiology",
    "pubmed-patterson-2008-labrador-dnm1-eic",
    "pmc-maurer-2012-labrador-ptpla-cnm",
    "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
    "pubmed-frischknecht-2013-labrador-col11a2-sd2",
    "pmc-makelainen-2019-labrador-abca4-stargardt",
    "pmc-cclr-dnm1-labrador-2017",
    "wikimedia-labrador-retriever-yellow-portrait-franca",
    "wikimedia-labrador-retrievers-black-chocolate-dmealiffe"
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
          id: "rkc-retriever-labrador-standard",
          role: "verified",
          locator: "Official Royal Kennel Club breed name: Retriever (Labrador)"
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Official multilingual names: LABRADOR RETRIEVER (EN/DE/ES), RETRIEVER DU LABRADOR (FR)"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Common short forms: Lab / Labrador"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified across The Royal Kennel Club, FCI Nomenclature No. 122, and AKC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 8 Retrievers, Flushing dogs, Water dogs; Section 1 Retrievers; With working trial."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group"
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
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GREAT BRITAIN."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Official country of origin (Great Britain) verified from FCI Standard No. 122 and FCI Nomenclature No. 122 (ancestral St. John's Water Dog roots in Newfoundland are detailed in overview.history)."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 122 and The Royal Kennel Club designate Great Britain as a whole without restricting official origin to a single British county or region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (strongly built, short-coupled, very active, precluding excessive body weight/substance), BEHAVIOUR/TEMPERAMENT (soft mouth, keen lover of water, adaptable, kindly), TAIL ('Otter' tail), COAT, COLOUR"
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-12-24"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Early patrons including the Earl of Malmesbury naming the breed; first UK breed club founded in 1916; pet, service, guide, and working gundog roles"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Newfoundland fisherman's waterdog heritage, early 1800s English noble imports, 1917 AKC recognition, search-and-rescue / detection / assistance roles"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "Show-style vs. field-style variations within one single breed"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesized in original prose from FCI Standard No. 122 (2026), FCI Nomenclature No. 122, RKC, AKC, and LRC."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "HEAD (broad skull, clean-cut without fleshy cheeks, defined stop, wide nostrils, powerful non-snipy muzzle, perfect regular complete scissor bite), EYES (brown or hazel), EARS (not large/heavy, close to head, set rather far back), NECK, BODY (level topline, barrel ribs not from excess weight), TAIL ('Otter' tail, thick base tapering to tip, no feathering, never curled over back), LIMBS/FEET (straight forelegs, round compact well-arched toes), COAT (short dense fairly hard, no wave/feathering, weather-resistant undercoat), COLOUR (wholly black, yellow cream to fox red, liver/chocolate light to dark; small white spot on chest and rear of pasterns permissible; any other colour unacceptable)"
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "90-degree shoulder-to-upper-arm angle, curving non-pendulous lips, disqualifications (pink unpigmented nose, unpigmented eye rims, tail docking, non-standard colours/tan points/brindle)"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Identifies silver, charcoal, and champagne as non-breed-standard dilute colours"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "All proportions, otter tail, dense weather-resistant double coat, three solid colours, and disqualifications follow FCI Standard No. 122 (2026), RKC Standard (2025), and AKC Official Standard (1994)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "SIZE: Ideal height at the withers: Males: 56 – 57 cm. Females: 54 – 56 cm."
        },
        {
          id: "rkc-retriever-labrador-standard",
          role: "cited",
          locator: "RKC Standard (2025-04-01) lists dogs 56-57 cms (22-22½ ins) and bitches 55-56 cms (21½-22 ins)."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately publishes 22.5 to 24.5 inches (males) and 21.5 to 23.5 inches (females)."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Preserved verbatim in published unit of centimetres (males 56 to 57 cm, females 54 to 56 cm) from the current FCI Standard No. 122 (2026-10-06)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Size, Proportion and Substance: Approximate weight of dogs and bitches in working condition: dogs 65 to 80 pounds; bitches 55 to 70 pounds."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Weight: 65-80 pounds (male), 55-70 pounds (female)."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Neither FCI Standard No. 122 nor The Royal Kennel Club Breed Standard publishes numerical weight bounds; preserved verbatim in published unit of pounds (males 65 to 80 lb, females 55 to 70 lb) from the AKC Official Standard."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 11-13 years."
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): Overall median UK longevity of 12.0 years (IQR 9.9-13.8); 12.1 years in non-chocolate vs. 10.7 years in chocolate Labradors."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified from AKC breed profile and corroborated by large UK veterinary primary-care survival data."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Grooming: Thick, water-repellant double coat that sheds heavily."
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Short; Grooming Once a week."
        },
        {
          id: "skk-labrador-retriever-profile",
          role: "verified",
          locator: "Skötsel: Dirt-repelling short coat; brush with rubber-bristle brush during seasonal shedding."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Head: Clean-cut and free from fleshy cheeks; lips should not be squared off or pendulous, but fall away in a curve toward the throat; Neck free from throatiness."
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Non-pendulous curving lips and throatiness-free neck keep everyday drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Good-tempered, very agile, excellent nose, soft mouth, keen lover of water, adaptable devoted companion, intelligent, keen and biddable with strong will to please, kindly nature with no trace of aggression or undue shyness."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Temperament: Kindly, outgoing, tractable nature; eager to please and non-aggressive towards man or animal."
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "Documents elevated food motivation associated with the POMC 14-bp deletion in Labrador Retrievers."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Active, friendly, outgoing, affectionate with family, good with children and other dogs, eager to please, high energy"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Friendly, outgoing, strongly human-oriented, tractable"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented maximum friendliness, family affection, trainability, and exuberant sporting energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Occasional baths, regular nail trims, frequent toothbrushing, lots of daily exercise (retrieving and swimming), early socialization and puppy training classes"
        },
        {
          id: "skk-labrador-retriever-profile",
          role: "cited",
          locator: "Easy-care dirt-repelling coat brushed with rubber-bristle brush during shedding; avoid shampooing right before shows to preserve coat texture"
        }
      ],
      verifiedOn: null,
      note:
        "General active-retriever care combining vigorous daily exercise and early puppy manners with simple weekly brushing and thorough post-swim ear drying."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Exuberant, very energetic breed that needs lots of exercise every day; under-exercised Labs become hyperactive or destructive."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for active adult Labradors"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; fit working adults comfortably exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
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
          id: "rkc-retriever-labrador-profile",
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
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "COAT: Short, dense, fairly hard outer coat with weather-resistant undercoat."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Soft, weather-resistant undercoat providing protection from water, cold, and all types of ground cover."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "Strongly human-oriented companions that require regular companionship and are not well suited to long periods alone."
        }
      ],
      verifiedOn: "2026-12-01",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "Cell Metab 2016 (PMC4873617): 14-bp deletion in canine POMC (~12% allele frequency, higher in assistance dogs) disrupts beta-MSH and beta-endorphin, significantly increasing body weight, adiposity, and food motivation."
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): Overweight/obesity recorded in 8.8% of primary-care UK Labradors (higher in neutered males: 11.4% vs. 4.1% entire)."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Deep-chested bloat (GDV) awareness."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Strict portion control and obesity prevention are directly grounded in peer-reviewed POMC genetics and UK veterinary primary-care prevalence data."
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
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): 33,320 UK Labradors; median lifespan 12.0 yr (12.1 yr non-chocolate vs. 10.7 yr chocolate); top diagnoses otitis externa (10.4%; 23.4% chocolate), overweight/obesity (8.8%), degenerative joint disease (5.5%); top causes of death musculoskeletal (24.5%) and neoplasia (21.1%)."
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "RKC Good Practice & Best Practice tests: Hips, Elbows, Eye Scheme, CNM, EIC, MCD, prcd-PRA, SD2, STGD, HNPK, and Dilute coat DNA test."
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "LRC/OFA CHIC required screenings: Hips, Elbows, Ophthalmologist Eyes, EIC DNA, CNM DNA, Dilute (dd) DNA; recommended prcd-PRA DNA and Congenital/Advanced Cardiac Exam."
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC 14-bp deletion and obesity/appetite."
        },
        {
          id: "pubmed-patterson-2008-labrador-dnm1-eic",
          role: "verified",
          locator: "Nat Genet 2008 (PMID 18806795): DNM1 mutation causing Exercise-Induced Collapse (EIC)."
        },
        {
          id: "pmc-maurer-2012-labrador-ptpla-cnm",
          role: "verified",
          locator: "PLoS One 2012 (PMC3465307): PTPLA founder mutation causing Centronuclear Myopathy (CNM; 13.9% carrier rate globally across 1,757 tested Labradors)."
        },
        {
          id: "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
          role: "verified",
          locator: "PLoS Genet 2013 (PMC3789836): SUV39H2 c.972T>G (p.N324K) causing Hereditary Nasal Parakeratosis (HNPK)."
        },
        {
          id: "pubmed-frischknecht-2013-labrador-col11a2-sd2",
          role: "verified",
          locator: "PLoS One 2013 (PMID 23527306): COL11A2 c.143G>C (p.R48P) causing Skeletal Dysplasia 2 (SD2)."
        },
        {
          id: "pmc-makelainen-2019-labrador-abca4-stargardt",
          role: "verified",
          locator: "PLoS Genet 2019 (PMC6424408): ABCA4 c.4176insC loss-of-function mutation causing canine Stargardt retinal disease."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Synthesizes large-scale UK primary-care epidemiology, RKC and LRC/OFA CHIC testing panels, and seven peer-reviewed molecular genetics publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Primary-care prevalence of otitis externa (10.4%; 23.4% chocolate), overweight/obesity (8.8%), degenerative joint disease (5.5%), pyo-traumatic dermatitis (4.0% chocolate), and mortality causes (musculoskeletal 24.5%, neoplasia 21.1%)"
        },
        {
          id: "pmc-cclr-dnm1-labrador-2017",
          role: "verified",
          locator: "Cranial cruciate ligament rupture (CCLR) prevalence and preliminary association with early sterilization (<=1 year, especially in females)"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC 14-bp deletion driving appetite and obesity"
        },
        {
          id: "pubmed-patterson-2008-labrador-dnm1-eic",
          role: "verified",
          locator: "DNM1 Exercise-Induced Collapse (EIC)"
        },
        {
          id: "pmc-maurer-2012-labrador-ptpla-cnm",
          role: "verified",
          locator: "PTPLA Centronuclear Myopathy (CNM)"
        },
        {
          id: "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
          role: "verified",
          locator: "SUV39H2 Hereditary Nasal Parakeratosis (HNPK)"
        },
        {
          id: "pubmed-frischknecht-2013-labrador-col11a2-sd2",
          role: "verified",
          locator: "COL11A2 Skeletal Dysplasia 2 (SD2)"
        },
        {
          id: "pmc-makelainen-2019-labrador-abca4-stargardt",
          role: "verified",
          locator: "ABCA4 Stargardt retinal disease (STGD)"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Clearly stratifies primary-care population prevalences (ear infections, obesity, DJD, hot spots, cancer), molecularly characterized recessive genetic disorders (DNM1 EIC, PTPLA CNM, SUV39H2 HNPK, COL11A2 SD2, ABCA4 STGD, prcd-PRA, MCD), and deep-chested GDV/cardiac precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, EIC, CNM, dilute, prcd-PRA, and cardiac clearances"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Weight control and ear/skin hygiene—especially in chocolate Labradors"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Labrador Retrievers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "RKC Good Practice & Best Practice tests: Hips, Elbows, Eye Scheme, CNM, EIC, MCD, prcd-PRA, SD2, STGD, HNPK, and Dilute coat DNA test."
        },
        {
          id: "lrc-labrador-retriever-health",
          role: "verified",
          locator: "LRC/OFA CHIC health clearances: Hips, Elbows, Ophthalmologist Eyes, EIC DNA, Dilute D-locus DNA, CNM DNA, prcd-PRA DNA, and Congenital/Advanced Cardiac Exam."
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "Summarizes Royal Kennel Club and Labrador Retriever Club / OFA CHIC screening panels without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Periodontal disease recorded in 4.2% of primary-care UK Labradors."
        },
        {
          id: "fci-labrador-retriever-official-standard",
          role: "cited",
          locator: "Strong jaws and teeth with a perfect, regular, complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Otitis externa is the single most common primary-care diagnosis (10.4% overall; 23.4% in chocolate dogs)."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and thorough post-swim drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Pyo-traumatic dermatitis (hot spots, 4.0% in chocolate dogs) and benign lipomas (4.1% overall) recorded in UK primary-care data."
        }
      ],
      verifiedOn: null,
      note: "General skin, coat-drying, and mature-dog lump inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Friendly, outgoing, high-spirited family dog requiring lots of daily exercise and puppy classes"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "cited",
          locator: "Large house, >2 hours daily exercise, Sheds Yes"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Not well suited to long periods alone"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing legendary friendliness and trainability against very high daily exercise needs, heavy shedding, and strong need for human company."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Earl of Malmesbury naming the breed; Newfoundland water-dog roots"
        },
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "'Otter' tail and three accepted wholly solid colours (black, yellow cream to fox red, liver/chocolate)"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "2016 Cambridge POMC 14-bp deletion (~12% allele frequency, higher in assistance-dog lines)"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "2018 UK primary-care findings on chocolate Labrador median lifespan (10.7 vs. 12.1 yr) and higher ear/skin infection rates"
        }
      ],
      verifiedOn: "2026-12-01",
      note: "Verified historical, anatomical, genetics, and veterinary-epidemiology facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "Origin (Great Britain), height (56-57 cm males / 54-56 cm females), otter tail, three solid colours (black, yellow including fox red, chocolate)"
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Weight (65-80 lb males / 55-70 lb females)"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Lifespan (11-13 years), heavy shedding, friendly family/first-time-owner appeal with training"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, silver/charcoal/champagne non-standard dilute colours, DNA screening suite"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "12.0-year UK median lifespan and chocolate colour longevity/ear-skin differences"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC obesity genetics"
        }
      ],
      verifiedOn: "2026-12-01",
      note:
        "FAQ answers synthesize FCI Standard No. 122 (2026), RKC, AKC, LRC, and peer-reviewed genetics and epidemiology studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-01"
};
