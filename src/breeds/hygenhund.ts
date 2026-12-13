import type { Breed } from "../schema/breed.types";

export const hygenhund: Breed = {
  slug: "hygenhund",
  name: "Hygenhund",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Hygen Hound",
    "Hygenstövare",
    "Chien courant de Hygen",
    "Hygen-Bracke",
    "Sabueso de Hygen",
    "Hygeninajokoira"
  ],

  group: "Scenthounds (Medium-Sized Hounds)",

  origin: {
    country: "Norway",
    region: "Eastern Norway (Ringerike and Romerike)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Norwegian_Hygenhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Norwegian_Hygenhound.jpg",
      title: "Norwegian Hygenhound.jpg",
      description:
        "Outdoor photograph of a mature Norwegian Hygenhund showing its sturdy, compact rectangular body, glossy dense reddish coat with clean white markings, moderately wedge-shaped head, steady dark brown eyes, and soft tapering drop ears.",
      creator: "Bjørn Konestabo",
      uploader: "Rothron~commonswiki",
      capturedOn: "2009-09-19",
      uploadedOn: "2009-10-08",
      width: 2000,
      height: 1500,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Bjørn Konestabo, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Norwegian_Hygenhound.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Hygeninak1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Hygeninak1.jpg",
      title: "Hygeninak1.jpg",
      description:
        "Outdoor side-profile photograph of an adult Hygenhund highlighting its firm level backline, deep spacious chest reaching roughly half its shoulder height, lean parallel legs, compact arched paws, and tapering tail extending to the hock.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2024-04-26",
      uploadedOn: "2024-04-26",
      width: 2454,
      height: 2038,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Hygeninak1.jpg. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A scarce, sturdy, tireless medium-sized Norwegian hare- and fox-hunting scenthound established in the 1830s, prized for its bright, clear carrying voice, calm friendly home manners, and rugged stamina in harsh northern winters.",

    description:
      "Known in English as the Hygen Hound, the Hygenhund is a compact, athletic medium-sized scenthound shaped for long hours of solo trailing across snowy woods, rocky ridges, and freezing Scandinavian winters. Framed on a solid rectangular outline with a firm level back, muscular loin, and a long, deep ribcage extending to about half its shoulder height, it travels with smooth, parallel, ground-covering reach on sinewy well-angled legs and high, arched, fur-insulated paws. Its medium-sized, moderately broad, subtly wedge-shaped head avoids both heaviness and snipey narrowness, pairing a gently domed skull and subtle occiput with a clear stop, a broad deep muzzle that is rather short with a rounded profile, a black nose, tight clean lips, a scissor bite, calm dark brown eyes without visible inner eyelids, and thin soft medium-high-set drop ears hanging lightly away from the cheeks and reaching barely halfway to the nose. Wearing a straight, dense, glossy, slightly rough weather-resistant coat—usually red-brown or yellow-red with white markings, or sharply bounded black-and-tan or white-patched patterns—this rare native hunter combines eager, persistent solo scenting and an unmistakable bright ringing voice with an easygoing, affectionate nature indoors.",

    history:
      "One of Norway's traditional native harehounds, the Hygenhund takes its name from legal procurator Hans Fredrik Hygen (born at Odals Verk in 1808), credited as Norway's earliest pioneer of systematic scenthound breeding. Beginning in 1830 with a light-framed chestnut-and-white female named Diana from Urskog—later paired with a white-and-red male named Spillop from Asker—Hygen relocated to Ringerike and selectively blended dark local Ringerike hounds and later a noted white-and-red male, Alarm, in the 1860s. His son A. B. Hygen and committed late-1800s breeders stabilized the breed, leading to the first formal breed description and studbook in 1902 when enthusiasts organized to safeguard Norway's native harehounds. From 1925 to 1934, Norwegian authorities briefly combined the Hygenhund and the Dunker under one name, 'Norsk Harehund,' before restoring both as separate breeds—a temporary union that strengthened black pigment and coat quality. Full international recognition arrived in October 1965. With annual Norwegian registrations remaining very small (around 30 to 40 puppies per year and roughly 370 living dogs), breed stewards maintain low inbreeding (around 2%) and genetic health through carefully monitored outcrosses (using Dunker, Finnish Hound, and Hamiltonstövare) and frozen semen collected from selected males between 1990 and 2018.",

    originalPurpose:
      "Independently trailing and driving mountain hare and red fox across rugged, snow-covered Norwegian terrain while guiding hunters through its clear, bright carrying voice.",

    currentRoles: [
      "Working solo hare- and fox-hunting scenthound in Norway and Scandinavia",
      "Participant in organised Nordic hare-hunting tests",
      "Calm, friendly rural family companion for active hunting households"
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
        max: 55
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 20,
        max: 25
      },
      female: {
        min: 20,
        max: 25
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Straight, dense, glossy, weather-resistant coat that is not overly short and ideally slightly rough to the touch, allowing slightly thicker hair along the backs of the thighs and tail without feathering. High, arched paws feature thick protective hair between the toes and sturdy pads built for snow and ice.",

    coatLength: "Short",

    coatColors: [
      "Red-brown or yellow-red, often with dark shading across the head, back, and tail base, with or without white markings (the most common pattern)",
      "Black and tan, typically paired with white markings (ideally free of a heavy dark saddle)",
      "White with sharply defined red-brown or yellow-red patches and ticking, or with black-and-tan markings (all colours cleanly separated)"
    ],

    sheddingLevel:
      "Moderate; the dense, smooth-to-slightly-rough coat sheds moderately year-round with heavier seasonal coat changes",

    droolingLevel:
      "Low; tight, clean lips tapering neatly to the mouth corners and a dry throat keep drooling minimal",

    distinctiveFeatures: [
      "Medium-sized, sturdy, compact, rectangular Norwegian scenthound built for all-weather endurance without bulk",
      "Shoulder height of 50 to 58 cm in males (ideal 54 cm) and 47 to 55 cm in females (ideal 51 cm), with typical adult weight around 20 to 25 kg",
      "Medium-sized, moderately broad, subtly wedge-shaped head (shorter and broader in skull and muzzle than the Dunker) with a gently domed crown, subtle occiput, and clear stop",
      "Black nose, clean broad deep muzzle that is rather short with a straight bridge and rounded front profile, neat non-pendulous lips, flat cheeks, and scissor bite",
      "Medium-sized, non-protruding dark brown eyes with a calm, earnest look and no visible haw or pale glass eyes",
      "Thin, soft, medium-high-set tapering drop ears with rounded tips—neither wide nor long, reaching barely halfway to the nose and hanging slightly clear of the cheeks",
      "Strong medium-length neck, firm level backline, broad muscular loin, long gently rounded croup, and deep spacious ribcage reaching roughly half the shoulder height",
      "Tail set level with the backline, stout at the base and tapering cleanly to the hock, carried straight or in a slight upward curve",
      "Clean, sinewy parallel legs ending in high, arched, compact paws pointing straight ahead with tough pads and thick insulating hair between the toes (single dewclaws allowed; double dewclaws faulted)",
      "Straight, dense, glossy, slightly rough weather-protective coat in crisp red-brown, yellow-red, black-and-tan, or white-patched combinations"
    ]
  },

  temperament: {
    traits: [
      "Friendly, balanced, steady, and calm around people and inside the home once well exercised",
      "Eager, early-starting, determined, and tireless on hare and fox trails across snow and rugged terrain",
      "Renowned for its bright, clear, carrying hunting voice that shifts in cadence to show how close it is to the quarry",
      "Smart, cooperative, and notably willing to learn for a driving hound, while keeping natural independent initiative outdoors",
      "Although a few historic lines showed sharper guarding instincts, decades of careful selection have fostered a consistently gentle, dependable, non-aggressive nature",
      "Strongly driven by wildlife scent outdoors, needing genuine hunting outlets or secure fencing and leash control near wildlife"
    ],

    scores: {
      affection: 4,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 4,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; a tireless Nordic endurance runner bred to trail hare and fox for hours across hills and snow, requiring generous daily vigorous activity and genuine hunting or scent-tracking work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Traditional solo hare and fox hunting in approved woodland and upland areas",
        "Structured Nordic hunting tests, blood-tracking, and advanced scent-work",
        "Long brisk daily forest hikes, trail running, or skijoring/canicross on a secure leash or tracking line",
        "Supervised vigorous exercise inside a tall, securely fenced rural yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple coat care—brush weekly with a rubber grooming mitt or soft bristle brush to clear loose hair and forest dust, brushing a bit more often during seasonal shedding.",

      bathing:
        "Bathe only occasionally when genuinely muddy after wet woodland outings using a mild dog shampoo.",

      notes: [
        "Check the thin, soft drop ears weekly—and after every wet forest run—for moisture, wax, burrs, or redness.",
        "Inspect the dense protective fur between the toes and sturdy paw pads after snow hunts for ice balls, grit, thorns, or small cuts, and trim nails regularly.",
        "Brush teeth several times each week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; cooperative, bright, and notably trainable for a driving scenthound, though fuelled by an intense early-starting hunting drive that calls for steady, positive guidance",

      tips: [
        "Start positive, reward-based obedience, loose-leash walking, and recall early before strong hunting drive peaks.",
        "Give its early hunting enthusiasm a proper outlet through hare/fox hunting, tracking tests, or structured nosework.",
        "Use a secure leash or long tracking line near roads and non-hunting wildlife areas, since a fresh scent quickly captures full attention.",
        "Use calm, fair, consistent handling to reinforce its steady, friendly household manners."
      ],

      socialization:
        "Positive early exposure to diverse people, calm dogs, children, and everyday sounds reinforces its steady, friendly, confident nature."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and rugged northern four-season climates—its dense, slightly rough glossy coat and fur-padded arched paws excel in Scandinavian winters",
        "Countryside homes and rural properties with direct access to woodland trails, hunting grounds, and securely fenced space",
        "Warm summer days require shifting hard exercise to cooler early-morning or evening hours with shade and plenty of fresh water"
      ],

      aloneTimeTolerance:
        "Moderate; generally calm and relaxed indoors when actively hunted and well exercised, though prolonged boredom or under-stimulation does not suit an endurance working hound."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for active, high-endurance medium-sized hunting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until around six months old on a balanced growth formula supporting steady bone and joint development.",
      adult:
        "Two measured meals daily to sustain cold-weather hunting stamina and steady digestion.",
      senior:
        "Two portion-controlled meals daily tailored to lower calorie burn and joint support."
    },

    guidelines:
      "Measure every meal carefully to keep this compact, lean hunting hound hard-muscled for demanding ground. Active autumn and winter hare hunters working long distances in freezing weather burn far more energy and need higher protein and fat density than off-season dogs. Split adult food into two daily meals, encourage calm rest around feeding times, and keep clean water continuously available.",

    considerations: [
      "Feed growing puppies a balanced, controlled-energy growth diet to support healthy skeletal and joint development.",
      "Divide adult daily rations into two smaller meals and avoid vigorous running right before or after eating as a sensible deep-chested hound precaution.",
      "Include training treats in the daily calorie count and transition between food formulas gradually over five to seven days."
    ],

    note:
      "Calorie needs shift substantially between active winter hunting dogs and quieter off-season adults. Consult a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "Widely regarded by Norwegian breed stewards as a notably hardy, healthy native scenthound with a typical lifespan of 10 to 12 years and very few logged clinical disorders (only five recorded health cases in Norwegian tracking across a decade since 2010), the Hygenhund benefits from tightly coordinated conservation breeding. Its most notable historical peer-reviewed genetic condition is Multiple Epiphyseal Dysplasia (MED), a rare presumed autosomal-recessive bone-development disorder reported in a 2008 Norwegian veterinary study (11 Hygenhunds among 19 affected dogs from 1991–2005, showing delayed epiphyseal ossification by 8 weeks and severe lameness by 5 to 8 months of age); through collaboration with Norwegian veterinary specialists, active clinical cases have been largely eliminated, though avoiding potential carrier pairings remains an ongoing priority. Within Norway's small population (~370 living dogs), strict inbreeding limits (2.1% average across 2012–2021 litters, capped at 6.25%, aided by selective outcrosses and frozen semen from 14 males) have also improved rear-leg angulation and reduced cruciate-ligament injuries, while hip dysplasia (82% HD-free at the 2012 benchmark), occasional allergies, tail kinks, and isolated cryptorchidism are monitored.",

    commonConditions: [
      "Multiple Epiphyseal Dysplasia (MED, historical vigilance) — a rare osteochondrodysplasia causing deficient ossification of long-bone and vertebral growth plates (visible on X-rays by 8 weeks and leading to severe lameness at 5 to 8 months, presumed autosomal recessive); documented in 11 Hygenhunds in a 2008 Norwegian retrospective study (1991–2005) and largely bred out through disciplined oversight, though avoiding carrier-to-carrier pairings remains an explicit breeding goal",
      "Hip dysplasia (HD) — developmental hip-joint laxity monitored periodically in Norwegian records (82% scored HD-free in the 2012 benchmark; X-ray clearance may still be requested on certain lines)",
      "Cranial cruciate ligament injury (historically noted) — hind-limb ligament injury risk that Norwegian breeding reviews report has decreased as rear angulation improved via managed outcrossing",
      "Occasional allergies, congenital tail kinks, and isolated cryptorchidism — low-frequency clinical and structural traits tracked in Norwegian records so affected dogs are excluded from breeding",
      "Small-population genetic-diversity vulnerability — with roughly 30 to 40 puppies registered per year in Norway (~370 living dogs), strict inbreeding limits (<=6.25%), frozen-semen banking, and planned outcrosses are vital to prevent inbreeding depression",
      "Fieldwork injuries, snow/paw abrasion, and drop-ear outer infections — practical lifestyle and ear-shape risks typical of active all-weather woodland scenthounds"
    ],

    preventiveCare: [
      "Choose puppies from responsible breeders working with Nordic breeding advisors who verify low-inbreeding pedigrees (avoiding historical MED-carrier pairings), parental clinical soundness, and elective hip X-rays on lines where indicated.",
      "Keep puppies trim on a balanced growth formula and watch closely for any early limb stiffness or lameness between 2 and 8 months of age.",
      "Inspect and dry the soft drop ears weekly and after wet snow hunts, check fur-padded feet for ice or cuts, and feed adults two measured meals daily with calm post-meal rest.",
      "Keep core vaccinations, year-round tick and parasite prevention, regular toothbrushing, and annual veterinary checkups up to date."
    ],

    recommendedScreenings: [
      "Pre-breeding pedigree inbreeding and historical Multiple Epiphyseal Dysplasia (MED) carrier-risk review with Nordic breeding advisors (keeping inbreeding under 6.25%)",
      "Elective radiographic hip dysplasia (HD) evaluation on specific lines where indicated",
      "Clinical veterinary soundness, testicular descent (males), tail-structure, and general eye/dental checks prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the scissor bite and gums healthy.",

    earCare:
      "Inspect the thin, soft, medium-high-set drop ears weekly—and after every wet forest hunt—for trapped moisture, wax, thorns, or redness, cleaning gently with a vet-approved rinse when needed.",

    skinCare:
      "Check the dense, glossy, slightly rough coat and skin weekly and after forest outings for ticks, brush scrapes, or occasional allergic irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active Norwegian and Scandinavian hare or fox hunters seeking a hardy, early-starting solo trailing hound with a bright carrying voice",
      "Experienced rural hunting households with woodland access able to provide 90 to 120 minutes of vigorous daily outdoor exercise",
      "Active country families wanting a friendly, calm, low-grooming indoor companion that works eagerly in the field",
      "Conservation-minded sporting handlers dedicated to preserving one of Norway's rarest native scenthounds"
    ],

    notIdealFor: [
      "City apartment dwellers, small urban yards, or households looking strictly for a casual non-hunting house pet",
      "Low-activity owners unable to meet high daily outdoor running and scent-tracking stamina",
      "Handlers expecting dependable off-leash walks near unfenced roads or wildlife outside hunting areas",
      "Noise-sensitive close neighbours if alert or trailing vocalization occurs near home"
    ]
  },

  funFacts: [
    "The breed honours Norwegian procurator Hans Fredrik Hygen, who launched systematic harehound breeding in 1830 and is widely recognized as a pioneer of organized scenthound breeding in Norway.",
    "Hunters prize the Hygenhund's clear, bright ringing voice because it shifts tone and pace according to distance, letting them tell by ear how closely the dog is pressing the hare.",
    "Between 1925 and 1934, Norwegian breed authorities briefly merged the Hygenhund and the Dunker into a single breed named 'Norsk Harehund' before breeders restored both as distinct native hounds.",
    "With only around 30 to 40 puppies registered annually in Norway and roughly 370 living dogs, the Hygenhund is among the rarest native Nordic hunting breeds—protected by a frozen semen bank from 14 selected males and carefully evaluated outcrosses.",
    "Its high, arched, compact paws grow thick protective hair between the toes and pads, shielding the feet from crusted snow and ice during long winter hunts."
  ],

  faq: [
    {
      question: "What is a Hygenhund (Hygen Hound)?",
      answer:
        "The Hygenhund (Hygen Hound) is a rare, medium-sized, compact Norwegian scenthound created in the 1830s to trail hare and fox across snowy woods, celebrated for its bright ringing hunting voice, rugged winter endurance, and calm, friendly home nature."
    },
    {
      question: "How tall and heavy is a Hygenhund?",
      answer:
        "Adult males stand 50 to 58 cm at the shoulder (ideally 54 cm) and adult females stand 47 to 55 cm (ideally 51 cm), with typical adult weight around 20 to 25 kg."
    },
    {
      question: "How long does a Hygenhund live?",
      answer:
        "Hygenhunds typically live 10 to 12 years when supported with lean nutrition, active exercise, and preventive veterinary care."
    },
    {
      question: "Can a Hygenhund live in an apartment or purely as a house pet?",
      answer:
        "No. Although calm, gentle, and affectionate indoors with its family, it is a dedicated solo hare- and fox-hunting scenthound that needs rural space, genuine hunting or tracking outlets, and 90 to 120 minutes of vigorous daily exercise."
    },
    {
      question: "How much grooming and shedding does a Hygenhund have?",
      answer:
        "Grooming is minimal: the straight, dense, glossy, slightly rough coat sheds moderately and needs only weekly brushing with a rubber mitt or bristle brush and occasional baths, along with weekly drop-ear checks, nail trims, and winter paw checks."
    },
    {
      question: "Are Hygenhunds good with families and easy to train?",
      answer:
        "Yes—in active rural hunting households, they are notably friendly, balanced, calm indoor companions that learn quickly with steady positive training, though strong trailing instincts call for leash or fenced control outside hunting areas."
    },
    {
      question: "What coat colours do Hygenhunds come in?",
      answer:
        "They appear in sharply defined patterns of red-brown or yellow-red (often with dark shading and white markings—the most common colour), black-and-tan with white markings, or predominantly white with red-brown, yellow-red, or black-and-tan patches and ticking."
    },
    {
      question: "What are the main health concerns for a Hygenhund?",
      answer:
        "Overall a notably healthy, hardy native breed, its key health priorities are maintaining low inbreeding within a small population (~370 living dogs), avoiding historical Multiple Epiphyseal Dysplasia (MED) carrier pairings, monitoring hip dysplasia (HD) on relevant lines, and watching for occasional allergies, tail kinks, or drop-ear infections."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-hygenhund-official-standard",
    "fci-hygenhund-nomenclature",
    "nkk-hygenhund-profile",
    "hygenringen-hygenhund-ras-2021",
    "nku-hygen-hound-profile",
    "skk-hygenstovare-profile",
    "scc-chien-courant-de-hygen-profile",
    "pubmed-rorvik-2008-hygenhund-med",
    "wikimedia-norwegian-hygenhound-konestabo",
    "wikimedia-hygeninak1-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris (Domestic Dog) species taxonomy"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog subspecies taxonomy verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-nomenclature",
          role: "verified",
          locator: "Official multilingual names: HYGENHUND (NO), HYGEN HOUND (EN), CHIEN COURANT DE HYGEN (FR), HYGEN-BRACKE (DE), SABUESO DE HYGEN (ES)"
        },
        {
          id: "nku-hygen-hound-profile",
          role: "verified",
          locator: "Nordic names: Hygenstövare (SV) and Hygeninajokoira (FI)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Hygen Hound, Hygenhund"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official multilingual and Nordic names verified directly from FCI Nomenclature No. 266, NKU/SKK, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds. Section 1.2 Medium-sized Hounds. With working trial."
        },
        {
          id: "fci-hygenhund-nomenclature",
          role: "verified",
          locator: "Group n°6 - Scent hounds and related breeds; Section Scent hounds; Subsection Medium-sized Hounds; Subject to a working trial"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification formulated cleanly without prohibited registry or trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "ORIGIN: Norway."
        },
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Historikk: Hans Fredrik Hygen lived in Ringerike from 1830 onward breeding local harehounds."
        },
        {
          id: "nku-hygen-hound-profile",
          role: "verified",
          locator: "History: Eastern Norway and Romerike breeding programme."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Norway"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (Norway) and regional origin (Eastern Norway: Ringerike and Romerike) verified from FCI Standard No. 266, NKK, Hygenringen RAS, NKU, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "UTILIZATION (Scenthound), GENERAL APPEARANCE (medium-sized, solid, compact, rectangular, strong topline), HEAD, EARS, CHEST, TAIL, FEET, COAT, COLOUR"
        },
        {
          id: "fci-hygenhund-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1965-10-06"
        },
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "Hans Fredrik Hygen (b. 1808 Odals Verk; 1830 Urskog bitch Diana, Asker sire Spillop, Ringerike hounds, 1862-65 Alarm, son A. B. Hygen), 1902 Specialklub and first standard, 1925-1934 temporary Dunker merger ('Norsk Harehund'), ~370 living dogs (35-37 puppies/yr), 1.9-2.1% inbreeding, 14 frozen-semen males (1990-2018), outcrossings (Dunker, Finnish Hound, Hamiltonstövare)"
        },
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Characteristic ringing voice signalling quarry distance, 30-40 puppies/yr in Norway, friendly calm household character"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (confirms 19th-century Norwegian scenthound development by Hans Fredrik Hygen for endurance in rugged northern terrain)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose grounded in FCI Standard No. 266, FCI Nomenclature No. 266, NKK, Hygenringen RAS (2021), NKU, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (solid compact rectangular), HEAD (medium-sized moderately broad not heavy, somewhat wedge-shaped not pointed, slightly domed skull, scarcely perceptible occiput, distinct stop, black nose, broad deep rather-short muzzle rounded in profile, clean non-pendulous lips, scissor bite, flat cheeks), EYES (dark brown medium not protruding, calm earnest, no haw), EARS (medium-high set, neither broad nor long, tapering rounded tip, thin soft hanging slightly away from cheeks, scarcely halfway to nose), BODY (straight strong back, broad muscular loin, deep spacious chest ~half height with well-developed back ribs), TAIL (level with topline, thick root tapering to hock, straight or slight upward curve), LIMBS/FEET (clean sinewy, high arched well-knit feet pointing straight forward, strong pads, dense hair between toes and pads; single dewclaws permitted, double undesirable), GAIT (free parallel), COAT (straight preferably somewhat rough, dense, shiny, not too short), COLOUR (red-brown/yellow-red +/- black shading/white, black & tan + white, white with red-brown/yellow-red/black-tan patches/ticks; clearly defined)"
        },
        {
          id: "nku-hygen-hound-profile",
          role: "verified",
          locator: "Head and muzzle shorter and broader than the Dunker; no glass eyes; reddish base with white markings most common."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All anatomical proportions, wedge head, ear hang, chest depth, fur-insulated arched feet, rough shiny coat, and colour rules follow FCI Standard No. 266 (1999) and NKU."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "Colour: Red-brown or yellow-red (often with black shading on head, back, tail set, with or without white); black and tan usually combined with white; white with red-brown/yellow-red patches and ticks or black-and-tan markings; colours clearly defined."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (returns generic 17-colour species list including Blue, Brindle, Merle, Cream, etc., which are excluded in favour of official breed colours)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official FCI Standard No. 266 defines specific sharply delineated red-brown/yellow-red, black-and-tan, and white-patched patterns; The Dog API's generic species-wide colour list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males: 50-58 cm. Ideal 54 cm. Females: 47-55 cm. Ideal 51 cm."
        },
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Høyde for hannhunder er 50-58 cm. Tispene skal være 47-55 cm."
        },
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 50-58 cm och för tikar 47-55 cm."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: males 48-58 cm, females 46-55 cm (slightly lower minimum bounds than FCI Standard No. 266)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of centimetres (males 50 to 58 cm, ideal 54 cm; females 47 to 55 cm, ideal 51 cm) from FCI Standard No. 266, NKK, and SKK; The Dog API's lower minimums (48 cm males, 46 cm females) are recorded as conflicting."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 20-25 kg (single unsexed breed range)."
        },
        {
          id: "fci-hygenhund-official-standard",
          role: "cited",
          locator: "SIZE section omits weight bounds."
        },
        {
          id: "scc-chien-courant-de-hygen-profile",
          role: "cited",
          locator: "Lists weight explicitly as unspecified (Poids: NP)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Filled from The Dog API's published metric range (20 to 25 kg unsexed) since FCI Standard No. 266, NKK, SKK, and SCC omit weight bounds."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-12 years."
        },
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "cited",
          locator: "Uses an 11-year modeling assumption to estimate living population size (~370 dogs), consistent with the 10-12 year range."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Filled from The Dog API (10 to 12 years), aligning closely with Hygenringen RAS's 11-year population-modeling midpoint."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "cited",
          locator: "COAT: Straight, dense, shiny, not too short, preferably somewhat rough to the touch."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from the dense, short-to-medium coat specified in FCI Standard No. 266."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "Lips: Clean, not pendulous, falling evenly away to the corner of the mouth; Neck: not too throaty."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Clean, non-pendulous lips and neat throat keep drooling low."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Egenskaper/Mentalitet: Skilled harehound with friendly disposition, easy to teach, starts hunting early, strong hunting drive, calm and pleasant indoors as a family dog, distinctive ringing voice signalling distance to quarry."
        },
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "Mentalitet: Harmonious, steady, calm, virtually no behavioural problems; historically sharper lines selectively bred out for reliable gentle temperament."
        },
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Enduring, energetic, independent hunter with friendly temperament needing consistent upbringing; easy to train and good family dog when actively hunted."
        },
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: Aggressive or overly shy dogs."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Energetic, intelligent, independent, alert, affectionate, loyal"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-hygenhund-profile",
          role: "cited",
          locator: "Friendly disposition, calm indoors, easy to train, strong hunting drive, ringing voice"
        },
        {
          id: "skk-hygenstovare-profile",
          role: "cited",
          locator: "Enduring, energetic, independent hunter"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented friendly calm indoor nature, cooperative trainability, resonant hunting voice, and high endurance energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-hygenhund-profile",
          role: "cited",
          locator: "Minimal coat grooming ('Minimalt med Pelsstell'); active hare-hunting dog"
        },
        {
          id: "fci-hygenhund-official-standard",
          role: "cited",
          locator: "Thin soft drop ears and arched feet well covered with hair between toes and pads"
        }
      ],
      verifiedOn: null,
      note:
        "General Nordic harehound care combining high daily outdoor exercise and consistent positive training with minimal brushing, ear checks, and snow-foot care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-chien-courant-de-hygen-profile",
          role: "verified",
          locator: "Comportement & Vivre en ville: Extremely enduring long-distance runner ('coureur de fond') needing space and abundant exercise."
        },
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Allmänt: Enduring driving hunting dog requiring access to hunting grounds; unsuitable solely as a companion dog."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-chien-courant-de-hygen-profile",
          role: "cited",
          locator: "Long-distance endurance runner needing abundant daily exercise"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) appropriate for an adult endurance Nordic harehound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Allmänt: Dedicated hunting hound unsuitable solely as a companion dog ('inte lämplig som enbart sällskapshund'); needs access to hunting grounds."
        },
        {
          id: "scc-chien-courant-de-hygen-profile",
          role: "verified",
          locator: "Vivre en ville: Needs space and abundant exercise."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-hygenstovare-profile",
          role: "cited",
          locator: "Rural hunting lifestyle with access to hunting grounds"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural home with a tall, securely fenced yard and woodland access suits this breed."
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "Norwegian origin, dense shiny slightly rough weather-resistant coat, and feet well covered with hair between toes and pads."
        },
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Known for ability to hunt in demanding terrain and climate ('krävande terräng och klimat')."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-hygenhund-profile",
          role: "cited",
          locator: "Calm and pleasant indoors as a family dog when active hunting needs are met"
        }
      ],
      verifiedOn: null,
      note: "General behavioural guidance for active working Nordic scenthounds."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles for lean, high-endurance medium-sized Nordic hunting hounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium deep-chested hunting-breed life-stage feeding schedule dividing adult rations into two meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "Helse & Innavlsgrad: Healthy breed with only 5 logged health cases since 2010; epiphyseal dysplasia around 2000 addressed via veterinary-school collaboration (still avoiding carrier pairings); 82% HD-free at 2012 measurement (HD not currently mandatory, requested on specific lines); improved rear angles and fewer cruciate injuries after outcrossings; occasional allergies, tail kinks, and isolated cryptorchidism; 2.1% inbreeding (2012-2021) capped at 6.25%; ~370 living dogs."
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "J Am Vet Med Assoc 2008 (PMID 18710316): Retrospective case series (1991-2005) of 19 dogs with multiple epiphyseal dysplasia (MED) including 11 Hygenhunds; deficient epiphyseal ossification visible by 8 weeks, severe lameness at 5-8 months, probable autosomal-recessive inheritance."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-12 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes Hygenringen RAS (2021), Rørvik et al. (JAVMA 2008), and The Dog API lifespan transparently without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "Multiple Epiphyseal Dysplasia (MED) in 11 Hygenhunds (1991-2005)"
        },
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "MED carrier avoidance, 82% HD-free (2012), reduced cruciate injuries post-outcrossing, occasional allergies, tail kinks, isolated cryptorchidism, and small-population inbreeding management"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly distinguishes historical peer-reviewed MED (largely bred out yet monitored via pedigrees), HD/cruciate/minor traits tracked in Norway, small-population diversity management, and general hunting-hound fieldwork/ear precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "cited",
          locator: "Pedigree inbreeding and MED-carrier review, elective HD checks on specific lines, and clinical soundness breeding rules"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Hygenhunds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "Breeding-council review of inbreeding (max 6.25%), MED carrier-risk avoidance, clinical soundness, and line-specific HD status where required."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes Norwegian breeding-council health criteria without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "cited",
          locator: "Thin, soft, medium-high-set tapering drop ears hanging slightly away from cheeks."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "cited",
          locator: "Notes occasional cases of allergy tracked and excluded from breeding."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and coat inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-hygenstovare-profile",
          role: "cited",
          locator: "Unsuitable solely as a companion dog; requires hunting grounds and consistent upbringing; good family dog when actively hunted"
        },
        {
          id: "nkk-hygenhund-profile",
          role: "cited",
          locator: "Calm and pleasant indoors, friendly nature, minimal grooming, strong hunting drive"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing friendly calm indoor manners and minimal grooming against dedicated hare-hunting drive, high exercise stamina, and unsuitability for apartments."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "Hans Fredrik Hygen's 1830 pioneer breeding, 1925-1934 'Norsk Harehund' merger with Dunker, ~370 living dogs, 14 frozen-semen males, and bright ringing voice"
        },
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Voice signalling distance to quarry; 30-40 annual Norwegian puppy registrations"
        },
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "High arched feet well covered with hair between toes and strong pads"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, vocal, conservation, and anatomical facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-hygenhund-official-standard",
          role: "verified",
          locator: "Origin (Norway), height (50-58 cm males, ideal 54 cm; 47-55 cm females, ideal 51 cm), coat texture and colours"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric (20-25 kg) and breed.life_span (10-12 years)"
        },
        {
          id: "nkk-hygenhund-profile",
          role: "verified",
          locator: "Friendly calm indoor character, minimal grooming, bright hunting voice"
        },
        {
          id: "skk-hygenstovare-profile",
          role: "verified",
          locator: "Unsuitability solely as a companion dog; access to hunting grounds"
        },
        {
          id: "hygenringen-hygenhund-ras-2021",
          role: "verified",
          locator: "~370 living dogs, MED carrier vigilance, HD monitoring, occasional allergies and tail kinks"
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "Multiple epiphyseal dysplasia (MED) retrospective study"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 266, NKK, Hygenringen RAS (2021), SKK, SCC, Rørvik et al. (2008), and The Dog API weight and lifespan without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
