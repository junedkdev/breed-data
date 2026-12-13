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

  group: "Herding and Pastoral Dogs (Sheepdogs)",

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
        "A young adult blue merle Australian Shepherd photographed outdoors on grass, showing its medium-length weatherproof double coat patterned with copper and white accents, alert eyes, folded triangular ears, and athletic posture.",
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
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Australian_Shepherd_blue_merle_agility.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Australian_Shepherd_blue_merle_agility.jpg",
      title: "Australian Shepherd blue merle agility.jpg",
      description:
        "A blue merle Australian Shepherd running across an agility course, illustrating its quick stride, feathered legs, nimble build, and concentrated gaze.",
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
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "An alert, nimble, medium-sized ranch herder shaped in the American West, known for varied merle and solid coats, expressive eyes, tireless working stamina, and deep loyalty to active handlers.",

    description:
      "Often called the 'Aussie,' the Australian Shepherd is an athletic, solidly built medium-sized herding dog shaped for quick turns and long days on the move rather than heavy mass. Its body is slightly longer than it is tall, supported by moderate oval bone, a deep ribcage reaching the elbow, a straight firm back, and well-matched front and rear angulation that powers an easy, ground-covering trot. The dry, clean-cut head features a flat to gently rounded skull roughly equal in length and width, a moderate stop, parallel skull and muzzle planes, and a scissor or level bite. Almond-shaped eyes may be brown, blue, amber, or speckled and marbled in combination, framed by high-set triangular ears that fold forward or to the side. Its straight-to-wavy medium double coat sheds weather well and comes in blue merle, solid black, red merle, or solid red, with or without white and copper markings; tails may be naturally long, naturally short, or docked where permitted. Sharp-minded and closely bonded to its people, the breed thrives when given purposeful daily physical and mental challenges.",

    history:
      "Although its name points to Australia, this breed was shaped in the western United States—most notably California—during the 1800s and 1900s. Its foundation traces to hardy herding dogs kept by Basque shepherds in the Pyrenees mountains between Spain and France. Many Basque herders migrated to Australia with their flocks and dogs, where their sheepdogs mixed with local collie-type stock, before sailing across the Pacific to California during the Gold Rush era. Ranchers in the American West called these newcomers 'Australian Shepherds' and bred them selectively for stamina, responsiveness, and skill with cattle, sheep, and poultry. After World War II, growing interest in Western horsemanship, rodeos, equestrian events, films, and television introduced the athletic, eye-catching ranch dog to a nationwide audience. A dedicated American breed organization formed in 1957, national American recognition arrived in 1991 (with its written breed profile taking effect in January 1993), provisional international acceptance followed in June 1996, and full international recognition was granted in May 2007. Today, the breed remains both a capable ranch worker and a standout performer in canine sports.",

    originalPurpose:
      "Moving and managing sheep, cattle, and poultry across expansive western American ranches while watching over the homestead and equipment.",

    currentRoles: [
      "Working ranch and farm livestock herder",
      "Competitive dog-sport partner in agility, obedience, rally, livestock herding tests, flyball, dock diving, tracking, and disc sports",
      "Search-and-rescue, assistance, scent-detection, and therapy dog",
      "High-energy companion for outdoor-oriented households"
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
      "Weatherproof medium-length double coat of moderate texture, lying straight to wavy over an undercoat that thickens or thins with the local climate. Coat hair stays short and smooth on the head, ears, fronts of the forelegs, and below the hocks, while forming moderate feathering on the backs of the forelegs, breeches, and chest frill (typically fuller in males).",

    coatLength: "Medium",

    coatColors: [
      "Blue merle (marbled grey-blue and black) with or without white trim and/or copper points",
      "Solid black with or without white trim and/or copper points",
      "Red merle (marbled reddish-tan and liver) with or without white trim and/or copper points",
      "Solid red (liver) with or without white trim and/or copper points; pigment should fully encircle the eyes, white must not dominate the head, and white body patches between the withers and tail or along the sides are not accepted"
    ],

    sheddingLevel:
      "High; the double coat sheds steadily throughout the year and drops heavy amounts of undercoat during seasonal coat blows",

    droolingLevel:
      "Low; tight, cleanly shaped lips and a dry head keep saliva minimal",

    distinctiveFeatures: [
      "Balanced, agile medium-sized herding frame slightly longer than tall, with moderate oval bone and clear differences between males and females without heaviness",
      "Preferred shoulder height of 20 to 23 inches for males and 18 to 21 inches for females, with overall quality prioritized over exact measurement",
      "Typical adult weight of 50 to 65 pounds for males and 40 to 55 pounds for females",
      "Clean, proportionate head with matching skull length and width, parallel skull and muzzle planes, moderate stop, rounded-tip muzzle, and a full scissor or level bite",
      "Almond-shaped eyes in brown, blue, amber, or flecked and marbled mixtures, bordered by black rims on blue merles and blacks or liver rims on red merles and reds",
      "High-set triangular ears of medium size that fold forward or to the side as a rose ear when alert, rather than standing upright or hanging flat",
      "Deep chest reaching the elbows, strong level back, gently sloping croup, and balanced shoulder and pelvic angulation",
      "Straight tail that may be naturally full-length, naturally short (bobtail), or docked where lawful, with short tails measuring up to four inches",
      "Compact oval paws with tightly arched toes, thick pads, and no rear dewclaws, built for rapid turns and sustained trotting",
      "Four base coat colours—blue merle, black, red merle, and red, with or without white and copper markings—with merle coats tending to darken with age"
    ]
  },

  temperament: {
    traits: [
      "Keenly intelligent, quick to learn, and strongly work-driven—able to outthink passive or inconsistent handlers",
      "Deeply devoted, lively, and affectionate toward its household, wanting to stay closely involved in daily routines",
      "Guided by an active herding instinct that can lead to circling or nipping at running children, cyclists, birds, or other animals if not given structured outlets",
      "Even-tempered and rarely quarrelsome, yet naturally alert, protective of home territory, and somewhat reserved when first meeting strangers",
      "Built with all-day endurance and a strong craving for mental tasks; becomes restless, noisy, or destructive when bored or left alone too long",
      "Responsive and eager to collaborate closely with an engaged handler in livestock work or canine sports"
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
        "Very high; a tireless working herder requiring at least 90 to 120 minutes—and frequently more—of vigorous daily physical movement combined with challenging mental engagement",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Ranch livestock herding or organized herding tests",
        "Fast-paced dog sports such as agility, obedience, rally, flyball, disc catching, dock diving, and scent tracking",
        "Long trail hikes, jogging once fully grown, and structured retrieval games in a spacious, securely fenced yard",
        "Daily obedience drills, trick sequences, nosework, and food puzzles to occupy its problem-solving mind"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush thoroughly once or twice a week—increasing to several times weekly during heavy seasonal shedding—with a pin brush, slicker brush, undercoat rake, and metal comb, paying close attention behind the ears, along the chest frill, and through the leg feathering.",

      bathing:
        "Bathe only when noticeably muddy or soiled using a gentle dog shampoo, as the weather-resistant coat sheds dried dirt easily.",

      notes: [
        "Avoid shaving the double coat close to the skin; its layered structure insulates against both cold rain and warm sun.",
        "Check the folded ears regularly for wax, burrs, grass awns, or signs of irritation.",
        "Keep nails trimmed neatly and inspect between the toes after outdoor runs.",
        "Brush the teeth several times a week with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; learns rapidly and eagerly with an attentive handler, yet its sharp initiative and high drive can overwhelm inconsistent beginners",

      tips: [
        "Start reward-based obedience, impulse control, and calm greeting habits early in puppyhood.",
        "Channel natural herding instincts into structured work—such as agility, rally, nosework, herding tests, or trick chains—so the dog does not try to herd children, joggers, or passing cars.",
        "Keep lessons lively, fair, and varied; repetitive drills quickly bore this sharp-minded breed.",
        "Hold off on repetitive high jumps or long runs on hard pavement until skeletal growth is complete to protect developing joints."
      ],

      socialization:
        "Early, steady, positive exposure to unfamiliar people, calm dogs, children, and busy places helps shape its natural caution around strangers into steady confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Four-season temperate, mountain, and cool rural climates where its climate-responsive undercoat performs naturally",
        "Roomy suburban or country homes with a large, securely fenced yard for daily active play",
        "Warm summer weather calls for vigorous outings during cool morning or evening hours, along with shade and plenty of fresh water"
      ],

      aloneTimeTolerance:
        "Low; closely attached to its people and wired for teamwork, an Australian Shepherd left isolated or under-stimulated for long stretches often develops separation distress, nuisance barking, or destructive chewing."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced commercial or veterinarian-formulated diet tailored for active medium-to-large working dogs.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to around six months old on a balanced growth formula that supports steady hip and elbow development.",
      adult:
        "Two measured meals per day to maintain lean muscle and steady energy.",
      senior:
        "Two measured meals per day adjusted for lower calorie burn and joint support."
    },

    guidelines:
      "Weigh or measure every ration carefully so this athletic 40-to-65-pound dog stays trim and well-muscled without extra weight straining its hips and elbows. Active ranch workers and sport competitors need noticeably more calories than less active family pets. Split adult food into two daily meals, account for training treats within the total daily intake, and keep clean water available at all times.",

    considerations: [
      "Confirm your dog's MDR1 (ABCB1) genetic status before using antiparasitics, anti-diarrheals like loperamide, sedatives, or chemotherapy drugs, and never give off-label or high-dose ivermectin.",
      "If a young Australian Shepherd shows unexplained slow growth, lethargy, anemia, or elevated urinary methylmalonic acid, ask a veterinarian about testing for intestinal cobalamin (vitamin B12) malabsorption (IGS).",
      "Keep growing puppies lean rather than plump, and switch foods gradually over five to seven days."
    ],

    note:
      "Daily calorie needs vary sharply between working ranch dogs and household companions; partner with a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Australian Shepherd is generally a hardy, energetic breed living roughly 12 to 15 years, with well-established orthopaedic, eye, and DNA screening options available to guide responsible breeding. Well-documented inherited conditions include Multidrug Sensitivity (MDR1 / ABCB1-1Δ 4-bp deletion, which can make homozygous dogs roughly 100 times more sensitive to high-dose ivermectin and vulnerable to loperamide, emodepside, acepromazine, and select chemotherapy agents), Hereditary Cataracts (HSF4 1-bp deletion, linked to roughly a 17-fold higher risk of bilateral cataracts in carriers and found at an 11.64% mutant allele frequency in a 2012–2022 European survey), Collie Eye Anomaly (CEA / NHEJ1 7799-bp deletion, 9.71% European allele frequency), Progressive Rod-Cone Degeneration (prcd-PRA, 1.58%), and Canine Multifocal Retinopathy 1 (CMR1 / BEST1, 0.53%). Additional DNA-testable conditions tracked in breed panels include Degenerative Myelopathy (DM / SOD1, 11.77% European allele frequency, though clinical expression depends on modifiers), Hyperuricosuria (HUU / SLC2A9), and Intestinal Cobalamin Malabsorption (IGS). Two breeding precautions are critical for welfare: avoiding merle-to-merle matings to prevent double-merle deafness and severe eye defects (officially prohibited in the United Kingdom since January 2013), and avoiding natural bobtail-to-bobtail matings because inheriting two copies of the TBXT:c.189C>G variant (31.74% European allele frequency) causes embryonic death or severe spinal anomalies. Hip dysplasia, elbow dysplasia, and complex multifactorial conditions such as idiopathic epilepsy, autoimmune thyroiditis, and certain senior cancers also warrant ongoing monitoring.",

    commonConditions: [
      "Multidrug Sensitivity (MDR1 / ABCB1-1Δ) — an established 4-bp deletion in ABCB1 that impairs the blood-brain-barrier P-glycoprotein pump, placing Australian Shepherds among the most frequently affected breeds worldwide; homozygous dogs risk severe neurotoxicity from high-dose ivermectin, loperamide, emodepside, acepromazine, and certain chemotherapy drugs, while carriers still require careful veterinary dosing",
      "Hereditary Cataracts (HSF4-associated) — a well-established inherited ocular disorder caused by a 1-bp deletion in HSF4 (autosomal dominant with incomplete penetrance); a 2009 study of nearly 400 Australian Shepherds linked the variant to an approximately 17-fold increased risk of bilateral cataracts (often appearing between 2 and 7 years of age), with an 11.64% mutant allele incidence in a 2012–2022 European cohort; because other genetic factors may also contribute, both DNA testing and annual eye exams remain necessary",
      "Collie Eye Anomaly (CEA / NHEJ1), Progressive Rod-Cone Degeneration (prcd-PRA), and Canine Multifocal Retinopathy 1 (CMR1 / BEST1) — scientifically documented inherited retinal and choroidal disorders (recorded at 9.71%, 1.58%, and 0.53% allele incidences respectively in a 2023 European survey), alongside iris colobomas and persistent pupillary membranes, managed through DNA screening and specialist eye exams",
      "Double-merle sensory defects and homozygous bobtail lethality (TBXT) — well-established breeding hazards: mating two merle parents can produce puppies with congenital deafness and severe eye malformations (officially prohibited in the United Kingdom since January 2013), while mating two natural bobtails (TBXT:c.189C>G, 31.74% European allele incidence) risks early embryonic loss or serious spinal defects",
      "Hip dysplasia and elbow dysplasia — developmental joint conditions targeted by core pre-breeding radiographic evaluations in both North America and Europe",
      "Degenerative Myelopathy (DM / SOD1), Hyperuricosuria (HUU / SLC2A9), and Intestinal Cobalamin Malabsorption (IGS) — DNA-testable neurological, urinary-stone, and vitamin B12 absorption conditions included in breed panels (DM reached 11.77% allele incidence in 2023 European testing, though clinical disease depends on additional modifiers)",
      "Idiopathic epilepsy, autoimmune thyroiditis, and senior cancers (such as hemangiosarcoma and lymphoma) — complex polygenic or multifactorial conditions monitored by breed health initiatives and routine veterinary screening"
    ],

    preventiveCare: [
      "Verify documented pre-breeding health clearances for both parents: official hip and elbow radiographs, annual veterinary ophthalmologist eye exams, DNA tests for MDR1, HSF4 cataracts, CEA, prcd-PRA, CMR1, DM, HUU, and IGS, and confirmation that neither merle-to-merle nor bobtail-to-bobtail matings took place.",
      "Record your dog's MDR1 (ABCB1) test result clearly in its veterinary file so risky drugs and unadjusted doses are avoided.",
      "Support healthy joint formation during puppyhood with controlled growth nutrition and moderated high-impact exercise until full maturity.",
      "Check folded ears weekly, brush the coat and teeth regularly, and keep up with annual veterinary exams, periodic eye checks, and senior thyroid or blood panels."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic evaluations for hip dysplasia and elbow dysplasia",
      "Annual eye examination by a board-certified veterinary ophthalmologist",
      "DNA testing for Multidrug Sensitivity (MDR1 / ABCB1-1Δ) for breeding decisions and safe veterinary medication choices",
      "DNA testing for Hereditary Cataracts (HSF4), Collie Eye Anomaly (CEA / NHEJ1), Progressive Rod-Cone Degeneration (prcd-PRA), and Canine Multifocal Retinopathy 1 (CMR1 / BEST1)",
      "Additional line-relevant DNA tests for Degenerative Myelopathy (DM / SOD1), Hyperuricosuria (HUU / SLC2A9), Intestinal Cobalamin Malabsorption (IGS), natural bobtail status (TBXT), plus adult autoimmune thyroid screening"
    ],

    dentalCare:
      "Brush the teeth several times weekly with canine enzymatic toothpaste and arrange routine veterinary dental checks to maintain healthy gums and teeth.",

    earCare:
      "Check the folded triangular ears weekly—and after outdoor trails or swimming—for wax, burrs, grass seeds, or redness, cleaning gently with a veterinarian-recommended cleanser when needed.",

    skinCare:
      "Brush down to the skin weekly (and more often during seasonal coat blows) to prevent mats, inspect for ticks or burrs after hikes, and shield pale unpigmented nose spots from intense sun."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Energetic, experienced handlers and outdoor families ready to dedicate 90 to 120 minutes or more every day to vigorous exercise and mental training",
      "Ranchers, farmers, and dog-sport enthusiasts interested in livestock herding tests, agility, obedience, rally, flyball, disc sports, or search and rescue",
      "Households with a roomy home and a large, securely fenced yard who welcome close daily companionship and weekly coat care",
      "Dog-savvy families with older children who can help redirect natural herding energy into structured games"
    ],

    notIdealFor: [
      "Low-activity households, compact city apartments, or unprepared first-time dog owners who underestimate an intensely bright, tireless herder",
      "Homes where a deeply people-oriented working dog would be left alone indoors for long workdays",
      "Families with toddlers who could be knocked over or nipped by exuberant herding instincts",
      "Owners who strongly dislike heavy seasonal shedding from a medium double coat"
    ]
  },

  funFacts: [
    "Despite its name, the Australian Shepherd was developed in the western United States—especially California—and got its name from Basque shepherds who reached America via Australia in the 1800s.",
    "Its eye-catching merle coats and quick trick-learning ability helped make the breed a familiar sight at post-World War II American rodeos, equestrian events, films, and television programs.",
    "Merle coat patterns are virtually one of a kind, and an Aussie's almond-shaped eyes can be brown, blue, amber, or even marbled with two or more colours in the same iris.",
    "Some Australian Shepherds are born with naturally short bobtails due to a dominant T-box gene variant; ethical breeders avoid pairing two bobtails—or two merles—together to prevent lethal embryonic or sensory defects.",
    "Because the MDR1 (ABCB1) multidrug-sensitivity variant is widespread in the breed, a simple cheek-swab DNA test serves as a lifelong veterinary safety reference for choosing safe medications."
  ],

  faq: [
    {
      question: "What kind of dog is an Australian Shepherd?",
      answer:
        "The Australian Shepherd ('Aussie') is a sharp-minded, nimble, medium-sized herding dog developed in the western United States from Basque sheepdogs that arrived by way of Australia. It is known for varied merle and solid coats, expressive eyes, all-day ranch endurance, and strong loyalty to active owners."
    },
    {
      question: "How big does an Australian Shepherd get?",
      answer:
        "Adult males typically stand 20 to 23 inches at the shoulder and weigh 50 to 65 pounds, while adult females typically stand 18 to 21 inches and weigh 40 to 55 pounds."
    },
    {
      question: "What is the typical lifespan of an Australian Shepherd?",
      answer:
        "With balanced nutrition, plenty of daily exercise, and regular veterinary care, Australian Shepherds commonly live 12 to 15 years."
    },
    {
      question: "Is an Australian Shepherd suited to apartment living or first-time owners?",
      answer:
        "Usually not. Because the breed has intense work drive, needs 90 to 120 minutes or more of vigorous daily physical and mental activity, and can quickly outsmart inconsistent handling, it fits best in a roomy home with a securely fenced yard and an active, experienced owner."
    },
    {
      question: "How much do Australian Shepherds shed and need grooming?",
      answer:
        "They shed moderately all year and heavily during seasonal undercoat blows. Thorough weekly brushing—more often while shedding—keeps the medium double coat tangle-free without shaving, alongside occasional baths, ear checks, nail trims, and toothbrushing."
    },
    {
      question: "How do Australian Shepherds behave with children and strangers?",
      answer:
        "They are affectionate and energetic with their own family and do well with older, dog-savvy children, provided their strong herding instinct is guided away from chasing or nipping. Around unfamiliar people, they tend to be watchful and somewhat reserved at first until well socialized."
    },
    {
      question: "Why should two merles or two natural bobtails never be bred together?",
      answer:
        "Pairing two merle dogs risks producing double-merle puppies with severe congenital deafness and blinding eye abnormalities, while pairing two natural bobtails risks early embryonic loss or serious spinal defects from inheriting two copies of the bobtail gene."
    },
    {
      question: "What health issues should Australian Shepherd owners watch for?",
      answer:
        "Primary documented concerns include Multidrug Sensitivity (MDR1 / ABCB1 medication safety), Hereditary Cataracts (HSF4), Collie Eye Anomaly (CEA / NHEJ1), prcd-PRA, CMR1, hip and elbow dysplasia, Degenerative Myelopathy (DM), Hyperuricosuria (HUU), Intestinal Cobalamin Malabsorption (IGS), idiopathic epilepsy, autoimmune thyroiditis, and certain senior cancers."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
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
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris (Domestic Dog) taxonomic record"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Domestic dog subspecies scientific name verified from NatureServe Explorer."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Aussie"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 342, AKC, and The Dog API."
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Herding"
        }
      ],
      verifiedOn: "2026-12-13",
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Western United States"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (United States) and regional development (Western United States, especially California) verified across FCI Standard No. 342, AKC, peer-reviewed literature, and The Dog API."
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
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (Basque Pyrenees heritage, 19th-century American West, rodeo and ranching roles)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesized in original prose from FCI Standard No. 342, FCI Nomenclature No. 342, AKC, peer-reviewed historical literature, and The Dog API."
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
      verifiedOn: "2026-12-13",
      note:
        "All proportions, marbled eye-colour range, breaking triangular ears, natural long/bobbed/docked tail rules, four colour bases, and disqualifications follow AKC Official Standard (1993) and FCI Standard No. 342 (2009)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-australian-shepherd-official-standard",
          role: "verified",
          locator: "Color: Blue merle, black, red merle, red — all with or without white markings and/or tan (copper) points; white body splashes disqualified."
        },
        {
          id: "fci-australian-shepherd-official-standard",
          role: "verified",
          locator: "COLOUR: Blue merle, black, red merle, red — all with or without white markings and/or tan (copper) markings."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 19 broad species-wide labels (including Brindle, Cream, Fawn, Gold / Yellow, Pied / Piebald, and Sable) that are not accepted breed colours."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official AKC and FCI breed standards govern accepted coat colours; broad species-wide colour labels from The Dog API are excluded."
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
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 51-58 cm, females 46-53 cm (metric equivalents of 20-23 in and 18-21 in)"
        }
      ],
      verifiedOn: "2026-12-13",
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
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 23-29 kg, females 18-25 kg (metric equivalents of 50-65 lb and 40-55 lb)"
        }
      ],
      verifiedOn: "2026-12-13",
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across AKC breed profile, The Dog API, and The Royal Kennel Club."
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
      verifiedOn: "2026-12-13",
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
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Intelligent, energetic, work-focused, loyal, devoted, athletic"
        }
      ],
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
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
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize AKC Official Standard, FCI Standard No. 342, RKC, USASA, SKK, and peer-reviewed genetics studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
