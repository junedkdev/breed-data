import type { Breed } from "../schema/breed.types";

export const dunker: Breed = {
  slug: "dunker",
  name: "Dunker",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Norwegian Hound",
    "Dunkerstövare",
    "Dunkerinajokoira",
    "Chien Courant Norvégien",
    "Dunkerbracke",
    "Norwegischer Laufhund",
    "Sabueso Noruego"
  ],

  group: "Medium-sized Scenthounds and Nordic Hunting Hounds",

  origin: {
    country: "Norway",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Norwegian_Hound_Dunker.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Norwegian_Hound_Dunker.jpg",
      title: "Norwegian Hound Dunker.jpg",
      description:
        "Adult male Dunker standing in profile, highlighting its elongated rectangular silhouette, clean-lined head with flat hanging ears, marbled blue-merle coat accented by pale fawn and white markings, and compact furred feet.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 2172,
      height: 1781,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Norwegian_Hound_Dunker.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/DunkerSto1.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:DunkerSto1.jpg",
      title: "DunkerSto1.jpg",
      description:
        "Outdoor portrait of an adult Dunker showing its dense, weather-resistant straight coat, deep ribcage, lean muscular limbs suited to snowy ground, and composed, attentive expression.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2021-07-04",
      uploadedOn: "2021-07-05",
      width: 1968,
      height: 1560,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:DunkerSto1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "One of Norway's seven national dog breeds, the Dunker is a hardy blue-merle or black-and-tan hare hound admired across Scandinavia for its snow-proof paws, resonant trailing voice, calm nerves, and affectionate home manner once its daily fieldwork is satisfied.",

    description:
      "Known outside Norway as the Norwegian Hound, the Dunker is a medium-sized, noticeably rectangular scenthound built to cover frozen snow, slush, and rough northern forest for hours without looking bulky. Males measure 50 to 58 cm at the withers (ideally 52 to 54 cm) and females measure 47 to 54 cm (ideally 49 to 51 cm), with adults commonly weighing around 16 to 22 kg. Its chest drops to roughly half the height at the withers and never shallower, supporting a level, solid back, muscular loin, roomy ribcage, lean sinewy legs, tightly arched furred feet that hold up on icy crust, and a low-carried tapering tail that reaches the hock with a slight upward sweep. The refined, unhurried head is never held high and shows parallel skull and muzzle lines, a muzzle at least as long as the slightly rounded skull, a clear occiput, a gentle stop, a straight square-cut nose bridge, a black nose, a complete scissor bite, and soft flat pendant ears that reach halfway along the muzzle over a long throat free of loose skin. Dark round eyes are typical, while pale blue 'glass' eyes or mismatched eyes are uniquely accepted in blue-merle dogs. Wrapped in a straight, dense, harsh coat in marbled blue-merle ('droplet') or black with pale fawn and white markings, the Dunker combines relentless winter stamina and close teamwork in the woods with a warm, open, trainable temperament.",

    history:
      "The Dunker takes its name from Norwegian army captain Wilhelm Conrad Dunker, who began shaping the breed around 1830 by blending local Norwegian hare-hunting hounds with selected European and Russian-type scent-trailing stock. Recognized as one of Norway's seven national dog breeds, the country's native hare hounds were organized in 1902 into two distinct lineages—the Dunker and the Hygenhund—with the Dunker drawing broadly from regional populations across Norway and gaining fame for its dappled blue-merle coat and occasional glass-blue eyes. Numbers fell during World War II, rebounded through the 1970s, and then narrowed again as imported hounds gained popularity; by the 1980s, strong hunting uniformity came alongside rising inbreeding. After an initial 1987 rejection, Norwegian authorities approved a carefully supervised outcrossing initiative in 1989 that introduced selected Hamiltonstövare, Hygenhund, and Finnish Hound bloodlines, followed by a national frozen-semen gene bank in 1992. Those conservation measures strengthened fertility, lifted recent litter averages to 8.4 puppies (2019–2023), and improved genetic diversity while keeping traditional Dunker type intact. Internationally accepted since February 1956, the Dunker remains uncommon outside Norway—typically producing roughly 130 to 180 puppies per year in recent Norwegian tallies—and continues under an active national breeding plan.",

    originalPurpose:
      "Stamina-focused Scandinavian driving scenthound developed mainly to trail hare and fox by scent over crusty snow, ice, and rugged Norwegian woodland in close partnership with a hunter on foot.",

    currentRoles: [
      "Dedicated Scandinavian driving scenthound for hare and fox hunting in demanding winter terrain",
      "Scent-tracking and outdoor working-hound partner",
      "Warm, sociable family hunting companion for active countryside households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 50,
        max: 58
      },
      female: {
        min: 47,
        max: 54
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 16,
        max: 22
      },
      female: {
        min: 16,
        max: 22
      }
    },

    lifespanYears: {
      min: 11,
      max: 14
    },

    coatType:
      "Straight, firm, dense weather-resistant coat that is never overly short, resting flat over tight, well-pigmented skin; slightly longer hair on the rear of the thighs and underside of the tail is acceptable when the overall coat texture is notably strong.",

    coatLength: "Short",

    coatColors: [
      "Blue merle ('droplet' / marbled grey-blue and black) with pale fawn ('blakk') and white markings",
      "Black (or diluted black) with pale fawn ('blakk') and white markings (white exceeding 50% of the coat, warm brown or reddish shading, heavy black masks with dark-tan points extending below the hocks, or incomplete nose and eyelid pigment are serious faults)"
    ],

    sheddingLevel:
      "Moderate; the dense, straight, firm coat sheds evenly across the year with heavier seasonal drops, yet stays tidy with simple weekly brushing",

    droolingLevel:
      "Low; clean cheeks, dry lips, and a long throat free of loose dewlap keep everyday saliva minimal",

    distinctiveFeatures: [
      "Medium-sized, slightly low-set, distinctly rectangular Norwegian hare hound engineered for sustained winter work without coarseness (chest depth at least half the height at the withers)",
      "Height at the withers of 50 to 58 cm in males (ideal 52 to 54 cm) and 47 to 54 cm in females (ideal 49 to 51 cm), with adults typically weighing 16 to 22 kg",
      "Clean, noble head with parallel skull and muzzle planes (never wedge-shaped or carried high), slightly domed cranium, prominent occiput, mild stop, straight square-cut muzzle at least equal to skull length, black nose, and complete scissor bite",
      "Large, calm, dark round eyes with tight lids, while pale blue 'glass' eyes or mismatched eyes are uniquely accepted in blue-merle dogs (disqualifying in black-and-tan dogs)",
      "Medium-to-low-set, soft, flat pendant ears without folds, hanging close to the cheeks and reaching midway down the muzzle when drawn forward",
      "Long neck free of dewlap, level solid back, broad muscular loin, deep lengthy ribcage with well-sprung back ribs, and low-carried tapering tail reaching the hock in a slight upward curve",
      "Renowned tightly arched paws with firm pads and thick protective hair between the toes, built to withstand sharp ice, slush, and crusty snow",
      "Straight, dense, harsh weatherproof coat in signature blue-merle ('droplet') or black paired with pale fawn ('blakk') and white markings"
    ]
  },

  temperament: {
    traits: [
      "Calm-nerved, open, friendly, and deeply trusting—valued in Norway for bridging serious hunting drive with a gentle, easygoing family nature (94% of owners rated behaviour good or very good in a 2022 Norwegian survey)",
      "Closely cooperative forest partner that stays tuned to its handler while driving hare or fox with a clear, carrying voice",
      "Tough, determined, and tireless outdoors, holding steady stamina across snow, ice, and rough woodland",
      "Warm, relaxed, and affectionate with family members and children indoors after thorough daily exercise",
      "Intelligent and responsive to positive training, though a powerful scenting drive can override casual off-leash recall whenever fresh hare tracks appear",
      "Unfit for a purely sedentary indoor routine; thrives only with regular hunting or structured scent-based outdoor work"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; an endurance-bred Scandinavian hare hound that needs substantial daily running, woodland hikes, and regular hunting or structured scent work rather than brief neighbourhood walks",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Active hare and fox hunting in northern forests and snowy country where legally permitted",
        "Structured tracking, mantrailing, nosework, and long-line rural scent sessions",
        "Extended brisk trail hikes, ski-joring, trail running, and rugged winter countryside outings",
        "Vigorous play and scent-search games inside a large, securely fenced rural yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Low-maintenance care—brush once a week with a stiff bristle brush or rubber hound mitt to lift dead hair and forest debris from the straight, dense coat, adding extra sessions during seasonal sheds.",

      bathing:
        "Bathe only when muddy or odorous using a gentle canine shampoo.",

      notes: [
        "Check the flat, close-hanging pendant ears weekly—and after wet or snowy forest outings—to remove moisture, wax, or plant burrs and reduce the chance of ear irritation.",
        "Keep sturdy nails trimmed short and inspect the thickly furred paws after icy-crust runs for packed snow or minor pad scrapes.",
        "Brush teeth several times a week with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; noticeably more handler-oriented and willing to cooperate than many independent scenthounds, responding best to calm reward-based guidance and early recall practice",

      tips: [
        "Build on its open, trusting attitude with upbeat, reward-driven recall, whistle cues, and impulse-control lessons from early puppyhood.",
        "Provide steady hunting, tracking, or nosework outlets so strong hare-trailing instincts are channelled productively.",
        "Keep the dog on a sturdy leash or long tracking line outside securely fenced yards or legal hunting areas, as fresh game scent quickly triggers focused trailing.",
        "Use patient, consistent methods without harsh corrections to preserve its steady, confident nerves."
      ],

      socialization:
        "Early, positive introductions to varied people, polite dogs, household sounds, and outdoor settings support its naturally relaxed, sociable outlook."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, icy Nordic and four-season temperate regions—its harsh weatherproof coat and well-furred paws are tailored for winter fieldwork",
        "Countryside or spacious rural homes with a large securely fenced yard and direct access to woodland trails or hunting terrain",
        "Poorly suited to city apartments or purely urban companion living because of high daily exercise demands, strong hunting drive, and a carrying trailing voice"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded and sociable with its household, it fares far better with regular daily interaction and outdoor work than long stretches left alone."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced active-working medium-breed dog food matched to life stage and seasonal hunting intensity.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day until about six months of age on a balanced medium-breed growth diet supporting steady hip and skeletal development.",
      adult:
        "Two measured daily meals on a steady routine, raising calorie and fat levels during demanding cold-weather autumn and winter hunting months.",
      senior:
        "Two portion-controlled daily meals adjusted for lighter activity, lean joint support, and thyroid or metabolic checks."
    },

    guidelines:
      "Measure every portion carefully to maintain lean, hard muscle on this medium athletic hound. Working winter hounds running for hours in snow require noticeably more calories than off-season dogs, while sudden unexplained weight gain, sluggishness, or cold sensitivity in an adult Dunker should prompt a veterinary thyroid check for hypothyroidism. Split adult food into two meals with quiet rest around intense exercise, and keep fresh water available at all times.",

    considerations: [
      "Keep growing puppies lean and check promptly for any juvenile lameness (5 to 12 months) to protect developing joints and rule out rare epiphyseal dysplasia.",
      "Scale daily calories up for heavy winter fieldwork and down during quieter spring and summer months.",
      "Switch food formulas gradually over five to seven days."
    ],

    note:
      "Exact daily portions depend on individual adult build (typically around 16 to 22 kg) and seasonal hunting workload; ask a veterinarian to tailor exact amounts."
  },

  health: {
    overview:
      "The Dunker is widely viewed as a sturdy, functional Norwegian hunting hound with a typical lifespan of 11 to 14 years, and in a 2022 Norwegian veterinary-faculty survey of 380 Dunkers, 92% of owners rated their dog's overall health as good or very good. Still, its small global gene pool (estimated effective population size of 57 in 2023) and merle coat genetics create several well-documented priorities managed under Norway's national breeding plan (effective July 2026). Primary hypothyroidism (autoimmune lymphocytic thyroiditis) is a leading concern: a 2022 peer-reviewed Norwegian epidemiological study placed the Dunker among Norway's four highest-risk breeds, and 22 of 380 surveyed dogs (5.8%) were diagnosed. Idiopathic epilepsy is a second major priority, reported in 16 of 380 surveyed dogs (4.2%, typically appearing around 3 years of age), leading to strict breeding exclusions for affected dogs and closely related pairings. Multiple Epiphyseal Dysplasia (MED / epifysedysplasi)—a severe suspected autosomal-recessive juvenile skeletal condition typically surfacing at 5 to 8 months and historically shared with the Hygenhund—has been greatly reduced through strict selection while whole-genome research toward a DNA test continues. Because blue merle involves the PMEL/SILV gene, mating two merle parents produces homozygous double-merle puppies with sharply elevated risks of congenital deafness (10% unilateral, 15% bilateral in a 2009 study) and eye defects, so merle-to-merle pairings must never occur. Recommended radiographic hip screening (grades A, B, or C, with C bred only to HD-free), birthing and caesarean monitoring (14.5% caesarean rate in 2019–2024 Norwegian records; average litter size 8.4), occasional skin itching or ear irritation, and controlled F1 outcrossing (targeting 5% of litters) complete ongoing health stewardship.",

    commonConditions: [
      "Primary hypothyroidism (autoimmune lymphocytic thyroiditis) — a top documented priority in the breed; a 2022 peer-reviewed Norwegian study ranked the Dunker among Norway's four highest-risk breeds, and 22 of 380 dogs (5.8%) in the 2022 Norwegian survey were diagnosed; affected dogs are excluded from breeding",
      "Idiopathic epilepsy — a second top documented priority; 16 of 380 dogs (4.2%) in the 2022 Norwegian survey had epilepsy or seizure reports (typical onset near 3 years); affected dogs, repeat affected matings, and litters with two or more cases are barred from breeding",
      "Double-merle (homozygous PMEL / SILV) congenital deafness and ocular defects — because blue merle ('droplet') is a hallmark Dunker coat, breeding two merle parents produces homozygous double-merle puppies at high risk of deafness (10% unilateral, 15% bilateral in a 2009 study) and serious eye malformations; fully preventable by never pairing merle with merle",
      "Multiple Epiphyseal Dysplasia (MED / epifysedysplasi) — a severe suspected autosomal-recessive juvenile skeletal disorder causing progressive lameness (usually at 5 to 8 months, occasionally up to 12 to 24 months) historically documented in Dunker and Hygenhund; substantially reduced through strict exclusion of affected dogs, parents, and full siblings while researchers pursue a DNA test",
      "Hip dysplasia (HD) and occasional forelimb lameness — tracked via recommended pre-breeding hip radiographs (only grades A, B, or C bred, with C paired strictly to HD-free)",
      "Birthing difficulties / caesarean deliveries, skin itching, infrequent ear infections, sore paws, and anal-gland irritation — the 2022 survey reported whelping difficulties in 17% of litters (14.5% caesarean rate in 2019–2024 Norwegian records; pairing two caesarean-born dogs is discouraged) alongside minor skin, ear, and paw complaints"
    ],

    preventiveCare: [
      "Choose breeders following Norway's national breeding plan: official radiographic hip dysplasia clearances for both parents (grades A or B, or C bred only to HD-free), strict confirmation that two blue-merle ('droplet') dogs are never paired (plus PMEL DNA testing if merle status is unclear), 5-generation inbreeding at or below 6.25%, and pedigrees clear of hypothyroidism, epilepsy, and epiphyseal dysplasia.",
      "Watch adult Dunkers for early signs of hypothyroidism (unexplained weight gain, low energy, coat thinning, or cold intolerance) and discuss routine thyroid blood panels with your veterinarian.",
      "Check the flat pendant ears weekly for redness or wax, keep nails trim, inspect the furred paws after icy-snow outings, and seek prompt veterinary care for any juvenile lameness or seizure activity.",
      "Stay current on core vaccinations, year-round parasite prevention, regular toothbrushing, and annual veterinary wellness exams."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) screening before breeding (recommended under Norway's 2026 national hare-hound plan: only grades A, B, or C bred, with C paired strictly to HD-free)",
      "Merle-coat pairing verification (strictly preventing merle-to-merle matings—plus PMEL DNA testing whenever cryptic merle status is uncertain—to avoid double-merle deafness and eye malformations)",
      "Pre-breeding pedigree health and genetic-diversity review (5-generation inbreeding <=6.25%, maximum 35 lifetime offspring, and strict exclusions for epilepsy, hypothyroidism, and epiphyseal dysplasia)",
      "Veterinary thyroid panel screening (TT4, FT4, TSH, TgAA) for breeding adults or symptomatic dogs, alongside routine eye and musculoskeletal checks"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and arrange regular veterinary dental exams to keep the complete scissor bite and gums healthy.",

    earCare:
      "Inspect the soft, flat pendant ears every week—and dry them well after snowy or wet woodland runs—using a veterinarian-recommended cleanser gently if wax or mild irritation appears.",

    skinCare:
      "Brush the straight, dense coat weekly and watch for occasional skin itching, irritation, or unexplained coat thinning, which can sometimes point to adult hypothyroidism."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active Nordic or rural hunters wanting a tireless, calm-nerved hare and fox driving hound with tough snow-ready paws and close woodland cooperation",
      "Outdoors-focused countryside families with a large securely fenced property ready to provide 90 to 120 minutes or more of daily hiking, hunting, or structured scent tracking",
      "Experienced active owners seeking an unusually sociable, trusting, easy-to-train, low-grooming hound that shifts comfortably from winter fieldwork to relaxed indoor family life"
    ],

    notIdealFor: [
      "Sedentary companion homes or city apartment dwellers—Scandinavian canine authorities clearly advise against keeping the Dunker solely as an inactive house pet",
      "Noise-sensitive close urban neighbours or owners unable to manage a carrying trailing voice and strong hare-chasing instinct",
      "First-time dog owners unfamiliar with high-drive hunting scenthounds or unable to provide secure fencing and long-line recall discipline"
    ]
  },

  funFacts: [
    "Scandinavian hunters value the Dunker above most other scenthounds in harsh winters because its tightly arched, thickly furred paws hold up over sharp ice and crusty snow where other hounds develop sore feet.",
    "Named after Norwegian army captain Wilhelm Conrad Dunker, who began developing the breed around 1830, the Dunker is one of Norway's seven national dog breeds and has been supported by a national frozen-semen gene bank since 1992.",
    "Unlike most black-and-tan scenthounds, the Dunker is celebrated for its marbled blue-merle ('droplet') coat—and pale blue or whitish 'glass' eyes are uniquely permitted in merle Dunkers, though disqualifying in black-and-tan dogs.",
    "When severe 1980s inbreeding endangered the breed, Norwegian geneticists and breeders launched a controlled outcrossing program in 1989 using Hamiltonstövare, Hygenhund, and Finnish Hound lines, lifting average Dunker litter sizes to 8.4 puppies while preserving classic breed type.",
    "In a 2022 Norwegian veterinary-faculty survey of 380 Dunkers, 94% of owners rated their dog's overall behaviour as good or very good and 92% rated its overall health as good or very good."
  ],

  faq: [
    {
      question: "What is a Dunker?",
      answer:
        "The Dunker, also called the Norwegian Hound, is a medium-sized, rectangular Norwegian hare-hunting scenthound developed around 1830 by Captain Wilhelm Conrad Dunker. One of Norway's seven national breeds, it is known for its marbled blue-merle ('droplet') or black-and-tan coat, tough winter paws, clear trailing voice, and trusting family manner."
    },
    {
      question: "How tall and heavy is a Dunker?",
      answer:
        "Adult males stand 50 to 58 cm at the withers (ideally 52 to 54 cm) and adult females stand 47 to 54 cm (ideally 49 to 51 cm). Although official Norwegian and international breed descriptions omit a fixed weight bracket, adults typically weigh about 16 to 22 kg."
    },
    {
      question: "How long does a Dunker live?",
      answer:
        "A sturdy Nordic hunting hound overall, the Dunker has a typical average lifespan of 11 to 14 years when kept lean, active, and supported with regular veterinary care."
    },
    {
      question: "Can a Dunker live in an apartment or as a purely companion pet?",
      answer:
        "No. Even though it is calm, friendly, and affectionate inside the home, its high daily exercise needs (90 to 120 minutes or more), strong hare-hunting drive, and clear trailing voice require a rural house with a securely fenced yard and regular hunting or scent-tracking outlets."
    },
    {
      question: "How much grooming and shedding should I expect from a Dunker?",
      answer:
        "Coat upkeep is simple: the straight, firm, dense weatherproof coat sheds moderately and stays clean with weekly brushing and occasional baths. Pair basic coat care with weekly flat-ear checks, nail trims, winter paw checks, and regular toothbrushing."
    },
    {
      question: "Are Dunkers good with children and easy to train?",
      answer:
        "Yes. Compared with many independent scenthounds, Dunkers are prized for steady nerves, open sociability, gentle family behaviour, and willing trainability (94% owner behaviour satisfaction in a 2022 Norwegian survey), though strong game-trailing instincts still demand early positive recall work and secure fencing."
    },
    {
      question: "Why are blue eyes allowed in some Dunkers and not others?",
      answer:
        "Pale blue or whitish 'glass' eyes (or mismatched eyes) are tied to the merle pigment gene, so they are uniquely accepted in blue-merle ('droplet') Dunkers but disqualifying in non-merle black-and-tan dogs. To prevent double-merle deafness and eye defects, two merle Dunkers must never be mated together."
    },
    {
      question: "What are the main health concerns for a Dunker?",
      answer:
        "Generally a hardy breed (92% of owners rated health good or very good in a 2022 Norwegian survey), its primary documented priorities are primary hypothyroidism (ranking among Norway's four highest-risk breeds in a 2022 study) and idiopathic epilepsy, alongside strict avoidance of merle-to-merle matings (preventing congenital deafness and eye defects), recommended hip dysplasia screening, historical recessive Multiple Epiphyseal Dysplasia (now greatly reduced), and monitoring for birthing or caesarean difficulties."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-dunker-official-standard",
    "fci-dunker-nomenclature",
    "nkk-dunker-breed-standard-2021",
    "nkk-dunker-profile",
    "nkk-avlsprogram-norske-harehunder-2026",
    "dunkerringen-dunker-profile",
    "nku-norwegian-hound-profile",
    "skk-dunkerstovare-profile",
    "royal-canin-norwegian-hound",
    "the-dog-api",
    "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
    "pubmed-rorvik-2008-hygenhund-med",
    "pubmed-strain-2009-merle-deafness",
    "pmc-canine-tbxt-bobtail-review-2025",
    "wikimedia-norwegian-hound-dunker-canarian",
    "wikimedia-dunkersto1-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic classification: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Canis lupus familiaris verified as the standard domestic-dog taxonomic name via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Official multilingual names: DUNKER (NO), NORWEGIAN HOUND (EN), CHIEN COURANT NORVEGIEN (FR), DUNKERBRACKE - NORWEGISCHER LAUFHUND (DE), SABUESO NORUEGO (ES)."
        },
        {
          id: "nku-norwegian-hound-profile",
          role: "verified",
          locator: "Also known as: Dunkerstövare (SE), Dunkerinajokoira (FI)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Norwegian Hound."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across FCI Nomenclature No. 203, Nordic Kennel Union, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "CLASSIFICATION FCI: Groupe 6 Chiens courants, chiens de recherche au sang et races apparentées; Section 1.2 Chiens courants de taille moyenne; Avec épreuve de travail."
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Group 6 Scent hounds and related breeds; Section Scent hounds; Subsection Medium-sized Hounds; Subject to a working trial."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group classification formulated without prohibited registry or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "ORIGINE: Norvège; historical stock compiled from local hare-hound strains from all regions of Norway."
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: NORWAY."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Norway."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country of origin (Norway) verified across FCI Standard No. 203, NKK, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Notes the Dunker drew from local hare-hound populations across multiple regions of Norway rather than a single province."
        }
      ],
      verifiedOn: null,
      note: "Neither FCI Standard No. 203 nor NKK restricts the Dunker's origin to a single Norwegian region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "BREF APERCU HISTORIQUE (Captain Wilhelm Conrad Dunker, first half 19th century, WWII decline, 1980s inbreeding, controlled outcrossing), ASPECT GENERAL, PROPORTIONS IMPORTANTES, COMPORTEMENT, ROBE, TAILLE"
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1956-02-07"
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "ca. 1830 origin; skull-to-muzzle 1:1 or slightly longer muzzle; chest depth never less than half height; glass eyes allowed only on merle."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "One of Norway's seven national breeds; 1902 Special Club for Norwegian Hare Hounds splitting Dunker & Hygenhund; 1989 crossbreeding approval; ice/crust-resistant paws; 130–180 annual NKK registrations."
        },
        {
          id: "dunkerringen-dunker-profile",
          role: "verified",
          locator: "1992 frozen semen gene bank; controlled outcrossing with Hamiltonstövare, Hygenhund, and Finnish Hound."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Improved fertility and 8.4 average registered litter size (2019–2023) following outcrossing."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history: early 19th-century Norway, Captain Wilhelm Dunker, hare hunting, blue-merle/harlequin coat."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesized in original prose from FCI Standard No. 203, NKK Standard (2021), NKK Profile, NKK 2026 Breeding Program, Dunkerringen, NKU, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "ASPECT GENERAL (distinctly rectangular medium frame, endurance without heaviness), PROPORTIONS (chest depth ~half height), TETE (noble parallel lines, not carried high, not wedge-shaped, slightly domed skull, prominent occiput, mild defined stop, square-cut straight muzzle, complete scissor bite), YEUX (dark large round tight lids; wall eyes allowed on merle), OREILLES (flat uncreased reaching mid-muzzle), COU (dewlap-free), CORPS (horizontal firm back, broad muscular loin, long spacious ribcage), QUEUE (to hock, slight upward curve), PIEDS (arched tight toes, abundant hair between toes, firm pads), ROBE (straight hard dense not too short; black or blue merle with pale fawn and white markings; >=50% white undesirable)."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Confirms over-/undershot bite and blue eyes in black-and-tan dogs as disqualifying faults; warm brown/reddish tones, >50% white, black mask/over-marked pattern, flat/splayed feet, and missing teeth as severe faults."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Highlights famously strong ice- and crust-resistant paws."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide palette (including Brindle, Brown/Chocolate, Cream, Gold/Yellow, Liver, Red, Sable, etc.)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, glass-eye merle rules, coat textures, colours, and disqualifications follow FCI Standard No. 203 (2017) and NKK Standard (2021); The Dog API's generic 17-colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "TAILLE: Mâles: 50–58 cm, idéal 52–54 cm; Femelles: 47–54 cm, idéal 49–51 cm."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "MANKEHØYDE: Hannhund: 50-58 cm, ideal 52-54 cm; Tispe: 47–54 cm, ideal 49-51 cm."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 50–58 cm och för tikar 47–54 cm."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists narrower upper bounds of 50–55 cm for males and 47–52 cm for females."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in centimetres (males 50 to 58 cm, ideal 52 to 54 cm; females 47 to 54 cm, ideal 49 to 51 cm) from FCI Standard No. 203 and NKK Standard (2021), which take precedence over The Dog API's narrower 50–55 / 47–52 cm bounds."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 16–22 kg (single breed-wide range applied to males and females)."
        },
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "TAILLE section specifies height at withers only and omits numeric weight bounds."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "cited",
          locator: "STØRRELSE OG VEKT specifies height at withers only without numeric weight bounds."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "Omits numeric weight bounds."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Official FCI 203, NKK, and SKK standards omit numeric weight limits; filled using The Dog API's 16 to 22 kg breed-wide range."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Breed specifics: Avg life expectancy: 11-14 years."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span lists 12–15 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Retained Royal Canin's 11–14 year average life expectancy; logged The Dog API's 12–15 year range as conflicting."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "ROBE: Straight, hard, dense coat not too short."
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "cited",
          locator: "Key facts: Requires minimal grooming."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from the short-to-medium dense harsh Scandinavian hound coat."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Joues: Lignes nettes; COU: sans fanon perceptible."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Dry cheeks and neck without noticeable loose throat skin."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Dry cheeks and dewlap-free neck keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "COMPORTEMENT/CARACTERE: Hardy resilient hound with excellent temperament, strong nerves, great sociability and trust; ideal blend of hunting and companion dog; easy to train."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Cooperates closely with owner in the woods with clear baying voice; steady nerves, especially sociable and trusting; easy to train."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "High energy and strong hunting instinct; affectionate, friendly, social family dog; unsuitable solely as a companion pet."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "2022 NMBU Dunker survey: 94% of owners rated general behaviour good or very good."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Friendly, calm, gentle, intelligent, energetic."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Strong nerves, especially sociable and trusting, close cooperation, easy to train"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High activity/energy, strong hunting drive, friendly family hound"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented open sociability, high hunting energy, strong trainability, carrying hunting voice, and low guardian aggression."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Minimal coat care, bath as needed, sufficient physical and mental stimulation, easy trainability"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "Easy-care short harsh coat, high hunting activity, unsuitable solely as companion pet"
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "cited",
          locator: "Requires minimal grooming, enjoys training"
        }
      ],
      verifiedOn: null,
      note:
        "General Nordic scenthound care balancing effortless short-coat grooming with high daily outdoor hunting/scent outlets and routine ear/paw checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); high energy and strong hunting instinct requiring active hunting/tracking engagement."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Working hare hound requiring sufficient daily physical and mental stimulation."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High-energy enduring Nordic hare and fox hound"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active hunting days far exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Explicitly states the breed is a pronounced hunting dog unsuitable solely as a companion pet ('inte lämplig som enbart sällskapshund')."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High-energy hunting scenthound suited to rural homes with outdoor space and forest access."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment favouring rural or spacious suburban houses with tall secure fencing."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Tough Norwegian winter hare hound whose paws tolerate ice and crusty snow better than other scenthounds."
        },
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Straight, hard, dense weatherproof coat and well-furred arched paws."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Especially sociable, trusting, and closely cooperative with its owner."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on strong human sociability and high daily activity needs."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Heightened breed predisposition to hypothyroidism supports monitoring unexplained weight gain."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "Typical 16–22 kg adult weight range informs portion planning."
        }
      ],
      verifiedOn: null,
      note:
        "General active Nordic hunting-breed veterinary nutrition guidance emphasizing seasonal caloric adjustment and metabolic weight monitoring."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium hunting-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Official NKK Breeding Program (effective July 1, 2026): 2022 NMBU Dunker survey (n=380: 92% good/very good health, 22 hypothyroidism, 16 epilepsy/seizures with ~3-yr onset, 17% birthing difficulties), 2019–2024 Dogweb 14.5% caesarean rate (avg litter 8.4), historical recessive epiphyseal dysplasia (MED, now reduced; WGS ongoing), Ne=57 effective population size, HD A/B/C recommendations, <=6.25% 5-gen inbreeding, max 35 offspring, 5% F1 outcrosses target, and strict exclusions for epilepsy/hypothyroidism/MED."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Canine Med Genet 2022 (PMC9128090, PMID 35610669): Identifies Dunker among Norway's top four highest-risk breeds for primary hypothyroidism."
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "JAVMA 2008 (PMID 18710316): Clinical, radiographic, and pathologic abnormalities of Multiple Epiphyseal Dysplasia (MED) in Norwegian hounds."
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "JVIM 2009 (PMID 19192156): Significantly elevated congenital deafness in homozygous double-merle (MM: 10% unilateral, 15% bilateral) vs. single-merle (Mm: 2.7%, 0.9%) dogs."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "Animals 2025 (PMC12291656, PMID 40723514): Explicitly lists the Norwegian Dunker hound among PMEL merle breeds where merle-to-merle interbreeding should be prohibited."
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Avg life expectancy: 11-14 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes NKK's 2026 Norwegian Hare Hounds Breeding Program (incorporating the 2022 NMBU n=380 survey), Ringstad et al. (2022), Rørvik et al. (2008), Strain et al. (2009), and Schwartz et al. (2025) without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Hypothyroidism (22/380), idiopathic epilepsy (16/380), historical recessive epiphyseal dysplasia (MED), hip dysplasia screening (A/B/C), birthing difficulties (17%) / caesarean rate (14.5%), occasional skin itching, infrequent ear infections, sore paws, anal-gland issues, and forelimb lameness."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Dunker among top four Norwegian breeds at highest risk for primary hypothyroidism."
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "Multiple Epiphyseal Dysplasia in Norwegian hounds."
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "Homozygous double-merle congenital deafness risk."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "Norwegian Dunker hound listed among PMEL merle breeds at risk if merle-to-merle bred."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Explicitly stratifies documented national priorities (hypothyroidism, idiopathic epilepsy), preventable double-merle defects, reduced historical MED, HD screening, and minor survey-reported complaints."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "HD A/B/C screening, <=6.25% inbreeding, epilepsy/hypothyroidism/MED exclusions"
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "cited",
          locator: "Prohibition of merle-to-merle matings in PMEL merle breeds including Norwegian Dunker hound"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Norwegian Dunker hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "NKK 2026 Breeding Program: Recommended radiographic HD evaluation (grades A/B/C only; C bred only to HD-free), 5-generation inbreeding <=6.25%, max 35 lifetime offspring, and strict exclusions for epilepsy, hypothyroidism, and epiphyseal dysplasia."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "PMEL merle-to-merle avoidance in Norwegian Dunker hound."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Supports veterinary thyroid hormone evaluation (TT4, FT4, TSH, TgAA) in breeding stock and symptomatic adults."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes NKK's 2026 national breeding-program recommendations alongside merle and thyroid screening without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "Complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "Soft, flat, uncreased pendant ears hanging close to the head."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "Notes infrequent ear infections among minor survey-reported complaints."
        }
      ],
      verifiedOn: null,
      note: "Routine pendant-ear inspection and drying guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "2022 survey noted occasional itching/skin irritation among minor skin findings."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Coat thinning can signal adult hypothyroidism."
        }
      ],
      verifiedOn: null,
      note: "General short-coat skin and thyroid-coat monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Excellent hunting and family combination; sociable, trusting, easy to train; needs physical and mental stimulation"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High activity and strong hunting drive; unsuitable solely as a companion pet"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing exceptional family friendliness and trainability against intense daily hunting/scent demands and unsuitability for apartments or sedentary pet homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "One of Norway's seven national breeds; ice- and crust-resistant paws; Captain Wilhelm Conrad Dunker."
        },
        {
          id: "dunkerringen-dunker-profile",
          role: "verified",
          locator: "1992 national frozen semen gene bank; controlled outcrossing with Hamiltonstövare, Hygenhund, and Finnish Hound."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "ca. 1830 origin; glass/blue eyes permitted on merle dogs but disqualifying on black-and-tan dogs."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Average litter size 8.4 registered puppies (2019–2023); 2022 NMBU survey (n=380: 94% good/very good behaviour, 92% good/very good health)."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified historical, anatomical, conservation, genetic-rescue, and survey facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Origin (Norway), height (50-58 cm males / 47-54 cm females), weight omitted, straight harsh coat, blue merle or black with pale fawn and white"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Typical 16–22 kg adult weight range."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Glass eyes allowed only on blue-merle dogs; disqualifying on black-and-tan dogs"
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Average life expectancy (11-14 years), minimal grooming"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Unsuitable solely as a companion pet; high energy and strong hunting instinct"
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "92% good/very good health, 94% good/very good behaviour, hypothyroidism, epilepsy, MED, HD screening, 14.5% caesarean rate"
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Dunker among top four Norwegian breeds for primary hypothyroidism"
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "Double-merle deafness risk"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize FCI Standard No. 203, NKK Standard (2021), NKK 2026 Breeding Program, Dunkerringen, NKU, SKK, Royal Canin, The Dog API, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
