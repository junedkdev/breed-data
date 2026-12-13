import type { Breed } from "../schema/breed.types";

export const pumi: Breed = {
  slug: "pumi",
  name: "Pumi",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Hungarian Pumi",
    "Hungarian Herding Terrier",
    "Pumik"
  ],

  group:
    "Sheepdogs and Cattledogs (except Swiss Cattledogs) — Sheepdogs (also classed in the Herding and Pastoral groups)",

  origin: {
    country: "Hungary",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pumi_grey.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pumi_grey.jpg",
      title: "Pumi grey.jpg",
      description:
        "An adult grey female Pumi outdoors, displaying her square athletic frame, solid grey corkscrew curls, elongated terrier-like muzzle, dark oval eyes, and high-set semi-erect tipped ears.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2016-11-13",
      uploadedOn: "2016-11-14",
      width: 600,
      height: 522,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Pumi_grey.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pumi-agility.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pumi-agility.jpg",
      title: "Pumi-agility.jpg",
      description:
        "A Pumi clearing an agility jump mid-stride, showing its compact square outline, springy corkscrew coat, expressive tipped ears, and intense sporting drive.",
      creator: "Frantseï Blè",
      uploader: "Frantseï Blè",
      capturedOn: "2019-11-20",
      uploadedOn: "2020-11-19",
      width: 5743,
      height: 3829,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Frantseï Blè, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Pumi-agility.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A lively, whimsical, and tireless medium-sized Hungarian herding dog with terrier-like energy, known for its corkscrew curls, animated semi-erect ears, and standout talent in livestock work and dog sports.",

    description:
      "The Pumi is a compact, square-framed, leanly muscled medium Hungarian sheepdog that blends the focused drive of a traditional flock herder with the brisk spirit and clean head lines of a terrier. Holding its muscular neck high at a 50- to 55-degree angle, it has a fairly long, narrow head with a flat forehead, barely noticeable stop, straight tapering muzzle ending in a black nose, bright dark oval eyes, and signature high-set ears—held two-thirds upright with the top third folding forward in an inverted V that pivots toward every sound. Its springy, wavy-to-curly medium coat averages 4 to 7 cm and forms bouncy corkscrew curls (an even mix of harsh outer hair and soft undercoat) in solid grey, black, fawn, or white, finished by a high-set tail curving in a wide circle over the croup. Bold, clever, vocal, and always ready for action outdoors, the Pumi relaxes comfortably inside with its family—even in apartments—so long as its bright mind and high energy get generous daily exercise and real mental jobs.",

    history:
      "One of Hungary's three native herding breeds alongside the Puli and Mudi, the Pumi took shape during the seventeenth and eighteenth centuries when ancestral Hungarian Pulis were crossed with imported German and French prick-eared, terrier-type herding dogs. The name 'Pumi' first appeared in print in 1815 for a distinct farm dog able to move sheep, cattle, and swine, watch over homesteads, and hunt rodents and small predators. After generations of interbreeding with the Puli on rural farms, the Pumi gained its own separate studbook in the early twentieth century, earned formal international approval in the 1930s, received full international recognition in August 1954, and adopted a refined modern breed blueprint from 1960 onward. Beyond Hungary, the breed flourished in Scandinavia after reaching Finland in 1972—growing into Finland's most popular Hungarian herder—and entered full herding-group competition in the United States in July 2016. Today, the Pumi excels both as an agile farm herder and as a top competitor in agility, obedience, and livestock herding events worldwide.",

    originalPurpose:
      "Driving, gathering, and managing sheep, cattle, and other livestock on Hungarian farms while serving as an alert farmyard watchdog and vermin hunter.",

    currentRoles: [
      "Working sheep and livestock herding dog",
      "Top dog-sport competitor in agility, obedience, rally, livestock herding competitions, tracking, and flyball",
      "Spirited, devoted companion for active urban or rural households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 41,
        max: 47
      },
      female: {
        min: 38,
        max: 44
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 10,
        max: 15
      },
      female: {
        min: 8,
        max: 13
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Wavy, curly medium-length double coat averaging 4 to 7 cm across the body that forms springy corkscrew curls and tufts—never cords or straight smooth hair. Made up of roughly 50 percent harsh, strong (never coarse) outer coat and 50 percent soft undercoat, with dense upright wiry hair crowning the ears while the eyes and muzzle stay free of long hair. Continuously growing and maintained by combing, air-drying, and light hand- or scissor-trimming—never blow-dried straight.",

    coatLength: "Medium",

    coatColors: [
      "Grey in varied shades (puppies are usually born black and lighten to grey as they grow)",
      "Black",
      "Fawn (Hungarian 'fakó') in red, yellow, or cream base tones, where slight black or grey shading and a clear mask are valued",
      "White",
      "Always rich solid unicolour; a white chest spot smaller than 3 cm across and/or a thin white line on the toes are permitted (chocolate, multicoloured, tan-pointed, and mantled coats are disqualified)"
    ],

    sheddingLevel:
      "Low; the corkscrew-curled coat sheds very little around the house because loose hair stays caught in the curls until combed out during regular grooming",

    droolingLevel:
      "Low; tight, dark-pigmented lips fitting cleanly over the teeth and a dry, smooth throat keep drooling minimal",

    distinctiveFeatures: [
      "Compact, square, leanly muscled medium herding dog whose body length matches its withers height (1:1 ratio)",
      "Withers height of 41 to 47 cm in males (ideal 43 to 45 cm) and 38 to 44 cm in females (ideal 40 to 42 cm)",
      "Adult weight of 10 to 15 kg in males (ideal 12 to 13 kg) and 8 to 13 kg in females (ideal 10 to 11 kg)",
      "Chest depth is slightly less than half the withers height, while neck length equals head length (45 percent of withers height) and rises at a 50- to 55-degree angle",
      "Fairly long, narrow terrier-like head with muzzle slightly shorter than half the head length (under 40 percent is disqualified), flat forehead in profile, barely visible stop, blunt narrow black nose, and tight dark lips",
      "Strong jaws with sturdy white teeth meeting in a complete scissor bite (missing incisors, canines, premolars 2–4, or molars 1–2 are disqualified)",
      "Medium-sized, dark-brown oval eyes with tight dark lids giving a lively, inquisitive, whimsical gaze",
      "High-set, medium inverted V-shaped ears held two-thirds upright with the top third tipping forward, topped with upright wiry hair and constantly swivelling (fully upright or fully hanging ears are disqualified)",
      "High-set tail forming a wide circle over the croup with 7 to 12 cm wiry open hair underneath (docked tails and natural bobtails are not allowed)",
      "Straight pillar-like forelegs (55-degree shoulder layback, 100- to 110-degree shoulder-to-upper-arm angle), strong hindquarters, elastic pads with black or slate-grey nails, and a light, energetic single-tracking trot"
    ]
  },

  temperament: {
    traits: [
      "Remarkably lively, cheerful, spirited, confident, and eager for action—shyness or sluggishness is uncharacteristic",
      "Deeply loyal, attentive, and family-centred, treating its household as its flock and thriving on close daily contact",
      "Quick-witted, responsive, and keen to learn with tireless working energy, yet without obsessive hyperactivity when properly exercised",
      "Able to relax quietly indoors once daily physical and mental outlets are met",
      "Naturally reserved or mildly cautious around strangers with an alert watchdog instinct",
      "Noticeably vocal and quick to bark during herding, play, or alerting to strange noises, needing early guidance so nuisance barking is not reinforced",
      "Retains a crisp vermin- and rodent-hunting instinct alongside strong livestock-herding drive"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 4,
      independence: 3,
      trainability: 5,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; an energetic, tireless herder that needs far more than short neighbourhood strolls, thriving on varied daily running, fetch, and demanding mental work",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Fast-paced dog sports such as agility, obedience, rally, flyball, and livestock herding competitions",
        "Active daily fetch with tennis balls or flying discs paired with brisk walks or trail hikes",
        "Structured nosework, scent tracking, and daily trick or puzzle-solving sessions",
        "Working livestock herding on farms or smallholdings"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Comb all the way to the skin with a metal comb once a week—or every three to six weeks depending on coat thickness—to stop felting and clear trapped dead hair, then soak the coat thoroughly with water and let it air-dry naturally so the corkscrew curls bounce back.",

      bathing:
        "Dried outdoor dirt drops out of the curly coat easily; bathe only when genuinely dirty with a gentle dog shampoo and never blow-dry straight, as blow-drying ruins the signature curls.",

      notes: [
        "Because the hair grows continuously, hand-trim or lightly scissor-shape the body, head, and legs several times a year to hold the 4 to 7 cm length and keep hair clear of the eyes and muzzle.",
        "Check the high-set semi-erect ears weekly for wax buildup, dirt, or debris.",
        "Trim strong black or slate-grey nails regularly and brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; razor-sharp, fast-learning, and eager to partner with a fair, consistent handler—needing clear boundaries from puppyhood so vocal herding habits stay polite",

      tips: [
        "Start upbeat, consistent reward-based training early in puppyhood, pairing physical activity with brain work so this clever herder does not invent its own noisy jobs.",
        "Avoid accidentally rewarding barking during play, greetings, or excitement, and teach a reliable 'quiet' cue early.",
        "Direct its quick reflexes and strong ball/toy drive into structured sports like agility, obedience, rally, or herding.",
        "Use calm, positive, clear leadership instead of harsh corrections, which work poorly with an attentive, sensitive herder."
      ],

      socialization:
        "Calm, positive early exposure to unfamiliar people, respectful children, friendly dogs, city sounds, and grooming handling helps keep its natural reserve poised and manageable rather than reactive."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and four-season climates matching Hungary's continental seasons and Scandinavia's cool woodlands",
        "Cool and snowy winter weather is handled comfortably during active outings thanks to the insulating curly double coat",
        "Warm regions work well when strenuous sports and fetch sessions shift to cooler morning or evening hours with shade and fresh water"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely attached to its family flock and eager to join daily life, a Pumi rests calmly indoors after thorough exercise and brain work but can grow vocal or restless if left bored for long stretches."
    }
  },

  nutrition: {
    dietType:
      "Complete and balanced dog food formulated for small-to-medium active working and herding dogs.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until about six months of age to support steady, lean skeletal growth.",
      adult:
        "Two measured meals daily on a regular schedule to fuel athletic agility and steady digestion.",
      senior:
        "Two portion-controlled meals daily adjusted for lower calorie needs and joint comfort."
    },

    guidelines:
      "Measure every meal accurately and feel beneath the curly coat each week so the ribs remain easy to detect—maintaining the Pumi's lean, dryly muscled build helps protect its kneecaps, cruciate ligaments, and hips during agility and herding. Count training treats within the daily calorie allowance and keep clean fresh water available at all times.",

    considerations: [
      "Keep growing puppies lean on a balanced medium-breed growth formula to reduce strain on developing hips and elbows.",
      "Increase portions modestly during heavy competition or farm-work seasons and trim back during quieter periods.",
      "Switch diets gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie needs differ widely between competitive agility or working farm dogs and moderately active home companions, so confirm portions with a veterinarian."
  },

  health: {
    overview:
      "The Pumi is generally regarded as a hardy, sound, long-lived herding dog with an average lifespan of 12 to 15 years. Responsible breeding programmes routinely screen breeding stock for four key hereditary priorities: developmental hip dysplasia, patellar luxation (alongside knee/cruciate-ligament vigilance in athletic jumpers), autosomal-recessive Primary Lens Luxation (PLL, tied to ADAMTS17 and documented in Scandinavian puppies—sharply reduced where DNA testing is practised), and Degenerative Myelopathy (DM, where peer-reviewed multi-breed genotyping found a SOD1 mutant allele frequency of 0.06 and a 13% carrier rate in tested Pumis). Periodic specialist eye examinations, elbow and spinal evaluations, and routine monitoring for general canine allergies or autoimmune issues complete prudent preventive care.",

    commonConditions: [
      "Hip dysplasia (HD) — developmental hip-joint looseness and malformation that can lead to osteoarthritis; routinely screened through pre-breeding radiographs across Nordic, British, and North American programmes",
      "Patellar luxation and cranial cruciate ligament injuries — slipping kneecaps and athletic knee-ligament tears noted as key orthopaedic issues in active Pumis; patellas are clinically checked prior to breeding",
      "Primary Lens Luxation (PLL, ADAMTS17-related) — an autosomal-recessive eye condition causing painful lens dislocation and secondary glaucoma, documented in Scandinavian Pumis; DNA testing has greatly reduced affected cases, though carriers remain in the gene pool",
      "Degenerative Myelopathy (DM, SOD1-related) — a late-onset, progressive, painless spinal cord disease; peer-reviewed multi-breed testing recorded a SOD1 mutant allele frequency of 0.06 (88% clear, 13% carriers, 0% affected homozygotes) in Pumis, and pre-breeding DNA screening avoids producing at-risk puppies",
      "Elbow dysplasia and hereditary eye conditions — developmental elbow incongruity and ocular disorders checked via radiographic elbow screening and periodic veterinary ophthalmologist exams (required within 36 months of mating in Nordic breeding rules)",
      "General canine allergies, autoimmune issues, and senior tumours — occasional non-breed-specific conditions noted in Nordic health monitoring"
    ],

    preventiveCare: [
      "Ask breeders for documented parental pre-breeding clearances: radiographic hip (and ideally elbow) evaluations, clinical patellar luxation certification, DNA tests for Primary Lens Luxation (PLL / ADAMTS17) and Degenerative Myelopathy (DM / SOD1), and periodic specialist veterinary eye exams.",
      "Keep the dog lean and fit, and hold off on repetitive high-impact agility jumping until growth plates close around 12 to 15 months to protect knees, hips, and back.",
      "Never breed two genetic carriers of PLL or DM together.",
      "Keep up annual veterinary checkups, regular toothbrushing, weekly ear checks, core vaccinations, and year-round parasite control."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia evaluation before breeding",
      "Clinical patellar luxation orthopaedic exam before breeding",
      "DNA test for Primary Lens Luxation (PLL / ADAMTS17)",
      "DNA test for Degenerative Myelopathy (DM / SOD1)",
      "Periodic eye exam by a board-certified veterinary ophthalmologist (valid up to 36 months in Nordic breeding rules) and radiographic elbow dysplasia evaluation"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the strong, complete scissor bite and gums healthy.",

    earCare:
      "Check the high-set, semi-erect, hair-crowned ears weekly for wax buildup, dirt, or debris, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Part the corkscrew curls down to the skin during regular combing to spot hidden mats, ticks, dry flakes, or allergic skin irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active dog-sport handlers competing in agility, obedience, rally, herding, tracking, or flyball who want a razor-sharp, tireless teammate",
      "Energetic urban, suburban, or rural families (including active apartment owners committed to quiet-bark training) able to provide 60 to 90 minutes of varied daily exercise and brain work",
      "Farmers or smallholders seeking a nimble, bold sheep and livestock herder and farmyard ratter",
      "Owners who want a low-shedding, dirt-shedding curly coat and enjoy regular combing and light trimming"
    ],

    notIdealFor: [
      "Sedentary households wanting a low-key lapdog satisfied with brief daily strolls",
      "Noise-sensitive neighbours or owners unwilling to train and guide an alert, vocal herding bark",
      "Passive or inconsistent first-time owners unprepared for an inventive, alert, mildly stranger-reserved herder",
      "Owners seeking a zero-grooming coat or unwilling to comb and trim continuously growing curls"
    ]
  },

  funFacts: [
    "In Hungarian, the plural of 'Pumi' is 'Pumik,' and the name first appeared in print in 1815 to set these agile, terrier-faced herders apart from their corded Puli relatives.",
    "With its round curly head, bright dark eyes, and high-set semi-erect ears topped with fluffy upright hair, fans often compare the Pumi's face to a cheerful koala or teddy bear.",
    "Grey Pumis—the breed's hallmark colour—are nearly always born solid black and gradually lighten into silver, slate, or pearl grey as they grow up.",
    "Skip the hair dryer on a wet Pumi: its trademark corkscrew curls form properly only when the freshly combed coat is soaked with water and left to air-dry.",
    "After arriving in Finland in 1972, the Pumi surged in popularity across Scandinavia, becoming Finland's most numerous Hungarian herding dog and a standout in international agility."
  ],

  faq: [
    {
      question: "What is a Pumi?",
      answer:
        "The Pumi is a compact, square, medium-sized Hungarian herding dog with terrier-like energy, instantly recognized by its solid corkscrew-curled coat, expressive two-thirds-upright tipped ears, and bright athleticism."
    },
    {
      question: "How tall and heavy is a Pumi?",
      answer:
        "Adult males stand 41 to 47 cm at the withers (ideally 43 to 45 cm) and weigh 10 to 15 kg (ideally 12 to 13 kg), while adult females stand 38 to 44 cm (ideally 40 to 42 cm) and weigh 8 to 13 kg (ideally 10 to 11 kg)."
    },
    {
      question: "How long does a Pumi live?",
      answer:
        "Generally a healthy, sturdy herding dog, the Pumi has an average lifespan of 12 to 15 years with lean nutrition and routine veterinary care."
    },
    {
      question: "Can a Pumi live in an apartment?",
      answer:
        "Yes, with a very active owner. It relaxes calmly inside and adapts well to apartments as long as it gets 60 to 90 minutes of varied daily exercise and mental work, plus early training to guide its naturally vocal bark."
    },
    {
      question: "Do Pumis shed, and how do you groom their curly coat?",
      answer:
        "Household shedding is low because dead hairs stay held in the curls until combed out. Comb to the skin weekly (or every three to six weeks), soak the coat with water to air-dry back into corkscrew curls—never blow-dry—and trim periodically since the coat grows continuously."
    },
    {
      question: "How is the Pumi different from the Puli?",
      answer:
        "Both are square Hungarian sheepdogs sharing common roots, but the Puli has a long, heavy, naturally corded coat and drop ears, whereas the Pumi has a longer terrier-like muzzle, animated semi-erect tipped ears, and a medium 4 to 7 cm coat of springy corkscrew curls that never cords."
    },
    {
      question: "Are Pumis good with families and easy to train?",
      answer:
        "They are cheerful, affectionate, and deeply devoted to active families, and remarkably sharp and eager to learn in agility, obedience, rally, and herding. Early socialization softens their natural reserve around strangers, and consistent guidance keeps barking and herding habits polite."
    },
    {
      question: "What are the main health concerns for a Pumi?",
      answer:
        "Overall a very healthy breed, its primary documented screening priorities are hip dysplasia, patellar luxation (plus knee-ligament care), elbow dysplasia, hereditary eye exams, and two DNA-testable recessive conditions: Primary Lens Luxation (PLL / ADAMTS17) and Degenerative Myelopathy (DM / SOD1)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-pumi-official-standard",
    "fci-pumi-nomenclature",
    "akc-pumi-official-standard",
    "akc-pumi-breed-profile",
    "rkc-hungarian-pumi-breed-standard",
    "rkc-hungarian-pumi-breed-profile",
    "kennelliitto-pumi-breed-profile",
    "skk-pumi-breed-profile",
    "scc-pumi-breed-profile",
    "hpca-pumi-health",
    "pmc-sod1-dm-allele-frequencies-8304418",
    "the-dog-api",
    "wikimedia-pumi-grey-canarian",
    "wikimedia-pumi-agility-frantsei-ble"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomic entry: Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Verified domestic-dog trinomial taxonomy (Canis lupus familiaris) via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-hungarian-pumi-breed-standard",
          role: "verified",
          locator: "Official Royal Kennel Club breed name: Hungarian Pumi"
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Uses traditional Hungarian plural 'Pumik'"
        },
        {
          id: "fci-pumi-nomenclature",
          role: "verified",
          locator: "Official multilingual name: PUMI"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names ('Hungarian Pumi', 'Hungarian Herding Terrier')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across The Royal Kennel Club, AKC, FCI Nomenclature No. 56, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 1 Sheepdogs and Cattle Dogs (except Swiss Cattle Dogs). Section 1 Sheepdogs. Without working trial."
        },
        {
          id: "akc-pumi-official-standard",
          role: "verified",
          locator: "AKC Herding Group official standard"
        },
        {
          id: "rkc-hungarian-pumi-breed-standard",
          role: "verified",
          locator: "Royal Kennel Club Pastoral Group breed standard"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group ('Herding')"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Follows FCI Standard No. 56, AKC/The Dog API Herding Group, and RKC Pastoral Group; user-facing text omits registry, section, and trial labels per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "ORIGIN: Hungary"
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Ungern"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin ('Hungary')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country of origin (Hungary) verified across FCI Standard No. 56, SKK, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 56, AKC, RKC, SKK, Suomen Kennelliitto, and The Dog API specify Hungary without narrowing origin to a single county or region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "UTILIZATION (terrier-like herding dog for sheep and larger livestock, vermin/predator control, apartment-capable family/sport dog), BRIEF HISTORICAL SUMMARY (17th–18th century Hungarian crosses of primitive Puli with German/French prick-eared terrier-type dogs; independent breed since early 20th century), GENERAL APPEARANCE"
        },
        {
          id: "fci-pumi-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-08-11"
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "1815 first printed mention of 'Pumi', 1972 first Finnish imports (most popular Hungarian herding dog in Finland), July 1, 2016 AKC Herding Group eligibility"
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Modern breed standard drawn up in 1960"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose from FCI Standard No. 56, FCI Nomenclature No. 56, AKC, and RKC records."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (1:1 square, chest depth < half height, muzzle < half head length, neck = head = 45% height), HEAD (50-55° neck angle, flat forehead, barely visible stop, always-black narrow nose, tight dark lips), EYES (dark brown oval tight lids), EARS (high-set, upper third folded forward, reverse V, wiry upright hair), TAIL (high-set wide circle over croup, 7-12 cm wiry underside hair; docking/bobtail not permitted), LIMBS (55° shoulder, 100-110° angle, pillar-like forelegs), COAT (wavy/curly 4-7 cm curls, hand-trimmed), COLOUR (grey born black, black, fawn/fakó, white; <3 cm chest white/toe line allowed; chocolate/multicolour/tan-point/mantle disqualified), DISQUALIFYING FAULTS"
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "50% soft hair and 50% harsher hair of equal length forming corkscrew curls"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, neck/shoulder angles, semi-erect reverse-V ears, wide-circle tail, 4 to 7 cm corkscrew double coat, solid colours, and disqualifications follow FCI Standard No. 56 (2000) and AKC. The Dog API's generic 17-colour species list (which includes disqualified colours such as chocolate, merle, brindle, black and tan, and tricolour) was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Dogs: 41 to 47 cm; Ideal height: 43 to 45 cm. Bitches: 38 to 44 cm; Ideal height: 40 to 42 cm."
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 41–47 cm och för tikar 38–44 cm."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Koko: Urokset säkäkorkeus 41-47 cm; Nartut säkäkorkeus 38-44 cm."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric (males 41–47 cm, females 38–44 cm)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in centimetres (males 41 to 47 cm, ideal 43 to 45 cm; females 38 to 44 cm, ideal 40 to 42 cm) from FCI Standard No. 56, SKK, Suomen Kennelliitto, and corroborated identically by The Dog API."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Weight: Dogs: 10 to 15 kg; Ideal weight: 12 to 13 kg. Bitches: 8 to 13 kg; Ideal weight: 10 to 11 kg."
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Vikt för hanar är 10–15 kg och för tikar 8–13 kg."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Urokset: 10-15 kg; Nartut: 8-13 kg."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric lists 10–13 kg for both sexes."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in kilograms (males 10 to 15 kg, ideal 12 to 13 kg; females 8 to 13 kg, ideal 10 to 11 kg) from FCI Standard No. 56, SKK, and Suomen Kennelliitto. The Dog API lists an unsexed 10–13 kg range, and AKC lists ideal weights of 27–29 lb (males) and 22–24 lb (females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Keskimääräinen elinikä: 12-15 vuotta (Average lifespan: 12–15 years)."
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "akc-pumi-breed-profile",
          role: "cited",
          locator: "AKC web profile separately cites 12-13 years."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span cites 12-13 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified 12–15 years from Suomen Kennelliitto and Royal Kennel Club; AKC and The Dog API cite a narrower 12–13 year range."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Grooming: The Pumi doesn't shed freely, though hair comes out during combing/grooming."
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Skötsel: Den fäller normalt inte (normally does not shed), requiring regular combing and trimming."
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds No."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "Lips: Tight-fitting to the teeth, dark pigmented; NECK: skin at the throat is tight, dry, without folds."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Tight-fitting lips and a dry, fold-free throat prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Lively herding dog with restless tireless temperament; extremely bold, slightly suspicious toward strangers; rather noisy; always active and ready for duty; shy or phlegmatic behaviour untypical."
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Loves staying close to family as its flock; cheerful, fearless, spontaneous, very quick to learn, calm indoors, easy to bark in work/play, somewhat reserved with strangers with some guarding instinct."
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Boundless willingness to work without being obsessive; wonderful housedog when exercised; barking should not be reinforced."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament (intelligent, energetic, alert, playful, loyal, confident)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pumi-breed-profile",
          role: "cited",
          locator: "High energy, vocal barking, quick trainability, stranger reserve, affectionate family loyalty"
        },
        {
          id: "skk-pumi-breed-profile",
          role: "cited",
          locator: "Lively, bold, alert watchdog, eager to work, reserved with strangers"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented tireless herding energy, high vocal expressiveness, top trainability, family devotion, and stranger reserve."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-pumi-breed-profile",
          role: "cited",
          locator: "Combing every 3–6 weeks, wetting down to air-dry curls (never blow-dry), tidying trims, daily exercise/mental work, tennis ball/disc fetch, agility/obedience"
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "cited",
          locator: "Weekly combing to prevent matting, continuous hair growth requiring scissor trimming, diverse physical + brain work"
        }
      ],
      verifiedOn: null,
      note:
        "General active herding-dog care combining high daily exercise and brain work with regular curly-coat combing, air-drying, and barking management."
    },

    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "UTILIZATION: Needs plenty of exercise ('beaucoup de mouvement'); perfect companion and sport dog."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Simple block walks are insufficient; requires diverse physical movement and brain work to stay satisfied."
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Very intelligent and energetic, needing regular exercise, fetch, and mental stimulation."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "cited",
          locator: "Baseline up to 1 hour daily exercise"
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "cited",
          locator: "Needs diverse daily physical movement plus mental work"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) reflecting a high-energy, sport-oriented Hungarian herding breed."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "UTILIZATION: Excellent family dog that tolerates apartment living without difficulty provided it receives plenty of exercise."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Prone to barking yet suitable for urban environments when its activity needs are fulfilled."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Directly verified from FCI Standard No. 56, SCC, and Suomen Kennelliitto with explicit exercise and bark-management caveats."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Small house; Size of garden: Small/medium garden."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "cited",
          locator: "Hungarian origin and wavy/curly double coat with soft undercoat"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Hungarian four-season heritage and insulating curly double coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-pumi-breed-profile",
          role: "cited",
          locator: "Loves staying close to its family as its flock; calm indoors after work"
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
        "General veterinary nutrition principles for lean, dryly muscled, high-energy medium herding dogs."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hpca-pumi-health",
          role: "verified",
          locator: "HPCA/OFA CHIC required screenings: Hip Dysplasia (X-ray), Patellar Luxation, Primary Lens Luxation (DNA — citing Scandinavian cases), and Degenerative Myelopathy (DNA); optional ACVO eye exam, elbows, DNA repository."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "PEVISA mandatory hip dysplasia radiographs and eye exams (<=36 months old); notes patellar luxation, cruciate ligament tears, PLL DNA testing (significantly reducing affected dogs though carriers persist), plus general canine allergies, autoimmune disorders, and tumours."
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Good Practice tests: BVA/KC Elbow Dysplasia Scheme and BVA/KC Hip Dysplasia Scheme; Breed Watch Category 1."
        },
        {
          id: "pmc-sod1-dm-allele-frequencies-8304418",
          role: "verified",
          locator: "PMC8304418 (PMID 34316194): Reports SOD1 Degenerative Myelopathy frequencies in Pumi (0.88 G/G, 0.13 G/A, 0.00 A/A; mutant allele frequency 0.06)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes HPCA/OFA CHIC, Finnish PEVISA, RKC, SKK, and peer-reviewed SOD1 genotyping data without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hpca-pumi-health",
          role: "verified",
          locator: "Hip dysplasia, patellar luxation, Primary Lens Luxation (PLL), and Degenerative Myelopathy (DM)"
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Patellar luxation, cruciate ligament injuries, PLL DNA carriers, hip/eye PEVISA screening, and general canine allergies/autoimmune/tumour notes"
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Elbow dysplasia and hip dysplasia Good Practice screenings"
        },
        {
          id: "pmc-sod1-dm-allele-frequencies-8304418",
          role: "verified",
          locator: "SOD1 DM carrier frequency 0.13 / allele frequency 0.06 in Pumis"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Distinguishes screened orthopaedic conditions (HD, patellar luxation, ED, cruciate injuries) and DNA-testable recessive disorders (ADAMTS17 PLL, SOD1 DM) from general canine allergies and senior conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hpca-pumi-health",
          role: "cited",
          locator: "Pre-breeding hip, patella, PLL DNA, DM DNA, and eye clearances; never breed two carriers together"
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "cited",
          locator: "PEVISA hip and <=36-month eye exams plus knee/elbow/spine/PLL checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Pumis."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hpca-pumi-health",
          role: "verified",
          locator: "CHIC required tests: Hip Dysplasia (X-ray), Patellar Luxation, Primary Lens Luxation (DNA), and Degenerative Myelopathy (DNA); optional ACVO eye exam and elbows."
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "PEVISA mandatory hip radiographs and eye exam (<=36 months old), plus club recommendations for knees, elbows, spine, and PLL DNA test."
        },
        {
          id: "rkc-hungarian-pumi-breed-profile",
          role: "verified",
          locator: "Good Practice tests: BVA/KC Elbow Dysplasia and BVA/KC Hip Dysplasia."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes HPCA/OFA CHIC, Finnish PEVISA, and Royal Kennel Club health screening protocols without naming clubs or registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "cited",
          locator: "Powerful jaws; strong white well-developed teeth in a complete scissor bite (missing incisors, canines, PM2-4, or M1-2 disqualified)."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "cited",
          locator: "High-set medium-sized ears, upper third bending forward, covered with dense upright wiry hair."
        }
      ],
      verifiedOn: null,
      note: "Routine semi-erect ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "cited",
          locator: "Weekly combing to prevent coat felting/matting and general canine allergy monitoring."
        }
      ],
      verifiedOn: null,
      note: "General skin and curly-coat mat-prevention guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "cited",
          locator: "Apartment-capable family and sport dog requiring plenty of exercise; vocal and bold"
        },
        {
          id: "skk-pumi-breed-profile",
          role: "cited",
          locator: "Needs consistent early training, early stranger socialization, daily mental and physical stimulation, and periodic combing/trimming"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing low shedding, apartment adaptability, and athletic brilliance against high exercise/brain-work needs, vocal barking, and stranger reserve."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Hungarian plural 'Pumik', 1815 first printed mention, 1972 first Finnish imports (most popular Hungarian herder in Finland), never blow-dry the curls"
        },
        {
          id: "skk-pumi-breed-profile",
          role: "verified",
          locator: "Koala-like face and animated ears"
        },
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "Grey Pumis are normally born black and turn grey over time"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified linguistic, historical, grooming, pigmentation, and demographic facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-pumi-official-standard",
          role: "verified",
          locator: "Origin (Hungary), height (41-47 cm males / 38-44 cm females), weight (10-15 kg males / 8-13 kg females), apartment suitability with exercise, curly 4-7 cm coat vs. Puli"
        },
        {
          id: "kennelliitto-pumi-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), hip/eye/patella/cruciate/PLL health profile"
        },
        {
          id: "akc-pumi-breed-profile",
          role: "verified",
          locator: "Low shedding, combing/wetting/air-drying without blow-drying, trainability, bark management"
        },
        {
          id: "hpca-pumi-health",
          role: "verified",
          locator: "Hip dysplasia, patellar luxation, PLL DNA, DM DNA screenings"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 56, AKC, RKC, Suomen Kennelliitto, SKK, HPCA, and peer-reviewed genetics data without naming clubs or registries in user-facing text."
    }
  },

  updatedOn: "2026-12-13"
};
