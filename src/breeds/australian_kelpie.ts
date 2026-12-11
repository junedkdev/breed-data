import type { Breed } from "../schema/breed.types";

export const australian_kelpie: Breed = {
  slug: "australian-kelpie",
  name: "Australian Kelpie",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Kelpie",
    "Barb",
    "Kelpie Australien",
    "Australiankelpie",
    "Australian Sheepdog"
  ],

  group:
    "Sheepdogs and Cattledogs (except Swiss Cattledogs) — Sheepdogs (also grouped as Working Dogs and Herding Dogs)",

  origin: {
    country: "Australia",
    region: "Victoria and New South Wales"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/AustralianKelpieRed.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:AustralianKelpieRed.jpg",
      title: "AustralianKelpieRed.jpg",
      description:
        "A red adult Australian Kelpie standing outdoors, displaying its lean athletic body, flat weather-shedding short double coat, upright pointed ears, and keen expression.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2021-07-03",
      uploadedOn: "2021-07-05",
      width: 1222,
      height: 1038,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:AustralianKelpieRed.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Kelpie_portrait.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Kelpie_portrait.jpg",
      title: "Australian Kelpie portrait.jpg",
      description:
        "An outdoor head portrait of an Australian Kelpie named Diesel, showing wide-set pointed erect ears, bright almond-shaped brown eyes, a cleanly sculpted muzzle, and tight lips.",
      creator: "davepaku",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-05-13",
      uploadedOn: "2007-05-16",
      width: 2592,
      height: 3872,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by davepaku, Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Australian_Kelpie_portrait.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "An agile, hard-muscled medium-sized Australian sheepdog built for tireless all-day herding, sharp high-speed turns, independent stock sense, and eager loyalty to an active partner.",

    description:
      "The Australian Kelpie is a supple, athletic medium-sized herding dog shaped for long hours of demanding work across open sun-drenched paddocks and packed stockyards. Slightly longer in body than tall at a 10:9 proportion, it pairs firm muscle and clean bone with a deep chest and zero heaviness, giving it the balance to turn sharply at speed and bound cleanly over crowded sheep. Its finely chiselled, fox-like head features a gently rounded skull that is broad between the ears, a clear stop, tight lips, a scissor bite, attentive almond-shaped brown eyes, and wide-set pointed erect ears angled outward. A flat, close-lying double coat—about 2 to 3 cm long over the body with a thicker neck ruff, light breeching behind the thighs, and a low-set brushed tail reaching the hock—sheds rain and dust easily and appears in black, black and tan, red, red and tan, fawn, chocolate, or smoke blue. Mild-natured, quick-witted, and deeply attached to its handler, the Kelpie relaxes comfortably at home once thoroughly worked, but becomes restless or stressed if kept idle.",

    history:
      "During the nineteenth century, expanding sheep stations across New South Wales and Victoria covered vast stretches of arid rangeland where graziers needed heat-hardy dogs able to manage huge flocks with little direction. Pastoralists bred selectively from black-and-tan working collies brought from Scotland, valuing stamina, initiative, and grit above all else. Around 1872, stockman Jack Gleeson obtained a black-and-tan female puppy from George Robertson's Warrock Station near Casterton in Victoria and named her Kelpie after the water spirit of Scottish folklore. Bred to Caesar, a son of imported Scottish collies Brutus and Jennie, she produced a standout daughter called King's Kelpie, whose celebrated performance at the Forbes sheepdog competition in New South Wales during the 1870s sparked nationwide demand for her line. Another noted early black descendant named Barb gave rise to the nickname 'Barb' for solid black Kelpies. Written breed guidelines first appeared in 1902, and international recognition followed in September 1973. Over time, dedicated farm-working strains and companion/sporting lines developed alongside each other, while the breed earned a strong reputation abroad—especially in the Nordic countries—in herding, agility, obedience, tracking, and search-and-rescue.",

    originalPurpose:
      "Mustering, droving, and managing large sheep flocks independently across open Australian rangelands and tightly packed stockyards.",

    currentRoles: [
      "Working sheep, cattle, and goat herding dog on farms and stations",
      "High-level dog-sports competitor in agility, obedience, rally, flyball, disc, and herding events",
      "Tracking, patrol, and search-and-rescue working dog",
      "Loyal partner for highly active rural or sport-focused households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 46,
        max: 51
      },
      female: {
        min: 43,
        max: 48
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 35,
        max: 50
      },
      female: {
        min: 35,
        max: 50
      }
    },

    lifespanYears: {
      min: 10,
      max: 13
    },

    coatType:
      "Short, weather-shedding double coat made up of a dense, short undercoat beneath a straight, hard, flat-lying outer coat averaging 2 to 3 cm over the body. Hair lies shorter on the head, inside the ears, and along the front of the legs and feet, while growing fuller around the neck as a ruff, behind the thighs as light breeching, and along the tail in a full brush.",

    coatLength: "Short",

    coatColors: [
      "Black",
      "Black and tan",
      "Red",
      "Red and tan",
      "Fawn",
      "Chocolate",
      "Smoke blue"
    ],

    sheddingLevel:
      "Moderate; the short dense double coat sheds lightly year-round with heavier seasonal undercoat shedding.",

    droolingLevel:
      "Low; tight, dry lips and a clean neck free of loose skin prevent drooling.",

    distinctiveFeatures: [
      "Supple, hard-muscled medium build free of heaviness or fragility, with a 10:9 body-length-to-height ratio",
      "Height at the withers of 46 to 51 cm for males and 43 to 48 cm for females",
      "Adult weight typically between 35 and 50 lb",
      "Cleanly sculpted, fox-like head with a slightly rounded skull wide between the ears, straight forehead, clear stop, and muzzle slightly shorter than the skull",
      "Nose colour matching the coat, tight clean lips, and strong evenly spaced teeth closing in a scissor bite",
      "Medium almond-shaped brown eyes harmonizing with the coat (lighter eyes allowed in blue dogs) that soften the fox-like expression",
      "Medium-sized, fine-textured erect ears set wide apart, angled outward with a slight outer curve, tapering to fine points and well lined with hair inside",
      "Moderately long, gently arched neck carrying a clear ruff, level back, deep rather than wide chest with well-sprung ribs, muscular loins, and long sloping croup",
      "Well-angled shoulders meeting the upper arm at a right angle, straight clean-boned legs, slightly sloping pasterns built for sudden turns, and round compact feet with deep pads, arched toes, and strong short nails",
      "Low-set brushed tail reaching roughly to the hock, hanging in a soft curve at rest and never rising past a vertical line through its base in motion",
      "Effortless, single-tracking trot at speed that comes to a square halt at rest, paired with a flat 2 to 3 cm rain-shedding double coat"
    ]
  },

  temperament: {
    traits: [
      "Keenly alert, bright, eager, and mild-natured with a willing working attitude",
      "Remarkable stamina outdoors paired with the ability to settle calmly indoors once daily physical and mental needs are met",
      "Deeply loyal and tuned in to its handler while retaining independent judgment to read livestock and anticipate tasks",
      "Friendly and good-natured toward people, with human aggression or biting considered out of character",
      "Driven by strong herding instincts that may trigger circling or heel-nipping around running children, cyclists, or other pets unless guided",
      "Prone to restlessness or stress if under-exercised, mismanaged, or kept solely as an inactive pet",
      "Uses its voice mainly to alert or while working stock in yards"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 4,
      protectiveness: 3,
      independence: 4,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an extraordinarily durable herding dog that needs vigorous daily physical activity combined with structured mental work or canine sports.",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Livestock herding and structured herding exercises",
        "Brisk daily runs, trail hikes, or jogging paired with obedience work",
        "Fast-paced dog sports such as agility, obedience, rally, flyball, disc, tracking, and search-and-rescue",
        "Scent games, trick training, and deliberate calm-relaxation practice"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Easy-care rain-shedding short double coat; brush or comb once a week with a rubber mitt or firm brush to lift loose hair, stepping up briefly during seasonal shedding.",

      bathing:
        "Bathe only when genuinely dirty or smelly after outdoor work, using a gentle dog shampoo.",

      notes: [
        "Check the wide-set, hair-lined upright ears each week for dust, wax, or grass seeds.",
        "Examine the deep-padded feet and tight toes after trail runs or paddock work for thorns, cuts, or ticks.",
        "Trim the strong short nails regularly if outdoor surfaces do not keep them worn down.",
        "Brush teeth several times a week with veterinary enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; brilliantly sharp and eager to learn, so it thrives with an engaged handler who stays consistent—because it picks up bad habits just as quickly as good ones.",

      tips: [
        "Keep training upbeat, fast-paced, and reward-based, channelling its sharp mind into sports like agility, obedience, rally, or scent work.",
        "Teach a reliable 'settle' cue and calm relaxation habits early in puppyhood so high drive does not turn into chronic stress.",
        "Keep walks age-appropriate for growing puppies even though lean, agile Kelpie pups look ready for adult workloads.",
        "Redirect natural herding impulses around running children, bikes, or other animals into structured games and a solid recall."
      ],

      socialization:
        "Early, calm, structured exposure to varied environments, friendly people, well-mannered dogs, children, and quiet settling drills builds a steady, adaptable adult partner."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, sunny climates—shaped for full working days across hot Australian pastures, though shade, rest breaks, and cool water remain essential in peak heat",
        "Temperate four-season climates with active daily outdoor access",
        "Cool, wet climates are managed well during active work thanks to its rain-shedding double coat, with warm indoor shelter needed during freezing rest periods"
      ],

      aloneTimeTolerance:
        "Low to moderate; prefers active partnership over long stretches shut indoors alone and can grow restless or stressed without daily engagement."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for medium-sized, high-energy working and herding breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until around six months of age to support steady, lean bone and muscle growth.",
      adult:
        "Two measured meals per day to fuel high energy output and support comfortable digestion.",
      senior:
        "Two portion-controlled meals daily adjusted for lower activity levels and joint and heart health."
    },

    guidelines:
      "Weigh or measure every meal to keep the Kelpie in lean, hard-muscled working condition without stressing its joints. Hard-working farm dogs and active sport competitors need more calories and protein than moderately active companions. Split adult rations into two daily meals, factor training treats into the daily total, and keep fresh water available at all times.",

    considerations: [
      "Subtract training rewards from daily meal portions during heavy obedience or agility work to avoid gradual weight gain.",
      "Keep growing puppies trim on a balanced medium-breed growth diet to support healthy hip and elbow development.",
      "Puppies affected by intestinal lipid malabsorption (ILM) need a veterinary-formulated low-fat, highly digestible diet (and sometimes pancreatic enzyme support) with essential fatty acid monitoring, as fat intolerance typically continues into adulthood.",
      "Switch diets gradually over five to seven days to prevent stomach upset."
    ],

    note:
      "Daily calorie needs vary widely between full-time station dogs and active sport companions. Work with a veterinarian to set the right feeding plan."
  },

  health: {
    overview:
      "The Australian Kelpie is broadly viewed as a tough, generally healthy medium-sized herding breed with a typical lifespan of 10 to 13 years (and working strains often reaching 12 to 15 years). Because of its intense active lifestyle, physical injuries and trauma are among the most frequent reasons for veterinary visits. Peer-reviewed genetics studies and breed-health tracking highlight three main hereditary priorities for breeding dogs: autosomal-recessive cerebellar abiotrophy (CA, mapped in 2022 to two major risk loci on chromosomes 20 and 9, including a candidate VMP1 variant), autosomal-recessive intestinal lipid malabsorption (ILM, caused by a deletion removing the ACSL5 gene on chromosome 28, with a breed-validated DNA test), and Collie Eye Anomaly (CEA / NHEJ1 deletion confirmed in a European breeding line). Health programmes also monitor hip dysplasia (relatively low incidence, averaging around 12% in screened Swedish cohorts and mostly mild), isolated elbow dysplasia and patellar luxation, and adult mitral valve heart disease.",

    commonConditions: [
      "Cerebellar abiotrophy (CA) — an incurable, progressive autosomal-recessive neurological disorder involving cerebellar neuron loss, tremors, and severe loss of balance; a 2022 genomic study mapped two major risk loci in Working Kelpies (an early-onset locus on CFA20 showing signs within days to weeks of birth, and a later-onset locus on CFA9 linked to a candidate VMP1 p.P160Q variant), with DNA risk/marker testing used to guide breeding decisions",
      "Intestinal lipid malabsorption (ILM) — an autosomal-recessive metabolic disorder caused by a 103.3 kb deletion on CFA28 that removes the ACSL5 gene and impairs intestinal absorption of long-chain fatty acids; affected puppies show stunted growth, greasy fatty stools, abdominal bloating, and a rough wiry coat before six weeks of age, often improving after six months but remaining sensitive to high-fat diets, and preventable through a breed-validated DNA test",
      "Collie Eye Anomaly (CEA, NHEJ1 deletion) — a congenital eye development defect (choroidal hypoplasia) confirmed via DNA testing for the 7.8 kb NHEJ1 deletion in a Polish Australian Kelpie breeding line, supporting puppy eye exams and DNA screening in international lines",
      "Hip dysplasia, elbow dysplasia, and patellar luxation — developmental joint issues seen at relatively low rates (screened Swedish cohorts averaged roughly 12% hip dysplasia, mostly mild, alongside isolated cases of elbow dysplasia and patellar luxation), tracked via pre-breeding radiographs",
      "Acquired adult heart disease (mitral valve insufficiency / endocardiosis) — insurance tracking notes slightly above-average heart-disease diagnoses in the breed (though lower cardiac mortality than average), making routine heart auscultation in adult and senior check-ups worthwhile",
      "Fieldwork trauma and heat strain — cuts, paw-pad wear, sprains, thorn injuries, and overheating during intense herding or fast-paced dog sports, with trauma ranking as a leading reason for veterinary visits"
    ],

    preventiveCare: [
      "Request documented health clearances for both parents, including official hip (and ideally elbow) radiographs, specialist veterinary eye exams, cardiac screening where applicable, and breed-validated DNA tests for cerebellar abiotrophy (CA), intestinal lipid malabsorption (ILM), and Collie Eye Anomaly (CEA).",
      "Focus on genetic tests validated specifically in Kelpies rather than relying on unvalidated broad multi-breed panels.",
      "Maintain a lean body weight, condition gradually for high-impact sports, and avoid over-exercising young puppies while bones and joints are still developing.",
      "Keep up with annual veterinary wellness checks (including heart auscultation in adult and senior years), vaccinations, and year-round parasite control."
    ],

    recommendedScreenings: [
      "Official hip dysplasia radiographs (and optional elbow dysplasia radiographs) before breeding",
      "Eye examination by a veterinary ophthalmologist",
      "Pre-breeding cardiac ultrasound or veterinary heart check",
      "DNA test for intestinal lipid malabsorption (ILM / ACSL5 deletion)",
      "DNA risk/marker test for cerebellar abiotrophy (CA)",
      "DNA test for Collie Eye Anomaly (CEA / NHEJ1 deletion), especially in European or imported breeding lines"
    ],

    dentalCare:
      "Brush teeth several times each week with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain healthy gums and a strong scissor bite.",

    earCare:
      "Check the wide-set, hair-lined erect ears weekly for wax buildup, dust, grass seeds, or irritation, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Run your hands through the short flat double coat after pasture or trail outings to spot ticks, thorns, burrs, or minor scrapes right away."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Sheep, cattle, and goat farmers seeking a tough, independent, heat-hardy herding dog for open paddocks and stockyards",
      "Dedicated runners, hikers, and dog-sport handlers active in agility, obedience, rally, flyball, disc, tracking, or search-and-rescue",
      "Highly active families with secure outdoor space and older, dog-savvy children who enjoy daily training and exercise",
      "Owners who want a low-grooming, weather-shedding short double coat paired with a fiercely loyal, quick-learning partner"
    ],

    notIdealFor: [
      "Apartment households or low-activity homes looking for an easygoing casual pet—the breed needs room and real daily work",
      "First-time or hands-off owners unprepared to teach calm relaxation habits and channel intense herding drive",
      "Homes where the dog would spend long days shut indoors alone without physical and mental outlets",
      "Families with unsupervised young children or free-roaming small pets that may trigger strong herding and chasing instincts"
    ]
  },

  funFacts: [
    "Kelpies are famous for 'backing' in crowded stockyards—leaping straight onto the backs of tightly packed sheep and running across the flock to clear bottlenecks from the far side.",
    "The breed was named after Kelpie, a black-and-tan female puppy obtained around 1872 in Victoria and called after the water spirit of Scottish folklore; her daughter, King's Kelpie, propelled the line to fame at the Forbes sheepdog competition in New South Wales.",
    "Solid black Kelpies were widely nicknamed 'Barbs' after a renowned early black male named in honour of The Barb, a champion black racehorse that won Australia's 1866 Melbourne Cup.",
    "Although an old rural myth claimed Kelpies owed their upright ears and tawny-red coats to Australian Dingo ancestry, a 2019 University of Sydney genomic study of coat and ear genes found no shared dingo genetic basis for those traits.",
    "A well-known Australian pastoral saying captures the breed's value on sheep stations: one skilled Kelpie working a mob of sheep can do the work of two riders on horseback."
  ],

  faq: [
    {
      question: "What is an Australian Kelpie?",
      answer:
        "The Australian Kelpie is a lean, tireless medium-sized herding dog developed in nineteenth-century Australia from imported Scottish working collies to muster and control large sheep flocks across open plains and stockyards."
    },
    {
      question: "How tall and heavy is an Australian Kelpie?",
      answer:
        "Adult males measure 46 to 51 cm at the withers and adult females measure 43 to 48 cm, with adults typically weighing 35 to 50 lb."
    },
    {
      question: "How long does an Australian Kelpie live?",
      answer:
        "With sound nutrition, vigorous daily exercise, and regular veterinary care, the Australian Kelpie typically lives 10 to 13 years."
    },
    {
      question: "Can an Australian Kelpie live in an apartment or purely as a relaxed pet?",
      answer:
        "No. Even though a thoroughly worked Kelpie settles calmly indoors, its huge stamina and drive for daily physical and mental jobs make it poorly suited to apartments or low-activity companion homes."
    },
    {
      question: "Are Australian Kelpies good with families?",
      answer:
        "They make devoted, mild-tempered, affectionate companions for very active families who enjoy training and outdoor sports. Supervision is needed around young children and other pets because strong herding instincts can lead to circling or heel-nipping."
    },
    {
      question: "How much grooming and shedding does an Australian Kelpie have?",
      answer:
        "Coat care is simple: a weekly brushing removes loose hair from the short, flat, rain-shedding double coat (which sheds moderately), alongside occasional baths, nail trims, and weekly ear checks."
    },
    {
      question: "Are Australian Kelpies easy to train?",
      answer:
        "Yes—they are remarkably sharp, responsive, and eager for structured jobs in agility, obedience, rally, tracking, or herding. Because they learn rapidly and can grow stressed if mismanaged, consistent positive training and early calm-settling habits are key."
    },
    {
      question: "What are the main health concerns in Australian Kelpies?",
      answer:
        "Overall it is a hardy breed, with fieldwork injuries being a frequent reason for vet visits. Documented hereditary priorities include cerebellar abiotrophy (CA), intestinal lipid malabsorption (ILM), Collie Eye Anomaly (CEA) in certain European lines, mild hip dysplasia, isolated elbow or patella issues, and adult mitral valve heart monitoring."
    }
  ],

  references: [
    "fci-australian-kelpie-official-standard",
    "fci-australian-kelpie-nomenclature",
    "fci-australian-kelpie-extended-standard",
    "dogs-australia-australian-kelpie-standard",
    "akc-australian-kelpie-breed-profile",
    "skk-australian-kelpie-profile",
    "svekk-australian-kelpie-health",
    "scc-kelpie-australien-profile",
    "pmc-wade-2022-kelpie-cerebellar-abiotrophy",
    "pmc-obrien-2020-kelpie-acsl5-ilm",
    "pmc-kucharczyk-2019-kelpie-cea-nhej1",
    "pmc-chew-2019-kelpie-morphology-dingo",
    "pmc-kelpie-herding-personality-2022",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-australian-kelpie-red-canarian",
    "wikimedia-australian-kelpie-portrait-davepaku"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon record: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Standard domestic dog taxonomic classification verified via NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-nomenclature",
          role: "verified",
          locator: "Official multilingual names: AUSTRALIAN KELPIE (EN), KELPIE AUSTRALIEN (FR)"
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "Documents short name 'Kelpie' and historical name 'Barb' for black Kelpies"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Kelpie, Australian Sheepdog"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Nomenclature No. 293, FCI Extended Standard No. 293, and The Dog API; Australiankelpie is the Nordic compound spelling."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-nomenclature",
          role: "verified",
          locator: "Group 1 Sheepdogs and Cattledogs (except Swiss Cattledogs); Section 1 Sheepdogs; With working trial"
        },
        {
          id: "dogs-australia-australian-kelpie-standard",
          role: "verified",
          locator: "Dogs Australia Group 5 (Working Dogs)"
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "AKC Foundation Stock Service (Herding Group)"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Herding"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group label omits registry names, section numbers, and working-trial phrasing per Rule 5. Note: FCI Standard No. 293 classifies the breed with working trial."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "dogs-australia-australian-kelpie-standard",
          role: "verified",
          locator: "Country of Origin: Australia"
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "HISTORY OF THE BREED: Warrock Station and Murray Dunrobin Station in Victoria; Forbes, Albury, and Burrangong Station in New South Wales"
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "History: Opening of vast sheep lands in New South Wales and Victoria"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Australia"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (Australia) and founding states (Victoria and New South Wales) verified from Dogs Australia, FCI Extended Standard, and AKC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, HEAD, COAT, COLOUR, TAIL, MOVEMENT"
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "HISTORY OF THE BREED: George Robertson of Warrock Station, Jack Gleeson's Kelpie, Brutus & Jennie, Caesar, King's Kelpie, Forbes trial, Barb, John Quinn, King & McLeod"
        },
        {
          id: "fci-australian-kelpie-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1973-09-03"
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Historik (1902 first standard), modern roles in herding, working sports, agility, obedience, guarding, and rescue"
        },
        {
          id: "scc-kelpie-australien-profile",
          role: "verified",
          locator: "Divergence of Working Kelpie and Show Kelpie lines and backing across sheep's backs"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (Note: The Dog API's claim of Dingo crosses is superseded by official breed history and PMC6563003)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 293, FCI Extended Standard, FCI Nomenclature, SKK, and SCC; The Dog API's dingo-cross claim is not adopted because genomic analysis (PMC6563003) does not support dingo co-ancestry for Kelpie morphology."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "verified",
          locator: "HEAD, EYES, EARS, NECK, BODY, TAIL, LIMBS, MOVEMENT, COAT (double coat, 2-3 cm body hair), COLOUR (black, black and tan, red, red and tan, fawn, chocolate, smoke blue)"
        },
        {
          id: "dogs-australia-australian-kelpie-standard",
          role: "verified",
          locator: "Body length-to-withers-height proportion of 10:9; chest deep rather than wide"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Proportions (10:9), fox-like head, right-angle forequarters, low-set non-curling tail, 2 to 3 cm rain-resisting double coat, and seven accepted colours follow FCI Standard No. 293 and Dogs Australia Standard. The Dog API's generic 17-colour species list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "SIZE: Height: Dogs 46-51 cms at withers. Bitches 43-48 cms at withers."
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Storlek och utseende: Mankhöjden hos australian kelpie är för hanar 46–51 cm och för tikar 43–48 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 43-51 cm, females 41-48 cm"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Kept verbatim in published centimetres (46–51 cm males, 43–48 cm females) from FCI Standard No. 293 / Dogs Australia and SKK. The Dog API lists slightly lower minimums (43–51 cm males, 41–48 cm females) and AKC lists 17–20 inches overall; official standard values take precedence."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Weight: 35-50 lbs."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 14-21 kg, females 12-18 kg"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 293, Dogs Australia Standard, and SCC omit numerical weight limits; stored verbatim in published pounds (35–50 lb) from the AKC breed profile. The Dog API separately lists sexed metric weights of 14–21 kg for males and 12–18 kg for females."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-13 years."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 12-16 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Kept from AKC Australian Kelpie breed profile (10–13 years); AKC separately lists 12–15 years on its Working Kelpie profile and The Dog API lists 12–16 years."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Shedding: Moderate; weekly brushing or combing removes dead hairs."
        },
        {
          id: "fci-australian-kelpie-official-standard",
          role: "verified",
          locator: "COAT: Double coat with short dense undercoat and close, flat, rain-resisting outer coat (2-3 cm)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "verified",
          locator: "Lips: Tight and clean, free from looseness; NECK: Free from throatiness."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight, clean lips and throatiness-free neck prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "dogs-australia-australian-kelpie-standard",
          role: "verified",
          locator: "Characteristics: Extremely alert, eager and highly intelligent, with a mild, tractable disposition and an almost inexhaustible energy, with marked loyalty and devotion to duty."
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "Biting is a serious fault and foreign to the breed."
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Independent yet responsive to handler, benevolent toward people, strong willingness to cooperate; tends to become stressed if mismanaged."
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Strong herding instinct (may try to herd other dogs, pets, or children), indoor 'off switch' after heavy exercise, barks mainly to alert."
        },
        {
          id: "pmc-kelpie-herding-personality-2022",
          role: "verified",
          locator: "PLOS ONE 2022 (PMC9041829): Study of 228 working Kelpies highlighting calmness, intelligence, patience, persistence, and stamina as core working traits."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Intelligent, energetic, loyal, work-focused, alert"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "cited",
          locator: "High energy, Trainability (4/5), Only To Alert barking, supervision advised with young children and other dogs"
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "cited",
          locator: "Benevolent toward people, highly trainable, independent initiative, almost inexhaustible energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented extreme working stamina, high trainability, independent herding drive, and friendly handler devotion."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "cited",
          locator: "Weekly brushing, occasional bath, daily jog/long workout plus mental obedience training, agility/rally"
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "cited",
          locator: "Easy-care coat, teach puppy to relax in stressful settings, age-appropriate puppy walk lengths"
        }
      ],
      verifiedOn: null,
      note:
        "General working-herder care combining very high daily physical and mental work with low-maintenance double-coat brushing and off-switch training."
    },

    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "dogs-australia-australian-kelpie-standard",
          role: "verified",
          locator: "Characteristics: Almost inexhaustible energy; capability of untiring work."
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Exercise: Needs a lot of exercise—a daily jog or long workout combined with mental obedience lessons."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 120 minutes) matching a high-drive working sheepdog."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Exercise: Kelpies are not suited to apartment living as they need space for their limitless energy."
        },
        {
          id: "scc-kelpie-australien-profile",
          role: "cited",
          locator: "Notes it dislikes spending entire days shut inside an apartment without active outings."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Requires space and daily physical/mental outlets suited to a home with a yard."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "verified",
          locator: "Rain-resisting flat double coat (2-3 cm) with short dense undercoat."
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "Bred to drive and herd large flocks of sheep under hard Australian conditions."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-kelpie-australien-profile",
          role: "verified",
          locator: "Vivre en ville: Prefers company over solitude and dislikes staying shut alone all day."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-kelpie-australien-profile",
          role: "cited",
          locator: "Alimentation & Santé: Balanced commercial or home-prepared diet fed in two daily meals with continuous water."
        },
        {
          id: "pmc-obrien-2020-kelpie-acsl5-ilm",
          role: "cited",
          locator: "Documents intestinal lipid malabsorption (ACSL5 deletion) causing long-chain fatty acid malabsorption and lifelong high-fat diet intolerance."
        }
      ],
      verifiedOn: null,
      note:
        "General working-breed veterinary nutrition guidance emphasizing lean athletic condition and divided adult meals."
    },

    "nutrition.feedingFrequency": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-kelpie-australien-profile",
          role: "verified",
          locator: "Alimentation & Santé: Better to divide adult food into two daily meals."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Twice-daily adult feeding verified from SCC; puppy and senior schedules follow general life-stage guidance."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Hälsa: Considered relatively healthy overall; low proportion of HD (mostly mild), isolated ED and patellar luxation."
        },
        {
          id: "svekk-australian-kelpie-health",
          role: "verified",
          locator: "Documents trauma as leading cause of vet visits (Agria Breed Profile), CA and ILM autosomal-recessive DNA testing, HD screening, and cardiac monitoring."
        },
        {
          id: "pmc-wade-2022-kelpie-cerebellar-abiotrophy",
          role: "verified",
          locator: "Genes 2022 (PMC9602046, PMID 36292596): Maps Cerebellar Abiotrophy in Working Kelpies to two major risk loci on CFA20 (early onset) and CFA9 (later onset, VMP1 p.P160Q)."
        },
        {
          id: "pmc-obrien-2020-kelpie-acsl5-ilm",
          role: "verified",
          locator: "Sci Rep 2020 (PMC7589484, PMID 33106515): Identifies 103.3 kb CFA28 deletion omitting ACSL5 as the autosomal-recessive cause of Intestinal Lipid Malabsorption (ILM) in Australian Kelpies."
        },
        {
          id: "pmc-kucharczyk-2019-kelpie-cea-nhej1",
          role: "verified",
          locator: "BMC Vet Res 2019 (PMC6829813, PMID 31684941): Confirms NHEJ1 7.8-kb deletion Collie Eye Anomaly (choroidal hypoplasia) in a Polish Australian Kelpie line."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes SKK, Svenska Kelpieklubben, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-wade-2022-kelpie-cerebellar-abiotrophy",
          role: "verified",
          locator: "Cerebellar Abiotrophy (CA) — CFA20 early-onset locus and CFA9 later-onset locus (VMP1 p.P160Q)"
        },
        {
          id: "pmc-obrien-2020-kelpie-acsl5-ilm",
          role: "verified",
          locator: "Intestinal Lipid Malabsorption (ILM) — 103.3 kb CFA28 deletion omitting ACSL5 causing juvenile stunted growth, steatorrhoea, abdominal distension, and wiry coat"
        },
        {
          id: "svekk-australian-kelpie-health",
          role: "verified",
          locator: "Trauma as top cause of vet visits (Agria), CA and ILM DNA screening, HD (~12% screened average), and adult mitral valve heart monitoring"
        },
        {
          id: "pmc-kucharczyk-2019-kelpie-cea-nhej1",
          role: "verified",
          locator: "Collie Eye Anomaly (CEA / NHEJ1 7.8-kb deletion) confirmed in Polish Australian Kelpies"
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Low-rate mild HD and isolated ED and patellar luxation cases"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Distinguishes peer-reviewed neurological, metabolic, and ocular conditions (CA, ILM via ACSL5 deletion, CEA) from screened orthopaedic rates, cardiac monitoring, and fieldwork trauma."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "svekk-australian-kelpie-health",
          role: "cited",
          locator: "Breed-validated DNA testing (ILM, CA, CEA), hip radiographs, and cardiac checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Australian Kelpies."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "svekk-australian-kelpie-health",
          role: "verified",
          locator: "Breed-club breeding health recommendations: hip radiographs, optional elbow radiographs, cardiac ultrasound, and DNA testing for CA and ILM."
        },
        {
          id: "pmc-obrien-2020-kelpie-acsl5-ilm",
          role: "verified",
          locator: "PCR-based diagnostic DNA test confirming autosomal-recessive ACSL5 deletion for ILM."
        },
        {
          id: "pmc-kucharczyk-2019-kelpie-cea-nhej1",
          role: "verified",
          locator: "Supports NHEJ1 DNA testing alongside ophthalmoscopy in adult Kelpies due to 'go normal' masking."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes Svenska Kelpieklubben and peer-reviewed diagnostic screening priorities without naming clubs or registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "cited",
          locator: "Jaws/Teeth: Sound, strong, evenly spaced teeth in a scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Routine home and veterinary dental care guidance."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "cited",
          locator: "Ears: Pricked, fine-pointed, wide-set, inside well furnished with hair."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-australian-kelpie-official-standard",
          role: "cited",
          locator: "Short, dense, flat, rain-resisting double coat (2-3 cm)."
        }
      ],
      verifiedOn: null,
      note: "General skin and tick inspection guidance after pasture or trail work."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-australian-kelpie-profile",
          role: "cited",
          locator: "Not suited solely as a companion dog; wants an active training-oriented family; prone to stress if mismanaged"
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "cited",
          locator: "Not suited to apartment living; needs daily intense exercise and mental work; supervision advised with young children and other dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing trainability, loyalty, and low-maintenance coat against extreme daily exercise and mental-stimulation demands."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-kelpie-australien-profile",
          role: "verified",
          locator: "Walking across sheep's backs ('backing') and classic saying that one Kelpie equals two riders on horseback"
        },
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "Gleeson's Kelpie, King's Kelpie at the Forbes sheepdog trial, and 'Barb' named after the Melbourne Cup winning horse"
        },
        {
          id: "pmc-chew-2019-kelpie-morphology-dingo",
          role: "verified",
          locator: "Genes 2019 (PMC6563003, PMID 31058880): Genomic characterization of external morphology traits (ears and coat colour) in Kelpies does not support common ancestry with the Australian Dingo"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified working-behaviour, historical, and peer-reviewed genomic facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-australian-kelpie-extended-standard",
          role: "verified",
          locator: "Origin (Australia, Scottish collie roots), height (46-51 cm males / 43-48 cm females), coat (2-3 cm)"
        },
        {
          id: "akc-australian-kelpie-breed-profile",
          role: "verified",
          locator: "Weight (35-50 lb), lifespan (10-13 years), apartment unsuitability, indoor off switch, weekly brushing, herding impulses around children/pets"
        },
        {
          id: "skk-australian-kelpie-profile",
          role: "verified",
          locator: "Trainability, stress sensitivity if mismanaged, mild HD / isolated ED and patella"
        },
        {
          id: "svekk-australian-kelpie-health",
          role: "verified",
          locator: "Trauma, CA, ILM, and adult mitral valve heart monitoring"
        },
        {
          id: "pmc-obrien-2020-kelpie-acsl5-ilm",
          role: "verified",
          locator: "Intestinal lipid malabsorption (ACSL5 deletion)"
        },
        {
          id: "pmc-kucharczyk-2019-kelpie-cea-nhej1",
          role: "verified",
          locator: "CEA (NHEJ1) in European lines"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 293, Dogs Australia, AKC, SKK, Svenska Kelpieklubben, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
