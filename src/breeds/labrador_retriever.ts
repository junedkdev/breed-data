import type { Breed } from "../schema/breed.types";

export const labrador_retriever: Breed = {
  slug: "labrador-retriever",
  name: "Labrador Retriever",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Lab",
    "Labrador",
    "Retriever (Labrador)",
    "Retriever du Labrador"
  ],

  group: "Retrievers, Flushing Dogs & Water Dogs (Sporting & Gundogs)",

  origin: {
    country: "Great Britain",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retriever_yellow_portrait.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labrador_Retriever_yellow_portrait.jpg",
      title: "Labrador Retriever yellow portrait.jpg",
      description:
        "Outdoor portrait of an adult yellow Labrador Retriever highlighting its wide, clean-cut skull, clear stop, warm brown eyes with a gentle intelligent gaze, close-set drop ears, and short thick double coat.",
      creator: "Franca",
      uploader: "Pharaoh Hound",
      capturedOn: "2006-12-06",
      uploadedOn: "2007-05-07",
      width: 1280,
      height: 960,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Franca, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Labrador_Retriever_yellow_portrait.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Labrador_Retrievers_black_and_chocolate.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Labrador_Retrievers_black_and_chocolate.jpg",
      title: "Labrador Retrievers black and chocolate.jpg",
      description:
        "Two adult Labrador Retrievers—one solid black and one deep chocolate—sitting outdoors side by side, showing their compact muscular frames, dense weather-repelling double coats, and warm, alert expressions.",
      creator: "dmealiffe",
      uploader: "Pharaoh Hound",
      capturedOn: "2006-03-05",
      uploadedOn: "2007-03-22",
      width: 1024,
      height: 768,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by dmealiffe, Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Labrador_Retrievers_black_and_chocolate.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A sturdy, compact, and famously friendly British retrieving dog with roots in Newfoundland water dogs, recognized everywhere for its thick rounded 'otter' tail, water-repelling double coat in black, yellow, or chocolate, enthusiasm for swimming, and all-round talent as a family companion, assistance dog, and field retriever.",

    description:
      "Commonly called the 'Lab,' the Labrador Retriever is a muscular, active, and highly adaptable large retriever built to combine cold-water stamina with a warm, outgoing nature. Compactly coupled with a wide deep chest, well-rounded barrel ribs, a level back, and strong hindquarters that power straight, effortless strides, it carries solid bone and athletic strength without looking heavy or overweight. The clean-cut head features a wide skull, a clear stop, a sturdy non-snipy muzzle with wide nostrils, neat curving non-pendulous lips, a complete regular scissor bite, medium-sized brown or hazel eyes full of kindly intelligence, and drop ears set rather far back that lie neatly beside the head. Two cold-water hallmarks immediately set the breed apart: a short, thick, fairly hard double coat over a weather-repelling undercoat in wholly black, yellow (from pale cream to rich fox red), or liver/chocolate, and a medium-length, feather-free 'otter' tail that is thick at the base and densely furred all around. Equally at home retrieving waterfowl with a gentle mouth, guiding or assisting people, working search-and-rescue, or joining active family outings, the Labrador is one of the world's most versatile companions.",

    history:
      "Although refined into its modern form in Great Britain, the Labrador Retriever traces its roots across the North Atlantic to the St. John's Water Dogs of Newfoundland, where hardy short-coated dogs helped coastal fishermen pull in nets, retrieve escaped fish, and fetch downed waterfowl from freezing seas. During the early 1800s, British sportsmen—most notably the Earls of Malmesbury and the Dukes of Buccleuch—admired these tireless water dogs and brought them to hunting estates in England and Scotland, with the Earl of Malmesbury credited for giving the breed its name. British breeders carefully shaped its gentle retrieving mouth, steady temperament, and water-working drive, founding the first dedicated British breed club in 1916, gaining official recognition in the United States in 1917, and earning full international recognition in December 1954. Over the last century, mild stylistic differences developed between stockier, heavier-boned lines and leaner, longer-legged field lines—all within one single breed—as the Labrador grew into one of the globe's most beloved family companions and its leading breed for guide, service, detection, and rescue work.",

    originalPurpose:
      "Retrieving waterfowl and upland game with a gentle mouth across cold coastal waters, wetlands, and fields, descending from Newfoundland fishermen's water-retrieving dogs.",

    currentRoles: [
      "Friendly, devoted family companion",
      "Guide, mobility, medical-alert, service, and therapy assistance dog",
      "Search-and-rescue, explosives, narcotics, and conservation scent-detection dog",
      "Working waterfowl and upland retrieving gundog",
      "All-round canine-sports partner in hunt tests, dock diving, obedience, rally, agility, and tracking"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 56,
        max: 57
      },
      female: {
        min: 54,
        max: 56
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 65,
        max: 80
      },
      female: {
        min: 55,
        max: 70
      }
    },

    lifespanYears: {
      min: 11,
      max: 13
    },

    coatType:
      "Short, straight, very thick double coat free of wave or feathering that feels fairly hard to the touch, backed by a soft, dense, weather-repelling undercoat built to shed icy water and protect against tough brush.",

    coatLength: "Short",

    coatColors: [
      "Wholly black",
      "Wholly yellow (from pale cream through deep fox red, with subtle shading allowed on ears, back, and underside)",
      "Wholly liver / chocolate (from light to dark chocolate)",
      "A small white spot on the chest and the back of the front pasterns is allowed; dilute colours (silver, charcoal, champagne), brindle, tan markings, or other colour patterns are not permitted"
    ],

    sheddingLevel:
      "High; the thick, water-repelling double coat sheds steadily throughout the year and drops its dense undercoat heavily during seasonal changes",

    droolingLevel:
      "Low; clean cheeks, curving non-pendulous lips, and a trim throat without heavy dewlap keep everyday drooling minimal, though excitement around food may trigger brief drooling",

    distinctiveFeatures: [
      "Compact, strongly built, highly active large retriever with sturdy bone and athletic substance—never cloddy or overweight",
      "Ideal withers height of 56 to 57 cm for males and 54 to 56 cm for females",
      "Adult working weight typically 65 to 80 pounds for males and 55 to 70 pounds for females",
      "Deep, wide chest with well-rounded barrel ribs formed by rib structure rather than excess fat, level backline, short strong loin, and muscular non-sloping hindquarters",
      "Hallmark 'otter' tail—very thick at the base, tapering steadily to medium length (not extending past the hock), free of feathering, densely covered all around for a rounded shape, and carried cheerfully without curling over the back (docked tails are disqualified)",
      "Clean-cut broad skull without fleshy cheeks, clear stop, sturdy non-snipy muzzle of matching length, wide nostrils, and strong jaws meeting in a complete regular scissor bite (black nose and eye rims in black and yellow dogs; brown in chocolates; wholly pink unpigmented nose or eye rims are disqualified)",
      "Medium-sized, well-spaced brown or hazel eyes projecting a warm, friendly, intelligent look",
      "Medium-sized, neither heavy nor large drop ears set fairly far back and hanging neatly close to the head",
      "Long, well-angled shoulders roughly matching upper-arm length (near 90 degrees), straight well-boned front legs set well under the chest, well-let-down hocks, and compact round feet with arched toes and thick pads",
      "Short, thick, weather-repelling double coat in wholly black, yellow (cream to fox red), or liver/chocolate"
    ]
  },

  temperament: {
    traits: [
      "Warm, outgoing, even-tempered, and deeply affectionate with family, children, and visitors alike, showing no aggression or undue timidity",
      "Bright, attentive, trainable, and eager to cooperate, making it a premier service, therapy, and working partner",
      "Lively, playful, and youthful well into adulthood, happiest when included in daily family activities",
      "Endowed with a keen scenting nose, a famously gentle 'soft mouth' for carrying items, and a strong love of swimming and retrieving",
      "Normally friendly and sociable around other dogs when well socialized",
      "Highly food-driven—a major asset during positive training, yet requiring careful household management to curb counter-surfing and weight gain",
      "Barks moderately to greet or announce visitors rather than nonstop, acting as a cheerful greeter rather than a fierce guard dog"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 5,
      withStrangers: 5,
      protectiveness: 2,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a lively, athletic working retriever needing substantial daily running, swimming, and retrieving (often two hours or more for fit adults) to prevent restlessness or destructive chewing",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Energetic swimming and water- or land-retrieving sessions with bumpers, balls, or fetching toys",
        "Long brisk daily trail walks, hikes, and jogging once skeletal growth is complete",
        "Organized canine sports including hunt tests, dock diving, obedience, rally, agility, and scent tracking",
        "Puzzle feeders, nose-work games, and upbeat obedience drills to keep an active brain engaged"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Easy-care, dirt-shedding short coat—brush once a week with a rubber curry or slicker brush to remove loose hair, stepping up to daily brushing during heavy spring and autumn undercoat sheds.",

      bathing:
        "Bathe only when noticeably muddy or smelly with a gentle canine shampoo, avoiding frequent washes that strip the coat's natural water-repelling oils.",

      notes: [
        "Check and dry the close-hanging drop ears thoroughly every week—and after every swim—since outer ear infections are one of the breed's most common veterinary issues.",
        "Keep strong nails trimmed regularly if hard surfaces or trails do not wear them down.",
        "Brush teeth several times a week with enzymatic dog toothpaste to help prevent tartar and gum disease.",
        "Dry the dense double coat well after swimming or rain to lower the chance of damp skin hot spots."
      ]
    },

    training: {
      difficulty:
        "Easy; eager to please, quick to learn, and strongly motivated by food and retrieving play, though energetic adolescent strength and mouthiness benefit from early, steady manners training",

      tips: [
        "Start positive, reward-based puppy socialization and obedience classes early to establish calm greetings and polite leash walking before full adult strength arrives.",
        "Offer sturdy chew toys and structured fetching games to channel its natural soft-mouthed urge to carry things.",
        "Use measured kibble from daily meals as training treats instead of extra high-calorie snacks to protect lean body weight.",
        "Safeguard developing large-breed joints by holding off on forced long-distance running or repetitive high jumping until growth plates close around 14 to 18 months."
      ],

      socialization:
        "Early, calm exposure to varied people, polite dogs, children, and busy places turns exuberant puppy friendliness into composed, reliable manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, coastal, and four-season temperate climates—its dense, weather-repelling double coat thrives in cold water and crisp autumn fields",
        "Spacious suburban or rural houses with securely fenced yards and ready access to trails or safe swimming areas",
        "Hot, humid summers call for shifting energetic fetch and running to cool early mornings or evenings, with reliable shade, fresh drinking water, and swimming breaks"
      ],

      aloneTimeTolerance:
        "Low; deeply people-oriented and happiest at the centre of family life, a Labrador Retriever left alone and under-exercised for long hours can quickly develop chewing, digging, or separation stress."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality large-breed dog food, starting with a controlled-calcium large-breed puppy formula during growth and strictly measured adult portions to prevent weight gain.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day up to about six months of age on a controlled large-breed growth diet to support steady bone and joint development.",
      adult:
        "Two measured meals per day—often served in a slow-feeder bowl—to slow rapid gulping and avoid oversized single meals.",
      senior:
        "Two portion-controlled, lower-calorie meals per day matched to slower metabolism and senior joint comfort."
    },

    guidelines:
      "Careful calorie control is vital for the Labrador Retriever: peer-reviewed genetic studies discovered a 14-base-pair deletion in the POMC appetite-regulation gene (at roughly a 12% allele frequency in studied Labradors, and even higher in assistance-dog lines) that dampens fullness signals and fuels strong food motivation and weight gain. Weigh every meal accurately, keep ribs easy to feel beneath the dense coat without extra fat, count training treats inside the daily allowance, and keep cool fresh water available continuously.",

    considerations: [
      "Keep both growing puppies and adult dogs lean—carrying extra weight noticeably worsens hip dysplasia, elbow dysplasia, cruciate ligament tears, and arthritis.",
      "Because this large, deep-chested breed faces risk of gastric dilatation-volvulus (GDV / bloat), split adult food into two meals, use a slow-feeder bowl for fast eaters, and encourage calm rest before and after eating.",
      "Keep dog food bags, pantry items, and household rubbish safely closed away, since food-focused Labradors readily overeat or swallow unsafe objects.",
      "Switch gradually between diet formulas over five to seven days to avoid stomach upset."
    ],

    note:
      "Daily calorie requirements vary widely between lean field-working dogs, assistance dogs carrying the POMC variant, and lower-activity household pets. Work with a veterinarian to set exact meal portions."
  },

  health: {
    overview:
      "The Labrador Retriever typically lives 11 to 13 years; a large 2018 UK primary-care study of 33,320 Labradors found an overall median lifespan of 12.0 years (12.1 years in non-chocolate dogs compared with 10.7 years in chocolate dogs), with musculoskeletal disorders and cancer as the top causes of death, and outer ear infections (10.4%), overweight or obesity (8.8%), and degenerative joint disease (5.5%) as the most common clinical diagnoses. Supported by extensive canine genetics research, careful breeding programmes pair radiographic hip and elbow evaluations and specialist veterinary ophthalmologist eye exams with DNA screening for several established recessive conditions: Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt retinal disease (STGD / ABCA4), Macular Corneal Dystrophy (MCD), and the dilute coat locus (D locus). Cruciate ligament tears, POMC-linked weight gain, heart conditions, ear and skin infections (notably more frequent in chocolate dogs in UK primary-care data), and deep-chested bloat precautions round out proactive care.",

    commonConditions: [
      "Hip dysplasia, elbow dysplasia, degenerative joint disease, and cranial cruciate ligament rupture (CCLR) — major joint concerns in active large retrievers (degenerative joint disease appeared in 5.5% of UK primary-care Labradors, and musculoskeletal disease accounted for 24.5% of recorded deaths); hip and elbow X-rays are core pre-breeding checks, and lean body weight reduces joint stress (preliminary research also suggests neutering at one year or younger may raise CCLR risk, especially in females)",
      "Overweight and obesity (POMC-linked) — recorded in 8.8% of UK primary-care Labradors (and higher in neutered males); a landmark 2016 study mapped a 14-bp deletion in POMC exon 3 (~12% allele frequency in studied groups, higher in assistance lines) that impairs satiety peptides and strongly raises appetite and body fat",
      "Outer ear infections (otitis externa) and moist skin hot spots (pyo-traumatic dermatitis) — otitis externa was the most common primary-care diagnosis in UK Labradors (10.4% overall); in that 2018 UK study, chocolate Labradors had significantly higher rates of both otitis externa (23.4% vs. 12.8% in black and 17.0% in yellow dogs) and pyo-traumatic dermatitis (4.0% vs. 1.1% in black and 1.6% in yellow dogs)",
      "Exercise-Induced Collapse (EIC, DNM1-related) — an established autosomal-recessive neuromuscular disorder mapped in 2008 to a dynamin-1 (DNM1) mutation, causing non-painful hind-leg weakness and collapse after 5 to 20 minutes of intense excitement or exertion; preventable through pre-breeding DNA screening",
      "Centronuclear Myopathy (CNM, PTPLA/HACD1-related) — an autosomal-recessive early-onset skeletal muscle-wasting disorder caused by a founder SINE insertion in PTPLA (a 2012 multi-country survey of 1,757 Labradors found a 13.9% overall carrier rate: 19% UK, 13% USA, 11.5% Canada); preventable through DNA testing",
      "Inherited eye diseases (prcd-PRA, Stargardt disease / ABCA4 c.4176insC, Macular Corneal Dystrophy / MCD, and cataracts) — progressive retinal and corneal conditions actively reduced via periodic veterinary ophthalmologist exams and pre-breeding DNA tests",
      "Hereditary Nasal Parakeratosis (HNPK, SUV39H2-related) and Skeletal Dysplasia 2 (SD2, COL11A2-related) — established autosomal-recessive breed-specific conditions causing dry crusting and cracking on the nose tip (SUV39H2 c.972T>G; p.N324K) or mild short-legged dwarfism mainly in working lines (COL11A2 c.143G>C; p.R48P, ~12% European carrier rate at discovery); both preventable via DNA screening",
      "Gastric dilatation-volvulus (GDV / bloat), cancer (neoplasia), and heart conditions — emergency stomach twisting in deep-chested dogs, senior cancers (21.1% of deaths in UK primary-care data), and congenital or adult-onset cardiac disorders"
    ],

    preventiveCare: [
      "Verify documented pre-breeding health clearances for both parents: radiographic hip and elbow evaluations, periodic board-certified veterinary ophthalmologist eye exams, DNA tests for Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), and the dilute coat locus (D locus), plus line-relevant DNA tests for Stargardt disease (ABCA4), Skeletal Dysplasia 2 (SD2), Macular Corneal Dystrophy (MCD), and a veterinary cardiologist heart exam.",
      "Keep puppies and adults lean throughout life using measured rations and slow-feeder bowls to lower the risks of obesity, arthritis, cruciate-ligament tears, and bloat.",
      "Check and dry drop ears thoroughly after every swim (especially in chocolate-coated dogs), dry the thick double coat after wet outings, and brush teeth regularly.",
      "Avoid forced high-impact jumping or long runs until skeletal growth finishes, discuss spay/neuter timing with your veterinarian, and maintain annual checkups, core vaccines, and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia and elbow dysplasia evaluations",
      "Periodic eye examination by a board-certified veterinary ophthalmologist",
      "DNA tests for Exercise-Induced Collapse (EIC / DNM1) and Centronuclear Myopathy (CNM / PTPLA)",
      "DNA tests for Progressive Retinal Atrophy (prcd-PRA), Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt disease (STGD / ABCA4), and Macular Corneal Dystrophy (MCD)",
      "Dilute coat locus (D locus) DNA test to confirm authentic non-dilute pigmentation and congenital/advanced heart exam by a veterinary cardiologist"
    ],

    dentalCare:
      "Brush teeth several times a week with enzymatic dog toothpaste and arrange regular veterinary dental exams to help prevent periodontal disease (noted in 4.2% of UK primary-care Labradors) and preserve the full scissor bite.",

    earCare:
      "Check and gently dry the close-hanging drop ears weekly—and thoroughly after every swim or bath—to clear trapped moisture and wax and reduce outer ear infections.",

    skinCare:
      "Brush the dense double coat weekly (daily during heavy sheds), dry the undercoat well after swimming, and check the skin for moist hot spots (pyo-traumatic dermatitis), ticks, or benign fatty lumps (lipomas) in older dogs."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families with children looking for a joyful, patient, outgoing, and deeply affectionate companion",
      "Dedicated first-time dog owners ready to commit to early obedience classes, strict portion measuring, and 90 to 120 minutes of vigorous daily exercise",
      "Waterfowl hunters, swimmers, hikers, and canine-sports enthusiasts participating in hunt tests, dock diving, obedience, rally, or agility",
      "Assistance, therapy, and search-and-rescue teams needing a remarkably trainable, food-motivated, gentle-mouthed partner"
    ],

    notIdealFor: [
      "Low-activity households or small apartments unable to meet high daily running, swimming, and retrieving needs",
      "Homes unwilling to handle steady year-round shedding and heavy seasonal undercoat moults",
      "Owners who must leave a deeply social dog alone indoors for long workdays without daytime company or exercise",
      "People looking for a wary, fierce territorial guard dog rather than a warm greeter"
    ]
  },

  funFacts: [
    "Despite its name, the Labrador Retriever's ancestors came mostly from Newfoundland—where coastal fishermen relied on short-coated St. John's Water Dogs to haul nets and retrieve ducks from freezing water—before British nobles such as the Earl of Malmesbury refined and named the breed in Great Britain.",
    "Its thick, rounded, feather-free 'otter' tail works like a built-in rudder in choppy cold water, helping the dog steer smoothly during long retrieves.",
    "In 2016, University of Cambridge scientists found a genetic reason many Labradors act endlessly hungry: a 14-base-pair deletion in the POMC appetite gene—present at about 12% allele frequency overall and even more common in assistance-dog lines—weakens fullness signals while boosting food-reward trainability.",
    "Only three wholly solid coat colours belong to the breed—black, yellow (from pale cream to rich fox red), and liver/chocolate—and a single litter can naturally include puppies of all three shades.",
    "A major 2018 UK veterinary study of more than 33,000 Labrador Retrievers found that chocolate Labradors had a shorter median lifespan (10.7 years compared with 12.1 years in black and yellow dogs) and roughly double the rate of ear infections and skin hot spots, likely linked to narrower breeding pools selected for the recessive brown coat."
  ],

  faq: [
    {
      question: "What is a Labrador Retriever?",
      answer:
        "The Labrador Retriever ('Lab') is a sturdy, compact, outgoing large retrieving dog refined in Great Britain from Newfoundland water dogs. It is prized worldwide for its water-repelling double coat, thick rounded 'otter' tail, gentle mouth, and versatility as a family pet, hunter, and service dog."
    },
    {
      question: "How tall and heavy is a Labrador Retriever?",
      answer:
        "Adult males ideally stand 56 to 57 cm at the withers and typically weigh 65 to 80 pounds in working condition, while adult females ideally stand 54 to 56 cm and typically weigh 55 to 70 pounds."
    },
    {
      question: "How long does a Labrador Retriever live?",
      answer:
        "Labrador Retrievers typically live 11 to 13 years, with a large 2018 UK veterinary study reporting an overall median lifespan of 12.0 years (longer in black and yellow dogs than in chocolate dogs). Keeping a Lab lean is one of the strongest ways to support a long, healthy life."
    },
    {
      question: "What colours do Labrador Retrievers come in—are 'silver' or 'fox red' Labradors accepted?",
      answer:
        "Only three solid colours are accepted: wholly black, wholly yellow, and wholly liver/chocolate. Fox red is a deep, rich shade of yellow and is fully accepted, while dilute shades like silver, charcoal, and champagne are not accepted."
    },
    {
      question: "Can a Labrador Retriever live in an apartment?",
      answer:
        "Usually not. Although relaxed and affectionate indoors once well exercised, its solid 55- to 80-pound frame, high energy, and need for 90 to 120 minutes of vigorous daily running, swimming, or retrieving suit a large house with a securely fenced yard far better than an apartment."
    },
    {
      question: "Do Labrador Retrievers shed a lot, and how much grooming do they need?",
      answer:
        "Yes—they shed steadily year-round and blow their dense undercoat heavily twice a year. Even so, coat upkeep is simple: weekly brushing (daily during seasonal sheds), occasional baths, routine nail trims, regular toothbrushing, and careful ear drying after every swim."
    },
    {
      question: "Are Labrador Retrievers good for first-time owners and families with children?",
      answer:
        "Yes—their kindly, outgoing, patient, and eager-to-please temperament makes them wonderful partners for active families and committed first-time owners who invest in early obedience classes and strict meal measuring."
    },
    {
      question: "What are the main health concerns for a Labrador Retriever?",
      answer:
        "Primary documented health concerns include hip and elbow dysplasia, cruciate ligament tears, POMC-linked obesity, outer ear infections and hot spots (especially in chocolate dogs), deep-chested bloat (GDV), senior cancers, and several DNA-testable recessive conditions: Exercise-Induced Collapse (EIC / DNM1), Centronuclear Myopathy (CNM / PTPLA), prcd-PRA, Hereditary Nasal Parakeratosis (HNPK / SUV39H2), Skeletal Dysplasia 2 (SD2 / COL11A2), Stargardt disease (ABCA4), and Macular Corneal Dystrophy (MCD)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-labrador-retriever-official-standard",
    "fci-labrador-retriever-nomenclature",
    "rkc-retriever-labrador-standard",
    "rkc-retriever-labrador-profile",
    "akc-labrador-retriever-official-standard",
    "akc-labrador-retriever-breed-profile",
    "lrc-labrador-retriever-health",
    "lrc-labrador-retriever-faqs",
    "skk-labrador-retriever-profile",
    "pmc-raffan-2016-labrador-pomc-obesity",
    "pmc-mcgreevy-2018-uk-labrador-epidemiology",
    "pubmed-patterson-2008-labrador-dnm1-eic",
    "pmc-maurer-2012-labrador-ptpla-cnm",
    "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
    "pubmed-frischknecht-2013-labrador-col11a2-sd2",
    "pmc-makelainen-2019-labrador-abca4-stargardt",
    "pmc-cclr-dnm1-labrador-2017",
    "wikimedia-labrador-retriever-yellow-portrait-franca",
    "wikimedia-labrador-retrievers-black-chocolate-dmealiffe"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic entry: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog scientific name verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-retriever-labrador-standard",
          role: "verified",
          locator: "Official Royal Kennel Club breed name: Retriever (Labrador)"
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Official multilingual names: LABRADOR RETRIEVER (EN/DE/ES), RETRIEVER DU LABRADOR (FR)"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Common short forms: Lab / Labrador"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Lab"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across The Royal Kennel Club, FCI Nomenclature No. 122, AKC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 8 Retrievers, Flushing dogs, Water dogs; Section 1 Retrievers; With working trial."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group label formulated cleanly without registry names or working-trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GREAT BRITAIN."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.origin: Newfoundland, Canada"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official country of origin (Great Britain) follows FCI Standard No. 122 and FCI Nomenclature No. 122; The Dog API lists ancestral Newfoundland, Canada, which is detailed in overview.history."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 122 and The Royal Kennel Club designate Great Britain as a whole without restricting official origin to a single British county or region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (strongly built, short-coupled, very active, precluding excessive body weight/substance), BEHAVIOUR/TEMPERAMENT (soft mouth, keen lover of water, adaptable, kindly), TAIL ('Otter' tail), COAT, COLOUR"
        },
        {
          id: "fci-labrador-retriever-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-12-24"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Early patrons including the Earl of Malmesbury naming the breed; first UK breed club founded in 1916; pet, service, guide, and working gundog roles"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Newfoundland fisherman's waterdog heritage, early 1800s English noble imports, 1917 AKC recognition, search-and-rescue / detection / assistance roles"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "Show-style vs. field-style variations within one single breed"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (St. John's Water Dogs in Newfoundland refined in 1800s England; athletic friendly retriever)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose from FCI Standard No. 122 (2026), FCI Nomenclature No. 122, RKC, AKC, LRC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "HEAD (broad skull, clean-cut without fleshy cheeks, defined stop, wide nostrils, powerful non-snipy muzzle, perfect regular complete scissor bite), EYES (brown or hazel), EARS (not large/heavy, close to head, set rather far back), NECK, BODY (level topline, barrel ribs not from excess weight), TAIL ('Otter' tail, thick base tapering to tip, no feathering, never curled over back), LIMBS/FEET (straight forelegs, round compact well-arched toes), COAT (short dense fairly hard, no wave/feathering, weather-resistant undercoat), COLOUR (wholly black, yellow cream to fox red, liver/chocolate light to dark; small white spot on chest and rear of pasterns permissible; any other colour unacceptable)"
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "90-degree shoulder-to-upper-arm angle, curving non-pendulous lips, disqualifications (pink unpigmented nose, unpigmented eye rims, tail docking, non-standard colours/tan points/brindle)"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Identifies silver, charcoal, and champagne as non-breed-standard dilute colours"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, otter tail, dense weather-resistant double coat, three solid colours, and disqualifications follow FCI Standard No. 122 (2026), RKC Standard (2025), and AKC Official Standard (1994)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "SIZE: Ideal height at the withers: Males: 56 – 57 cm. Females: 54 – 56 cm."
        },
        {
          id: "rkc-retriever-labrador-standard",
          role: "cited",
          locator: "RKC Standard (2025-04-01) lists dogs 56-57 cms (22-22½ ins) and bitches 55-56 cms (21½-22 ins)."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately publishes 22.5 to 24.5 inches (males) and 21.5 to 23.5 inches (females)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: 57–62 cm (male), 55–60 cm (female)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in centimetres (males 56 to 57 cm, females 54 to 56 cm) from FCI Standard No. 122 (2026-10-06); The Dog API lists taller metric figures (57–62 cm males, 55–60 cm females)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Size, Proportion and Substance: Approximate weight of dogs and bitches in working condition: dogs 65 to 80 pounds; bitches 55 to 70 pounds."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Weight: 65-80 pounds (male), 55-70 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 29–36 kg (male), 25–32 kg (female)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Neither FCI Standard No. 122 nor The Royal Kennel Club Breed Standard publishes numerical weight bounds; preserved verbatim in pounds (males 65 to 80 lb, females 55 to 70 lb) from the AKC Official Standard rather than The Dog API's metric conversion (29–36 kg / 25–32 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 11-13 years."
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): Overall median UK longevity of 12.0 years (IQR 9.9-13.8); 12.1 years in non-chocolate vs. 10.7 years in chocolate Labradors."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span: 10-12 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile (11–13 years) and corroborated by large UK veterinary primary-care survival data (12.0-year median); The Dog API lists 10–12 years."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "COLOUR: Wholly black, yellow (light cream to fox red), or liver/chocolate (light to dark); small white spot on chest and rear of front pasterns permissible; any other colour unacceptable."
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed standard colours: Black, Chocolate, Liver, Yellow; non-breed-standard dilute colours: Charcoal, Champagne, Silver."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours returned a generic 19-colour species list including disallowed colours (blue, brindle, merle, pied, sable, tricolour, white, etc.)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official FCI, RKC, and AKC coat-colour rules take precedence over The Dog API's generic species-wide colour list."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Grooming: Thick, water-repellant double coat that sheds heavily."
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Short; Grooming Once a week."
        },
        {
          id: "skk-labrador-retriever-profile",
          role: "verified",
          locator: "Skötsel: Dirt-repelling short coat; brush with rubber-bristle brush during seasonal shedding."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Head: Clean-cut and free from fleshy cheeks; lips should not be squared off or pendulous, but fall away in a curve toward the throat; Neck free from throatiness."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Non-pendulous curving lips and throatiness-free neck keep everyday drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Good-tempered, very agile, excellent nose, soft mouth, keen lover of water, adaptable devoted companion, intelligent, keen and biddable with strong will to please, kindly nature with no trace of aggression or undue shyness."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Temperament: Kindly, outgoing, tractable nature; eager to please and non-aggressive towards man or animal."
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "Documents elevated food motivation associated with the POMC 14-bp deletion in Labrador Retrievers."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: friendly, outgoing, energetic, intelligent, gentle, eager to please"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Active, friendly, outgoing, affectionate with family, good with children and other dogs, eager to please, high energy"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Friendly, outgoing, strongly human-oriented, tractable"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented maximum friendliness, family affection, trainability, and exuberant sporting energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Occasional baths, regular nail trims, frequent toothbrushing, lots of daily exercise (retrieving and swimming), early socialization and puppy training classes"
        },
        {
          id: "skk-labrador-retriever-profile",
          role: "cited",
          locator: "Easy-care dirt-repelling coat brushed with rubber-bristle brush during shedding; avoid frequent harsh shampooing to preserve coat texture"
        }
      ],
      verifiedOn: null,
      note:
        "General active-retriever care combining vigorous daily exercise and early puppy manners with simple weekly brushing and thorough post-swim ear drying."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Exuberant, very energetic breed that needs lots of exercise every day; under-exercised Labs become hyperactive or destructive."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for active adult Labradors"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; fit working adults comfortably exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Exercise: More than 2 hours per day."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "COAT: Short, dense, fairly hard outer coat with weather-resistant undercoat."
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Soft, weather-resistant undercoat providing protection from water, cold, and all types of ground cover."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "Strongly human-oriented companions that require regular companionship and are not well suited to long periods alone."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "Cell Metab 2016 (PMC4873617): 14-bp deletion in canine POMC (~12% allele frequency, higher in assistance dogs) disrupts beta-MSH and beta-endorphin, significantly increasing body weight, adiposity, and food motivation."
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): Overweight/obesity recorded in 8.8% of primary-care UK Labradors (higher in neutered males: 11.4% vs. 4.1% entire)."
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Deep-chested bloat (GDV) awareness."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Strict portion control and obesity prevention are directly grounded in peer-reviewed POMC genetics and UK veterinary primary-care prevalence data."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2018 (PMC6196571): 33,320 UK Labradors; median lifespan 12.0 yr (12.1 yr non-chocolate vs. 10.7 yr chocolate); top diagnoses otitis externa (10.4%; 23.4% chocolate), overweight/obesity (8.8%), degenerative joint disease (5.5%); top causes of death musculoskeletal (24.5%) and neoplasia (21.1%)."
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "RKC Good Practice & Best Practice tests: Hips, Elbows, Eye Scheme, CNM, EIC, MCD, prcd-PRA, SD2, STGD, HNPK, and Dilute coat DNA test."
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "verified",
          locator: "LRC/OFA CHIC required screenings: Hips, Elbows, Ophthalmologist Eyes, EIC DNA, CNM DNA, Dilute (dd) DNA; recommended prcd-PRA DNA and Congenital/Advanced Cardiac Exam."
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC 14-bp deletion and obesity/appetite."
        },
        {
          id: "pubmed-patterson-2008-labrador-dnm1-eic",
          role: "verified",
          locator: "Nat Genet 2008 (PMID 18806795): DNM1 mutation causing Exercise-Induced Collapse (EIC)."
        },
        {
          id: "pmc-maurer-2012-labrador-ptpla-cnm",
          role: "verified",
          locator: "PLoS One 2012 (PMC3465307): PTPLA founder mutation causing Centronuclear Myopathy (CNM; 13.9% carrier rate globally across 1,757 tested Labradors)."
        },
        {
          id: "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
          role: "verified",
          locator: "PLoS Genet 2013 (PMC3789836): SUV39H2 c.972T>G (p.N324K) causing Hereditary Nasal Parakeratosis (HNPK)."
        },
        {
          id: "pubmed-frischknecht-2013-labrador-col11a2-sd2",
          role: "verified",
          locator: "PLoS One 2013 (PMID 23527306): COL11A2 c.143G>C (p.R48P) causing Skeletal Dysplasia 2 (SD2)."
        },
        {
          id: "pmc-makelainen-2019-labrador-abca4-stargardt",
          role: "verified",
          locator: "PLoS Genet 2019 (PMC6424408): ABCA4 c.4176insC loss-of-function mutation causing canine Stargardt retinal disease."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes large-scale UK primary-care epidemiology, RKC and LRC/OFA CHIC testing panels, and seven peer-reviewed molecular genetics publications without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "Primary-care prevalence of otitis externa (10.4%; 23.4% chocolate), overweight/obesity (8.8%), degenerative joint disease (5.5%), pyo-traumatic dermatitis (4.0% chocolate), and mortality causes (musculoskeletal 24.5%, neoplasia 21.1%)"
        },
        {
          id: "pmc-cclr-dnm1-labrador-2017",
          role: "verified",
          locator: "Cranial cruciate ligament rupture (CCLR) prevalence and preliminary association with early sterilization (<=1 year, especially in females)"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC 14-bp deletion driving appetite and obesity"
        },
        {
          id: "pubmed-patterson-2008-labrador-dnm1-eic",
          role: "verified",
          locator: "DNM1 Exercise-Induced Collapse (EIC)"
        },
        {
          id: "pmc-maurer-2012-labrador-ptpla-cnm",
          role: "verified",
          locator: "PTPLA Centronuclear Myopathy (CNM)"
        },
        {
          id: "pmc-jagannathan-2013-labrador-suv39h2-hnpk",
          role: "verified",
          locator: "SUV39H2 Hereditary Nasal Parakeratosis (HNPK)"
        },
        {
          id: "pubmed-frischknecht-2013-labrador-col11a2-sd2",
          role: "verified",
          locator: "COL11A2 Skeletal Dysplasia 2 (SD2)"
        },
        {
          id: "pmc-makelainen-2019-labrador-abca4-stargardt",
          role: "verified",
          locator: "ABCA4 Stargardt retinal disease (STGD)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Clearly stratifies primary-care population prevalences (ear infections, obesity, DJD, hot spots, cancer), molecularly characterized recessive genetic disorders (DNM1 EIC, PTPLA CNM, SUV39H2 HNPK, COL11A2 SD2, ABCA4 STGD, prcd-PRA, MCD), and deep-chested GDV/cardiac precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Pre-breeding hip, elbow, eye, EIC, CNM, dilute, prcd-PRA, and cardiac clearances"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Weight control and ear/skin hygiene—especially in chocolate Labradors"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Labrador Retrievers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "RKC Good Practice & Best Practice tests: Hips, Elbows, Eye Scheme, CNM, EIC, MCD, prcd-PRA, SD2, STGD, HNPK, and Dilute coat DNA test."
        },
        {
          id: "lrc-labrador-retriever-health",
          role: "verified",
          locator: "LRC/OFA CHIC health clearances: Hips, Elbows, Ophthalmologist Eyes, EIC DNA, Dilute D-locus DNA, CNM DNA, prcd-PRA DNA, and Congenital/Advanced Cardiac Exam."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes Royal Kennel Club and Labrador Retriever Club / OFA CHIC screening panels without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Periodontal disease recorded in 4.2% of primary-care UK Labradors."
        },
        {
          id: "fci-labrador-retriever-official-standard",
          role: "cited",
          locator: "Strong jaws and teeth with a perfect, regular, complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Otitis externa is the single most common primary-care diagnosis (10.4% overall; 23.4% in chocolate dogs)."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and thorough post-swim drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "cited",
          locator: "Pyo-traumatic dermatitis (hot spots, 4.0% in chocolate dogs) and benign lipomas (4.1% overall) recorded in UK primary-care data."
        }
      ],
      verifiedOn: null,
      note: "General skin, coat-drying, and mature-dog lump inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "cited",
          locator: "Friendly, outgoing, high-spirited family dog requiring lots of daily exercise and puppy classes"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "cited",
          locator: "Large house, >2 hours daily exercise, Sheds Yes"
        },
        {
          id: "lrc-labrador-retriever-faqs",
          role: "cited",
          locator: "Not well suited to long periods alone"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing legendary friendliness and trainability against very high daily exercise needs, heavy shedding, and strong need for human company."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Earl of Malmesbury naming the breed; Newfoundland water-dog roots"
        },
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "'Otter' tail and three accepted wholly solid colours (black, yellow cream to fox red, liver/chocolate)"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "2016 Cambridge POMC 14-bp deletion (~12% allele frequency, higher in assistance-dog lines)"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "2018 UK primary-care findings on chocolate Labrador median lifespan (10.7 vs. 12.1 yr) and higher ear/skin infection rates"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, anatomical, genetics, and veterinary-epidemiology facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-labrador-retriever-official-standard",
          role: "verified",
          locator: "Origin (Great Britain), height (56-57 cm males / 54-56 cm females), otter tail, three solid colours (black, yellow including fox red, chocolate)"
        },
        {
          id: "akc-labrador-retriever-official-standard",
          role: "verified",
          locator: "Weight (65-80 lb males / 55-70 lb females)"
        },
        {
          id: "akc-labrador-retriever-breed-profile",
          role: "verified",
          locator: "Lifespan (11-13 years), heavy shedding, friendly family/first-time-owner appeal with training"
        },
        {
          id: "rkc-retriever-labrador-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, silver/charcoal/champagne non-standard dilute colours, DNA screening suite"
        },
        {
          id: "pmc-mcgreevy-2018-uk-labrador-epidemiology",
          role: "verified",
          locator: "12.0-year UK median lifespan and chocolate colour longevity/ear-skin differences"
        },
        {
          id: "pmc-raffan-2016-labrador-pomc-obesity",
          role: "verified",
          locator: "POMC obesity genetics"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 122 (2026), RKC, AKC, LRC, and peer-reviewed genetics and epidemiology studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
