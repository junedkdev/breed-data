import type { Breed } from "../schema/breed.types";

export const australian_terrier: Breed = {
  slug: "australian-terrier",
  name: "Australian Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Aussie",
    "Aussie Terrier",
    "Little Blue Dog",
    "Terrier Australien",
    "Terrier Australiano"
  ],

  group: "Terriers — Small-sized Terriers",

  origin: {
    country: "Australia",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Terrier_001_U.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Terrier_001_U.jpg",
      title: "Australian Terrier 001 U.jpg",
      description:
        "An adult Australian Terrier standing outdoors on grass, displaying its compact low-slung rectangular body, rough weather-resistant double coat, full neck ruff, silky topknot, and small upright triangular ears.",
      creator: "Lilly M",
      uploader: "Lilly M",
      capturedOn: "2007-07-01",
      uploadedOn: "2007-07-05",
      width: 2400,
      height: 1800,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Lilly M, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Australian_Terrier_001_U.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-10"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Terrier_Kr%C3%BCmel_in_der_Abendsonne.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Terrier_Kr%C3%BCmel_in_der_Abendsonne.jpg",
      title: "Australian Terrier Krümel in der Abendsonne.jpg",
      description:
        "An adult female Australian Terrier relaxing on sunlit grass, showing her sharp dark oval eyes, sturdy muzzle, soft lighter topknot, and alert rough-coated face.",
      creator: "Ketterechts",
      uploader: "Ketterechts",
      capturedOn: "2014-09-07",
      uploadedOn: "2021-04-11",
      width: 4000,
      height: 3000,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Ketterechts, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Australian_Terrier_Kr%C3%BCmel_in_der_Abendsonne.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-10"
    }
  ],

  overview: {
    summary:
      "A bold, low-slung, self-assured small working terrier created in nineteenth-century Australia, recognized for its rough untrimmed coat, thick protective neck ruff, silky topknot, and warm, adaptable companion spirit.",

    description:
      "Among the smallest of all working terriers, the Australian Terrier combines tough field grit with genuine household affection inside a sturdy, low-set frame that is noticeably longer than it is tall. Its strong, elongated head pairs equal skull and muzzle proportions with a subtle stop, dark oval eyes full of curiosity, tight dark-rimmed lips, powerful jaws with a scissor bite, and small pointed ears held crisply upright. A hallmark detail on mature dogs is a hairless inverted V of black leather running from the nose partway up the muzzle bridge, topped by a fine silky topknot that helps shade the eyes. The body carries an untrimmed, straight, harsh weatherproof outer coat over a soft undercoat, forming a thick neck ruff that sweeps down into a chest apron—once vital protection against snake and rodent bites. Coat colours appear in rich blue-and-tan or clear solid red or sandy tones. Brave, quick-witted, and energetic outdoors yet remarkably steady, affectionate, and people-focused indoors, this versatile little terrier settles comfortably into city flats and country properties alike.",

    history:
      "The Australian Terrier was the very first dog breed developed in Australia and remains one of the few terriers established outside the British Isles. Its ancestry began with tough, rough-coated British ratting terriers—including early forebears of the Skye, Scotch, Cairn, Dandie Dinmont, and Black and Tan Terriers—brought aboard colonial ships from the era of the First Fleet to protect vital rations from rodents. In the rugged Australian bush, settlers shaped these small, thrifty dogs into hardy rough-coated workers with dense neck ruffs capable of tackling venomous snakes and vermin, alerting remote farms and goldfields camps to approaching strangers, and keeping close company with homestead children. The breed's earliest written description appeared in Victoria in 1887, initially calling for blue-and-tan before clear red and sandy coats were also established. Formal international recognition followed across the twentieth century, including full recognition in the United States in 1960 and definitive international recognition in June 1963. Today, the breed thrives globally as a spirited family companion and capable dog-sports partner.",

    originalPurpose:
      "Clearing rats, rodents, and venomous snakes on ships, farms, and remote bush properties while acting as an alert watchdog and loyal family companion.",

    currentRoles: [
      "Affectionate, adaptable family and apartment companion",
      "Alert home watchdog",
      "Agile competitor in earthdog, agility, obedience, rally, and barn hunt",
      "Therapy dog"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "in",
      male: {
        min: 10,
        max: 11
      },
      female: {
        min: 10,
        max: 11
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 15,
        max: 20
      },
      female: {
        min: 15,
        max: 20
      }
    },

    lifespanYears: {
      min: 11,
      max: 15
    },

    coatType:
      "Untrimmed, weatherproof double coat made up of a straight, dense, harsh outer coat roughly 2.5 inches long over a short, soft undercoat that grows fuller in winter and thins out during warm months. Longer furnishings build a clear neck ruff flowing into a chest apron, light feathering along the front legs, and a fine silky topknot across the skull, whereas the muzzle, ears, lower legs, tail, and feet remain neatly free of long hair.",

    coatLength: "Medium",

    coatColors: [
      "Blue and tan (dark blue, steel-blue, dark grey-blue, or silver-blue body paired with rich, sharply defined tan—not sandy—on the face, ears, underside, lower legs, feet, and around the vent; silver or lighter topknot)",
      "Solid red (any clean, uniform shade of red without dark shading or smuttiness; lighter topknot permitted)",
      "Solid sandy (any clean, uniform shade of sandy without dark shading or smuttiness; lighter topknot permitted)",
      "White patches on the chest or feet are undesirable in every colour"
    ],

    sheddingLevel:
      "Low to moderate; light shedding continues through the year with a heavier seasonal undercoat drop in warmer weather, and regular combing clears dead hair cleanly",

    droolingLevel:
      "Low; snug, dark-rimmed lips along a clean muzzle keep drooling minimal",

    distinctiveFeatures: [
      "Compact, sturdy, low-set working terrier clearly longer in body than tall at the withers",
      "Adult height of 10 to 11 inches at the withers for both sexes",
      "Typical working weight between 15 and 20 pounds",
      "Long, strong head with equal skull and muzzle length, flat skull, slight definite stop, and powerful jaws meeting in a scissor bite",
      "Signature hairless inverted V of black leather extending from the nose partway up the bridge of the muzzle",
      "Small, well-spaced dark brown to black oval eyes framed by black rims with an alert, clever expression",
      "Small, pointed triangular ears set high and well apart, carried erect and free of long hair",
      "Thick protective ruff around the neck blending into a chest apron, paired with a soft silky topknot shading the eyes",
      "Well-sprung ribs, deep chest reaching just below the elbows with a distinct forechest, level back, and 90-degree shoulder-to-upper-arm angle",
      "High-set tail carried upright without curling over the back (kept natural where docking is prohibited, or traditionally docked where allowed)",
      "Small, neat, cat-like feet with arched toes, sturdy pads, and short black nails supporting a springy, purposeful stride"
    ]
  },

  temperament: {
    traits: [
      "Plucky, alert, spirited, courageous, and self-confident",
      "Warm, outgoing, affectionate, and deeply devoted to family members",
      "More even-tempered and responsive to guidance than many sharper traditional terriers",
      "Clever, playful, and observant—a keen watchdog that announces visitors promptly without unprovoked aggression toward people",
      "Independent problem-solver with classic terrier curiosity and a natural urge to dig and hunt vermin",
      "Strong outdoor chase instinct triggered by rodents, squirrels, rabbits, and other small fast-moving animals",
      "Typically gentle and fun-loving with respectful, supervised children, though thoughtful introductions help with unfamiliar dogs and household cats"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 4,
      protectiveness: 4,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an energetic, spirited small terrier that stays calm indoors when given daily brisk walks, interactive play, and engaging mental tasks",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily walks on a secure leash (avoid letting loose in unfenced spaces)",
        "Lively fetch, tug, and indoor or backyard puzzle games",
        "Supervised exploration inside a securely enclosed, dig-resistant yard",
        "Dog sports such as agility, earthdog events, obedience, rally, and barn hunt"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "The rough, weather-resistant outer coat sheds mud and dirt easily; comb and brush thoroughly two to three times weekly with a pin brush and medium metal comb to lift out dead undercoat and keep the ruff, apron, and silky topknot tangle-free.",

      bathing:
        "Bathe only when genuinely dirty—roughly once every one to two months—with a gentle dog shampoo so the harsh protective texture of the outer coat stays intact.",

      notes: [
        "Do not shave or clip the body coat with electric clippers, as clipping softens the harsh texture and fades rich blue-and-tan or red shades; hand-strip dead outer hairs periodically and keep hair neat around the ears, feet, and tail.",
        "Check the small upright ears once a week for wax buildup, dirt, or redness.",
        "Clip strong dark nails every two to three weeks to keep the compact feet balanced.",
        "Brush teeth daily or several times each week with canine enzymatic toothpaste to slow tartar buildup common in small terriers."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright and willing to work with owners, yet quick to lose interest in repetitive drills and independent enough to test loose rules",

      tips: [
        "Run short, upbeat, varied training sessions rewarded with small treats or toys rather than long repetitive routines.",
        "Keep your dog leashed or inside a solid fence outdoors—its strong ratting drive can send it bolting after squirrels, rabbits, or stray cats.",
        "Introduce a reliable 'quiet' cue early in puppyhood to channel alert watchdog barking, especially in apartments.",
        "Reinforce fence bases to discourage determined digging rooted in its earthdog heritage."
      ],

      socialization:
        "Consistent, positive early meetings with visitors, calm children, polite dogs, and everyday city sounds reinforce its friendly disposition and ease future dog-to-dog introductions."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and four-season regions—built for varied Australian conditions with a weatherproof outer coat and a seasonal undercoat that lightens in summer",
        "Cool weather suits brisk outdoor walks well thanks to its dense winter undercoat",
        "Warm climates are handled comfortably when active play is scheduled during cooler parts of the day with steady shade and fresh water"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply people-bonded dogs that relax nicely after exercise yet can become bored, vocal, or destructive if left alone for full workdays without company or enrichment."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-breed dog food with well-proportioned protein, fat, and carbohydrates matched to an active small terrier.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day until about six months old to encourage steady growth and even energy.",
      adult:
        "Two measured meals per day on a regular timetable to maintain lean muscle and steady weight.",
      senior:
        "Two measured meals per day adjusted for lower calorie needs, dental comfort, and metabolic health."
    },

    guidelines:
      "Weigh or measure every portion carefully so your Australian Terrier stays trim and athletic—excess weight adds strain to the kneecaps and complicates metabolic health in a breed carrying an elevated risk of diabetes mellitus. Contact a veterinarian promptly if you notice sudden heavy drinking, frequent urination, or weight loss despite a strong appetite. Keep fresh drinking water available at all times.",

    considerations: [
      "Maintain a lean body silhouette throughout adulthood and count training treats inside the daily calorie allowance.",
      "Skip fatty table scraps, which raise pancreatitis risk and can aggravate metabolic issues.",
      "Select small-breed kibble suited to compact jaws and switch foods gradually over five to seven days."
    ],

    note:
      "Because this breed has a well-documented predisposition to diabetes mellitus, review ideal body weight, diet balance, and periodic blood-glucose monitoring with your veterinarian."
  },

  health: {
    overview:
      "Overall, the Australian Terrier is a resilient, long-lived small breed with a typical lifespan of 11 to 15 years. However, peer-reviewed veterinary epidemiology and genetics studies establish naturally occurring diabetes mellitus as the breed's primary hereditary health concern—ranking among the highest-risk breeds worldwide, with US population data showing roughly 32 times higher odds than mixed-breed dogs, polygenic inheritance with modest within-breed heritability (0.18) reflecting widespread breed-level genetic susceptibility, and associations in the insulin (INS) gene region. Recommended pre-breeding health screening focuses on clinical patellar luxation exams, specialist veterinary ophthalmologist eye checks, and thyroid testing, alongside awareness of Legg-Calvé-Perthes disease, allergies, and small-breed dental disease. An isolated single-dog genetic case of craniomandibular osteopathy linked to a COL1A1 variant has also been reported, though it is not established as a common breed disorder.",

    commonConditions: [
      "Diabetes mellitus (naturally occurring, adult-onset) — the breed's defining scientifically documented hereditary risk, with US data showing roughly 32 times the odds of mixed-breed dogs; peer-reviewed studies link susceptibility to polygenic inheritance and variants in the insulin (INS) gene region, requiring lifelong insulin therapy and careful dietary control if diagnosed",
      "Patellar luxation — intermittent slipping of the kneecap out of its groove, an established small-terrier orthopaedic concern routinely screened before breeding",
      "Hereditary eye disorders (including cataracts and Progressive Retinal Atrophy / PRA) — ocular conditions monitored through regular specialist veterinary ophthalmologist exams",
      "Hypothyroidism and autoimmune thyroiditis — endocrine thyroid underactivity tracked through pre-breeding thyroid testing",
      "Legg-Calvé-Perthes disease — non-infectious degeneration of the hip ball joint seen in young small terriers (usually under one year old), causing hind-leg lameness and often managed surgically",
      "Skin or food allergies, outer-ear inflammation (otitis externa), and periodontal disease — routine small-terrier concerns managed through regular grooming, ear checks, and dental care",
      "Craniomandibular osteopathy (isolated genetic report) — documented in a single Australian Terrier carrying a heterozygous COL1A1 missense variant; not established as a widespread breed condition"
    ],

    preventiveCare: [
      "Confirm that both parent dogs have documented pre-breeding clearances for patellar luxation, specialist veterinary eye exams, and thyroid function, and ask breeders about diabetes mellitus history across family lines.",
      "Book annual veterinary checkups—adding routine blood chemistry and urinalysis from middle age onward—and watch for early diabetes warning signs such as increased thirst, frequent urination, unexplained weight loss, or low energy.",
      "Keep body weight lean to reduce mechanical stress on kneecaps and hips.",
      "Brush teeth daily or several times weekly and schedule veterinary dental cleanings as advised.",
      "Stay current on vaccinations and year-round flea, tick, heartworm, and internal parasite prevention."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation orthopedic evaluation prior to breeding",
      "Specialist eye examination by a board-certified veterinary ophthalmologist",
      "Pre-breeding thyroid function panel",
      "Multi-generation pedigree review for family history of diabetes mellitus"
    ],

    dentalCare:
      "Brush teeth daily or several times each week with dog-safe enzymatic toothpaste and schedule regular veterinary dental checks, as compact terrier jaws collect plaque and tartar rapidly.",

    earCare:
      "Inspect the small upright triangular ears every week for wax, debris, or allergy-related redness, cleaning gently with a veterinarian-approved ear cleanser when required.",

    skinCare:
      "Part the rough double coat during weekly combing to check for dry skin, allergic redness, fleas, or ticks, and avoid frequent harsh bathing that strips natural coat oils."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Apartment or house residents wanting a sturdy, adaptable small terrier with big character",
      "Families with respectful children and active older adults seeking a devoted watchdog and lively walking companion",
      "Dedicated first-time owners ready for upbeat, consistent training and dependable leash habits",
      "Dog-sport enthusiasts looking for a tough, clever partner in earthdog, agility, obedience, rally, or barn hunt"
    ],

    notIdealFor: [
      "Households with free-roaming pet rodents, rabbits, or birds, or unfenced yards where wildlife triggers chasing",
      "Dedicated ornamental gardeners unwilling to redirect persistent terrier digging",
      "Homes leaving a people-loving dog alone all day without company or unable to manage alert barking",
      "Owners unwilling to watch for adult-onset endocrine conditions such as diabetes mellitus"
    ]
  },

  funFacts: [
    "The Australian Terrier is recognized as the first dog breed created in Australia and one of the few terrier breeds developed outside the British Isles.",
    "Its thick neck ruff and chest apron served a practical bush purpose: shielding the small terrier's throat while confronting rats and venomous snakes in nineteenth-century Australia.",
    "Mature Australian Terriers often show a distinctive hairless inverted V of black leather extending from the nose partway up the bridge of the muzzle.",
    "In 1960, it became the first new terrier breed to gain formal recognition in the United States in 24 years.",
    "Peer-reviewed veterinary genetics research places the Australian Terrier alongside the Samoyed among the highest-risk breeds for naturally occurring diabetes mellitus, making the breed a valuable focus in comparative diabetes studies."
  ],

  faq: [
    {
      question: "What is an Australian Terrier?",
      answer:
        "The Australian Terrier ('Aussie') is a compact, low-set small working terrier—the first native breed developed in Australia—known for its untrimmed rough coat, thick neck ruff, silky topknot, and bold, affectionate nature."
    },
    {
      question: "How tall and heavy is an Australian Terrier?",
      answer:
        "Adults stand 10 to 11 inches tall at the withers and typically weigh 15 to 20 pounds."
    },
    {
      question: "How long does an Australian Terrier live?",
      answer:
        "With lean feeding, regular exercise, and attentive veterinary care, an Australian Terrier typically lives 11 to 15 years."
    },
    {
      question: "Can an Australian Terrier live in an apartment?",
      answer:
        "Yes. Its compact 10 to 11 inch build and adaptable personality suit apartment life well, as long as it receives 45 to 60 minutes of daily walks and play plus early guidance for alert barking."
    },
    {
      question: "Do Australian Terriers shed, and how much grooming do they need?",
      answer:
        "They shed lightly to moderately and carry a weather-resistant rough double coat that repels dirt well. Combing two to three times weekly removes loose undercoat and prevents tangles in the ruff and topknot; avoid clipping the harsh body coat short."
    },
    {
      question: "Are Australian Terriers good with children and other pets?",
      answer:
        "They are loyal, playful, and generally great with respectful, supervised children. Because of their strong vermin-hunting instincts, they should not be left loose near small pet rodents or rabbits, and careful introductions are wise with cats and unfamiliar dogs."
    },
    {
      question: "Are Australian Terriers easy to train?",
      answer:
        "They are smart, alert, and eager to learn during brief, varied, reward-based sessions, though repetitive drills bore them quickly and their strong outdoor chase drive means they should remain leashed or securely fenced."
    },
    {
      question: "What are the main health concerns for an Australian Terrier?",
      answer:
        "The breed's most important documented health risk is naturally occurring diabetes mellitus, making lean weight control and routine adult veterinary screening essential. Other key concerns monitored in breeding dogs include patellar luxation, hereditary eye disorders such as cataracts and PRA, thyroid disease, Legg-Calvé-Perthes disease, and small-breed dental tartar."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-australian-terrier-official-standard",
    "fci-australian-terrier-nomenclature",
    "dogs-australia-australian-terrier-profile",
    "akc-australian-terrier-official-standard",
    "akc-australian-terrier-breed-profile",
    "rkc-australian-terrier-breed-standard",
    "rkc-australian-terrier-breed-profile",
    "austtrust-australian-terrier-health",
    "pmc-mui-2020-australian-terrier-diabetes",
    "pmc-hess-2019-ins-diabetes-australian-terrier",
    "pubmed-letko-2020-cmo-col1a1",
    "the-dog-api",
    "wikimedia-australian-terrier-001-u-lilly-m",
    "wikimedia-australian-terrier-krumel-ketterechts"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic classification: Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Verified standard domestic-dog taxonomy via NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-terrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: AUSTRALIAN TERRIER (EN/DE), TERRIER AUSTRALIEN (FR)"
        },
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "verified",
          locator: "Common Australian nickname: Aussie"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Aussie, Little Blue Dog"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Verified across FCI Nomenclature No. 8, Dogs Australia, and The Dog API; Aussie Terrier and Terrier Australiano are common colloquial and Spanish variants."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers. Section 2 Small-sized Terriers. Without working trial."
        },
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "AKC Terrier Group official standard"
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Terrier Group breed standard"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "User-facing group label excludes registry names, section numbers, and working-trial wording."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-terrier-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: AUSTRALIA"
        },
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY: first breed developed in Australia"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Country of origin (Australia) verified from FCI Standard No. 8 and FCI Nomenclature No. 8."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "FCI Standard No. 8, Dogs Australia, RKC, and AKC list Australia nationally without restricting origin to one state, as early colonial development spanned multiple colonies including Tasmania, New South Wales, and Victoria."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION, BRIEF HISTORICAL SUMMARY (first breed developed in Australia), GENERAL APPEARANCE, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "verified",
          locator: "History: First Fleet shipboard British ratters, bush vermin and snake hunting, goldfields watchdogs, 1887 Victoria first written standard"
        },
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "1960 AKC recognition (first terrier addition in 24 years)"
        },
        {
          id: "fci-australian-terrier-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1963-06-20"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Written in original prose verified across FCI Standard No. 8, Dogs Australia, AKC, and FCI Nomenclature No. 8."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Size/Proportion/Substance, Head (equal skull/muzzle, inverted V hairless nose leather), Eyes, Ears, Bite (scissors), Neck/Topline/Body, Tail, Forequarters (90° shoulder angle, catlike feet), Hindquarters, Coat (2.5 in outer coat, soft topknot, ruff and apron), Color and Markings (blue and tan, solid red, solid sandy), Gait"
        },
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "Low-set sturdy rectangular build, untrimmed harsh straight weatherproof double coat, white markings penalized, natural/docked high-set tail"
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "verified",
          locator: "Confirms untrimmed harsh 6.35 cm (2.5 in) coat, ruff extending to breastbone, silky topknot, and accepted colours"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Proportions, inverted V nose-bridge leather, 2.5-inch harsh outer coat, ruff/apron/topknot, and accepted breed colours follow the 2021 AKC Official Standard, FCI Standard No. 8, and 2025 RKC Standard (excluding The Dog API's generic species-wide colour list)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Height 10 to 11 inches at the withers."
        },
        {
          id: "fci-australian-terrier-official-standard",
          role: "cited",
          locator: "Desirable height approximately 25 cm for dogs, bitches slightly less."
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "cited",
          locator: "Height: approximately 25.5 cms (10 ins) at withers."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 25–28 cm (unisex range)"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Kept verbatim in inches (10 to 11 in for both sexes) from the AKC Official Standard (2021), which gives complete numeric bounds for both sexes. FCI Standard No. 8 lists approx. 25 cm for males (bitches slightly less), RKC lists approx. 25.5 cm, and The Dog API lists 25–28 cm."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Weight: 15-20 pounds"
        },
        {
          id: "fci-australian-terrier-official-standard",
          role: "cited",
          locator: "Desirable weight approximately 6.5 kg for dogs, bitches slightly less."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 7–9 kg (unisex range)"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Kept verbatim in pounds (15 to 20 lb) from the AKC breed profile for consistency with the imperial height bounds. FCI Standard No. 8 and RKC note approx. 6.5 kg for males (bitches slightly less), while The Dog API lists 7–9 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 11-15 years"
        },
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Lifespan: Over 12 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 11–15 years"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Confirmed across AKC breed profile, The Dog API, and Royal Kennel Club longevity guidance."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "verified",
          locator: "Dense undercoat in winter, mostly dropped in summer; combing a few times weekly clears loose hair."
        },
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming more than once a week."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Lips - Tight and dark brown or black-rimmed."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Tight, clean dark-rimmed lips prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Temperament: Spirited, alert, courageous, self-confident, friendly and affectionate as a companion; shyness or human aggression faulted."
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "verified",
          locator: "Temperament: Friendly, extrovert, obedient and anxious to please; lives happily in town or country."
        },
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Essentially a working terrier, but loyalty and even disposition make it equally suitable as a companion dog."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Courageous, alert, friendly, loyal, intelligent"
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Affectionate, spirited, high energy, alert watchdog, strong hunting drive"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1–5 estimates reflecting documented affectionate, spirited, alert watchdog nature and classic terrier prey drive."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Dirt-repelling double coat, daily play and exercise, strict leash/fence advice, short varied training sessions"
        },
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "cited",
          locator: "Combing a few times weekly keeps the coat free of loose hair"
        }
      ],
      verifiedOn: null,
      note: "General small working-terrier care combining daily brisk exercise and leash safety with regular combing and dental care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Very active small terrier requiring regular daily play and exercise."
        },
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise up to 1 hour per day."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Up to 1 hour daily exercise baseline"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily activity range (45 to 60 minutes) matching a lively, compact working terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Flat/Apartment."
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "verified",
          locator: "Temperament: Lives happily in town or country."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden."
        },
        {
          id: "rkc-australian-terrier-breed-standard",
          role: "verified",
          locator: "Lives happily in town or country."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "verified",
          locator: "Weatherproof rough coat with dense winter undercoat mostly dropped in summer; adaptable to varied Australian climates."
        }
      ],
      verifiedOn: "2026-12-10",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Thrives on daily family play and engagement; boredom can trigger undesirable behaviour"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mui-2020-australian-terrier-diabetes",
          role: "cited",
          locator: "Elevated breed risk of naturally occurring diabetes mellitus underscores lean weight and dietary monitoring"
        }
      ],
      verifiedOn: null,
      note: "General small-breed veterinary nutrition guidance emphasizing lean body condition and diabetes vigilance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-breed canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mui-2020-australian-terrier-diabetes",
          role: "verified",
          locator: "PLOS ONE 2020 (PMC7514011): Reports 32-fold higher diabetes risk vs. mixed-breed dogs in the US, heritability 0.18 (95% CI 0.0–0.67) in 483 related dogs, polygenic inheritance, and genetic uniformity for susceptibility."
        },
        {
          id: "pmc-hess-2019-ins-diabetes-australian-terrier",
          role: "verified",
          locator: "J Hered 2019 (PMC6916661): Notes Australian Terriers and Samoyeds are the two highest-risk breeds (>10-fold) for US diabetes mellitus and identifies 5 Bonferroni-significant SNPs in the INS gene region."
        },
        {
          id: "austtrust-australian-terrier-health",
          role: "verified",
          locator: "ATCA/CHIC recommended pre-breeding screenings: Thyroid, patellar luxation, and congenital eye disease (including PRA); also documents Legg-Perthes disease."
        },
        {
          id: "pubmed-letko-2020-cmo-col1a1",
          role: "verified",
          locator: "Genes 2020 (PMID 32033218): Isolated case of craniomandibular osteopathy in an Australian Terrier linked to a heterozygous COL1A1 missense variant (c.1786G>A; p.Val596Ile)."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Synthesizes peer-reviewed diabetes studies, parent-club CHIC screening recommendations, and an isolated CMO genetic case report."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mui-2020-australian-terrier-diabetes",
          role: "verified",
          locator: "Naturally occurring diabetes mellitus (32-fold elevated US risk vs. mixed breeds; polygenic inheritance)"
        },
        {
          id: "pmc-hess-2019-ins-diabetes-australian-terrier",
          role: "verified",
          locator: "INS gene region SNP associations with diabetes mellitus"
        },
        {
          id: "austtrust-australian-terrier-health",
          role: "verified",
          locator: "Patellar luxation, hereditary eye disorders (including PRA), thyroid disease, and Legg-Calvé-Perthes disease"
        },
        {
          id: "pubmed-letko-2020-cmo-col1a1",
          role: "verified",
          locator: "Isolated single-dog report of COL1A1-associated craniomandibular osteopathy"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Clearly distinguishes scientifically established diabetes predisposition and screened conditions from general small-terrier care concerns and an isolated CMO case report."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "austtrust-australian-terrier-health",
          role: "cited",
          locator: "Pre-breeding patella, eye, and thyroid clearances"
        },
        {
          id: "pmc-mui-2020-australian-terrier-diabetes",
          role: "cited",
          locator: "Adult monitoring for signs of diabetes mellitus"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Australian Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "austtrust-australian-terrier-health",
          role: "verified",
          locator: "ATCA/CHIC recommended screenings for breeding stock: Patellar Luxation evaluation, Ophthalmic examination, and Thyroid panel."
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Summarizes ATCA/OFA CHIC health screening panel alongside family-history review for diabetes."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "cited",
          locator: "Bite - Scissors with teeth of good size."
        }
      ],
      verifiedOn: null,
      note: "Standard small-breed home and veterinary dental hygiene guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "cited",
          locator: "Ears - Small, erect and pointed; hair on ears kept very short."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "cited",
          locator: "Harsh straight outer coat with short soft undercoat."
        }
      ],
      verifiedOn: null,
      note: "General skin and double-coat combing guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Flat/apartment and small/medium garden suitability, up to 1 hour daily exercise"
        },
        {
          id: "akc-australian-terrier-breed-profile",
          role: "cited",
          locator: "Adaptable devoted companion with strong prey drive requiring strict leash/fence containment"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability ratings balancing apartment adaptability and affectionate nature against prey drive, digging, alert barking, and diabetes vigilance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-australian-terrier-official-standard",
          role: "verified",
          locator: "First breed developed in Australia; one of the few terrier breeds developed outside the UK"
        },
        {
          id: "dogs-australia-australian-terrier-profile",
          role: "verified",
          locator: "Large ruff and chest apron protecting from snake bites in colonial Australia"
        },
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Desirable inverted V-shaped hairless black leather patch extending up the nasal bridge"
        },
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "1960 AKC admission as first new terrier breed in 24 years"
        },
        {
          id: "pmc-hess-2019-ins-diabetes-australian-terrier",
          role: "verified",
          locator: "Comparative diabetes genetics research alongside the Samoyed"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "Verified historical, anatomical, and veterinary-research facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-terrier-official-standard",
          role: "verified",
          locator: "Height (10-11 in), coat (2.5 in harsh outer coat), ruff, topknot, temperament"
        },
        {
          id: "akc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Weight (15-20 lb), lifespan (11-15 years), prey drive, short training sessions"
        },
        {
          id: "rkc-australian-terrier-breed-profile",
          role: "verified",
          locator: "Apartment suitability and daily exercise"
        },
        {
          id: "pmc-mui-2020-australian-terrier-diabetes",
          role: "verified",
          locator: "Elevated diabetes mellitus predisposition"
        },
        {
          id: "austtrust-australian-terrier-health",
          role: "verified",
          locator: "Patellar luxation, eye disease (cataracts/PRA), thyroid, and Legg-Calvé-Perthes disease"
        }
      ],
      verifiedOn: "2026-12-10",
      note: "FAQ answers synthesize AKC Official Standard, FCI Standard No. 8, RKC, AustTrust/ATCA, and peer-reviewed diabetes research."
    }
  },

  updatedOn: "2026-12-10"
};
