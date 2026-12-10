import type { Breed } from "../schema/breed.types";

export const east_siberian_laika: Breed = {
  slug: "east-siberian-laika",
  name: "East Siberian Laika",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Vostotchno-Sibirskaïa Laïka",
    "Vostochno-Sibirskaia Laika",
    "Laïka de Sibérie Orientale",
    "Ostsibirischer Laika",
    "Östsibirisk lajka",
    "Itäsiperianlaika"
  ],

  group: "Spitz and primitive types",

  origin: {
    country: "Russia",
    region: "Eastern Siberia and the Russian Far East (east of the Yenisei River)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/East_Siberian_Laika.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:East_Siberian_Laika.jpg",
      title: "East Siberian Laika.jpg",
      description:
        "A young East Siberian Laika standing attentively, displaying its broad wedge-shaped head, upright triangular ears, dark oval eyes, and dense double coat.",
      creator: "PrzemekL",
      uploader: "PrzemekL",
      capturedOn: "2006-11-09",
      uploadedOn: "2006-11-14",
      width: 1600,
      height: 1200,
      licenseId: "public-domain",
      attribution:
        "Photo by PrzemekL, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:East_Siberian_Laika.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Eastsiberianlaika.JPG",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Eastsiberianlaika.JPG",
      title: "Eastsiberianlaika.JPG",
      description:
        "A mature East Siberian Laika outdoors, showing its sturdy rectangular frame, harsh straight outer coat, protective neck ruff, and curled spitz tail.",
      creator: "Mirtu",
      uploader: "Mirtu",
      capturedOn: "2005-10-08",
      uploadedOn: "2007-04-22",
      width: 2592,
      height: 1952,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Mirtu, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Eastsiberianlaika.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "The largest and stoutest of the Russian hunting laikas, shaped by the sub-arctic taiga and mountains of Eastern Siberia for bold big-game tracking, barking-at-bay hunting, and rugged winter sled work.",

    description:
      "Forged in the vast forests and mountain country east of the Yenisei River, the East Siberian Laika is a heavily boned, compact Nordic hunting spitz built for relentless stamina. Its outline is slightly longer than tall—females running marginally longer than males—topped by a strong, fairly broad wedge-shaped head that looks like an equilateral triangle from above, with a gentle stop, dry tight lips, upright triangular ears, and dark slanted oval eyes. A thick weatherproof double coat pairs long, straight, coarse guard hair with a plush soft undercoat, forming a protective collar over the neck and shoulders and a fuller mane at the withers in males, balanced by a sickle- or ring-shaped tail reaching close to the hock. Because breeders have long selected above all for hunting courage rather than visual uniformity, individual dogs vary noticeably in build and coat color. In the woods, it is fearless, self-directed, and tireless—ranging wide to find moose, bear, boar, or furred game and holding quarry in place with a carrying bark. Around people, it is remarkably steady, trusting, and warm, though its overwhelming hunting drive makes it ill-suited to a purely casual pet routine.",

    history:
      "Emerging across the taiga and highlands of Central and Eastern Siberia—stretching from the Yenisei River eastward to the Pacific—the East Siberian Laika evolved from indigenous hunting and sled dogs kept by Evenk (Tungus), Lamut, and Yakut peoples alongside native Baikal and Amur laika populations. An early account of an Amur laika published at the turn of the twentieth century later helped guide formal breed documentation. Recognized as a separate Russian breed in 1947, it received a provisional blueprint in 1949 and formal approval in 1981, supported by organized breeding in Irkutsk and European Russian regions such as Leningrad, Smolensk, and Tver. The breed entered Sweden in 1978 and Finland in 1979, where it rapidly gained a strong following as a top moose- and bear-hunting dog. Today it remains highly valued by Russian and Scandinavian big-game hunters while staying uncommon outside active hunting communities.",

    originalPurpose:
      "Versatile taiga hunting—locating and holding big game (moose, bear, and wild boar) plus small furred game and forest birds at bay by barking—alongside pulling winter sleds and draught loads in Eastern Siberia.",

    currentRoles: [
      "Working big-game hunting dog (moose/elk, bear, and wild boar)",
      "Small-game and forest-bird bark-pointing hunting dog",
      "Winter sled and draught working dog",
      "Active countryside partner for dedicated hunters"
    ]
  },

  physical: {
    sizeCategory: "Medium to large",

    height: {
      unit: "cm",
      male: {
        min: 57,
        max: 64
      },
      female: {
        min: 53,
        max: 60
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 18,
        max: 23
      },
      female: {
        min: 16,
        max: 20
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Heavy, weather-resistant double coat combining long, straight, coarse outer guard hair with a dense, soft undercoat. Hair grows thicker into a protective collar over the neck and shoulders—and a heavier mane over the withers on males—while staying short and dense on the head and fronts of the legs.",

    coatLength: "Medium",

    coatColors: [
      "Black and tan (karamisty), solid black, black and white, and solid white",
      "Pepper and salt, grey, agouti/zonal, red, fawn, and brown in any shade",
      "Piebald, patched, or speckled markings in accepted colors, with matching ticking allowed on the legs"
    ],

    sheddingLevel:
      "Moderate to high; the thick double coat drops light hair year-round and blows its dense undercoat heavily during seasonal changes",

    droolingLevel:
      "Low; tight, dry lips and thick, wrinkle-free skin prevent drooling",

    distinctiveFeatures: [
      "Largest and heaviest-boned of the three Russian hunting laika breeds, with clear differences between males and females",
      "Withers height of 57 to 64 cm in males and 53 to 60 cm in females",
      "Typical adult weight of 18 to 23 kg in males and 16 to 20 kg in females",
      "Slightly rectangular build with body-length-to-height ratios of 1.04–1.09 in males and 1.06–1.11 in females; withers sit 1 to 2 cm higher than the croup in males (level or 1 cm higher in females)",
      "Ground-to-elbow distance equals half of withers height",
      "Broad, sturdy wedge-shaped head forming an equilateral triangle viewed from above, with a distinct occiput, mild stop, and muzzle slightly shorter than the skull",
      "Medium black nose (brownish allowed on white or pale yellow dogs), dry close-fitting lips, and strong white teeth meeting in a scissor bite",
      "Relatively small, slanted dark oval eyes paired with upright triangular ears",
      "Deep, broad, muscular chest reaching the elbow, pronounced withers, broad gently arched loin, and thick fold-free skin",
      "Sickle- or ring-shaped tail reaching the hock (or 1 to 2 cm shorter), held upright, curved toward the loin, or resting firmly against the croup or thigh",
      "Straight, strong, parallel legs (90–100° shoulder-to-upper-arm angle) and nearly round feet driving a broad, unhurried trot that shifts smoothly into a gallop"
    ]
  },

  temperament: {
    traits: [
      "Steady, balanced, self-assured, and energetic with notable mental toughness",
      "Warm, gentle, and trusting with people—human aggression is untypical for the breed",
      "Driven by an intense, deep-seated hunting instinct, especially for large game like moose and bear",
      "Highly autonomous thinker accustomed to ranging far ahead and working without constant direction in dense woods",
      "Naturally vocal when holding quarry at bay—the Russian name laika stems from the verb meaning to bark",
      "Devoted and loyal to its hunting handler, though potentially reserved with unfamiliar strangers in guarding situations",
      "Can be selective or assertive around unfamiliar dogs, particularly same-sex rivals"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 3,
      protectiveness: 3,
      independence: 5,
      trainability: 3,
      barking: 5,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a tireless big-game taiga hunter built to cover vast forest terrain and needing substantial daily vigorous activity paired with hunting or demanding mental work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Active woodland hunting, tracking, and moose- or game-finding work",
        "Long backcountry hikes, trail running, skijoring, or sled and bikejoring",
        "Structured scent tracking and nosework exercises",
        "Free outdoor exercise inside a spacious, high, escape-proof rural yard"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Straightforward double coat—brush once weekly in ordinary months to lift loose hair and forest debris, stepping up to thorough brushing several times a week during heavy seasonal undercoat blows.",

      bathing:
        "Bathe only when truly muddy or strongly odorous after fieldwork, using a mild dog shampoo so the harsh outer coat preserves its natural weather protection.",

      notes: [
        "Never shave or clip the thick double coat; it shields the skin against extreme cold, brush thorns, and summer heat.",
        "Check the upright triangular ears weekly for wax buildup or forest twigs.",
        "Inspect the round feet, arched toes, pads, and any rear dewclaws after rough forest runs for cuts, packed snow, or ticks.",
        "Trim strong nails regularly if outdoor ground does not wear them down, and brush teeth several times weekly with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; bright and people-friendly, yet shaped over generations to hunt independently far from its handler—making strict obedience and off-leash recall around wildlife demanding",

      tips: [
        "Build cooperation through calm, steady, reward-based training using food and tracking incentives; harsh pressure undermines trust in an independent primitive spitz.",
        "Start recall, leash manners, and impulse control early, recognizing that a dog bred to range independently after moose or squirrels will rarely have effortless off-leash recall around wildlife.",
        "Treat barking as an ingrained working trait and channel it constructively rather than expecting silence.",
        "Install tall, dig-proof fencing around home enclosures and use a GPS tracking collar during legal off-leash hunting."
      ],

      socialization:
        "Broad, upbeat early exposure to varied people, calm dogs, vehicles, and everyday household sights helps guide its bold confidence into steady adult manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, and sub-arctic forest climates, where its dense weatherproof double coat excels",
        "Cool and temperate four-season countryside with direct forest access",
        "Warm or humid summers require moving exercise to cool dawn or dusk hours with shade, airflow, and plenty of cool water"
      ],

      aloneTimeTolerance:
        "Moderate; comfortable working independently when given secure space and real daily exercise, though a bored, under-worked dog left alone often turns to loud barking, digging, or escaping."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial dog food formulated for medium-to-large, high-energy working and hunting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured portions daily until roughly six months old on a controlled large-breed growth diet to support healthy hip and bone development.",
      adult:
        "Two measured meals daily to sustain forest endurance and limit stomach fullness.",
      senior:
        "Two carefully portioned meals daily adjusted for lower activity and joint support."
    },

    guidelines:
      "Measure every meal to maintain a lean, sinewy, muscular working frame—excess weight cuts stamina and places unnecessary strain on hips and joints. Dogs actively hunting in autumn or pulling sleds in sub-zero weather burn far more calories than off-season adults. Split daily rations into two meals, rest around mealtimes, and provide cool fresh water continuously.",

    considerations: [
      "Keep growing puppies lean on a balanced medium-to-large-breed growth formula to protect developing hips.",
      "Count all training rewards inside the daily calorie allowance.",
      "Avoid hard running immediately before or after large meals as a general deep-chested working-breed precaution.",
      "Transition gradually between diet formulas over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie requirements vary substantially between active forest-hunting or sled-pulling dogs and quieter off-season adults. Consult a veterinarian for individualized portions."
  },

  health: {
    overview:
      "The East Siberian Laika is widely considered a tough, resilient working breed living roughly 12 to 15 years. Nordic breeding health programs and peer-reviewed veterinary genetics research focus on two primary inherited screening priorities: developmental hip dysplasia—documented in Scandinavian breed records and monitored via pre-breeding hip radiographs—and autosomal-recessive Primary Open-Angle Glaucoma (POAG), associated with an ADAMTS10 gene variant identified in 15.2% (5 of 33) of tested East Siberian Laikas in a large 2018 multi-breed screening study. Nordic breeding guidelines also emphasize preserving genetic diversity and scheduling periodic specialist eye examinations.",

    commonConditions: [
      "Hip dysplasia — developmental malformation of the hip joint that can lead to osteoarthritis; documented as occurring in the breed and monitored through pre-breeding radiographic hip screening",
      "Primary Open-Angle Glaucoma (POAG, ADAMTS10-related) — an autosomal-recessive inherited eye disorder restricting fluid drainage and elevating intraocular pressure, threatening retinal and optic-nerve damage; in a 2018 peer-reviewed genetic screening cohort, the Beagle-type ADAMTS10 variant appeared in 15.2% (5/33) of tested East Siberian Laikas and is preventable via pre-breeding DNA testing",
      "Other hereditary eye conditions — monitored via periodic board-certified veterinary ophthalmologist examinations prior to breeding",
      "Fieldwork and hunting trauma — cuts, thorn punctures, sore pads, and wildlife-encounter injuries incurred during big-game tracking in rugged forests"
    ],

    preventiveCare: [
      "Confirm that both parents carry documented radiographic hip dysplasia clearances, current specialist veterinary ophthalmologist eye certificates, and DNA test results for ADAMTS10-related Primary Open-Angle Glaucoma (POAG).",
      "Maintain a lean working weight and avoid repetitive high-impact jumping during puppyhood while growth plates close.",
      "Watch eye comfort and clarity closely as the dog ages, since open-angle glaucoma often advances quietly without obvious early pain.",
      "Keep strict year-round tick, flea, heartworm, and internal parasite prevention active—especially for forest-hunting dogs—alongside annual veterinary wellness exams."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation",
      "Periodic ophthalmic examination by a board-certified veterinary ophthalmologist",
      "DNA test for Primary Open-Angle Glaucoma (POAG / ADAMTS10 variant)"
    ],

    dentalCare:
      "Brush teeth several times per week with enzymatic dog toothpaste and book routine veterinary dental checks to keep the strong white scissor bite and gums healthy.",

    earCare:
      "Inspect the upright triangular ears weekly for wax buildup, ticks, or forest debris, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Part the thick double coat after woodland outings to check for ticks, burrs, scrapes, or damp hot spots, especially during heavy seasonal shedding."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Hunters and rural sportspeople with forest hunting grounds seeking a courageous, autonomous moose, bear, or boar hunting partner",
      "Highly active rural handlers into winter sledding, skijoring, or demanding backcountry trail endurance",
      "Experienced Nordic-breed owners able to provide 90 to 120 minutes of vigorous daily physical and mental work plus escape-proof fencing",
      "Handlers who appreciate a friendly, balanced, people-trusting working dog with a natural, easy-care double coat"
    ],

    notIdealFor: [
      "Households wanting solely a casual family or companion pet without active hunting or demanding rural work",
      "Apartment, townhouse, or dense city homes where intense hunting energy and ringing functional barking create daily friction",
      "Novice dog owners expecting effortless off-leash recall around wildlife or instant mechanical obedience",
      "Homes with loose cats, small pets, or unfenced yards near livestock and roads"
    ]
  },

  funFacts: [
    "The Russian word laika comes from the verb layat (to bark), capturing how Nordic hunting laikas range silently through the taiga, find game, and hold it in place with steady barking until the hunter arrives.",
    "Among the three internationally recognized Russian hunting laikas (Russo-European, West Siberian, and East Siberian), the East Siberian Laika is the largest and heaviest-boned—yet still displays noticeable regional variety because hunters prioritized working courage over cosmetic uniformity.",
    "A 2011 peer-reviewed Y-chromosome DNA study revealed that the East Siberian Laika shares the rare ancient paternal haplogroup HG9 with the barkless African Basenji.",
    "A 2020 genomic survey of 11,750 dogs found that the East Siberian Laika belongs to a select group of ancient Nordic spitz breeds carrying the rare ancestral MC1R R301C (eA) coat-color variant.",
    "First imported into Sweden in 1978 and Finland in 1979, the breed quickly earned a reputation across Scandinavia as a premier barking moose- and bear-hunting dog."
  ],

  faq: [
    {
      question: "What is an East Siberian Laika?",
      answer:
        "The East Siberian Laika (Vostotchno-Sibirskaïa Laïka) is a large, sturdy Russian hunting spitz native to Siberia east of the Yenisei River, developed to hunt big game such as moose and bear by barking at bay and to pull winter sleds."
    },
    {
      question: "How tall and heavy is an East Siberian Laika?",
      answer:
        "Adult males stand 57 to 64 cm at the withers and typically weigh 18 to 23 kg, while adult females stand 53 to 60 cm and typically weigh 16 to 20 kg."
    },
    {
      question: "How long does an East Siberian Laika live?",
      answer:
        "East Siberian Laikas typically live 12 to 15 years when kept lean, active, and supported with routine preventive veterinary care."
    },
    {
      question: "Can an East Siberian Laika live in an apartment or purely as a family pet?",
      answer:
        "No. As a dedicated, high-energy big-game hunting dog with strong autonomy and functional barking, it does not thrive solely as a casual city or apartment pet and belongs in an active rural or hunting home."
    },
    {
      question: "How much grooming does an East Siberian Laika need?",
      answer:
        "Its dense double coat is straightforward to care for: weekly brushing clears loose hair and forest debris, increasing to several times a week during heavy seasonal undercoat blows, with baths only when genuinely dirty."
    },
    {
      question: "Are East Siberian Laikas friendly with people and other dogs?",
      answer:
        "They are typically balanced, gentle, confident, and trusting with people—aggression toward humans is untypical. Around unfamiliar dogs they can be selective or assertive, and their intense prey drive makes them unsafe around loose small pets."
    },
    {
      question: "Are East Siberian Laikas easy to train?",
      answer:
        "They are smart and people-friendly, but centuries of autonomous taiga hunting make them highly independent. They respond best to calm, consistent, reward-based training and rarely offer effortless off-leash recall near wildlife."
    },
    {
      question: "What are the main health priorities for an East Siberian Laika?",
      answer:
        "Generally a hardy working breed, its main documented screening priorities are hip dysplasia (monitored via radiographic hip evaluations) and autosomal-recessive Primary Open-Angle Glaucoma (POAG, linked to an ADAMTS10 variant detected in 15.2% of a tested genetic cohort and screenable via DNA testing), paired with periodic specialist eye exams."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-east-siberian-laika-official-standard",
    "fci-east-siberian-laika-nomenclature",
    "kennelliitto-itasiperianlaika-standard",
    "skk-ostsibirisk-lajka-breed-profile",
    "scc-laika-de-siberie-orientale-profile",
    "suomen-laikajarjesto-isl-jto-2026-2030",
    "donner-2018-canine-genetic-variants-study",
    "pmc-ding-2011-canine-ychromosome-east-asia",
    "pmc-anderson-2020-ancient-mc1r-r301c",
    "the-dog-api",
    "wikimedia-east-siberian-laika-przemekl",
    "wikimedia-eastsiberianlaika-mirtu"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification: Canis lupus familiaris (Domestic Dog)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Verified domestic dog subspecies taxonomy via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-nomenclature",
          role: "verified",
          locator: "Official multilingual names: VOSTOTCHNO-SIBIRSKAÏA LAÏKA, EAST SIBERIAN LAIKA, LAIKA DE SIBERIE ORIENTALE, OSTSIBIRISCHER LAIKA"
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Swedish breed name: Östsibirisk lajka"
        },
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "verified",
          locator: "Finnish breed name: Itäsiperianlaika"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Vostochno-Sibirskaia Laika"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 305, SKK, Suomen Kennelliitto, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 5 Spitz and primitive types; Section 2 Nordic Hunting Dogs; With working trial"
        },
        {
          id: "fci-east-siberian-laika-nomenclature",
          role: "verified",
          locator: "Group 5, Section 2 Nordic Hunting Dogs, subject to a working trial"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Spitz and Primitive Types"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group simplified to 'Spitz and primitive types' without section numbers, registry names, or working-trial qualifiers per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "ORIGIN: Russia; BRIEF HISTORICAL SUMMARY: taiga and mountain regions of Central and Eastern Siberia and the Far East"
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Historik: Eastern Siberia, from the Yenisei River in the west to the Pacific coast in the east"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Eastern Siberia, Russia"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (Russia) and Eastern Siberian regional origin verified across FCI Standard No. 305, SKK, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "verified",
          locator: "FCI 305 Finnish official translation: Tungus, Yakut, Baikal, and Amur laika origins; 1947 recognition, 1949 provisional standard, 1981 approval; Irkutsk, Leningrad, Smolensk, Tver breeding centres; balanced, friendly, trusting temperament"
        },
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "UTILIZATION, GENERAL APPEARANCE, IMPORTANT PROPORTIONS, BEHAVIOUR/TEMPERAMENT"
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Largest and strongest laika breed, 1978 Swedish import, regional appearance variation due to hunting selection, unsuitable solely as a companion"
        },
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "verified",
          locator: "1979 first Finnish registrations and Aljo kennel foundation history"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description & breed.history: medium-to-large taiga spitz for bear and wild boar hunting, mid-20th-century standardization"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Rewritten in original prose from FCI Standard No. 305, Suomen Kennelliitto, SKK, Suomen Laikajärjestö records, and cross-checked with The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (1.04-1.09 males / 1.06-1.11 females; elbow at half height), HEAD (equilateral triangle from above), EYES, EARS, BODY, TAIL (sickle/ring), LIMBS (90-100° shoulder), GAIT, SKIN, COAT, COLOUR, SIZE"
        },
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "verified",
          locator: "Exact 2010/2011 FCI 305 proportions (1.04-1.09 males, 1.06-1.11 females; withers 1-2 cm higher than croup in males, level or 1 cm higher in females; muzzle slightly under half head length)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All proportions, head geometry, weatherproof double coat, colour spectrum, and sickle/ring tail follow the current FCI Standard No. 305 (2010/2011); The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males 57–64 cm; Females 53–60 cm (2010/2011 revised standard)."
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Storlek och utseende: Mankhöjd för hanar är 57–64 cm och tikar 53–60 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: Males 56–64 cm, Females 53–61 cm"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in centimetres (57 to 64 cm males, 53 to 60 cm females) from the current 2010/2011 FCI Standard No. 305 and SKK; The Dog API's slightly broader bounds (56–64 cm males, 53–61 cm females) were superseded by the official standard."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: Males 18–23 kg, Females 16–20 kg"
        },
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "cited",
          locator: "SIZE section specifies height at withers only and omits weight"
        },
        {
          id: "scc-laika-de-siberie-orientale-profile",
          role: "cited",
          locator: "Notes unsexed 20-30 kg approximation"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FCI Standard No. 305 and SKK omit weight, and SCC notes an unsexed 20–30 kg approximation; sex-specific metric ranges (18–23 kg males, 16–20 kg females) are filled from The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12–15 years"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FCI Standard No. 305, SKK, Suomen Kennelliitto, and SCC do not publish a lifespan range; 12–15 years is filled from The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Skötsel: Two-layer coat with coarse guard hair and soft dense undercoat; sheds regularly and requires brushing during moulting."
        },
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "COAT: Long, coarse, dense straight outer coat with dense soft undercoat."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "Lips: Dry, close fitting; SKIN: Thick, without folds."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Dry, close-fitting lips and fold-free skin prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "verified",
          locator: "KÄYTTÄYTYMINEN/LUONNE (FCI 305): Balanced and steady; energetic with keen scenting ability and strong hunting drive especially for big game; very independent at work; friendly, pleasant, and trusting toward humans."
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Stable, energetic, lively, great hunting passion with mental strength and confidence suited to bear hunting."
        },
        {
          id: "scc-laika-de-siberie-orientale-profile",
          role: "verified",
          locator: "Comportement: Vocal ('laïka' meaning barker), attentive, requires firm consistent guidance."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Independent, alert, intelligent, courageous, loyal, work-focused"
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "cited",
          locator: "Brave, energetic, demanding with intense hunting instinct and high independence"
        },
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "cited",
          locator: "Friendly and trusting with people, independent at work"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented big-game hunting drive, functional barking, high autonomy, and balanced people-friendliness."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "cited",
          locator: "Easy-care double coat bathed as needed and brushed when shedding; high physical and mental stimulation needs"
        }
      ],
      verifiedOn: null,
      note:
        "General Nordic hunting-spitz care combining extensive daily woodland activity with low-maintenance double-coat upkeep."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Om du funderar på östsibirisk lajka: Needs a great deal of physical and mental stimulation; pronounced hunting dog whose owner should have access to hunting grounds."
        },
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "UTILIZATION: Multipurpose hunting dog, sledge- and draught dog."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) reflecting the stamina of a big-game taiga hunting and sled breed."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Allmänt: Den lämpar sig inte som enbart sällskapshund (not suitable solely as a companion dog); requires access to hunting grounds."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "cited",
          locator: "Rural hunting lifestyle with outdoor space"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural home with a large, escape-proof fenced yard and forest access suits this working breed."
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "Eastern Siberian taiga origin and dense double coat (coarse outer hair with plush soft undercoat)."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General behavioral guidance for high-drive, vocal Nordic hunting spitzes."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles for heavily muscled, high-stamina working hunting and sled dogs."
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
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Hälsa: Considered healthy overall, though hip dysplasia (HD) can occur."
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "PLOS Genetics 2018 (PMC5945203): Beagle-type ADAMTS10 Primary Open-Angle Glaucoma (POAG) variant detected in 15.2% (5/33) of tested East-Siberian Laikas."
        },
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "verified",
          locator: "Breeding health programme and genetic-diversity guidelines covering hip radiographs, specialist eye exams, and POAG DNA testing."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes SKK, Finnish Laika Club JTO health protocols, and peer-reviewed genetic screening data without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Hälsa: Hip dysplasia (HD) can occur in the breed."
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "ADAMTS10 Primary Open-Angle Glaucoma (POAG) variant detected in 15.2% (5/33) of tested East-Siberian Laikas."
        },
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "verified",
          locator: "Monitors hips, eyes, and POAG in Finnish breeding stock."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly distinguishes peer-reviewed genetic-cohort findings (ADAMTS10 POAG) and kennel-club-monitored hip dysplasia from general big-game fieldwork precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "cited",
          locator: "Pre-breeding hip, eye, and POAG DNA screening protocols"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to East Siberian Laikas."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "verified",
          locator: "Nordic screening priorities: radiographic hip dysplasia evaluation, specialist eye examination, and POAG DNA test."
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "Supports DNA screening for the ADAMTS10 Primary Open-Angle Glaucoma (POAG) variant in East-Siberian Laikas."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes Nordic breed-club screening priorities and peer-reviewed POAG DNA findings without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "cited",
          locator: "Jaw/Teeth: White, strong; scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "cited",
          locator: "Ears: Pricked, triangular in form."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "cited",
          locator: "SKIN: Thick, without folds; COAT: Coarse straight outer coat with dense soft undercoat."
        }
      ],
      verifiedOn: null,
      note: "General skin and woodland-tick inspection guidance after hunting outings."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "cited",
          locator: "Not suitable solely as a companion dog; requires hunting grounds, high physical/mental stimulation, and confident owner"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting intense big-game hunting drive, autonomy, ringing voice, and heavy outdoor exercise needs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Largest and strongest laika breed, regional diversity from hunting selection, 1978 Swedish import"
        },
        {
          id: "suomen-laikajarjesto-isl-jto-2026-2030",
          role: "verified",
          locator: "1979 first Finnish registrations"
        },
        {
          id: "pmc-ding-2011-canine-ychromosome-east-asia",
          role: "verified",
          locator: "Heredity 2011 (PMC3330686): East Siberian Laika shares Y-chromosome haplogroup HG9 with African Basenji dogs"
        },
        {
          id: "pmc-anderson-2020-ancient-mc1r-r301c",
          role: "verified",
          locator: "PLOS Genetics 2020 (PMC7643265): Presence of ancient MC1R R301C ('eA') allele in old Nordic spitzes including East-Siberian Laika"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified linguistic, historical, and peer-reviewed molecular-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-east-siberian-laika-official-standard",
          role: "verified",
          locator: "Origin (Eastern Siberia, Russia), height (57-64 cm males / 53-60 cm females)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Weight (18-23 kg males, 16-20 kg females) and lifespan (12-15 years)"
        },
        {
          id: "kennelliitto-itasiperianlaika-standard",
          role: "verified",
          locator: "Friendly, trusting people temperament and autonomous hunting drive"
        },
        {
          id: "skk-ostsibirisk-lajka-breed-profile",
          role: "verified",
          locator: "Unsuitability solely as an apartment or casual family pet, easy-care double coat, hip dysplasia"
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "ADAMTS10 Primary Open-Angle Glaucoma (POAG) 15.2% (5/33) variant detection"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 305, Suomen Kennelliitto, SKK, The Dog API, and peer-reviewed genetic screening data without naming registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
