import type { Breed } from "../schema/breed.types";

export const australian_shepherd: Breed = {
  slug: "australian-shepherd",
  name: "Australian Shepherd",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Aussie",
    "Berger Australien",
    "Australischer Schäferhund",
    "Perro Pastor Australiano"
  ],

  group:
    "Sheepdogs and Cattledogs (except Swiss Cattledogs); Section 1 — Sheepdogs (without working trial; also classified in the Herding and Pastoral groups)",

  origin: {
    country: "United States",
    region: "Western United States (especially California)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Shepherd_Blue_Merle.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Shepherd_Blue_Merle.jpg",
      title: "Australian Shepherd Blue Merle.jpg",
      description:
        "A young adult blue merle Australian Shepherd standing outdoors on grass, displaying its medium weather-resistant double coat with white and copper trim, alert keen eyes, high-set triangular breaking ears, and balanced athletic stance.",
      creator: "Martin Voss",
      uploader: "File Upload Bot (Magnus Manske)",
      capturedOn: "2008-02-02",
      uploadedOn: "2010-12-03",
      width: 2580,
      height: 1968,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Martin Voss, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Australian_Shepherd_Blue_Merle.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Shepherd_blue_merle_agility.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Shepherd_blue_merle_agility.jpg",
      title: "Australian Shepherd blue merle agility.jpg",
      description:
        "A blue merle Australian Shepherd mid-stride at an agility trial, showcasing its lithe athletic drive, smooth ground-covering gait, feathered legs, and intense focus.",
      creator: "Ron Armstrong",
      uploader: "Pharaoh Hound",
      capturedOn: "2007-04-27",
      uploadedOn: "2007-04-29",
      width: 2048,
      height: 1371,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Ron Armstrong, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Australian_Shepherd_blue_merle_agility.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "A brainy, agile, and tireless medium-sized American ranch herding dog with an unmistakable individual coat—famous for its merle and tricolour patterns, expressive marbled eyes, all-day working stamina, and fiercely loyal, exuberant partnership.",

    description:
      "The Australian Shepherd—fondly nicknamed the 'Aussie'—is a rugged, well-balanced, medium-sized working herder built for split-second agility and all-day ranch endurance rather than heavy bulk. Slightly longer than tall with moderate oval bone, a deep chest reaching the elbows, well-sprung ribs, a firm level topline, and matching front-and-rear right-angle assembly, it glides with a smooth, effortless, ground-covering stride capable of changing direction in an instant. Its clean-cut, dry, proportionate head pairs a flat-to-slightly-domed skull (equal in length and width) and moderate well-defined stop with a parallel rounded-tip muzzle, full scissor or level bite, expressive almond-shaped eyes in brown, blue, amber, or marbled combinations, and high-set triangular ears breaking forward or sideways as a rose ear. Draped in a straight-to-wavy medium-length weatherproof double coat with moderate mane, frill, and leg feathering—coming in blue merle, black, red merle, or red with or without white and copper trim—and carrying either a natural long tail, natural bobtail, or docked tail, the Aussie pairs boundless intelligence and devotion to its family with an intense herding impulse that demands daily physical and mental work.",

    history:
      "Despite its misleading name, the Australian Shepherd developed exclusively in the western United States—particularly California—during the nineteenth and twentieth centuries. Its ancestors trace back to versatile sheepdogs kept by Basque herders along the Pyrenees borderland between Spain and France; when Basque shepherds emigrated to Australia and later crossed the Pacific to the American West during the Gold Rush era alongside flocks of sheep (after intermingling with collie-type dogs), American ranchers dubbed the hardy newcomers 'Australian Shepherds.' Western stockmen perfected the breed for managing tough cattle, sheep, and ducks on sprawling ranches. After World War II, the boom in Western horseback riding, rodeos, horse shows, and television catapulted the flashy, intensely trainable ranch dog into national fame. A dedicated American breed society organized in 1957, national American recognition followed in 1991 (with its standard taking effect in January 1993), provisional international recognition arrived in June 1996, and definitive international status was granted in May 2007. Today, the Australian Shepherd remains both an elite ranch herder and one of the world's top canine-sports athletes.",

    originalPurpose:
      "Herding and moving livestock—including sheep, cattle, and poultry—all day across rugged western American ranches while guarding homesteads and gear.",

    currentRoles: [
      "Working farm and ranch livestock herding dog",
      "Premier canine-sports athlete (agility, obedience, rally, herding trials, flyball, dock diving, tracking, and disc dog)",
      "Search-and-rescue, service, detection, and therapy dog",
      "Devoted, high-energy companion for active outdoor families"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "in",
      male: {
        min: 20,
        max: 23
      },
      female: {
        min: 18,
        max: 21
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 50,
        max: 65
      },
      female: {
        min: 40,
        max: 55
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Weather-resistant medium-length double coat of medium texture, straight to wavy, over an undercoat whose density varies naturally with climate. Hair lies short and smooth on the head, ears, fronts of the forelegs, and below the hocks, with moderate feathering on the backs of the forelegs and breeches plus a moderate mane and frill (more pronounced in males than females).",

    coatLength: "Medium",

    coatColors: [
      "Blue merle (mottled grey-blue and black) with or without white markings and/or copper (tan) points",
      "Solid black with or without white markings and/or copper (tan) points",
      "Red merle (mottled reddish-buff and liver) with or without white markings and/or copper (tan) points",
      "Solid red (liver) with or without white markings and/or copper (tan) points; eyes must be fully surrounded by pigment, white on the head must not predominate, and white body splashes between withers and tail or on the sides are disqualified"
    ],

    sheddingLevel:
      "High; the climate-responsive medium double coat sheds moderately year-round and blows its dense undercoat heavily during seasonal changes",

    droolingLevel:
      "Low; clean-cut dry head with neat, well-pigmented lips keeps drooling minimal",

    distinctiveFeatures: [
      "Well-balanced, lithe, agile medium-sized ranch herder slightly longer than tall with moderate oval bone and clear sexual dimorphism without cloddiness",
      "Preferred height at the withers of 20 to 23 inches for males and 18 to 21 inches for females (quality favoured over size)",
      "Adult weight typically ranging from 50 to 65 pounds for males and 40 to 55 pounds for females",
      "Clean-cut dry head with equal skull length and width, parallel skull and muzzle planes, moderate well-defined stop, rounded-tip muzzle, and full scissor or level bite (undershot or overshot >1/8 inch disqualified)",
      "Almond-shaped eyes in brown, blue, amber, or any flecked or marbled combination—framed by black rims on blue merles/blacks and liver rims on red merles/reds (nose pink spotting over 25% past one year is a serious fault)",
      "High-set, medium-sized triangular ears breaking forward and over or sideways as a rose ear at full attention (prick ears and hanging ears are severe faults)",
      "Deep chest reaching the elbow (neither barrel-chested nor slab-sided), firm straight level back, moderately sloping croup, and matching right-angle shoulder and pelvic angulation",
      "Straight tail—naturally long, naturally bobbed, or docked where legally permitted (naturally short or docked tails not exceeding four inches)",
      "Oval compact feet with close-knit arched toes and thick resilient pads (no rear dewclaws), supporting an instant-turning ground-covering trot",
      "Four distinctive colour bases—blue merle, black, red merle, and red (all with optional white and/or copper trim)—with merles naturally darkening as they age"
    ]
  },

  temperament: {
    traits: [
      "Exceptionally intelligent, work-oriented, responsive, and quick-thinking—capable of outsmarting passive or unprepared handlers",
      "Loyal, affectionate, exuberant, and deeply bonded to its family, craving constant involvement in household activity",
      "Driven by an irrepressible body-herding instinct that may prompt circling or nipping at running children, cyclists, birds, or pets unless constructively channelled",
      "Good-natured, even-tempered, and seldom quarrelsome, yet naturally watchful, territorial, and somewhat reserved on initial meetings with unfamiliar strangers (shyness, fear, or aggression are penalized)",
      "Endowed with all-day working stamina and intense need for purposeful mental jobs—turning bored, restless, or destructive if left under-stimulated or isolated",
      "Highly biddable and eager to work as a close team alongside a fair, engaged human partner across herding and canine sports"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 4,
      independence: 3,
      trainability: 5,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an indefatigable working ranch herder needing at least one to two hours—and often more than two hours—of vigorous daily physical exercise paired with demanding mental work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Livestock herding work or organised herding trials",
        "High-speed canine sports including agility, obedience, rally, flyball, disc dog, dock diving, and scent tracking",
        "Long daily countryside hikes, trail running (once skeletally mature), and structured fetch inside a large securely fenced yard",
        "Daily brain-training drills, trick chains, and interactive puzzle games to engage its problem-solving mind"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush thoroughly once or twice weekly—stepping up to frequent combing during seasonal undercoat blows—using a pin brush, slicker brush, undercoat rake, and metal comb to prevent mats behind the ears, chest frill, foreleg feathering, and hindquarter breeches.",

      bathing:
        "Bathe only occasionally when genuinely muddy or messy using a mild canine shampoo; its functional waterproof double coat sheds dried trail dirt readily.",

      notes: [
        "Never shave the weather-resistant double coat short; it insulates against cold rain as well as summer heat.",
        "Inspect the high-set folded ears regularly for wax buildup, burrs, grass seeds, or irritation.",
        "Trim strong nails regularly and check between the close-knit arched toes after trail or pasture runs.",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; brilliantly intelligent, eager, and fast-learning in experienced hands, yet inventive and high-drive enough to outwit inconsistent novice owners",

      tips: [
        "Begin structured positive reward-based obedience, impulse control, and polite greeting manners in early puppyhood.",
        "Provide a legitimate daily mental job—agility, herding, rally, nosework, or trick routines—to redirect natural herding instincts away from chasing children, joggers, or cars.",
        "Use upbeat, consistent, fair training methods; keep sessions fresh and challenging so this sharp mind never gets bored.",
        "Protect developing medium-large joints by avoiding forced repetitive high jumping or long pavement runs until skeletal maturity."
      ],

      socialization:
        "Broad, calm, positive early socialization across unfamiliar people, polite dogs, noisy environments, and children channels its natural initial stranger reserve and protective alertness into poised confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Four-season temperate, mountain, and cool ranch climates—its undercoat adjusts naturally to climate shifts",
        "Large suburban or rural houses with spacious, securely fenced yards able to support vigorous daily running",
        "Hot summer climates require scheduling intense exercise for cool dawn or dusk hours with shade, water, and rest breaks"
      ],

      aloneTimeTolerance:
        "Low; fiercely bonded to its family and craving purposeful teamwork, an Australian Shepherd left alone and under-exercised for long stretches readily develops separation anxiety, excessive barking, or destructive habits."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced dog food formulated for active medium-to-large herding and sporting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals daily until roughly six months of age on a controlled growth formula to support healthy hip and elbow joint development.",
      adult:
        "Two measured meals daily to sustain all-day athletic stamina and steady lean conditioning.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint maintenance."
    },

    guidelines:
      "Measure every meal accurately to keep this muscular 40-to-65-pound herder lean, agile, and hard-conditioned without excess weight stressing its hips and elbows. Hard-working ranch and competitive agility Aussies burn markedly more calories than quieter house companions. Divide adult rations into two smaller meals, count all training treats within the daily calorie budget, and provide cool fresh water continuously.",

    considerations: [
      "Before administering any antiparasitic, anti-diarrheal (such as loperamide), sedative, or chemotherapy medication, know your Australian Shepherd's MDR1 (ABCB1) genetic status—never give off-label or high-dose ivermectin or unprescribed human drugs.",
      "For young dogs showing unexplained poor growth, anemia, lethargy, or elevated urinary methylmalonic acid, discuss intestinal cobalamin (vitamin B12) malabsorption (IGS) testing with a veterinarian.",
      "Keep growing puppies lean on a balanced growth diet and transition gradually between formulas over five to seven days."
    ],

    note:
      "Caloric requirements differ widely between active all-day ranch herders and moderately active suburban pets. Consult a veterinarian to establish individual feeding portions."
  },

  health: {
    overview:
      "The Australian Shepherd is generally a vigorous, athletic breed with a typical life expectancy of 12 to 15 years, supported by one of the most comprehensive pre-breeding orthopaedic, ocular, and DNA screening toolkits in modern cynology. Critical peer-reviewed genetic priorities include Multidrug Sensitivity (MDR1 / ABCB1-1Δ 4-bp deletion—rendering affected dogs up to 100 times more sensitive to high-dose ivermectin, loperamide, emodepside, acepromazine, and certain chemotherapy drugs), Hereditary Cataracts (HSF4 1-bp deletion—increasing bilateral cataract risk roughly 17-fold in carriers and present at an 11.64% mutant allele incidence in a 2012–2022 European survey), Collie Eye Anomaly (CEA / NHEJ1 7799-bp deletion, 9.71% European allele incidence), Degenerative Myelopathy (DM / SOD1, 11.77%), Progressive Rod-Cone Degeneration (prcd-PRA, 1.58%), Canine Multifocal Retinopathy 1 (CMR1 / BEST1, 0.53%), Hyperuricosuria (HUU / SLC2A9), and Intestinal Cobalamin Malabsorption (IGS). Two breeding rules are equally essential for welfare: never breed merle-to-merle (preventing double-merle deafness and severe ocular defects; formally banned from British registration since January 2013) and never breed natural bobtail-to-bobtail (due to homozygous TBXT:c.189C>G embryonic lethality and spinal defects; 31.74% European allele incidence). Hip dysplasia, elbow dysplasia, idiopathic epilepsy, autoimmune thyroiditis, and certain senior cancers complete proactive health monitoring.",

    commonConditions: [
      "Multidrug Sensitivity (MDR1 / ABCB1-1Δ) — a widespread 4-bp deletion in ABCB1 disabling the blood-brain-barrier P-glycoprotein drug pump (Australian Shepherds rank among the most frequently affected breeds globally); homozygous dogs are highly vulnerable to severe neurotoxicity from high-dose macrocyclic lactones (e.g., high-dose ivermectin), loperamide, emodepside, acepromazine, and certain chemotherapy drugs, while heterozygotes require veterinary dose caution; easily identified via cheek-swab DNA testing",
      "Hereditary Cataracts (HC, HSF4-related) — a leading inherited eye condition in Australian Shepherds mapped to a single-base deletion in HSF4 (autosomal dominant with incomplete penetrance); a 2009 study of nearly 400 Aussies showed carriers face ~17 times higher risk of developing bilateral cataracts (typically presenting at 2 to 7 years of age), with an 11.64% mutant allele incidence recorded in a 2012–2022 European cohort; additional cataract loci may also segregate, requiring both DNA testing and annual ophthalmologist exams",
      "Collie Eye Anomaly (CEA / NHEJ1), Progressive Rod-Cone Degeneration (prcd-PRA), and Canine Multifocal Retinopathy 1 (CMR1 / BEST1) — inherited retinal and choroidal eye disorders documented in Australian Shepherds (9.71%, 1.58%, and 0.53% allele incidences respectively in a 2023 European survey) alongside iris/ocular colobomas and persistent pupillary membranes; prevented via DNA tests and board-certified ophthalmologist exams",
      "Double-merle sensory defects and homozygous bobtail lethality (TBXT) — mating two merle dogs risks severe congenital deafness and microphthalmia/blindness (merle-to-merle litters banned from UK registration since January 2013), while mating two natural bobtail dogs (TBXT:c.189C>G, 31.74% European allele incidence) risks early embryonic death or severe spinal defects",
      "Hip dysplasia (HD) and elbow dysplasia (ED) — developmental joint disorders forming the core mandatory radiographic screening requirements across North America and Europe",
      "Degenerative Myelopathy (DM / SOD1), Hyperuricosuria (HUU / SLC2A9), and Intestinal Cobalamin Malabsorption (IGS) — DNA-testable neurological, urinary-stone, and vitamin B12 absorption disorders documented in breed health panels (DM allele incidence 11.77% in 2023 European testing, though expression is modifier-dependent)",
      "Idiopathic epilepsy, autoimmune thyroiditis, and senior cancers (including hemangiosarcoma and lymphoma) — complex polygenic/multifactorial conditions actively tracked by breed health programmes alongside routine thyroid screening"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding clearances for both parents: official radiographic hip and elbow dysplasia evaluations, annual board-certified veterinary ophthalmologist eye examination, DNA tests for MDR1 (ABCB1), Hereditary Cataracts (HSF4), Collie Eye Anomaly (CEA), prcd-PRA, CMR1, DM, HUU, and IGS, plus verification that neither merle-to-merle nor bobtail-to-bobtail matings occurred.",
      "Have your dog's MDR1 (ABCB1) status recorded prominently in its veterinary chart so unsafe drug doses (such as loperamide, high-dose ivermectin, or unadjusted chemotherapy/sedatives) are strictly avoided.",
      "Protect developing joints during puppyhood with lean growth nutrition and moderated impact exercise until skeletal maturity.",
      "Inspect folded ears weekly, brush the double coat and teeth regularly, and schedule annual veterinary wellness checks (including periodic ophthalmologist exams and senior blood/thyroid panels)."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia and elbow dysplasia evaluations prior to breeding",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist",
      "DNA test for Multidrug Sensitivity (MDR1 / ABCB1-1Δ) prior to breeding (and for veterinary medication safety)",
      "DNA tests for Hereditary Cataracts (HSF4), Collie Eye Anomaly (CEA / NHEJ1), Progressive Rod-Cone Degeneration (prcd-PRA), and Canine Multifocal Retinopathy 1 (CMR1 / BEST1)",
      "Optional/line-relevant DNA tests for Degenerative Myelopathy (DM / SOD1), Hyperuricosuria (HUU / SLC2A9), Intestinal Cobalamin Malabsorption (IGS), natural bobtail status (TBXT), and adult autoimmune thyroiditis panel"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the strong white scissor or level bite and gums healthy.",

    earCare:
      "Inspect the high-set triangular breaking drop ears weekly—and after outdoor ranch or water play—for wax buildup, grass seeds, burrs, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Line-brush the medium double coat weekly (more often during seasonal moults) to prevent undercoat mats, check for ticks or burrs after hikes, and protect unpigmented pale nose spots from harsh sun."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Very active, experienced handlers and outdoor families committed to 90 to 120 minutes or more of vigorous daily running, hiking, and structured mental training",
      "Ranchers, farmers, and dog-sports enthusiasts pursuing herding trials, agility, obedience, rally, flyball, disc dog, or search and rescue",
      "Households in large homes with spacious, securely fenced yards who enjoy close, constant companionship and weekly brushing",
      "Dog-savvy families with older children who understand how to guide and redirect natural herding energy constructively"
    ],

    notIdealFor: [
      "Sedentary owners, small urban apartments, or casual first-time owners unprepared for an intensely brainy, tireless herding dog",
      "Households leaving a deeply family-bonded working dog alone indoors for long workdays",
      "Homes with young toddlers unable to cope safely with exuberant chasing or ankle-herding impulses",
      "Fastidious housekeepers unwilling to manage heavy seasonal double-coat shedding"
    ]
  },

  funFacts: [
    "Despite its name, the Australian Shepherd is 100 percent an American-developed breed—refined on western U.S. ranches (especially in California) and named after Basque sheepherders who arrived in America by way of Australia in the 1800s.",
    "Thanks to its dazzling merle coats, flash, and trick-learning brilliance, the Australian Shepherd rose to fame across post-World War II American rodeos, horse shows, movies, and television.",
    "No two merle Australian Shepherds look quite alike—and their striking almond eyes can appear brown, blue, amber, or even split and marbled with multiple colours inside a single iris.",
    "Some Australian Shepherds are born naturally short-tailed due to an autosomal-dominant T-box gene mutation; responsible breeders never mate two natural bobtails together or two merles together to prevent lethal embryonic or sensory defects.",
    "Because the MDR1 (ABCB1) multidrug-sensitivity mutation is common in Australian Shepherds, a simple cheek-swab DNA test acts as a lifelong medical safety card helping veterinarians pick safe drug doses."
  ],

  faq: [
    {
      question: "What is an Australian Shepherd?",
      answer:
        "The Australian Shepherd ('Aussie') is an intelligent, agile, medium-sized herding dog developed in the western United States from Basque sheepdogs that arrived via Australia, famous for its merle and tricolour coats, expressive marbled eyes, all-day ranch stamina, and intense devotion to its family."
    },
    {
      question: "How tall and heavy is an Australian Shepherd?",
      answer:
        "Adult males preferably stand 20 to 23 inches at the withers and weigh 50 to 65 pounds, while adult females preferably stand 18 to 21 inches and weigh 40 to 55 pounds."
    },
    {
      question: "How long does an Australian Shepherd live?",
      answer:
        "Australian Shepherds are generally vigorous, active dogs with a typical life expectancy of 12 to 15 years with lean nutrition, vigorous exercise, and preventive veterinary care."
    },
    {
      question: "Can an Australian Shepherd live in an apartment or with first-time owners?",
      answer:
        "Generally no. Its relentless work drive, need for 90 to 120 minutes or more of vigorous daily physical and mental activity, and keen intelligence that can easily outsmart passive handlers make a large house with a securely fenced yard and an experienced, active owner a far better fit."
    },
    {
      question: "Do Australian Shepherds shed a lot, and how much grooming do they need?",
      answer:
        "Yes—they carry a weather-resistant medium double coat that sheds moderately year-round and blows heavily during seasonal moults. Weekly thorough brushing (more frequently while shedding) keeps feathering tangle-free without shaving, paired with occasional baths, regular nail trims, ear checks, and toothbrushing."
    },
    {
      question: "Are Australian Shepherds good with children and strangers?",
      answer:
        "They are deeply loving and playful with their own family and well-suited to active homes with older children, though owners must guide their strong instinct to herd running kids and pets. Around unfamiliar strangers, they are naturally watchful and somewhat reserved until properly socialized."
    },
    {
      question: "Why should merle-to-merle and bobtail-to-bobtail Australian Shepherds never be bred together?",
      answer:
        "Breeding two merle dogs risks producing double-merle puppies with severe congenital deafness and blinding eye defects, while breeding two natural bobtail dogs risks embryonic lethality or severe spinal abnormalities from inheriting two copies of the bobtail gene."
    },
    {
      question: "What are the main health concerns for an Australian Shepherd?",
      answer:
        "Key documented priorities include Multidrug Sensitivity (MDR1 / ABCB1 medication safety), Hereditary Cataracts (HSF4), Collie Eye Anomaly (CEA / NHEJ1), prcd-PRA, CMR1, hip and elbow dysplasia, Degenerative Myelopathy (DM), Hyperuricosuria (HUU), Intestinal Cobalamin Malabsorption (IGS), idiopathic epilepsy, autoimmune thyroiditis, and certain senior cancers."
    }
  ],

  references: [
    "fci-australian-shepherd-official-standard",
    "fci-australian-shepherd-nomenclature",
    "akc-australian-shepherd-official-standard",
    "akc-australian-shepherd-breed-profile",
    "rkc-australian-shepherd-breed-profile",
    "skk-australian-shepherd-profile",
    "usasa-australian-shepherd-health-genetics",
    "pmc-majchrakova-2023-aussie-disease-alleles",
    "pubmed-mellersh-2009-aussie-hsf4-cataract",
    "pmc-portuguese-herding-mdr1-2022",
    "pubmed-abcb1-australia-2020",
    "wikimedia-australian-shepherd-blue-merle-voss",
    "wikimedia-australian-shepherd-blue-merle-agility-armstrong"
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
          id: "fci-australian-shepherd-nomenclature",
          role: "verified",
          locator: "Official multilingual names: AUSTRALIAN SHEPHERD (EN), BERGER AUSTRALIEN (FR), AUSTRALISCHER SCHÄFERHUND (DE), PERRO PASTOR AUSTRALIANO (ES)"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Common English nickname 'Aussie'"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified directly across FCI Nomenclature No. 342 and AKC."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "CLASSIFICATION F.C.I.: Group 1 Sheepdogs and Cattle dogs (except Swiss Cattle dogs), Section 1 Sheepdogs, Without working trial."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "AKC Herding Group"
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Pastoral Group"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "ORIGIN: U.S.A.; BRIEF HISTORICAL SUMMARY: Developed exclusively in the United States."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Perfected in California by way of Australia."
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "Developed in western states of the US during the Gold Rush era."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (United States) and regional development (Western United States, especially California) verified from FCI Standard No. 342, AKC, and peer-reviewed literature."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "UTILIZATION (Farm and ranch shepherd dog), BRIEF HISTORICAL SUMMARY (Basque sheepherders arriving from Australia in the 1800s, post-WWII Western riding/rodeo/TV popularity, American ranch development), GENERAL APPEARANCE, PROPORTIONS"
        },
        {
          id: "fci-australian-shepherd-nomenclature",
          role: "verified",
          locator: "Provisional FCI acceptance 1996-06-04; definitive FCI acceptance 2007-05-21"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "AKC recognition 1991; California/Western ranch perfection; herding impulse and dog-sports versatility"
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "ASCA founded 1957; AKC standard effective 1993; Basque Pyrenees/Australia/Gold Rush heritage"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 342, FCI Nomenclature No. 342, AKC, and peer-reviewed historical overview."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Proportion (slightly longer than tall, moderate oval bone), Head (clean cut dry, skull length=width, parallel planes, moderate stop, scissors or level bite; undershot or overshot >1/8 in disqualified), Eyes (brown, blue, amber, or marbled/flecked; black rims on blue merle/black, liver on red merle/red), Ears (triangular high-set breaking forward or rose; prick/hanging severe faults), Tail (straight, docked or naturally bobbed <=4 inches), Forequarters/Hindquarters (matching right-angle angulation, oval compact feet, no rear dewclaws), Coat (medium weather-resistant double coat, straight to wavy, climate-varying undercoat, moderate mane/frill/feathering), Color (blue merle, black, red merle, red +/- white and/or copper trim; white body splashes disqualified; merles darken with age)"
        },
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "Confirms naturally long or naturally short tail (docked or naturally short <=10 cm) alongside identical conformation, coat, colour, and disqualification rules"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "All proportions, marbled eye-colour range, breaking triangular ears, natural long/bobbed/docked tail rules, four colour bases, and disqualifications follow AKC Official Standard (1993) and FCI Standard No. 342 (2009)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Size: The preferred height for males is 20 to 23 inches, females 18 to 21 inches. Quality is not to be sacrificed in favor of size."
        },
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "SIZE: Height at the withers: The preferred height for males is 20-23 inches (51-58 cm), females 18-21 inches (46-53 cm)."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in the first-stated published unit of inches (males 20 to 23 in, females 18 to 21 in) from country-of-origin AKC Official Standard and FCI Standard No. 342."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Weight: 50-65 pounds (male), 40-55 pounds (female)."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Neither AKC Official Standard nor FCI Standard No. 342 publishes numerical weight bounds; preserved verbatim in published unit of pounds (males 50 to 65 lb, females 40 to 55 lb) from the AKC breed profile."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 10 years."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified directly from AKC breed profile and corroborated by The Royal Kennel Club."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming More than once a week."
        },
        {
          id: "skk-australian-shepherd-profile",
          role: "verified",
          locator: "Skötsel: Double coat needing regular combing, more intensively during shedding periods."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Weekly brushing keeps the waterproof double coat at its best."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "cited",
          locator: "Clean-cut, strong, dry head with neatly pigmented lips."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from clean-cut, dry herding-dog head conformation."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Temperament: Intelligent, active dog with even disposition; good natured, seldom quarrelsome; may be somewhat reserved in initial meetings; strong herding and guarding instincts; shyness, fear, or aggression severely penalized."
        },
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Intelligent working dog of strong herding and guarding instincts, loyal companion with stamina to work all day."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Smart, work-oriented, exuberant; irresistible impulse to herd birds, dogs, and kids; capable of outwitting unprepared novice owners; territorial/protective and destructive if left isolated."
        },
        {
          id: "skk-australian-shepherd-profile",
          role: "verified",
          locator: "Body-herding dog ('kroppsvallande') using physical presence to move ducks, sheep, and cattle; responsive team player needing physical and mental work."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Smart, work-oriented, exuberant, very easy to train, strong loyalty, territorial vigilance, somewhat reserved initially"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented maximum intelligence, trainability, family loyalty, protective vigilance, and high herding energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Weekly brushing, occasional baths, regular ear checks, nail trims, toothbrushing, large fenced yard with at least 1-2 hours daily exercise, hikers/sports partner"
        },
        {
          id: "skk-australian-shepherd-profile",
          role: "cited",
          locator: "Regular combing (heavier during shedding), functional double coat requiring no excessive grooming, daily mental and physical activation"
        }
      ],
      verifiedOn: null,
      note:
        "General active herding-dog care combining very high daily physical/mental outlets with weekly double-coat brushing (never shaving) and ear/dental hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Exercise: High-energy athletic dog needing a great deal of daily exercise—at minimum a large fenced yard for 1 to 2 hours daily plus long walks or hikes."
        },
        {
          id: "skk-australian-shepherd-profile",
          role: "verified",
          locator: "Has stamina to work all day and requires both physical and mental activation."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "At least 1 to 2 hours of vigorous daily activity"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; working ranch and sport dogs readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Town or country: Country; Size of garden: Large garden."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "At minimum needs a large fenced yard and vigorous daily exercise; too much dog for a sedentary pet owner."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Large fenced-in yard recommended."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "COAT: Weather-resistant double coat whose undercoat varies in quantity with variations in climate."
        },
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Weather-resistant medium double coat adapting undercoat density to climate."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Bond strongly to their families and can become destructive if left without companionship for long periods too often."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "cited",
          locator: "Notes Intestinal Cobalamin Malabsorption (IGS) causing poor growth, anemia, and cobalamin deficiency in affected puppies, plus MDR1 drug awareness."
        }
      ],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles for lean, high-stamina herding athletes, incorporating MDR1 medication caution and IGS awareness."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-to-large active breed life-stage feeding schedule dividing adult rations into two meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "verified",
          locator: "Details CHIC mandatory tests (OFA Hip, Elbow, Eye exam) and optional tests (Autoimmune Thyroiditis, CEA, MDR1) plus HSF4 cataracts, DM, HUU, IGS, prcd-PRA, and CMR1."
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Good Practice (CEA/CH DNA) and Best Practice (HC-HSF4 DNA, MDR1 DNA, prcd-PRA DNA, Elbow Dysplasia, Eye Scheme, Hip Dysplasia); merle-to-merle litter registration ban effective 1 January 2013; natural bobtail recording since October 2008."
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "PLoS One 2023 (PMC9970066): 10-year European survey (2012-2022) reporting allele incidences of CEA/NHEJ1 (9.71%), CMR1/BEST1 (0.53%), HC/HSF4 (11.64%), prcd-PRA (1.58%), DM/SOD1 (11.77%), and bobtail/T-gene c.189C>G (31.74%, homozygous embryonic lethal / spinal defects)."
        },
        {
          id: "pubmed-mellersh-2009-aussie-hsf4-cataract",
          role: "verified",
          locator: "Vet Ophthalmol 2009 (PMID 19883468): ~400 Australian Shepherds; 1-bp HSF4 deletion carries ~17-fold higher risk of bilateral cataracts, with additional cataract loci likely segregating."
        },
        {
          id: "pmc-portuguese-herding-mdr1-2022",
          role: "verified",
          locator: "Front Vet Sci 2022 (PMC9574212): MDR1 4-bp deletion renders homozygous dogs ~100x more sensitive to ivermectin and sensitive to loperamide, acepromazine, emodepside, and chemotherapy; 4/32 homozygous and 19/32 heterozygous among tested Aussies."
        },
        {
          id: "pubmed-abcb1-australia-2020",
          role: "verified",
          locator: "Aust Vet J 2020 (PMID 31743433): Australian Shepherd among top 4 breeds most frequently carrying ABCB1-1Δ across 4,842 tested dogs."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesizes USASA/OFA CHIC, Royal Kennel Club, SKK, and four peer-reviewed molecular genetics and pharmacogenetics publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-portuguese-herding-mdr1-2022",
          role: "verified",
          locator: "MDR1 (ABCB1-1Δ) multidrug sensitivity"
        },
        {
          id: "pubmed-abcb1-australia-2020",
          role: "verified",
          locator: "High breed association of ABCB1-1Δ in Australian Shepherds"
        },
        {
          id: "pubmed-mellersh-2009-aussie-hsf4-cataract",
          role: "verified",
          locator: "HSF4 1-bp deletion (~17x bilateral cataract risk)"
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "European allele incidences for CEA (9.71%), HC/HSF4 (11.64%), DM (11.77%), prcd-PRA (1.58%), CMR1 (0.53%), and bobtail/TBXT (31.74%)"
        },
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, ocular defects, HUU, IGS, DM, and autoimmune thyroiditis"
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Double-merle vision/hearing risks (2013 merle-to-merle breeding restriction)"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Explicitly stratifies pharmacogenetic MDR1 sensitivity, mapped ocular/neurological/metabolic disorders (HSF4, CEA, prcd-PRA, CMR1, DM, HUU, IGS), double-merle and bobtail breeding hazards, orthopaedic screenings (HD/ED), and polygenic epilepsy/thyroid/cancer concerns."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, and DNA testing"
        },
        {
          id: "pmc-portuguese-herding-mdr1-2022",
          role: "cited",
          locator: "MDR1 status documentation for safe veterinary pharmacotherapy"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Regular ear checks and toothbrushing"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Australian Shepherds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "verified",
          locator: "USASA/OFA CHIC mandatory tests: Hip Dysplasia, Elbow Dysplasia, and Certified Veterinary Ophthalmologist Eye Exam; optional Autoimmune Thyroiditis, CEA, MDR1, plus HSF4, DM, HUU, IGS, prcd-PRA, and CMR1."
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "RKC Good Practice (CEA/CH DNA) and Best Practice (HC-HSF4 DNA, MDR1 DNA, prcd-PRA DNA, Elbows, Eyes, Hips)."
        },
        {
          id: "skk-australian-shepherd-profile",
          role: "verified",
          locator: "Known parental hip dysplasia status required for Swedish registration."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes USASA/OFA CHIC, Royal Kennel Club, and SKK pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "cited",
          locator: "Full complement of strong white teeth meeting in a scissor or pincer bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Ears should be checked regularly to remove foreign matter and avoid wax buildup."
        }
      ],
      verifiedOn: null,
      note: "Routine folded-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "cited",
          locator: "Medium weather-resistant double coat; permissible small pink spots on merle noses."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, tick, and nose-pigment sun care guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Not for sedentary or unsuspecting novice owners; irresistible herding impulse around kids/dogs; destructive if left isolated; tireless trainable sport partner"
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "cited",
          locator: "Large house, large garden, country setting, >2 hours daily exercise, grooming more than once weekly"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing extraordinary trainability, family loyalty, and sport versatility against relentless herding drive, very high exercise demands, and unsuitability for apartments or novice sedentary homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "Exclusively U.S.-developed breed named for Basque sheepherders arriving via Australia; post-WWII rodeo/movie/TV rise; marbled brown/blue/amber eyes"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Perfected in California; cowboy rodeo heritage"
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Double-merle risk (2013 breeding restriction) and natural bobtail gene"
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "TBXT bobtail homozygous embryonic lethality"
        },
        {
          id: "pmc-portuguese-herding-mdr1-2022",
          role: "verified",
          locator: "MDR1 (ABCB1) medication safety DNA testing"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified historical, anatomical, breeding-safety, and pharmacogenetic facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Height (20-23 in males / 18-21 in females), coat, colours, eyes, reserved initial meeting"
        },
        {
          id: "akc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Weight (50-65 lb males / 40-55 lb females), lifespan (12-15 years), herding impulse around kids, unsuitable for sedentary/novice owners"
        },
        {
          id: "rkc-australian-shepherd-breed-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, merle-to-merle breeding risks, DNA/orthopaedic screenings"
        },
        {
          id: "usasa-australian-shepherd-health-genetics",
          role: "verified",
          locator: "MDR1, HSF4, CEA, prcd-PRA, CMR1, DM, HUU, IGS, hips, elbows, thyroid"
        },
        {
          id: "pmc-majchrakova-2023-aussie-disease-alleles",
          role: "verified",
          locator: "TBXT bobtail embryonic lethality and European disease allele incidences"
        },
        {
          id: "pubmed-mellersh-2009-aussie-hsf4-cataract",
          role: "verified",
          locator: "HSF4 hereditary cataract risk"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize AKC Official Standard, FCI Standard No. 342, RKC, USASA, SKK, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-02"
};
