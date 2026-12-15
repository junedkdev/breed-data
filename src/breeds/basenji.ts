import type { Breed } from "../schema/breed.types";

export const basenji: Breed = {
  slug: "basenji",
  name: "Basenji",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Congo Dog",
    "Congo Terrier",
    "African Barkless Dog",
    "African Bush Dog",
    "Zande Dog",
    "Nyam-Nyam Terrier",
    "Jumping-Up-and-Down Dog"
  ],

  group: "Spitz and Primitive Companion / Hound (Primitive Type)",

  origin: {
    country: "Central Africa",
    region:
      "Congo Basin (Democratic Republic of the Congo and surrounding Central African regions; Great Britain patronage)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Basenji.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Basenji.jpg",
      title: "Basenji.jpg",
      description:
        "Two Basenjis—one black-and-white and one red-and-white—resting beside each other, displaying their glossy ultra-fine short coats, finely furrowed foreheads, small pointed forward-set ears, dark almond eyes, and neat white paws.",
      creator: "Pimienta 83",
      uploader: "Pimienta 83",
      capturedOn: "2007-08-09",
      uploadedOn: "2007-11-19",
      width: 3264,
      height: 2448,
      licenseId: "public-domain",
      attribution:
        "Photo by Pimienta 83, via Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Basenji.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Basenji_Image.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Basenji_Image.jpg",
      title: "Basenji Image.jpg",
      description:
        "Portrait of a black, tan, and white tricolour Basenji showing tan brow spots above angled dark almond eyes, slightly hooded pointed ears, and a composed, watchful expression.",
      creator: "fugzu",
      uploader: "Flickr upload bot (requested by Ltshears)",
      capturedOn: "2008-03-25",
      uploadedOn: "2008-03-30",
      width: 768,
      height: 1024,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by fugzu, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Basenji_Image.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Basenji_600.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Basenji_600.jpg",
      title: "Basenji 600.jpg",
      description:
        "Side view of a red-and-white male Basenji illustrating its tall-legged gazelle-like frame, proudly arched neck, deep chest narrowing to a trim waist, white chest and paws, and tightly coiled tail resting flat over the back.",
      creator: "Sannse",
      uploader: "ToB (transferred from en.wikipedia en:Image:Basenji_600.jpg)",
      capturedOn: "2003-08-29",
      uploadedOn: "2005-08-06",
      width: 600,
      height: 600,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Sannse, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Basenji_600.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-15"
    }
  ],

  overview: {
    summary:
      "Central Africa's ancient 'barkless dog'—a fine-boned, gazelle-graceful primitive hunter standing 40 to 43 cm tall and weighing 9.5 to 11 kg, celebrated for its furrowed brow, tightly coiled tail, cat-like odourless grooming, yodelling chortle voice, and fiercely independent athletic spirit.",

    description:
      "The Basenji is a light-framed, aristocratic primitive hound whose crisp silhouette, proud neck arch, and swift, ground-covering trot recall a small gazelle. Ideal measurements place males at 43 cm at the shoulder and 11 kg, and females at 40 cm and 9.5 kg. Standing tall on fine-boned, long-forearmed legs relative to a short level back, it pairs a deep oval chest rising into a trim waist, muscular hindquarters with long lower thighs, compact narrow deep-padded paws, and a high-set tail coiled tightly in a single or double ring flat against the thigh. Its flat, cleanly sculpted skull tapers smoothly to a desirable black nose and complete scissor bite, gathering into fine, abundant forehead wrinkles whenever its small, pointed, slightly hooded forward-set ears prick up above dark, angled almond eyes. Dressed in a short, sleek, very fine single coat over supple skin in pure black and white, red and white, tricolour black-tan-and-white (marked with tan 'melon pips' over the eyes), or red-ground black brindle (always carrying white on paws, chest, and tail tip), the Basenji cannot produce a conventional bark—voicing excitement with a musical yodel-chortle—grooms itself like a cat with virtually no dog smell, and calls for patient, savvy ownership plus DNA screening for Fanconi syndrome and Basenji progressive retinal atrophy.",

    history:
      "Among the oldest surviving basal dog lineages on Earth, the Basenji developed naturally in Central Africa's Congo Basin as an agile village hunting partner that tracked game by sight and scent and drove prey into nets—earning the local nickname 'jumping-up-and-down dog' for springing straight up above tall savanna grass to spot quarry. Small, prick-eared, curly-tailed hounds unmistakably resembling the Basenji appear in Egyptian tomb carvings and art roughly 4,500 years old, thought to have travelled north along the Nile from interior Africa as gifts for the Pharaohs. Early nineteenth-century European import attempts were cut short by canine distemper, until healthy Congo foundation dogs established the breed in Great Britain in 1936 (which retains international patronage), followed by North American breed-club organization in 1942, full American recognition in 1944, and definitive international recognition in March 1964. Later vetted expeditions back to Central Africa brought fresh native village dogs into Western breeding programs to widen a narrow gene pool.",

    originalPurpose:
      "Ancient Central African sight-and-scent hunting hound used to scan tall grasslands, track quietly, and drive game into hunters' nets across the Congo Basin.",

    currentRoles: [
      "Lively, odourless, cat-like indoor companion strictly for active, patient primitive-hound enthusiasts",
      "Fast, keen competitor in lure coursing, oval or straight sighthound racing, agility, and scent work",
      "Distinctive purebred hound appreciated for its ancient primitive silhouette and crisp athletic stride"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 43,
        max: 43
      },
      female: {
        min: 40,
        max: 40
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 11,
        max: 11
      },
      female: {
        min: 9.5,
        max: 9.5
      }
    },

    lifespanYears: {
      min: 13,
      max: 14
    },

    coatType:
      "Short, sleek, close-lying, ultra-fine single coat resting over unusually supple skin and carrying almost no doggy odour.",

    coatLength: "Short",

    coatColors: [
      "Red and white",
      "Pure black and white",
      "Black, tan, and white (tricolour) featuring tan 'melon pips' above the eyes and tan trim on muzzle and cheeks",
      "Brindle and white (crisp black stripes over a red ground; white should mark the paws, chest, and tail tip, with white legs, blaze, and collar optional; other colours or combinations are unacceptable)"
    ],

    sheddingLevel:
      "Low; the very fine, short single coat drops little hair year-round, and diligent cat-like self-grooming keeps both dog and home remarkably tidy",

    droolingLevel:
      "Low; clean, tight-cheeked primitive-hound lips keep drooling virtually nonexistent",

    distinctiveFeatures: [
      "Fine-boned, high-on-leg aristocratic primitive hound with gazelle-like grace and a swift, long, effortless swinging trot",
      "Ideal shoulder height of 43 cm for males and 40 cm for females",
      "Ideal adult weight of 11 kg for males and 9.5 kg for females",
      "Abundant fine forehead wrinkles (deepest in puppies and visually softer on tricolours) forming whenever the ears prick up, paired with side wrinkles that never create a dewlap",
      "Flat, cleanly chiselled skull (top-of-head-to-stop slightly longer than stop-to-nose) with slight stop, desirable black nose, and complete even scissor bite",
      "Dark, obliquely set almond eyes conveying a poised, distant gaze beneath small, pointed, slightly hooded forward-set erect ears",
      "Proudly crested neck, short level back, deep brisket tucking cleanly into a trim waist, long forearms, narrow compact deep-padded paws, and a high-set tail coiled tightly in a single or double ring flat against the thigh",
      "Distinctive laryngeal structure preventing a typical bark—producing instead a signature chortle-yodel ('baroo')—paired with an ultra-fine sleek coat in four white-trimmed colours"
    ]
  },

  temperament: {
    traits: [
      "Sharp, independent, curious, alert, and composed—often likened to a cat for both thorough self-grooming and selective, on-its-own-terms affection",
      "Calm, warm, and loyal with trusted household members yet instinctively reserved around strangers, preferring quiet, unhurried introductions",
      "Barkless yet definitely not silent: voices joy, excitement, or frustration through a distinctive musical mix of chortle and yodel (nicknamed a 'baroo')",
      "Energetic, clever, and wildly mischievous when under-exercised—adept at opening latches, scaling fences, raiding counters, and shredding household items out of boredom",
      "Intense sight-and-scent prey drive makes off-leash freedom unsafe outside tall secure enclosures and puts loose small pets (cats, rabbits, rodents) in danger",
      "Swift, athletic, and strong-willed—sometimes assertive toward unfamiliar dogs, calling for attentive handling and respectful socialization"
    ],

    scores: {
      affection: 3,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 3,
      independence: 5,
      trainability: 2,
      barking: 2,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic, explosive African hunter needing roughly 45 to 60 minutes daily of brisk leashed walks, secure sprinting, lure coursing, and mental puzzles to prevent restless indoor mischief",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Lure coursing, straight or oval sighthound racing, and fast sprint play inside a tall, securely enclosed area",
        "Brisk daily leashed walks, steady jogging, and trail hikes (always secured on a sturdy leash or harness)",
        "Fast-paced dog sports suited to agile hounds: agility, barn hunt, and nosework",
        "Daily puzzle feeders, safe chew outlets, and indoor scent-search games to engage restless curiosity"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Minimal upkeep—wipe or brush once weekly with a soft bristle brush or rubber hound mitt to lift loose hairs and polish the sleek short coat.",

      bathing:
        "Seldom needed (only occasionally if dirty), as Basenjis self-groom fastidiously like cats and produce virtually no dog odour.",

      notes: [
        "Trim hard nails regularly so the small, narrow, well-arched paws stay comfortable for running.",
        "Check the clean upright ears periodically for dust or wax, and gently wipe forehead folds only if debris gathers.",
        "Brush teeth several times a week with enzymatic dog toothpaste, and fit a warm dog jacket for cold or wet winter walks (most Basenjis strongly dislike rain and chilly weather)."
      ]
    },

    training: {
      difficulty:
        "Challenging; keen intelligence combined with strong primitive independence—Basenjis catch on quickly when rewarded yet question repetitive drills and shut down under harshness",

      tips: [
        "Keep lessons short (5 to 10 minutes), upbeat, varied, and fueled by high-value food rewards—never use harsh corrections, which erode trust with independent primitive hounds.",
        "Never rely on off-leash recall outside tall, jump-proof, dig-proof fencing; catching sight of a rabbit or squirrel triggers instant full-speed chase.",
        "Use positive crate training and puppy-proof counters, cabinets, and bins early—nimble, inquisitive Basenjis climb and inspect everything when left idle.",
        "Deliver vigorous physical outlets alongside brainwork before expecting calm indoor rest."
      ],

      socialization:
        "Gentle, unhurried early puppy socialization with respectful visitors, polite dogs, varied handling, and everyday sights nurtures steady adult poise without forcing crowding."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, sunny climates—shaped in Central Africa with a very fine single coat, Basenjis love soaking up sunbeams and usually detest snow, chill, and rain",
        "In cooler regions, Basenjis must live strictly indoors with cozy bedding and wear a fitted warm coat on chilly or damp walks",
        "Compact 40-to-43-cm stature, lack of barking, and cat-like cleanliness suit apartments and small homes well when paired with up to an hour of daily exercise and strict leashed or tall-fenced safety"
      ],

      aloneTimeTolerance:
        "Low; despite an aloof exterior, an under-stimulated Basenji left alone all day is famous for inventive indoor destruction, escape attempts, and separation distress."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-to-medium active adult dog food matched to life stage and athletic workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months old on a balanced growth formula.",
      adult:
        "Two measured meals per day on a steady schedule to preserve a crisp, gazelle-lean waist.",
      senior:
        "Two portion-controlled meals daily tailored for older-dog kidney, thyroid, and joint wellness."
    },

    guidelines:
      "Weigh or measure each meal so this fine-boned 9.5-to-11-kg hound keeps a clearly defined waist—extra weight dulls its swift stride and stresses hips. Because hereditary Fanconi syndrome causes abnormal kidney loss of glucose, amino acids, bicarbonate, and phosphorus in affected dogs, owners of any Basenji whose *FAN1* DNA status is unknown should watch closely for sudden excessive thirst or urination and arrange prompt veterinary urinalysis. Keep clean fresh water continuously available.",

    considerations: [
      "Keep adults lean and well hydrated; dogs genetically affected by Fanconi syndrome need lifelong veterinary bicarbonate, electrolyte, and dietary management.",
      "Seek prompt veterinary evaluation for persistent diarrhea, vomiting, or weight loss, as Basenjis carry a documented predisposition to immunoproliferative small intestinal disease (IPSID).",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Daily calorie needs differ between active lure-coursing hounds and household companions. Consult a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "The Basenji is generally a hardy, energetic primitive hound living 13 to 14 years on average (often past 12 years), yet its small twentieth-century Western founder base concentrated several well-characterized, DNA-testable genetic disorders that anchor responsible breeding and lifelong care: (1) Fanconi Syndrome (*FAN1* 317-bp exon deletion) — a serious adult-onset autosomal-recessive kidney proximal-tubule disorder (first described in 1976) driving metabolic acidosis, paradoxical glucosuria (glucose in urine despite normal blood sugar), aminoaciduria, and phosphaturia; a 2024 peer-reviewed genomic study confirmed near-complete concordance of the homozygous 317-bp *FAN1* deletion across 78 Basenjis, with pre-breeding DNA screening now preventing affected litters and early veterinary protocol care extending survival in affected dogs; (2) Basenji Late-Onset Progressive Retinal Atrophy (PRA-BJ1; *SAG* `c.1216T>C`) — an autosomal-recessive adult-onset retinal degeneration mapped in 2013 to a non-stop variant in the S-antigen (*SAG*) gene (screened via DNA testing); (3) Persistent Pupillary Membranes (PPM) & Inherited Eye Conditions — developmental iris strands checked through routine specialist veterinary ophthalmologist exams; (4) Hip Dysplasia (HD) & Autoimmune Thyroiditis / Hypothyroidism — core pre-breeding radiographic hip and thyroid screening targets; (5) Pyruvate Kinase Deficiency (*PKLR* `delta C433`) — a severe autosomal-recessive congenital hemolytic anemia mapped in Basenjis in 1994 (now largely prevented through DNA screening); (6) Immunoproliferative Small Intestinal Disease (IPSID / Basenji Enteropathy) — a breed-associated chronic inflammatory malabsorption condition marked by elevated serum IgA; and (7) Narrow Genetic Diversity requiring careful low-inbreeding mating decisions.",

    commonConditions: [
      "Fanconi syndrome (*FAN1* 317-bp deletion) — the breed's best-known adult-onset autosomal-recessive kidney proximal-tubule disorder (confirmed in a 2024 78-Basenji study) causing excessive drinking/urination, paradoxical glucosuria, and metabolic acidosis; preventable through pre-breeding DNA testing",
      "Basenji Progressive Retinal Atrophy (PRA-BJ1; *SAG* `c.1216T>C`) — adult-onset autosomal-recessive retinal degeneration causing gradual night blindness and vision loss (mapped in 2013); preventable through pre-breeding DNA testing",
      "Persistent Pupillary Membranes (PPM), colobomas, and cataracts — developmental eye findings monitored through routine specialist veterinary ophthalmologist exams",
      "Hip dysplasia (HD) and autoimmune thyroiditis (hypothyroidism) — core pre-breeding orthopaedic and endocrine screening priorities in this agile 9.5-to-11-kg hound",
      "Immunoproliferative small intestinal disease (IPSID / Basenji enteropathy) — chronic inflammatory intestinal malabsorption linked to elevated serum IgA, chronic diarrhea, and weight loss",
      "Pyruvate kinase (PK) deficiency (*PKLR* `delta C433`) — autosomal-recessive congenital hemolytic anemia mapped in 1994 (now rare in DNA-screened lines), alongside narrow genetic diversity and umbilical hernias"
    ],

    preventiveCare: [
      "Verify public pre-breeding health clearances for both parents: Fanconi Syndrome (*FAN1*) DNA test, Basenji PRA (*SAG*) DNA test, radiographic hip evaluation, specialist veterinary ophthalmologist eye exam (including PPM), thyroid panel, and low-inbreeding diversity planning.",
      "For any adult Basenji with unknown *FAN1* DNA status, run a Fanconi DNA test (or monthly urine glucose dipstick checks starting at age 3) so veterinary management can begin early if needed.",
      "Provide 45 to 60 minutes daily of secure leashed or tall-fenced exercise, keep nails short and teeth brushed, dress in a warm coat for cold rain, and seek prompt veterinary care for excessive thirst, urination, or persistent diarrhea.",
      "Stay current on core vaccines, year-round parasite control, and annual veterinary wellness, eye, and thyroid exams."
    ],

    recommendedScreenings: [
      "Fanconi Syndrome (*FAN1* 317-bp deletion) DNA test prior to breeding",
      "Basenji Progressive Retinal Atrophy (PRA-BJ1; *SAG* `c.1216T>C`) DNA test prior to breeding",
      "Radiographic hip dysplasia (HD) evaluation prior to breeding",
      "Specialist veterinary ophthalmologist eye examination (checking for Persistent Pupillary Membranes [PPM] and retinal disease)",
      "Thyroid panel evaluation for autoimmune thyroiditis, deliberate genetic-diversity/low-inbreeding planning, and optional Pyruvate Kinase (*PKLR*) DNA clearance"
    ],

    dentalCare:
      "Brush teeth several times a week with enzymatic dog toothpaste and book routine veterinary dental checks to keep the complete scissor bite and gums free of tartar.",

    earCare:
      "Check the small, pointed, forward-set erect ears periodically for dust or wax; their open upright shape generally keeps ear infections uncommon.",

    skinCare:
      "Wipe or brush the short, sleek, very fine single coat weekly, bathe rarely, shield skin from bitter cold with a warm coat, and consult a veterinarian if dry coat or hair thinning suggests hypothyroidism."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Experienced, patient, active owners who genuinely appreciate independent, cat-like primitive hounds and enjoy a clever training challenge",
      "Apartment or small-home dwellers wanting a barkless, odourless, low-shedding 9.5-to-11-kg athlete who can provide 45 to 60 minutes of daily leashed exercise and secure sprinting",
      "Dog-sport enthusiasts drawn to lure coursing, racing, agility, or nosework with a swift, graceful African hound"
    ],

    notIdealFor: [
      "First-time dog owners or people hoping for an eagerly obedient, reliable off-leash park companion",
      "Homes with boisterous young children (low tolerance for rough handling) or loose small pets (cats, rabbits, rodents, birds)",
      "Busy schedules leaving a clever, restless hound alone all workday—bored Basenjis are notorious escape artists and household chewers"
    ]
  },

  funFacts: [
    "Known worldwide as Africa's 'barkless dog,' the Basenji is far from silent: its unusually shaped larynx prevents a typical bark and instead creates a melodic chortle-yodel often nicknamed a *baroo*.",
    "Small, prick-eared, curly-tailed hounds unmistakably resembling the Basenji appear in Egyptian tomb carvings and art roughly 4,500 years old, having travelled down the Nile from interior Africa as gifts for the Pharaohs.",
    "Across Central Africa's tall grasslands, the breed earned the nickname 'jumping-up-and-down dog' for its remarkable vertical springs straight into the air to spot game hidden in tall grass.",
    "Exceptionally fastidious, Basenjis groom themselves from face to paw like cats, dislike cold rain, and carry virtually no doggy smell—winning a fiercely loyal following among primitive-breed fans.",
    "Modern canine genomics reshaped Basenji health: DNA tests for the 317-bp *FAN1* deletion (Fanconi syndrome, confirmed in a 2024 genomic study), the *SAG* non-stop variant (late-onset PRA-BJ1, mapped in 2013), and *PKLR* (pyruvate kinase deficiency, 1994) allow conscientious breeders to prevent three historically serious recessive diseases."
  ],

  faq: [
    {
      question: "What is a Basenji?",
      answer:
        "The Basenji is an ancient, fine-boned primitive hunting hound from Central Africa's Congo Basin, famous as the 'barkless dog' for its yodelling voice, odourless cat-like grooming, wrinkled forehead, tightly curled tail, and independent, gazelle-like athleticism."
    },
    {
      question: "How tall and heavy is a Basenji?",
      answer:
        "Ideal shoulder height is 43 cm for males and 40 cm for females, with ideal adult weights of 11 kg for males and 9.5 kg for females."
    },
    {
      question: "How long does a Basenji live?",
      answer:
        "Supported by lean nutrition, secure exercise, and DNA-screened parents (especially clear of Fanconi syndrome and PRA), the Basenji lives 13 to 14 years on average."
    },
    {
      question: "Do Basenjis really never bark or make noise?",
      answer:
        "Their unusual larynx prevents a conventional dog bark, but they are not mute—excited or expressive Basenjis yodel, chortle, whine, and produce a memorable singing vocalization nicknamed a 'baroo.'"
    },
    {
      question:
        "Can a Basenji live in an apartment and is it good for first-time owners?",
      answer:
        "Its compact 40-to-43-cm frame, lack of barking, and odourless cleanliness fit apartment living physically if it gets 45 to 60 minutes of daily exercise. However, intense primitive independence, high prey drive, escape artistry, and bored destructiveness make Basenjis a difficult fit for most first-time owners."
    },
    {
      question:
        "How much grooming and shedding should I expect from a Basenji?",
      answer:
        "Coat care is effortless: its ultra-fine, sleek short coat sheds lightly and stays tidy with weekly brushing and very infrequent baths, since Basenjis groom themselves like cats with almost no dog smell. Focus routine upkeep on nail trims, toothbrushing, and a warm jacket for chilly wet weather."
    },
    {
      question:
        "Are Basenjis good with children, other pets, and training?",
      answer:
        "Basenjis form warm bonds with respectful adults and calm older children, but their independent temperament handles rough toddlers poorly and intense prey drive makes small pets (rabbits, cats, rodents) unsafe. Sharp yet famously self-willed, they respond best to brief, reward-based training and strict leashed or tall-fenced security."
    },
    {
      question: "What are the main health concerns for a Basenji?",
      answer:
        "Major documented genetic priorities include Fanconi syndrome (an adult-onset kidney tubular disorder tied to a 317-bp *FAN1* deletion), Basenji late-onset Progressive Retinal Atrophy (PRA-BJ1; *SAG* variant), Persistent Pupillary Membranes (PPM) and eye disorders, hip dysplasia, autoimmune thyroiditis (hypothyroidism), immunoproliferative small intestinal disease (IPSID / Basenji enteropathy), and DNA-testable pyruvate kinase deficiency (*PKLR*)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-basenji-official-standard",
    "fci-basenji-nomenclature",
    "rkc-basenji-breed-standard",
    "rkc-basenji-breed-profile",
    "akc-basenji-breed-profile",
    "akc-hound-group-health-testing-requirements",
    "pubmed-farias-2024-basenji-fan1-fanconi",
    "pubmed-goldstein-2013-basenji-sag-pra",
    "pubmed-whitney-1994-basenji-pklr",
    "pubmed-debuysscher-1988-basenji-ipsid",
    "the-dog-api",
    "wikimedia-basenji-pair-pimienta83",
    "wikimedia-basenji-tricolor-fugzu",
    "wikimedia-basenji-600-sannse"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification: Canis lupus familiaris."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified standard domestic-dog subspecies taxonomy."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Documents 'Africa's Barkless Dog' and native nickname 'jumping-up-and-down dog'."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Subtitle: 'The barkless dog of Central Africa'; Congo region imports."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names: lists Congo Dog, African Bush Dog, Ango Angari, Barkless Dog."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified traditional regional and descriptive names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 5 Spitz and primitive types; Section 6 Primitive type; Without working trial."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Hound Group."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "AKC Hound Group."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "ORIGIN: Central Africa; PATRONAGE: Great Britain."
        },
        {
          id: "fci-basenji-nomenclature",
          role: "verified",
          locator: "Country of origin: CENTRAL AFRICA; Country of patronage: GREAT BRITAIN."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Established in England in 1936 with imports from the Congo region."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Central Africa."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Origin (Central Africa / Congo Basin) and patronage (Great Britain) verified directly from FCI Standard No. 43, FCI Nomenclature No. 43, RKC, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (gazelle-like grace, wrinkled head, pricked ears, arched neck, deep brisket to waist, tightly curled tail), BEHAVIOUR/TEMPERAMENT (barkless chortle/yodel, remarkable cleanliness, independent/aloof), COAT, COLOUR, SIZE AND WEIGHT (43/40 cm; 11/9.5 kg)."
        },
        {
          id: "fci-basenji-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1964-03-26; valid official standard 2026-09-08."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Established in England in 1936 from Congo imports; ancient Egyptian Pharaoh tomb paintings."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "AKC recognition 1944; BCOA formed 1942; 4,500-year-old Egyptian artifacts; 'jumping-up-and-down dog' vertical grassland leaps."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate Central African origin, 1930s UK establishment, and yodelling barkless voice."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesized in original prose from FCI Standard No. 43 (2026), FCI Nomenclature No. 43, RKC, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "Lightly built finely boned high-on-leg gazelle-like build, profuse forehead wrinkles (less shadowed in tricolours), flat tapering clean-cheeked skull (top-to-stop > stop-to-nose), slight stop, desirable black nose, complete regular scissor bite, dark oblique almond eyes, small pointed erect slightly hooded forward-set ears, lofty crested neck, short level back, deep brisket to definite waist, tightly curled single/double-curl tail to thigh, long forearms, compact deep-padded small narrow feet, swift tireless swinging stride, very pliant skin, short sleek close very fine coat, accepted colours (black/white, red/white, tricolour with melon pips, red-ground black brindle; white on feet/chest/tail tip), ideal height (43/40 cm) and ideal weight (11/9.5 kg)."
        },
        {
          id: "rkc-basenji-breed-standard",
          role: "verified",
          locator: "Corroborates identical Great Britain patronage standard text, colours, and ideal measurements."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide set (including Blue, Cream, Fawn, Grey, Liver, Merle, Sable), conflicting with FCI Standard No. 43's four accepted white-trimmed colour varieties."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "All anatomical proportions, forehead wrinkles, tight tail curl, coat texture, and colour rules follow FCI Standard No. 43 (2026) and RKC Standard; generic species-wide colour list from The Dog API excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Ideal height: Males 43 cm at withers; Females 40 cm at withers."
        },
        {
          id: "rkc-basenji-breed-standard",
          role: "verified",
          locator: "Size: Ideal height: dogs: 43 cms at withers; bitches: 40 cms at withers."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists ranges of 41–44.5 cm (males) and 38–42 cm (females) rather than FCI Standard No. 43's ideal heights (43 cm / 40 cm)."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Preserved verbatim in published unit of centimetres (males 43 cm, females 40 cm) from patronage FCI Standard No. 43 and RKC Standard."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Ideal weight: Males 11 kg; Females 9 1/2 kg (9.5 kg)."
        },
        {
          id: "rkc-basenji-breed-standard",
          role: "verified",
          locator: "Size: Ideal weight: dogs: 11 kgs; bitches: 9.5 kgs."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric lists ranges of 10–12 kg (males) and 9–11 kg (females) rather than FCI Standard No. 43's ideal weights (11 kg / 9.5 kg)."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Preserved verbatim in published unit of kilograms (males 11 kg, females 9.5 kg) from patronage FCI Standard No. 43 and RKC Standard."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Average sizes and life expectancy: Life Expectancy: 13-14 years."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Verified from AKC breed profile (13–14 years) and corroborated by RKC (>12 years)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds: Yes; Grooming: Once a week."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Low shedding short glistening coat; fastidious catlike self-grooming."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "Clean-cheeked head without dewlap; remarkable cleanliness in every way."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Minimal drooling level."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Clean, tight primitive-hound lips produce minimal drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Barkless but not mute (chortle and yodel), remarkable cleanliness, intelligent, independent, affectionate, alert, can be aloof with strangers; aggressive or overly shy disqualified."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Independent, smart, poised, catlike grooming, energetic sight/scent hunter, aloof with strangers, challenging to train."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Independent, intelligent, alert, energetic, curious, affectionate."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "cited",
          locator: "Barkless yodelling voice, independent, aloof with strangers, alert"
        },
        {
          id: "akc-basenji-breed-profile",
          role: "cited",
          locator: "Independent, low trainability score (2/5), energetic, supervised with children and other dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting maximum primitive independence, low obedience trainability, non-barking vocal profile, reservedness with strangers, and high athletic energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Up to 1 hour daily exercise, weekly grooming, small house / small-medium garden"
        },
        {
          id: "akc-basenji-breed-profile",
          role: "cited",
          locator: "Catlike cleanliness, high exercise needs, lure coursing athleticism, challenging positive training"
        }
      ],
      verifiedOn: null,
      note:
        "General primitive sight/scent hound care balancing minimal grooming with secure athletic sprinting, escape-proof fencing, and short reward-based training."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Energetic hunter excelling in lure coursing and athletic activity."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day adult baseline"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range (45 to 60 minutes) matching RKC up-to-1-hour guidance."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Small house; town or country either; barkless and odourless"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability estimate reflecting quiet barkless indoor habits when daily athletic exercise is provided."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Size of home: Small house; Size of garden: Small/medium garden; Town or country: Either."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "Central African origin; short, sleek, close, very fine single coat."
        }
      ],
      verifiedOn: "2026-12-15",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-basenji-breed-profile",
          role: "cited",
          locator: "Clever, energetic, curious hound prone to mischief when bored"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment reflecting high curiosity and destructive boredom risk when left alone all day."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "cited",
          locator: "Fanconi syndrome renal nutrient/electrolyte loss awareness"
        },
        {
          id: "pubmed-debuysscher-1988-basenji-ipsid",
          role: "cited",
          locator: "IPSID / Basenji enteropathy chronic malabsorption awareness"
        }
      ],
      verifiedOn: null,
      note:
        "General lean athletic hound nutrition guidance incorporating Fanconi syndrome and IPSID veterinary awareness."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-to-medium hound life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "Basenji National Breed Club recommended tests: Hip Evaluation, Ophthalmologist Evaluation, Thyroid Evaluation, Progressive Retinal Atrophy (Basenji) (PRA) - DNA Test, Fanconi's Syndrome (Paradoxic glucosuria) - DNA Test."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity; Best Practice: BVA/KC/ISDS Eye Scheme; Lifespan >12 years."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Life expectancy 13-14 years; Fanconi syndrome, PRA, and hip dysplasia highlighted as primary health concerns."
        },
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "verified",
          locator: "Genes 2024 (PMID 39596669, PMC11593659): Homozygous 317-bp deletion in last exon of FAN1 on CFA3 causing late-onset Basenji Fanconi syndrome (78 dogs genotyped, near-complete concordance)."
        },
        {
          id: "pubmed-goldstein-2013-basenji-sag-pra",
          role: "verified",
          locator: "Mol Vis 2013 (PMID 24019744, PMC3762564): Autosomal-recessive non-stop SAG mutation (c.1216T>C, p.*405Rext*25) causing Basenji late-onset PRA."
        },
        {
          id: "pubmed-whitney-1994-basenji-pklr",
          role: "verified",
          locator: "Exp Hematol 1994 (PMID 7520391): Autosomal-recessive PKLR delta C433 deletion causing pyruvate kinase deficiency hemolytic anemia in Basenjis."
        },
        {
          id: "pubmed-debuysscher-1988-basenji-ipsid",
          role: "verified",
          locator: "Vet Immunol Immunopathol 1988 (PMID 3149068): Immunoproliferative small intestinal disease (IPSID / Basenji enteropathy) with elevated serum IgA."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Synthesizes BCOA/AKC CHIC requirements, RKC health framework, and four peer-reviewed Basenji genetics/medicine studies (FAN1, SAG, PKLR, IPSID) without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "verified",
          locator: "Fanconi syndrome (FAN1 317-bp deletion)"
        },
        {
          id: "pubmed-goldstein-2013-basenji-sag-pra",
          role: "verified",
          locator: "Basenji PRA-BJ1 (SAG c.1216T>C)"
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "Hip dysplasia, eye disorders (PPM), hypothyroidism/thyroiditis, PRA, Fanconi"
        },
        {
          id: "pubmed-debuysscher-1988-basenji-ipsid",
          role: "verified",
          locator: "Immunoproliferative small intestinal disease (IPSID / Basenji enteropathy)"
        },
        {
          id: "pubmed-whitney-1994-basenji-pklr",
          role: "verified",
          locator: "Pyruvate kinase deficiency (PKLR delta C433)"
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Narrow genetic diversity priority and eye scheme"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Stratifies DNA-testable renal/ocular/hematologic disorders (FAN1, SAG, PKLR) alongside PPM, hip dysplasia, thyroiditis, IPSID, and genetic diversity."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "cited",
          locator: "Five core pre-breeding screenings (Fanconi DNA, PRA DNA, Hips, Eyes, Thyroid)"
        },
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "cited",
          locator: "Early Fanconi DNA/urine-glucose monitoring for dogs of unknown genotype"
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Genetic diversity and eye scheme"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Basenjis."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "National breed club recommended tests: Hip Evaluation, Ophthalmologist Evaluation, Thyroid Evaluation, Progressive Retinal Atrophy (Basenji) (PRA) - DNA Test, Fanconi's Syndrome (Paradoxic glucosuria) - DNA Test."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Good Practice: Prioritising genetic diversity; Best Practice: BVA/KC/ISDS Eye Scheme."
        },
        {
          id: "pubmed-whitney-1994-basenji-pklr",
          role: "cited",
          locator: "Optional PKLR delta C433 DNA screening for pyruvate kinase deficiency."
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "Summarizes BCOA/AKC and RKC official pre-breeding testing frameworks without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "cited",
          locator: "Strong jaws with perfect, regular, complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "cited",
          locator: "Small, pointed, erect, slightly hooded fine-textured ears."
        }
      ],
      verifiedOn: null,
      note: "Routine inspection guidance for clean upright ears."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "cited",
          locator: "Short, sleek, close, very fine coat over very pliant skin."
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Weekly grooming."
        }
      ],
      verifiedOn: null,
      note: "General short-coat, cold-weather protection, and thyroid-skin monitoring guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-basenji-breed-profile",
          role: "cited",
          locator: "Independent, challenging to train, supervised with young children and other dogs, energetic hunter"
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "cited",
          locator: "Up to 1 hr exercise, weekly grooming, small house, barkless and cat-clean"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing odourless barkless compactness against extreme primitive independence, high prey drive, and low tolerance for rough handling or boredom."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "Barkless chortle-and-yodel voice; remarkable cat-like cleanliness."
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "4,500-year-old Egyptian artifacts; 'jumping-up-and-down dog' vertical leaps; 'cult breed' with no doggy smell."
        },
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "verified",
          locator: "2024 confirmation of 317-bp FAN1 deletion in Basenji Fanconi syndrome."
        },
        {
          id: "pubmed-goldstein-2013-basenji-sag-pra",
          role: "verified",
          locator: "2013 discovery of SAG non-stop mutation in Basenji PRA-BJ1."
        },
        {
          id: "pubmed-whitney-1994-basenji-pklr",
          role: "verified",
          locator: "1994 discovery of PKLR delta C433 deletion in Basenji pyruvate kinase deficiency."
        }
      ],
      verifiedOn: "2026-12-15",
      note: "Verified vocal, archaeological, behavioural, and canine-genomics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-basenji-official-standard",
          role: "verified",
          locator: "Central Africa origin, ideal height (43/40 cm), ideal weight (11/9.5 kg), barkless yodel-chortle voice, short sleek fine coat, independent aloof temperament"
        },
        {
          id: "akc-basenji-breed-profile",
          role: "verified",
          locator: "Life expectancy (13-14 yr), cat-like cleanliness, no dog smell, supervised with children/dogs, challenging training"
        },
        {
          id: "rkc-basenji-breed-profile",
          role: "verified",
          locator: "Up to 1 hr exercise, weekly grooming, genetic diversity, eye scheme"
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator: "Fanconi, PRA, Hips, Eyes, Thyroid screenings"
        },
        {
          id: "pubmed-farias-2024-basenji-fan1-fanconi",
          role: "verified",
          locator: "FAN1 317-bp deletion Fanconi syndrome"
        },
        {
          id: "pubmed-goldstein-2013-basenji-sag-pra",
          role: "verified",
          locator: "SAG Basenji PRA"
        },
        {
          id: "pubmed-whitney-1994-basenji-pklr",
          role: "verified",
          locator: "PKLR pyruvate kinase deficiency"
        },
        {
          id: "pubmed-debuysscher-1988-basenji-ipsid",
          role: "verified",
          locator: "IPSID / Basenji enteropathy"
        }
      ],
      verifiedOn: "2026-12-15",
      note:
        "FAQ answers synthesize FCI Standard No. 43, RKC, AKC, and peer-reviewed Basenji genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-15"
};
