import type { Breed } from "../schema/breed.types";

export const miniature_schnauzer: Breed = {
  slug: "miniature-schnauzer",
  name: "Miniature Schnauzer",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Zwergschnauzer",
    "Schnauzer Nain"
  ],

  group: "Pinscher and Schnauzer",

  origin: {
    country: "Germany",
    region: "Frankfurt am Main area"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Miniature_Schnauzer_portrait_Mattie.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Miniature_Schnauzer_portrait_Mattie.jpg",
      title: "Miniature Schnauzer portrait Mattie.jpg",
      description:
        "Close-up portrait of a black-and-silver Miniature Schnauzer showing its signature wiry beard, overhanging eyebrows, and lively dark oval eyes.",
      creator: "Ron Armstrong",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-03-26",
      uploadedOn: "2007-05-03",
      width: 1350,
      height: 1600,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Ron Armstrong, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Miniature_Schnauzer_portrait_Mattie.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Miniature_Schnauzer_female_at_7_months_old.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Miniature_Schnauzer_female_at_7_months_old.jpg",
      title: "Miniature Schnauzer female at 7 months old.jpg",
      description:
        "A seven-month-old pepper-and-salt female Miniature Schnauzer standing attentively, showing its compact square outline, high-set V-shaped drop ears, and furnished legs.",
      creator: "Maxlens51",
      uploader: "Maxlens51",
      capturedOn: "2008-10-29",
      uploadedOn: "2008-11-07",
      width: 3456,
      height: 2304,
      licenseId: "public-domain",
      attribution:
        "Photo by Maxlens51, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:Miniature_Schnauzer_female_at_7_months_old.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A sturdy, square-proportioned small German companion and watchdog, unmistakably recognized by its harsh wiry double coat, bushy brows, and bearded muzzle.",

    description:
      "The Miniature Schnauzer is a compact, stocky, well-boned small dog that reproduces the solid architecture of the medium-sized Schnauzer without looking delicate or toy-like. Its height at the shoulder nearly matches its body length, backed by a deep oval ribcage, straight legs, and a strong, gently sloping topline. The long head narrows into a blunt wedge muzzle framed by a coarse beard and overhanging eyebrows that lightly shade dark, forward-facing oval eyes. High-set V-shaped drop ears fold cleanly toward the cheeks, while the harsh outer coat and dense undercoat shed very lightly around the house. Bright, fearless, and people-oriented, this lively breed pairs the sharp vigilance of an old farm ratter with an affectionate, trainable nature that settles comfortably in both city apartments and country homes.",

    history:
      "Created in Germany in the late nineteenth century—centered around the Frankfurt am Main region—the Miniature Schnauzer was developed by sizing down the medium Schnauzer into an agile farm ratter and yard watchdog. Breeders combined smaller Schnauzers with breeds such as the Affenpinscher and Poodle, producing a spirited vermin hunter distinct from British terrier bloodlines. Early small specimens were initially called rough-haired Miniature Pinschers before gaining their own identity around the turn of the twentieth century. Over time, the Miniature became by far the most widely kept of the three Schnauzer sizes, thriving today as a versatile family companion, watchdog, and canine-sports competitor.",

    originalPurpose:
      "Controlling rats and farm vermin in Germany while alerting households as an attentive yard watchdog.",

    currentRoles: [
      "Affectionate family companion",
      "Alert home watchdog",
      "Competitor in agility, obedience, rally, barn hunt, and earthdog sports",
      "Therapy dog"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 30,
        max: 35
      },
      female: {
        min: 30,
        max: 35
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 4,
        max: 8
      },
      female: {
        min: 4,
        max: 8
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Harsh, wiry, close-lying outer coat layered over a dense undercoat, shorter on the forehead and ears, slightly softer on the legs, and forming a coarse muzzle beard and bushy eyebrows.",

    coatLength: "Medium",

    coatColors: [
      "Pepper and salt (medium iron grey to silver grey with even dark banding, grey undercoat, and a dark facial mask)",
      "Pure black with black undercoat",
      "Black and silver (solid black body coat with crisp silver markings on brows, beard, throat, chest triangles, lower legs, and under the tail)",
      "Pure white with white undercoat"
    ],

    sheddingLevel:
      "Low; the wiry double coat retains dead hair until brushed, hand-stripped, or clipped rather than shedding heavily onto furniture",

    droolingLevel:
      "Low; smooth, tight-fitting black lips with closed corners prevent slobbering, though the facial beard easily catches drinking water and food",

    distinctiveFeatures: [
      "Stocky, compact square frame with shoulder height roughly matching body length",
      "Shoulder height of 30 to 35 cm and typical weight of about 4 to 8 kg for both males and females",
      "Strong, elongated head tapering into a blunt wedge muzzle with a straight nasal bridge and black nose",
      "Complete, firmly closing scissor bite of 42 white teeth",
      "Medium-sized, dark oval eyes under bushy eyebrows",
      "High-set V-shaped drop ears folding evenly with inner edges close to the cheeks",
      "Muscular, arched neck with smooth, tight-fitting throat skin free of folds",
      "Natural tail carried in a sabre or sickle curve (docking remains practiced in some countries where legal)",
      "Compact, arched cat-like feet with short dark nails and springy, ground-covering movement"
    ]
  },

  temperament: {
    traits: [
      "Lively, alert, and fearless without nervousness",
      "Quick-witted, attentive, and eager to cooperate with family members",
      "Vigilant and vocal, serving as a reliable home alarm watchdog",
      "Warm, sociable, and strongly attached to its household",
      "Sturdy and playful with respectful children",
      "Retains a brisk hunting drive toward rodents and small fleeing animals",
      "Balanced and steady—neither aggressive nor shy when well socialized"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 4,
      independence: 2,
      trainability: 5,
      barking: 5,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; an energetic, sturdy small dog that stays happy with brisk daily walks, active play, and puzzle games in either urban or suburban settings",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Daily brisk neighborhood or park walks on leash",
        "Interactive fetch, tug, and food-puzzle games",
        "Supervised romps in a securely fenced yard",
        "Canine sports such as agility, rally, obedience, and barn hunt"
      ]
    },

    grooming: {
      level: "High",

      brushing:
        "Comb and brush the beard, brows, and leg furnishings two to three times a week with a slicker brush and steel comb to stop tangles and mats from forming.",

      bathing:
        "Bathe every four to six weeks with a gentle dog shampoo, and wipe or rinse the beard regularly after meals to prevent odor and staining.",

      notes: [
        "Schedule professional grooming every five to eight weeks; hand-stripping keeps the outer coat harsh and richly pigmented, while clipping is quicker but gradually softens the texture.",
        "Check the high-set drop ears weekly and keep canals clean and dry to help prevent ear infections.",
        "Trim nails every two to three weeks to keep the compact cat feet healthy.",
        "Brush teeth daily or several times weekly with canine enzymatic toothpaste, as dental tartar builds up readily in small breeds."
      ]
    },

    training: {
      difficulty:
        "Easy; clever, observant, and eager to engage, learning new cues quickly when training stays upbeat and varied",

      tips: [
        "Use positive reinforcement with tiny, low-fat treats and play rewards; keep drills short and interesting so a smart dog stays engaged.",
        "Teach a clear 'quiet' cue early in puppyhood to manage frequent watchdog barking.",
        "Practice reliable recall and impulse control around squirrels and small animals to channel ratting instincts safely.",
        "Keep household rules consistent across every family member."
      ],

      socialization:
        "Provide calm, positive early exposure to guests, friendly dogs, children, and everyday street sounds so natural alertness stays friendly and controlled rather than turning into nuisance barking."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate climates",
        "Handles cool weather comfortably thanks to its dense undercoat and wiry outer hair",
        "Adapts to warm climates indoors with cooling and shade, shifting walks to cooler early-morning and evening hours"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded to family life, it may bark persistently if left alone for long stretches without enrichment."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-breed dog food with carefully controlled, moderate dietary fat levels.",

    feedingFrequency: {
      puppy:
        "Three measured small meals a day until about six months of age.",
      adult:
        "Two measured meals daily to keep digestion and energy steady.",
      senior:
        "Two portion-controlled meals daily adapted for lower calorie needs and healthy blood-lipid balance."
    },

    guidelines:
      "Measure every meal accurately with a kitchen scale or calibrated scoop so your dog stays lean—pet Miniature Schnauzers gain excess weight easily. Because the breed is predisposed to elevated blood fats and pancreatitis, strictly avoid fatty table scraps, rich human leftovers, and greasy chews, and encourage steady fresh-water intake to support urinary tract health.",

    considerations: [
      "Keep dietary fat modest, especially in dogs with elevated blood triglycerides or sensitive stomachs, to lower pancreatitis risk.",
      "Use small, low-fat training rewards and include them in the daily calorie total.",
      "Encourage regular drinking and timely bathroom breaks to help reduce urinary stone formation.",
      "Switch foods gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Fat-tolerance and urinary-health needs vary widely between individuals; consult a veterinarian before choosing therapeutic low-fat or urinary diets."
  },

  health: {
    overview:
      "A generally resilient small breed with a typical life expectancy of 12 to 15 years (large UK primary-care veterinary records report a median longevity of 11.6 years, with top everyday clinical issues being periodontal disease, overweight/obesity, anal sac impaction, vomiting, and ear infections). Breed-specific veterinary and genetic studies also document predispositions to blood-fat abnormalities (hyperlipidemia) and pancreatitis, urinary tract stones, inherited eye conditions (including cataracts and PRA Type B), congenital liver shunts, and autosomal-recessive genetic disorders including Myotonia Congenita and CARD9-linked Mycobacterium avium complex (MAC) susceptibility.",

    commonConditions: [
      "Periodontal (dental) disease and overweight/obesity — the most frequently diagnosed everyday clinical conditions in large primary-care veterinary records (17.4% and 8.3% prevalence respectively in a 3,857-dog UK study), alongside anal sac impaction (5.8%) and otitis externa (5.0%)",
      "Hyperlipidemia and pancreatitis — well-established breed predisposition to elevated blood triglycerides and cholesterol, increasing the risk of painful pancreatic inflammation",
      "Urolithiasis (urinary stones) — elevated risk of calcium oxalate and struvite bladder or kidney stones requiring dietary management or surgical removal",
      "Hereditary eye disorders — including cataracts, dry eye (keratoconjunctivitis sicca), and Progressive Retinal Atrophy Type B (HIVEP3 variant, DNA-screenable)",
      "Mycobacterium avium complex (MAC) susceptibility — scientifically established autosomal-recessive immunodeficiency caused by a CARD9 codon deletion (c.493_495del; ~4.8% carrier frequency worldwide), leaving homozygous dogs vulnerable to severe systemic bacterial infection; preventable via DNA testing",
      "Myotonia Congenita (MC) — rare autosomal-recessive neuromuscular disorder causing muscle stiffness, preventable through pre-breeding DNA screening",
      "Portosystemic shunts (PSS) and cardiac conditions — congenital liver blood-vessel shunts and heart conditions such as sick sinus syndrome or mitral valve disease, monitored via veterinary exams"
    ],

    preventiveCare: [
      "Verify that breeding parents have annual veterinary ophthalmologist clearances, specialist cardiac evaluations, and DNA clearances for MAC (CARD9), Myotonia Congenita, and PRA Type B (HIVEP3).",
      "Feed a measured, fat-conscious diet and keep body weight lean to reduce both obesity and pancreatitis risks.",
      "Brush teeth daily and schedule professional veterinary cleanings as needed to stay ahead of periodontal disease.",
      "Encourage generous hydration and frequent bathroom breaks to lower urinary stone risk, watching promptly for straining or bloody urine.",
      "Schedule annual veterinary wellness exams, including periodic fasting lipid checks and urinalysis in middle-aged and older dogs."
    ],

    recommendedScreenings: [
      "Annual eye examination by a board-certified veterinary ophthalmologist",
      "Specialist cardiac evaluation by a veterinary cardiologist",
      "DNA test for Mycobacterium avium complex susceptibility (CARD9 deletion)",
      "DNA test for Myotonia Congenita (MC)",
      "DNA test for Progressive Retinal Atrophy Type B (HIVEP3)"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental exams—dental disease is the single most common everyday clinical issue recorded in the breed.",

    earCare:
      "Inspect the high-set drop ears weekly for wax, redness, or odor, keeping ear canals clean and dry with a vet-approved cleanser.",

    skinCare:
      "Check the skin beneath the wiry coat during weekly brushing for mats, irritation, dry flakes, or small back blackheads (comedones) occasionally seen in the breed."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "First-time dog owners and families wanting a bright, sturdy, trainable, low-shedding small dog",
      "Apartment and city residents ready to provide daily brisk walks and train calm barking habits",
      "Active seniors looking for a manageable, affectionate, and alert companion",
      "Owners comfortable with regular brushing and scheduled professional grooming"
    ],

    notIdealFor: [
      "Noise-sensitive apartments or neighbors intolerant of an alert, vocal watchdog",
      "Homes with loose pet rodents, hamsters, or small caged birds",
      "Owners unwilling to budget for ongoing coat grooming or stick to a fat-conscious diet",
      "Schedules that leave a dog alone for long stretches without daily interaction"
    ]
  },

  funFacts: [
    "The name 'Schnauzer' comes from the German word 'Schnauze' (snout or muzzle), inspired by the breed's distinctive bearded face and bushy eyebrows.",
    "Despite its ratting past, the Miniature Schnauzer descends from German Pinscher-Schnauzer lines crossed with smaller breeds like the Affenpinscher and Poodle rather than British terrier bloodlines.",
    "In 2024, researchers pinpointed the autosomal-recessive CARD9 codon deletion behind inherited Mycobacterium avium complex (MAC) susceptibility in the breed—found in nearly 5% of tested dogs worldwide—allowing breeders to screen it out.",
    "Hand-stripping dead outer hairs instead of clipping keeps the wiry coat weather-resistant and preserves its crispest color depth.",
    "Among the three Schnauzer sizes (Giant, Standard, and Miniature), the Miniature is the most popular globally and the only size recognized in four color varieties including pure white."
  ],

  faq: [
    {
      question: "What is a Miniature Schnauzer?",
      answer:
        "It is a sturdy, square-built small German breed famous for its harsh wiry double coat, bearded muzzle, bushy eyebrows, and bright, alert, family-friendly personality."
    },
    {
      question: "How tall and heavy does a Miniature Schnauzer get?",
      answer:
        "Both adult males and females stand 30 to 35 cm at the shoulder and ideally weigh around 4 to 8 kg, though keeping meals measured is important because pet dogs gain extra weight easily."
    },
    {
      question: "How long do Miniature Schnauzers live?",
      answer:
        "Typical life expectancy is 12 to 15 years (with large UK veterinary clinic records reporting a median longevity of 11.6 years), supported by dental care, lean weight, and low-fat nutrition."
    },
    {
      question: "Do Miniature Schnauzers shed much?",
      answer:
        "Very little around the house. Their wiry double coat holds loose hair until brushed or groomed out, so regular combing and professional grooming every five to eight weeks are essential."
    },
    {
      question: "Are Miniature Schnauzers good apartment dogs?",
      answer:
        "Yes—their compact size and moderate exercise needs fit apartment life well, as long as owners provide daily walks and early training to manage alert barking."
    },
    {
      question: "Are Miniature Schnauzers good with children?",
      answer:
        "Yes. They are sturdy, playful, and affectionate companions for respectful children who handle small dogs gently."
    },
    {
      question: "How easy are Miniature Schnauzers to train?",
      answer:
        "Very trainable. They are clever and eager to please, picking up obedience and tricks quickly with upbeat, reward-based sessions."
    },
    {
      question: "What health concerns should owners watch for most?",
      answer:
        "Everyday priorities include dental disease, weight gain, ear infections, and low-fat diets to help avoid hyperlipidemia and pancreatitis, alongside urinary stones, inherited eye and heart conditions, liver shunts, and DNA-screenable conditions like MAC (CARD9), Myotonia Congenita, and PRA Type B."
    }
  ],

  references: [
    "fci-miniature-schnauzer-official-standard",
    "fci-miniature-schnauzer-nomenclature",
    "akc-miniature-schnauzer-breed-standard",
    "akc-miniature-schnauzer-breed-profile",
    "amsc-miniature-schnauzer-health-topics",
    "miniature-schnauzer-mac-card9-study-2024",
    "oneill-2019-miniature-schnauzer-vetcompass",
    "wikimedia-miniature-schnauzer-mattie-armstrong",
    "wikimedia-miniature-schnauzer-female-maxlens51",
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
          locator: "Domestic dog taxonomic classification (Canis lupus familiaris, ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified domestic dog taxonomic classification from NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "Standard heading: ZWERGSCHNAUZER (Miniature Schnauzer)"
        },
        {
          id: "fci-miniature-schnauzer-nomenclature",
          role: "verified",
          locator: "Official multilingual names: ZWERGSCHNAUZER, SCHNAUZER NAIN, MINIATURE SCHNAUZER"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Zwergschnauzer)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across FCI Standard No. 183, FCI Nomenclature No. 183, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 2 Pinscher and Schnauzer - Molossoid breeds - Swiss Mountain and Cattle Dogs; Section 1 Pinscher and Schnauzer type; Without working trial"
        },
        {
          id: "akc-miniature-schnauzer-breed-standard",
          role: "cited",
          locator: "AKC Terrier Group classification"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Terrier)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Uses clean Pinscher and Schnauzer group label without prohibited section numbers or registry names."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "COUNTRY OF ORIGIN: Germany; BRIEF HISTORICAL SUMMARY: Frankfurt/Main area"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin (Germany)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (Germany) and regional origin (Frankfurt am Main area) are explicitly documented in FCI Standard No. 183."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY, GENERAL APPEARANCE, IMPORTANT PROPORTIONS, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "History & Job: German farm ratters, Standard Schnauzer crossed with Affenpinscher and Poodle, most popular of the three Schnauzers"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (cross-checked)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Synthesized in fresh original prose from FCI Standard No. 183, AKC breed profile, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, IMPORTANT PROPORTIONS, HEAD, EYES, EARS, NECK, BODY, TAIL, LIMBS, GAIT/MOVEMENT, COAT, COLOUR, SIZE AND WEIGHT"
        },
        {
          id: "akc-miniature-schnauzer-breed-standard",
          role: "verified",
          locator: "Coat, Color (salt and pepper, black and silver, solid black), Proportions, and Type"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "GET /breeds/{id}/colours (species-wide list filtered strictly to the 4 official FCI coat varieties)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Follows FCI Standard No. 183's four recognised coat colours (note: AKC omits pure white); non-standard species-wide colours from The Dog API were excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at withers: Dogs and bitches between 30 and 35 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric (males 30-36 cm, females 28-36 cm)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Preserved in centimetres (30-35 cm both sexes) verbatim from FCI Standard No. 183 (AKC publishes 12-14 in; The Dog API lists 30-36 cm males / 28-36 cm females)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "Weight: Dogs and bitches approximately 4 to 8 kg."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric (5-9 kg)"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "cited",
          locator: "Mean UK primary-care adult bodyweight 9.9 kg (SD 2.2 kg) in pet population"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Preserved in kilograms (4-8 kg both sexes) verbatim from FCI Standard No. 183 (AKC publishes 11-20 lb; The Dog API lists 5-9 kg; UK pet mean is 9.9 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (12-15 years)"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "cited",
          locator: "Observed UK VetCompass median longevity 11.6 years (IQR 9.3-13.1, range 0.5-17.0, n = 86 deaths)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "AKC and The Dog API both report 12-15 years; corrected the previous draft's erroneous VetCompass note from 13.3 years to the verified 11.6-year median from O'Neill et al. (2019)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "COAT: Wiry, harsh, and dense double coat"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Low-shedding wiry double coat requiring routine brushing and grooming"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "Lips: Black, smooth and tight-fitting to the jaws. Corners of lips closed."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Smooth, tight-fitting lips with closed corners prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Intelligence, fearlessness, endurance and alertness; neither aggressive nor overly shy"
        },
        {
          id: "akc-miniature-schnauzer-breed-standard",
          role: "verified",
          locator: "Temperament: Alert and spirited, yet obedient to command. Friendly, intelligent and willing to please."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament (friendly, intelligent, alert, outgoing, energetic)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "cited",
          locator: "Breed Traits: friendly, smart, obedient, good with children, very vocal"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 scores reflecting high trainability, family affection, and vocal watchdog habits."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "cited",
          locator: "Exercise, Grooming, Training, and Living Environment guidance"
        }
      ],
      verifiedOn: null,
      note: "Practical care combining moderate daily exercise with regular wiry-coat grooming."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Energy Level: regular daily walks and active playtime"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "cited",
          locator: "Regular daily walks and active playtime"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range of 45-60 minutes."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: agreeable house dog... can be kept even in a small apartment without problems"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Description: adapts well to urban apartment living"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Description: thrives patrolling a yard and as a country dog"
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "cited",
          locator: "COAT: Wiry, harsh outer coat with dense undercoat"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from German origin and dense double coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "cited",
          locator: "Family-oriented companion and vocal watchdog nature"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "cited",
          locator: "Hyperlipidemia, pancreatitis, and urolithiasis dietary management considerations"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "cited",
          locator: "Overweight/obesity prevalence (8.3%) and mean pet weight (9.9 kg)"
        }
      ],
      verifiedOn: null,
      note: "Small-breed nutrition emphasizing controlled fat, strict portioning, and steady hydration."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General small-breed life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "verified",
          locator: "3,857 UK Miniature Schnauzers (PMID 30783533): median longevity 11.6 years; top disorders periodontal disease (17.4%), obesity/overweight (8.3%), anal sac impaction (5.8%), vomiting (5.1%), otitis externa (5.0%)"
        },
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "verified",
          locator: "Canine Health Topics: Cataracts, Hyperlipidemia, MAC, Pancreatitis, Portosystemic Shunts (PSS), Urolithiasis, Myotonia Congenita, PRA Type B (HIVEP3)"
        },
        {
          id: "miniature-schnauzer-mac-card9-study-2024",
          role: "verified",
          locator: "Mizukami et al. (2024, Scientific Reports 14:10346, PMID 38710903): autosomal-recessive CARD9 codon deletion (c.493_495del) causing MAC susceptibility"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Combines large-scale UK primary-care epidemiology (VetCompass) with AMSC health priorities and peer-reviewed molecular genetics."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "verified",
          locator: "Prevalence of periodontal disease (17.4%), overweight/obesity (8.3%), anal sac impaction (5.8%), and otitis externa (5.0%)"
        },
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "verified",
          locator: "Hyperlipidemia, pancreatitis, urolithiasis, cataracts, MAC, PSS, Myotonia Congenita, PRA Type B (HIVEP3)"
        },
        {
          id: "miniature-schnauzer-mac-card9-study-2024",
          role: "verified",
          locator: "CARD9 c.493_495del worldwide survey (7,091 dogs: 4.78% carriers, 0.14% homozygotes)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Clearly separates high-prevalence everyday primary-care issues from metabolic predispositions and DNA-screenable Mendelian traits."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "cited",
          locator: "Pre-breeding eye, cardiac, and DNA clearances; low-fat diet precautions"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "cited",
          locator: "Dental care and weight management priorities"
        }
      ],
      verifiedOn: null,
      note: "Preventive veterinary care tailored to Miniature Schnauzers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "verified",
          locator: "AMSC Recommended Testing: Annual Eye Examination, Cardiologist Cardiac Exam, and DNA tests for MC, MAC (CARD9), and PRA Type B (HIVEP3)"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests: Cardiac Exam, Ophthalmologist Evaluation"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Summarizes parent club and kennel club pre-breeding clinical and DNA screening protocols."
    },

    "health.dentalCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "verified",
          locator: "Periodontal disease (17.4%) and grouped dental disease (19.2%) are the most common clinical diagnoses in UK Miniature Schnauzers"
        },
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "cited",
          locator: "Complete scissor bite (42 teeth)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Empirically backed dental-care priority."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "cited",
          locator: "EARS: Drop ears, set high, V-shaped"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "cited",
          locator: "Otitis externa prevalence (5.0%)"
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and cleaning."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "cited",
          locator: "SKIN: Tight fitting; COAT: Wiry, harsh, and dense"
        }
      ],
      verifiedOn: null,
      note: "General skin and wiry double-coat maintenance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "cited",
          locator: "Adaptability, apartment suitability, family temperament, grooming, and vocal watchdog traits"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment balancing trainability and compact size against grooming and vocal habits."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "Four FCI-accepted colour varieties including pure white; harsh wiry coat"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Most popular Schnauzer size; Standard Schnauzer crossed with Affenpinscher and Poodle"
        },
        {
          id: "miniature-schnauzer-mac-card9-study-2024",
          role: "verified",
          locator: "2024 CARD9 codon deletion discovery (4.78% worldwide carrier rate in 7,091 dogs)"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified etymological, historical, grooming, and genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-miniature-schnauzer-official-standard",
          role: "verified",
          locator: "Origin (Germany), height (30-35 cm), weight (4-8 kg), wiry double coat, apartment suitability"
        },
        {
          id: "akc-miniature-schnauzer-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), family friendliness, trainability"
        },
        {
          id: "oneill-2019-miniature-schnauzer-vetcompass",
          role: "verified",
          locator: "UK VetCompass median longevity (11.6 years) and top everyday clinical issues"
        },
        {
          id: "amsc-miniature-schnauzer-health-topics",
          role: "verified",
          locator: "Hyperlipidemia, pancreatitis, urolithiasis, cataracts, PRA Type B, PSS, Myotonia Congenita, and MAC"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Original Q&A combining FCI, AKC, AMSC, UK VetCompass, and peer-reviewed genetics."
    }
  },

  updatedOn: "2026-12-02"
};
