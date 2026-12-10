import type { Breed } from "../schema/breed.types";

export const vizsla: Breed = {
  slug: "vizsla",
  name: "Vizsla",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Hungarian Short-Haired Pointer",
    "Hungarian Vizsla",
    "Hungarian Pointer",
    "Magyar Vizsla",
    "Rövidszőrű Magyar Vizsla",
    "Braque Hongrois à Poil Court",
    "Kurzhaariger Ungarischer Vorstehhund",
    "Braco Húngaro de Pelo Corto"
  ],

  group:
    "Pointing Dogs; Section 1.1 — Continental Pointing Dogs, Braque Type (with Field and Water working trial; also classified in the Sporting and Gundog groups)",

  origin: {
    country: "Hungary",
    region: "Carpathian Basin and central plains of Hungary"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Vizsla_Dorl.JPG",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Vizsla_Dorl.JPG",
      title: "Vizsla Dorl.JPG",
      description:
        "An adult russet-gold Vizsla outdoors, showcasing its lean, dry, noble athletic build, short dense glossy coat without undercoat, self-coloured brown nose, matching warm brown eyes, and thin rounded-V pendant ears.",
      creator: "Steffen Heinz (Caronna)",
      uploader: "Caronna",
      capturedOn: "2013-01-12",
      uploadedOn: "2013-01-13",
      width: 3216,
      height: 2366,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Steffen Heinz (Caronna), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Vizsla_Dorl.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Magyar_Vizsla.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Magyar_Vizsla.jpg",
      title: "Magyar Vizsla.jpg",
      description:
        "A young adult Magyar Vizsla displaying its sleek golden-rust single coat, dry muscular head with moderate stop, tight non-pendulous lips, intelligent brown eyes, and alert sporting carriage.",
      creator: "Bocfoldi fiu",
      uploader: "Bocfoldi fiu",
      capturedOn: "2024-06-02",
      uploadedOn: "2024-06-06",
      width: 1356,
      height: 1078,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Bocfoldi fiu, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Magyar_Vizsla.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "Hungary's iconic russet-gold versatile pointing and retrieving gun dog—a lean, graceful, and tireless field athlete renowned for its glowing self-coloured coat, feather-light single-tracking trot, uncanny closeness to its handler, and famously affectionate 'velcro' devotion at home.",

    description:
      "The Vizsla—known natively as the Rövidszőrű Magyar Vizsla or Hungarian Short-Haired Pointer—is a medium-sized, noble, lightly built continental pointing dog whose dry, sinewy frame embodies effortless harmony between elegance and working power. Slightly longer than tall with brisket depth just under half its height at the withers, it pairs a taut muscular level back, short broad loin, deep chest reaching the elbows, straight parallel well-boned limbs, oval cat-like feet with brown nails and slate-grey pads, and a low-set tapering tail carried horizontally on the move (either natural to the hock or traditionally shortened by a quarter to a third where legally permitted) with an animated, far-reaching trot and tireless field gallop. Its lean, well-proportioned head features a moderately wide slightly domed skull with a median groove, moderate stop, blunt strong straight muzzle slightly shorter than half the head length, tight non-pendulous lips, complete 42-tooth scissor bite, warm slightly oval brown eyes blending harmoniously with the coat, thin silky rounded-V ears hanging close to the cheeks, and a broad self-coloured brown nose (never black or spotted). Clothed in a short, dense, smooth, undercoat-free russet-gold coat—with eyes, rims, lips, nose, and nails all harmonizing in warm brown tones—the Vizsla is bright, gentle, extraordinarily sensitive, and deeply people-bonded, thriving as an all-terrain hunting and endurance partner for energetic households.",

    history:
      "Ancestors of the Vizsla arrived in the Carpathian Basin alongside nomadic Magyar tribes, with written descriptions and illustrations of golden hunting dogs accompanying Hungarian falconers and horsemen appearing as early as the fourteenth century (in Hungarian, 'vizsla' means pointer or bird dog). Growing steadily in hunting prominence from the eighteenth century onward across Hungary's central plains, Vizslas excelled in late nineteenth-century pointing competitions—likely strengthened during that era by selective crosses with other pointing breeds. Devastated nearly to extinction during World War I and again amid World War II, the breed was rebuilt through organized modern breeding launched in 1920 and preserved internationally by Hungarian refugees who carried prized dogs westward. International recognition arrived in 1936 (with definitive acceptance recorded in August 1954), imports to the United States began in the 1950s, and full American sporting recognition followed in 1960. Today, the Vizsla ranks among the world's most popular versatile hunting, endurance-running, and active family companions.",

    originalPurpose:
      "All-purpose Hungarian pointing and retrieving gun dog working upland game, rabbits, forest cover, and water in close, responsive contact with a hunter on foot or alongside falconers.",

    currentRoles: [
      "Versatile hunt-point-retrieve (HPR) gun dog across field, forest, and water",
      "Endurance jogging, trail-running, canicross, and cycling partner for highly active owners",
      "Multi-discipline canine-sports athlete (field trials, hunt tests, agility, obedience, rally, dock diving, lure coursing, scent work, barn hunt, and tracking)",
      "Deeply devoted, demonstrative indoor family companion"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 58,
        max: 64
      },
      female: {
        min: 54,
        max: 60
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 20,
        max: 30
      },
      female: {
        min: 20,
        max: 30
      }
    },

    lifespanYears: {
      min: 12,
      max: 14
    },

    coatType:
      "Short, dense, smooth, close-lying single coat feeling slightly coarse and hard (or faintly greasy) to the touch, with thinner silkier hair on the head and ears, lighter coverage on the belly, and strictly no woolly undercoat. Distinctly long coats occur recessively in rare lines and are disqualifying.",

    coatLength: "Short",

    coatColors: [
      "Various shades of russet gold, golden rust, and dark sandy gold ('semmelgelb')—ears may be slightly darker, with lighter neck/shoulder shadings common",
      "Small white markings limited to the chest/throat (no more than 5 cm in diameter) and toes are tolerated (solid dark mahogany/brown, pale yellow, white feet, excessive white on the body, or parti-colour are disqualifying)"
    ],

    sheddingLevel:
      "Moderate; the short, sleek, undercoat-free coat sheds lightly year-round with seasonal upticks and cleans up easily with weekly rubber-mitt brushing",

    droolingLevel:
      "Low; tightly fitting lips without pendulous or dribbling flews and a clean, dewlap-free neck keep everyday drooling minimal",

    distinctiveFeatures: [
      "Medium-sized, lean, dry, noble continental pointing dog slightly longer than tall with brisket depth just under half its withers height",
      "Height at the withers of 58 to 64 cm for males and 54 to 60 cm for females (deviations exceeding 2 cm disqualified; medium balanced size preferred)",
      "Lean working adult weight of 20 to 30 kg",
      "Strikingly uniform self-coloured russet-gold / golden-rust pigmentation: brown nose, lips, eye rims, brown eyes, and brown toenails all harmonizing with the coat (black or butterfly nose and yellow eyes disqualified)",
      "Dry, well-proportioned head with moderately wide slightly domed skull, median forehead groove, moderate stop, blunt straight muscular muzzle slightly shorter than half the head length, tight non-pendulous lips, and complete 42-tooth scissor bite (missing teeth beyond M3 or <=2 PM1 and over-/undershot bites disqualified)",
      "Medium-sized, slightly oval brown eyes with tightly fitting eyelids radiating lively intelligence (entropion, ectropion, distichiasis, or light yellow eyes disqualified)",
      "Thin, silky, rounded-V pendant ears set medium-high slightly rearward and hanging close to the cheeks (~3/4 head length)",
      "Muscular slightly arched dewlap-free neck, taut straight back, broad well-muscled slightly sloping croup, deep chest reaching elbows, and slightly oval tight cat-like feet with brown nails and slate-grey pads",
      "Slightly low-set tapering tail carried horizontally when moving (reaching the hock if natural, or shortened by one-quarter to one-third where docking is legally practiced)",
      "Animated, light-footed, far-reaching trot (single-tracking at speed) and tireless field gallop beneath a short, sleek, undercoat-free single coat"
    ]
  },

  temperament: {
    traits: [
      "Lively, gentle-mannered, demonstrably affectionate, and deeply people-oriented—forming an intense 'velcro' bond with its household and disliking solitary isolation",
      "Highly intelligent, observant, quick to learn, and naturally eager to maintain close contact with its handler in the field—sometimes clever and manipulative without clear household boundaries",
      "Extraordinarily sensitive emotionally; cannot tolerate rough handling, shouting, or harsh corrections and remembers negative experiences vividly",
      "Fearless, energetic, and driven in field, forest, and water—combining pointing steadiness with enthusiastic retrieving",
      "Generally friendly, playful, and even-tempered with family children and compatible dogs, while maintaining an alert, protective watchdog instinct toward its home",
      "Remains exuberant, bouncy, and puppy-like well into adulthood, turning restless, creative, or hard to live with if under-exercised or bored"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an endurance-bred hunting athlete requiring extensive daily vigorous physical running and structured mental brainwork (typically 60 to 120 minutes or more daily for mature adults, with young dogs avoiding forced long-distance running until 18 to 24 months)",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Regular vigorous off-leash running in securely fenced areas or safe rural fields with thoroughly proofed recall",
        "Endurance trail running, jogging, canicross, or biking alongside an active owner (after reaching skeletal maturity at 18 to 24 months)",
        "Field trials, hunt tests, waterfowl/upland retrieving, scent work, and tracking",
        "High-tempo canine sports including agility, dock diving, lure coursing, barn hunt, obedience, and rally"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple, minimal coat upkeep—wipe down and brush weekly with a rubber grooming brush or hound mitt to lift loose short hairs and keep the sleek russet-gold coat gleaming.",

      bathing:
        "Bathe only occasionally when muddy or smelly using lukewarm water and a gentle canine shampoo, rinsing thoroughly.",

      notes: [
        "Inspect the long, thin, close-hanging pendant ears frequently—and dry after every swim—using a mild veterinary ear cleanser to prevent wax buildup, burrs, or outer ear infections.",
        "Keep strong brown nails clipped or ground short regularly so the tight cat-like feet retain proper arch during hard running.",
        "Provide an insulated dog coat during freezing winter walks or stationary outdoor waits—lacking a woolly undercoat, Vizslas chill rapidly when not actively moving in cold wind or winter water.",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; exceptionally bright, eager for attention, and quick to grasp cues—requiring calm, consistent, upbeat reward-based training from early puppyhood without ever resorting to harshness",

      tips: [
        "Use strictly calm, patient, positive reward-based methods—harsh tones or physical corrections rapidly undermine confidence in this ultra-sensitive pointer.",
        "Start impulse control, polite greetings, loose-leash walking, and rock-solid recall early, as untrained adult Vizslas are exuberant and difficult to live with.",
        "Pair physical running with daily mental jobs (scent work, retrieving, trick chains, or agility)—an under-challenged Vizsla invents creative household mischief.",
        "Practice gradual, calm alone-time conditioning from puppyhood to reduce the risk of separation anxiety."
      ],

      socialization:
        "Early and ongoing gentle, positive socialization across diverse people, friendly dogs, children, noises, and environments nurtures steady adult confidence and prevents sensitivity-driven timidity."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, and temperate four-season climates—its fine, slightly greasy undercoat-free coat evolved for hot Hungarian plains",
        "Spacious suburban or rural houses with a large, securely fenced yard and daily access to open trails or running fields (although easygoing indoors once thoroughly exhausted, high daily running demands make small apartments a tough match for most owners)",
        "Freezing winter weather and icy water require warm indoor living and a snug dog jacket during walks or pauses, as the lack of undercoat causes rapid chilling when stationary"
      ],

      aloneTimeTolerance:
        "Low; famous as a 'velcro' dog deeply dependent on human closeness, a Vizsla left isolated alone for long workdays frequently develops separation anxiety, vocal distress, or destructive restlessness."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced active-sporting medium-to-large breed dog food matched to age and athletic output, using a controlled large-breed growth diet during puppyhood.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled growth diet to protect developing hips and elbows.",
      adult:
        "Two measured meals daily on a consistent schedule to fuel endurance and help reduce acute bloat risk.",
      senior:
        "Two portion-controlled meals daily adjusted for reduced activity and lean joint health."
    },

    guidelines:
      "Caloric requirements vary dramatically across life stages and workloads—an intensely active young adult running daily may consume more than double the ration of a quieter or older dog. Measure every meal accurately so this lean, dry 20-to-30-kg athlete stays muscular with a taut underline without creeping overweight, count training treats within the daily budget, allow calm rest around meals, and provide clean fresh water continuously.",

    considerations: [
      "Because this deep-chested 20-to-30-kg pointer carries general sporting-breed susceptibility to gastric dilatation-volvulus (GDV / bloat), divide adult food into two daily meals and restrict vigorous sprinting right before or after eating.",
      "Avoid overfeeding young puppies or pushing forced long-distance road running before skeletal maturity (18 to 24 months) to protect developing hip and elbow joints.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Daily food quantity varies widely between hard-working field/running Vizslas and lower-activity seniors. Consult a veterinarian to establish exact daily gram portions."
  },

  health: {
    overview:
      "The Vizsla is generally a healthy, lean athletic breed with a typical life expectancy of 12 to 14 years (often reaching 15 years), yet peer-reviewed veterinary research highlights several important breed-specific immune, neurological, neoplastic, and orthopaedic priorities alongside proactive pre-breeding screening. Most distinctively, Vizsla Idiopathic Inflammatory Polymyopathy (VIP)—characterized across 77 affected dogs in a 2015 multicenter study (mean onset 2.4 years) by dysphagia (90%), excessive drooling (87%), masticatory muscle atrophy (84%), regurgitation (79%), elevated creatine kinase, and guarded prognosis (mean survival 3.9 years)—was linked in a 2013 immunogenetics study of 212 Vizslas to the MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 (4.08-fold higher odds vs. controls without family history) and elevated inbreeding (mean COI 16.3%). Additional peer-reviewed findings include Sebaceous Adenitis (an immune-mediated scaling/alopecia skin disorder for which Vizslas are a recognized predisposed short-coated breed), Familial Idiopathic Epilepsy (a 2003 study of 29 affected Vizslas found 79% had partial-onset seizures, consistent with autosomal-recessive or polygenic inheritance), and Cancer / Behavioural risks linked to early neutering (a 2014 cohort study of 2,505 Vizslas reported higher odds and earlier onset of mast cell tumours, lymphoma, hemangiosarcoma, and storm fear in gonadectomized dogs—especially when neutered at 6 months or younger—warranting individualized veterinary discussion on neuter timing). Core pre-breeding screening covers radiographic hips (and elbows in UK/optional US protocols), annual specialist eye exams (plus gonioscopy for pectinate ligament abnormality in the UK), and biennial autoimmune thyroiditis panels, alongside optional cardiologist exams and DNA testing for long-coat, skeletal dysplasia (SD3), and hyperuricosuria.",

    commonConditions: [
      "Vizsla Idiopathic Inflammatory Polymyopathy / Polymyositis (VIP; DLA Class II-associated) — a breed-specific immune-mediated inflammatory muscle disease predominantly affecting pharyngeal, oesophageal, and masticatory muscles (mean onset 2.4 years across 77 cases in a 2015 study); causes swallowing difficulty (90%), drooling (87%), jaw-muscle wasting (84%), and regurgitation (79%) with risk of aspiration pneumonia; associated with MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 (odds ratio 4.08 in a 2013 study) and higher inbreeding",
      "Cancers (mast cell tumour, lymphoma, and hemangiosarcoma) and gonadectomy-timing associations — neoplastic disease is a major late-life concern; a 2014 retrospective study of 2,505 Vizslas found significantly higher odds and earlier onset of mast cell cancer, lymphoma, hemangiosarcoma, all cancers combined, and storm fear/behavioural disorders in gonadectomized dogs (particularly when neutered at <=6 months) compared with intact Vizslas",
      "Sebaceous Adenitis (SA) — an uncommon, heritable immune-mediated inflammation destroying skin oil (sebaceous) glands; Vizslas are a recognized predisposed short-coated breed presenting with annular scaling, patchy hair loss, and follicular casts (often starting on head/ears), diagnosed via skin biopsy and requiring lifelong topical/systemic management",
      "Familial Idiopathic Epilepsy (IE) — a 2003 study of 29 epileptic Vizslas identified familial partial-onset seizures in 79% of cases (limb tremors, staring, dilated pupils, or salivation without loss of consciousness), consistent with autosomal-recessive or polygenic inheritance",
      "Hip dysplasia (HD), elbow dysplasia (ED), and autoimmune thyroiditis / hypothyroidism — core pre-breeding screening targets (hips and biennial thyroid testing required in North America; hips and elbows recommended in Great Britain), alongside optional skeletal dysplasia (SD3) dwarfism DNA testing",
      "Hereditary eye disorders (entropion, ectropion, distichiasis, melanosis, cataracts, PRA, and pectinate ligament abnormality / glaucoma risk) — monitored via annual board-certified ophthalmologist exams (including gonioscopy in British schemes)",
      "Seasonal allergies, outer ear infections (otitis externa), optional DNA-screenable hyperuricosuria (SLC2A9), cardiac concerns, and deep-chested bloat (GDV) precautions"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: official radiographic hip evaluation (at 24 months or older) and elbow evaluation, annual board-certified veterinary ophthalmologist eye exam (plus gonioscopy where practiced), biennial autoimmune thyroiditis panel, optional cardiologist exam and SD3/long-coat/HUU DNA tests, plus careful pedigree review for low inbreeding and absence of polymyositis, epilepsy, and sebaceous adenitis.",
      "Discuss optimal spay/neuter timing individually with a veterinarian, weighing the 2014 Vizsla cohort evidence on early gonadectomy (<=6 months) against reproductive health and lifestyle needs.",
      "Avoid forced long-distance road running before skeletal maturity (18 to 24 months), feed two measured meals daily with calm post-meal rest for bloat (GDV) safety, and inspect long pendant ears frequently.",
      "Seek prompt veterinary investigation for any sudden swallowing difficulty, excessive drooling, jaw-muscle wasting, regurgitation, unexplained patchy scaling/hair loss, or staring/tremor seizure episodes."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation at 24 months or older prior to breeding (core requirement across North America and Great Britain)",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist (plus gonioscopy for pectinate ligament abnormality in British schemes) prior to breeding",
      "Autoimmune thyroiditis laboratory evaluation every other year prior to breeding (core North American screening requirement)",
      "Radiographic elbow dysplasia (ED) evaluation at 24 months or older (core British recommendation and recommended optional North American test)",
      "Optional/line-relevant screenings: board-certified veterinary cardiologist cardiac exam (>=12 months), DNA tests for Longhaired coat, Skeletal Dysplasia (SD3) dwarfism, and Hyperuricosuria (SLC2A9), plus pedigree inbreeding/DLA diversity review"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the complete 42-tooth scissor bite and healthy gums.",

    earCare:
      "Inspect the long, thin, close-hanging pendant ears frequently—and dry thoroughly after every swim—using a mild veterinarian-approved ear cleanser to prevent wax buildup, debris, and ear infections.",

    skinCare:
      "Brush the short, sleek, undercoat-free coat weekly with a rubber grooming brush and inspect skin promptly for seasonal allergy flare-ups or circular scaling/hair-loss patches (evaluating for sebaceous adenitis if persistent)."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Highly active runners, hikers, cyclists, and upland/waterfowl hunters able to commit 90 to 120 minutes or more daily to vigorous off-leash exercise, sports, and mental training",
      "Outdoorsy families living in a house with a large, securely fenced yard where someone is home regularly to satisfy its famous 'velcro' need for human closeness",
      "Patient, calm, positive trainers excited to partner with an ultra-responsive, sensitive, multi-talented athlete in agility, scent work, hunt tests, or dock diving",
      "Owners wanting a sleek, low-grooming, virtually odour-free, deeply loving indoor companion once exercised"
    ],

    notIdealFor: [
      "Busy households leaving a deeply people-dependent dog alone indoors for eight-to-ten-hour workdays",
      "Sedentary owners, small apartment dwellers without daily access to open running space, or buyers expecting a calm dog satisfied with short leash strolls",
      "First-time owners unprepared for exuberant, manipulative adolescent energy or harsh trainers who rely on shouting or heavy-handed corrections",
      "Outdoor-kennel setups or freezing climates without warm indoor living and winter coats"
    ]
  },

  funFacts: [
    "In Hungarian, the word 'vizsla' means pointer or bird dog—and written descriptions and illustrations of these golden hunting dogs accompanying Hungarian falconers date back to the fourteenth century.",
    "Almost wiped out twice during the chaos of World War I and World War II, the modern Vizsla survived only because organized Hungarian breeding resumed in 1920 and fleeing refugees smuggled prized dogs westward after World War II.",
    "Owners affectionately call the Vizsla a 'velcro dog' because centuries of close-working partnership with hunters on foot produced a breed that wants to stay physically pressed against its favourite humans.",
    "True to its 'self-coloured' blueprint, every pigment point on a Vizsla—coat, brown nose, eye rims, lips, eyes, and toenails—blends seamlessly into warm russet-gold shades, and even a partially black nose is disqualifying in American rings.",
    "A landmark 2014 veterinary study tracking 2,505 Vizslas sparked global veterinary debate on optimal spay/neuter timing after uncovering higher cancer and storm-fear rates in Vizslas neutered early (especially at 6 months or younger)."
  ],

  faq: [
    {
      question: "What is a Vizsla?",
      answer:
        "The Vizsla (Rövidszőrű Magyar Vizsla or Hungarian Short-Haired Pointer) is a lean, graceful, russet-gold versatile hunting dog from Hungary—bred to point and retrieve across field, forest, and water and beloved today for its tireless athleticism and deeply affectionate 'velcro' nature."
    },
    {
      question: "How tall and heavy is a Vizsla?",
      answer:
        "Adult males stand 58 to 64 cm at the withers and adult females stand 54 to 60 cm, with lean adult weights ranging from 20 to 30 kg."
    },
    {
      question: "How long does a Vizsla live?",
      answer:
        "Generally a healthy, athletic sporting breed, the Vizsla has a typical life expectancy of 12 to 14 years (often reaching 15 years with lean nutrition, active exercise, and preventive veterinary care)."
    },
    {
      question: "Can a Vizsla live in an apartment or be left alone all day?",
      answer:
        "Usually not. Although easygoing indoors once thoroughly tired, its intense daily exercise needs (90 to 120 minutes or more of vigorous running and brainwork) and strong 'velcro' aversion to solitary isolation make a house with a large fenced yard and frequent human presence far more suitable."
    },
    {
      question: "How much grooming and shedding should I expect from a Vizsla?",
      answer:
        "Coat upkeep is effortless: its short, sleek, undercoat-free single coat sheds moderately and needs only weekly brushing with a rubber grooming brush and occasional lukewarm baths. Prioritize frequent pendant-ear checks and cleaning, short nail trims, regular toothbrushing, and a warm winter jacket in freezing weather."
    },
    {
      question: "Are Vizslas good with children and easy to train?",
      answer:
        "Yes—they are gentle, playful, demonstrably affectionate family dogs and brilliant, eager learners—provided training starts early using strictly calm, positive rewards (never harshness) and daily mental and physical energy is thoroughly satisfied."
    },
    {
      question: "How is a Vizsla different from a Wirehaired Vizsla?",
      answer:
        "They are two separate Hungarian breeds: the smooth-coated Vizsla wears a short, sleek, undercoat-free single coat and a slightly lighter, sleeker build, whereas the Wirehaired Vizsla—created in the 1930s by crossing Vizslas with German Wirehaired Pointers—is slightly heavier-boned with a dense, harsh wiry coat, undercoat, and facial beard built for colder weather."
    },
    {
      question: "What are the main health concerns for a Vizsla?",
      answer:
        "Overall a sturdy sporting breed, its primary documented screening and clinical priorities are Vizsla Idiopathic Inflammatory Polymyopathy (an immune-mediated swallowing/jaw-muscle myopathy linked to a DLA Class II haplotype), cancers (mast cell tumour, lymphoma, hemangiosarcoma—with timing of neutering shown to influence risk in a 2014 study), sebaceous adenitis, familial partial-onset idiopathic epilepsy, hip and elbow dysplasia, autoimmune thyroiditis, hereditary eye disorders, and ear infections."
    }
  ],

  references: [
    "fci-vizsla-official-standard",
    "fci-vizsla-nomenclature",
    "rkc-hungarian-vizsla-breed-standard",
    "rkc-hungarian-vizsla-breed-profile",
    "akc-vizsla-official-standard",
    "akc-vizsla-breed-profile",
    "vca-vizsla-health-statement-2024",
    "skk-ungersk-vizsla-kortharig-profile",
    "pmc-tauro-2015-vizsla-polymyopathy",
    "pmc-massey-2013-vizsla-polymyositis-dla",
    "pubmed-zink-2014-vizsla-gonadectomy",
    "pubmed-patterson-2003-vizsla-epilepsy",
    "pmc-canine-sebaceous-adenitis-7877684",
    "canine-hyperuricosuria-slc2a9-study",
    "wikimedia-vizsla-dorl-caronna",
    "wikimedia-magyar-vizsla-bocfoldi-fiu"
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
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Official multilingual names: RÖVIDSZÖRÜ MAGYAR VIZSLA (HU), HUNGARIAN SHORT-HAIRED POINTER (VIZSLA) (EN), BRAQUE HONGROIS A POIL COURT (FR), KURZHAARIGER UNGARISCHER VORSTEHHUND (DE), BRACO HÚNGARO DE PELO CORTO (ES)"
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Official Royal Kennel Club name: Hungarian Vizsla."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Also called Hungarian Pointer."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 57, Royal Kennel Club, and AKC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Group n°7 - Pointing Dogs; Section Continental Pointing Dogs; Subsection 'Braque' Type; Subject to a working trial."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "With working trial (Field and Water Trial)."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group."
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
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "ORIGIN: Hungary; BRIEF HISTORICAL SUMMARY: Ancestors came into the Carpathian Basin with nomadic Hungarian tribes."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "About this breed: Used in falconry as far back as the 14th century on the central plains of Hungary."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (Hungary) and region (Carpathian Basin and central plains of Hungary) verified directly from FCI Standard No. 57 and The Royal Kennel Club."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "UTILISATION (versatile field/forest/water gun dog), BRIEF HISTORICAL SUMMARY (Carpathian Basin nomadic Hungarian tribes, 14th-century written/graphic documents, 18th-century hunting rise, late 19th-century competitions, 1920 modern breeding, 1936 FCI recognition), GENERAL APPEARANCE, IMPORTANT PROPORTIONS"
        },
        {
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-08-12"
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "14th-century falconry on Hungarian central plains; World Wars devastation and resurrection via Hungarian refugees."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "US imports began in 1950s; AKC recognized 1960; multi-purpose upland/rabbit/waterfowl versatility; sports (field trials, hunt tests, agility, obedience, rally, dock diving, barn hunt, lure coursing, scent work, tracking)."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Hungarian word 'vizsla' means bird dog / pointer."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesized in original prose from FCI Standard No. 57 (2000), FCI Nomenclature No. 57, RKC, AKC, and SKK."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (body slightly > height; brisket slightly < half height; muzzle slightly < half head), HEAD (moderately wide slightly domed skull, median groove, moderate stop, broad harmonizing dark nose, blunt straight muscular muzzle, tightly fitting lips without pendulous flews, complete 42-tooth scissor bite; missing teeth beyond M3/<=2 PM1 disqualified), EYES (slightly oval medium brown matching coat; light yellow/entropion/ectropion/distichiasis disqualified), EARS (medium-high slightly rearward thin rounded-V ~3/4 head length), BODY (dewlap-free neck, taut straight back, broad slightly sloping croup, deep chest to elbows, oval tight feet with brown nails and slate-grey pads), TAIL (slightly low-set tapering, docked 1/4 where legal or natural to hock, carried horizontally moving), COAT (short dense coarse hard without undercoat; thinner/silkier on head/ears), COLOUR (russet gold / dark sandy gold 'semmelgelb'; chest white <=5 cm and toe white tolerated; dark brown, pale yellow, white feet, or spotted nose disqualified)"
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Confirms self-coloured golden rust pigment (partially or completely black nose and distinctly long coat disqualified), single-tracking fast trot, and cat-like feet."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All anatomical proportions, self-coloured pigment rules, undercoat-free single coat, tail carriage, and disqualifications follow FCI Standard No. 57 (2000), RKC Standard (2025), and AKC Standard (2009)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "SIZE/WEIGHT: Height at withers: Dogs: 58 - 64 cm; Bitches: 54 - 60 cm (deviation > 2 cm disqualified)."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 58–64 cm och tikar 54–60 cm."
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "cited",
          locator: "RKC Standard lists slightly broader lower bound (dogs 57-64 cm, bitches 53-60 cm)."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately lists ideal 22-24 inches (male) and 21-23 inches (female)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of centimetres (males 58 to 64 cm, females 54 to 60 cm) from country-of-origin FCI Standard No. 57 (2000) and SKK."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Size: Weight: 20-30 kgs (44-66 lbs)."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "FCI Standard No. 57 omits numeric weight bounds."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "AKC Breed Profile separately lists 55-60 pounds (male) and 44-55 pounds (female)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FCI Standard No. 57 omits weight; preserved verbatim in first-stated published unit of kilograms (20 to 30 kg unsexed) from The Royal Kennel Club Breed Standard (2025)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Vital statistics: Life Expectancy: 12-14 years (Health prose notes typical lifespan about 12 to 15 years)."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Verified from AKC breed profile (12–14 years in vital statistics; 12–15 years in health prose) and corroborated by The Royal Kennel Club."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Grooming: Short sleek coat with no undercoat; does shed, managed easily with occasional rubber grooming brush."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming Once a week."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Lips: Tightly fitting, no pendulous flews; DISQUALIFYING FAULTS: Pendulous or dribbling flews; pronounced dewlap."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Tightly fitting non-pendulous lips and dewlap-free neck keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Lively, friendly, evenly tempered, easily trained; outstanding willingness to keep contact with master; cannot bear rough treatment; neither aggressive nor shy."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Temperament: Lively, gentle-mannered, demonstrably affectionate, sensitive yet fearless with well-developed protective instinct."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Forms tight owner bond and hates being left alone; highly intelligent, curious, and sometimes manipulative; untrained Vizslas are hard to live with."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Forms strong mental impressions rapidly, requiring calm positive learning; strong owner bond and slight guarding instinct."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Energetic, affectionate, gentle, eager to please, hates being alone, high activity/mental stimulation needs"
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "More than 2 hours daily exercise, affectionate all-round family gundog"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented extreme affection, very high sporting energy, strong trainability, and low tolerance for solitude."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Rubber grooming brush, occasional lukewarm bath, short nails, frequent ear checks, canine toothbrushing, regular off-leash running plus mental work, avoid long-distance running until 18-24 months, consistent positive puppy training"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "cited",
          locator: "Short single coat lacks warm undercoat so chills when sitting still in cold wind or winter water; requires calm positive training and substantial daily work"
        }
      ],
      verifiedOn: null,
      note:
        "General pointing-dog care combining extensive daily running/scent work and calm positive training with effortless short-coat care, winter-cold protection, and frequent ear checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Exercise: Active hunting dog needing daily physical running (including regular off-leash running) plus mental training; avoid forced long-distance running before 18-24 months."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Energetic versatile hunting dog requiring extensive exercise and nosework; unsuitable solely as a casual companion pet."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day UK benchmark"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Minimum 30 minutes active exercise daily with many needing substantially more hard running"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline for mature adults; field-working Vizslas readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "Lists Size of home: Large house, Size of garden: Large garden, Exercise: More than 2 hours per day."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "Notes easygoing adaptability allows indoor house/apartment keeping only when high exercise needs are met."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that despite calm indoor manners when tired, extreme daily running demands make a large house with yard far more practical than a typical apartment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Fine, slightly greasy coat equips it for working in the high temperatures of Hungary's central plains."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Explicitly notes lack of warming undercoat causes rapid chilling when sitting still in cold wind or winter water."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "About the Breed: Vizslas form a tight bond with their owners and hate to be left alone."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Nutrition: Quality age-appropriate diet; wide caloric variation between active young adults and quieter/older dogs; monitor calories and treats to prevent overweight; fresh water always available."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Grounded in AKC nutrition guidance plus standard deep-chested sporting-breed bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-to-large deep-chested breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "BMC Vet Res 2015 (PMC4414416, PMID 25896796): 77 Hungarian Vizslas with idiopathic inflammatory polymyopathy (VIP); mean onset 2.4 yr, dysphagia (90%), sialorrhea (87%), masticatory atrophy (84%), regurgitation (79%), mean survival 3.9 yr, average COI 16.3%."
        },
        {
          id: "pmc-massey-2013-vizsla-polymyositis-dla",
          role: "verified",
          locator: "PLoS One 2013 (PMC3572995, PMID 23457575): 212 pedigree Vizslas; MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 associated with polymyositis (OR 4.08 vs. controls without family history, p = 0.00011)."
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "JAVMA 2014 (PMID 24432963): 2,505 Vizslas; gonadectomized dogs (especially <=6 mo) showed higher odds and earlier onset of mast cell tumour, lymphoma, hemangiosarcoma, all cancers, and storm fear/behavioural disorders vs. intact dogs."
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "JVIM 2003 (PMID 12774973): 29 epileptic Vizslas; familial partial-onset seizures in 79% of cases, consistent with autosomal-recessive or polygenic inheritance."
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Can Vet J 2021 (PMC7877684, PMID 33692587): Lists Vizslas among recognized predisposed breeds for immune-mediated sebaceous adenitis (annular scaling, alopecia, follicular casts)."
        },
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "VCA Official Health Statement (Nov 20, 2024): CHIC required (Hip Dysplasia >=24 mo, Autoimmune Thyroiditis every other year, annual ACVO Ophthalmologist Eyes); recommended optional (Elbow Dysplasia >=24 mo, ACVIM Cardiologist Cardiac >=12 mo, Longhaired DNA, SD3 Dwarfism DNA) plus HUU/PRA/vWD awareness."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Good Practice schemes: BVA/KC Hip Dysplasia Scheme, BVA/KC Elbow Dysplasia Scheme, and BVA/KC/ISDS Eye Scheme (with gonioscopy for PLA)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes five peer-reviewed veterinary genetics/epidemiology studies alongside VCA (2024) and Royal Kennel Club health guidelines without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "Vizsla Idiopathic Inflammatory Polymyopathy (77 cases; dysphagia, sialorrhea, masticatory atrophy, regurgitation)"
        },
        {
          id: "pmc-massey-2013-vizsla-polymyositis-dla",
          role: "verified",
          locator: "DLA Class II haplotype association with Vizsla polymyositis (OR 4.08)"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "Mast cell cancer, lymphoma, hemangiosarcoma, and gonadectomy-timing associations in 2,505 Vizslas"
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Sebaceous adenitis predisposition in short-coated Vizslas"
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "Familial partial-onset idiopathic epilepsy (79% partial-onset)"
        },
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, autoimmune thyroiditis, hereditary eye disorders, cardiac, SD3 dwarfism, HUU"
        },
        {
          id: "canine-hyperuricosuria-slc2a9-study",
          role: "cited",
          locator: "SLC2A9 molecular basis of canine hyperuricosuria"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Seasonal allergies, melanosis, entropion, ear infections"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies peer-reviewed breed-defining conditions (VIP polymyositis, cancers/gonadectomy timing, sebaceous adenitis, familial partial-onset epilepsy) alongside CHIC/RKC-screened orthopaedic, thyroid, and ocular disorders."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "vca-vizsla-health-statement-2024",
          role: "cited",
          locator: "Pre-breeding hip, eye, thyroid, elbow, cardiac, and DNA clearances"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "cited",
          locator: "Individualized veterinary discussion of spay/neuter timing"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Avoid forced long-distance running until 18-24 months; frequent ear checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Vizslas."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "VCA Official Health Statement (Nov 20, 2024): CHIC required (Hip Dysplasia >=24 mo, Autoimmune Thyroiditis every other year, annual ACVO Ophthalmologist Eye exam) and recommended optional (Elbow Dysplasia >=24 mo, ACVIM Cardiologist Cardiac >=12 mo, Longhaired DNA, SD3 Dwarfism DNA) plus HUU/PRA/vWD tests."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Good Practice: BVA/KC Hip Dysplasia Scheme, BVA/KC Elbow Dysplasia Scheme, and BVA/KC/ISDS Eye Scheme (and gonioscopy for PLA)."
        },
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "cited",
          locator: "Supports inbreeding/DLA diversity vigilance against Vizsla polymyopathy."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes VCA (2024) CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Regular dental cleaning using canine toothpaste."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "Complete 42-tooth scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Grooming & Health: Check ears frequently for dirt, wax buildup, or signs of irritation and use a mild ear cleanser regularly."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Thin, rounded-V pendant ears hanging close to the cheeks (~3/4 head length)."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Directly grounded in AKC frequent ear-check guidance and pendant-ear anatomy."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Weekly rubber-brush care and seasonal allergy awareness."
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "cited",
          locator: "Monitoring short-coated Vizslas for circular scaling/alopecia patches suggestive of sebaceous adenitis."
        }
      ],
      verifiedOn: null,
      note: "General short-coat skin, allergy, and sebaceous-adenitis monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "Large house, large garden, more than 2 hours daily exercise, weekly grooming"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Hates being left alone, high physical and mental needs, sensitive positive training, versatile dog sports"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "cited",
          locator: "Unsuited solely as a casual companion pet; needs substantial work and nose engagement"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing extreme family devotion, easy grooming, and high trainability against intense daily running demands, sensitivity, and low alone-time tolerance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Hungarian 'vizsla' means bird dog / pointer."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "14th-century Hungarian falconry heritage and survival via Hungarian refugees after the World Wars."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "1920 modern breeding restart and close handler-contact heritage."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Self-coloured golden-rust pigment where even a partially black nose is disqualifying."
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "2014 study of 2,505 Vizslas on gonadectomy timing, cancer, and storm fear."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified etymological, historical, pigment, behavioural, and veterinary-research facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Origin (Hungary), height (58-64 cm males / 54-60 cm females), short undercoat-free russet-gold coat"
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Weight (20-30 kg)"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Lifespan (12-14 yr; 12-15 yr health prose), hates being alone, weekly rubber-brush grooming, frequent ear checks, positive sensitive training"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Warm winter jacket needed when stationary in cold weather due to lack of undercoat"
        },
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "Vizsla idiopathic inflammatory polymyopathy"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "Cancer and gonadectomy-timing findings"
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Sebaceous adenitis predisposition"
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "Familial partial-onset idiopathic epilepsy"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 57, RKC, AKC, VCA, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
