import type { Breed } from "../schema/breed.types";

export const american_pit_bull_terrier: Breed = {
  slug: "american-pit-bull-terrier",
  name: "American Pit Bull Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "APBT",
    "Pit Bull Terrier",
    "Pit Bull",
    "Yankee Terrier"
  ],

  group: "Terrier (working bull-and-terrier heritage)",

  origin: {
    country: "United States",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/000_American_Pit_Bull_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:000_American_Pit_Bull_Terrier.jpg",
      title: "000 American Pit Bull Terrier.jpg",
      description:
        "Adult fawn-and-white American Pit Bull Terrier standing on grass outdoors, showing its lean athletic frame, deep chest, short glossy coat, natural ears, and alert expression.",
      creator: "Stacy",
      uploader: "Adventurous36",
      capturedOn: "2008-12-25",
      uploadedOn: "2019-02-21",
      width: 3059,
      height: 2040,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Stacy, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:000_American_Pit_Bull_Terrier.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/005_American_Pit_Bull_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:005_American_Pit_Bull_Terrier.jpg",
      title: "005 American Pit Bull Terrier.jpg",
      description:
        "Lean female American Pit Bull Terrier running outdoors, highlighting smooth defined muscles, springy agility, and all-around athletic balance.",
      creator: "Stacy",
      uploader: "Adventurous36",
      capturedOn: "2008-04-06",
      uploadedOn: "2019-03-10",
      width: 1024,
      height: 682,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Stacy, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:005_American_Pit_Bull_Terrier.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A lean, agile, powerfully built American working terrier rooted in nineteenth-century British bull-and-terrier stock, valued for smooth athleticism, bold confidence, warm loyalty to people, and high-drive versatility.",

    description:
      "Often shortened to APBT, the American Pit Bull Terrier is a sturdy, medium-sized canine athlete shaped for speed, power, agility, and endurance rather than heavy bulk. Square in overall impression, it pairs a solid, well-boned front end with a light, springy rear. In fit working trim, adults show smooth, clear muscle definition over a deep elliptical ribcage reaching at least the elbows, a broad flexible loin, a 30-degree sloping hip, small tight feet with thick pads, and a low-set tapering tail hanging like a pump handle to the hock. Its balanced head looks wedge-shaped from above and the side and rounded from the front, with equal distances from nose to stop and stop to occiput, a straight box-like muzzle well filled beneath the eyes, tight lips, a full scissor bite with strong wide canines, small deep-set eyes, and natural or cropped ears. Covered in a short, glossy, slightly bristled single coat over thick skin that forms loose vertical folds on the neck and chest, the breed comes in nearly any colour except merle or albinism. Affectionate and eager with familiar people yet intensely driven and often selective around other animals, it thrives with an active, knowledgeable owner.",

    history:
      "The American Pit Bull Terrier developed in the United States from nineteenth-century crosses of historic working bulldogs and agile terriers brought from England and Ireland. Beyond blood-sport pits—now outlawed—working families relied on these gritty, athletic dogs across farms and homesteads to catch and hold semi-wild cattle and hogs, clear rodents, pull loads, and live closely as devoted household companions. Formal American breed recognition began in 1898. During the twentieth century, breeding paths split: heavier, slightly stockier lines became the separate American Staffordshire Terrier, while late-twentieth-century crosses selecting for much heavier bone and companion traits formed the American Bully. Traditional American Pit Bull Terrier breeders kept the leaner, lighter-framed, springy athletic type. Today, the breed shines in weight pulling, agility, dock diving, obedience, scent detection, and search-and-rescue work, though owners must check local housing, insurance, and breed-specific laws before bringing one home.",

    originalPurpose:
      "All-purpose farmstead catch dog, vermin hunter, and agile working terrier descending from nineteenth-century bull-and-terrier crosses.",

    currentRoles: [
      "Canine-sports athlete in weight pulling, agility, dock diving, obedience, rally, and lure coursing",
      "Scent-detection, tracking, and search-and-rescue working dog",
      "Loyal, high-energy companion for experienced, responsible households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 46,
        max: 53
      },
      female: {
        min: 43,
        max: 51
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 30,
        max: 75
      },
      female: {
        min: 30,
        max: 75
      }
    },

    lifespanYears: {
      min: 12,
      max: 16
    },

    coatType:
      "Short, smooth, glossy, slightly bristled single coat with no undercoat or feathering, sitting over thick skin that forms loose vertical folds around the neck and chest while fitting tightly elsewhere. Longer or fringed coats are undesirable.",

    coatLength: "Short",

    coatColors: [
      "Any solid colour or combination of colours, including black, white, fawn, red, buckskin, chocolate, blue, seal, brindle, and piebald",
      "Merle patterning and albinism (unpigmented white coat with pink or blue eyes and pink nose, lips, and pads) are major faults because of links to hereditary health problems"
    ],

    sheddingLevel:
      "Moderate; the short bristled single coat sheds lightly all year with modest seasonal increases",

    droolingLevel:
      "Low; tight, clean-fitting lips keep everyday drooling minimal",

    distinctiveFeatures: [
      "Square-appearing, sturdy medium athlete shaped for speed, power, agility, and stamina rather than heavy bulk",
      "Typical adult shoulder height of 46 to 53 cm for males and 43 to 51 cm for females, with overall height-to-weight balance prioritized over rigid size cutoffs",
      "Conditioned adult weight between 30 and 75 lb, displaying lean fitness and smooth defined musculature",
      "Broad, laid-back shoulders (45 degrees or less), strong forearms twice the thickness of the rear metatarsals, and a springy, leveraged rear with a 30-degree hip slope",
      "Deep elliptical ribcage reaching at least the elbows, clear prosternum, broad flexible loin, and small tight feet with thick pads",
      "Balanced head roughly two-thirds of shoulder width—wedge-shaped from above and side, rounded from the front—with equal nose-to-stop and stop-to-occiput lengths",
      "Straight box-like muzzle with solid under-eye fill, tight lips, and a complete scissor bite with wide tapering canines",
      "Small, deep-set eyes appearing elliptical from the front and triangular from the side",
      "Long, muscular neck holding two-thirds of the head above the topline in an upright stance, wrapped in thick loose skin forming vertical neck and chest folds",
      "Low-set tail tapering from a thick base to the hock like a relaxed pump handle, paired with a short glossy bristled coat (merle and albinism excluded)"
    ]
  },

  temperament: {
    traits: [
      "Confident, alert, curious, and self-assured—timidity or shyness is undesirable",
      "Gentle, deeply affectionate, playful, and eager to please familiar people and family members (aggression toward humans is strictly unacceptable)",
      "Energetic, determined, and intensely driven to work alongside an active handler in sports and training",
      "Clever and responsive to positive, structured leadership and daily mental tasks",
      "Some degree of dog- or animal-directed aggression and strong prey drive remain characteristic of the breed's background, requiring secure containment, sturdy leashes, and attentive supervision around other animals",
      "Best suited to a knowledgeable, steady owner who manages excitement and maintains polite public manners"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 2,
      withStrangers: 4,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 2,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; a lean, muscular athlete built for speed, power, and stamina that needs vigorous daily physical exercise and structured mental work to settle calmly indoors",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Brisk daily walks, trail hikes, or structured runs on a sturdy leash and secure harness",
        "Canine sports such as weight pulling, agility, dock diving, obedience, rally, and flirt-pole games",
        "Swimming as a low-impact, joint-friendly conditioning outlet for muscular adults",
        "Food puzzles, scent-tracking exercises, and supervised fetch inside a tall, escape-proof fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple coat care: brush once a week with a rubber curry brush or soft grooming mitt to remove loose short hairs and keep the coat glossy.",

      bathing:
        "Bathe only when muddy or dusty using a mild, hypoallergenic dog shampoo suited to sensitive short-coated skin.",

      notes: [
        "Trim strong nails regularly to keep the tight feet comfortable and protect gait mechanics.",
        "Check ears weekly for wax, moisture, or allergy redness, cleaning gently with a vet-approved solution when needed.",
        "Inspect the short coat and loose neck and chest skin folds regularly for rashes, dry spots, ticks, or scrapes.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright, eager, and strongly motivated by food, toys, and praise, yet powerful, persistent, and often selective with other animals—needing steady, positive, lifelong training from an experienced handler",

      tips: [
        "Start upbeat, reward-based puppy obedience, impulse control, and loose-leash walking early so adult strength remains easy to guide.",
        "Skip harsh physical corrections or rough adversarial games; use calm, consistent positive reinforcement.",
        "Never assume off-leash safety around unfamiliar dogs or wildlife—keep a strong leash on in public and tall, sturdy fencing at home.",
        "Channel high working drive into structured sports such as obedience, rally, nosework, dock diving, or weight pulling."
      ],

      socialization:
        "Early, calm, positive exposure to varied people, places, handling routines, and controlled neutral distance around other dogs builds steady public manners while respecting animal selectivity."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate four-season climates in houses with tall, sturdy, securely fenced yards",
        "Hot sunny weather calls for scheduling vigorous running at cool dawn or dusk hours with shade, water breaks, and sun care for pale coats",
        "Cold winter weather requires a snug insulated coat on walks and warm indoor bedding because the short single coat lacks an undercoat"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely bonded to people and very energetic, an under-exercised adult left isolated for long hours can become anxious or destructive."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced dog food formulated for active, athletic medium-sized working breeds, supporting lean muscle and healthy skin.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until roughly six months old on a controlled growth diet to protect developing hips, elbows, and ligaments.",
      adult:
        "Two measured meals daily to sustain athletic stamina, steady weight, and comfortable digestion.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint comfort."
    },

    guidelines:
      "Measure every meal carefully to keep an adult lean, trim, and firmly muscled (with a faint hint of rib and defined muscles, never protruding hipbones). Extra weight speeds up hip dysplasia, elbow dysplasia, and cruciate ligament tears in muscular dogs. Count all training treats inside the daily calorie budget and keep clean drinking water available at all times.",

    considerations: [
      "Keep growing puppies slim on a balanced growth formula so joints develop smoothly without excess weight.",
      "Split daily adult food into two meals and allow quiet rest before and after intense exercise.",
      "If itching or ear flare-ups occur, work with a veterinarian to explore omega-3 supplements or novel/hydrolysed-protein diets.",
      "Switch food formulas gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie needs vary widely across the 30 to 75 lb adult range and between sporting athletes and family companions. Consult a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "A lean, fit American Pit Bull Terrier is built for tough athleticism with a typical lifespan of 12 to 16 years (though veterinary hospital studies note lower median ages in some clinical cohorts). Conscientious breeders and owners should focus on several peer-reviewed hereditary and joint priorities. Two severe autosomal-recessive conditions have established DNA tests: Cone-Rod Dystrophy 2 (crd2, an early-onset retinal degeneration mapped in 2013 to an exon-10 insertion in IQCB1, causing photoreceptor changes by 3 weeks and marked retinal thinning by 12 weeks) and Adult-Onset Neuronal Ceroid Lipofuscinosis / Cerebellar Ataxia (NCL-4A, mapped to ARSG and shared across related bull-and-terrier lines). A 2016 veterinary ophthalmology study also documented a novel autosomal-dominant inherited retinal dysplasia in an American Pit Bull Terrier lineage. Orthopaedic and gait research further highlights hip dysplasia, elbow dysplasia, cranial cruciate ligament rupture, and weight-related joint strain, alongside avoiding merle and albinism (linked to sensory and skin defects), skin allergies, hypothyroidism, and cardiac checks.",

    commonConditions: [
      "Cone-Rod Dystrophy 2 (crd2, IQCB1-related) — an early-onset autosomal-recessive inherited retinal degeneration causing severe vision loss before 1 year of age and early-adult blindness; mapped in 2013 in purebred American Pit Bull Terriers and preventable via pre-breeding DNA testing",
      "Neuronal Ceroid Lipofuscinosis Type 4A / Adult-Onset Cerebellar Ataxia (NCL-4A, ARSG-related) — a progressive autosomal-recessive neurodegenerative storage disorder causing loss of coordination in adults; shared across related bull-and-terrier lines and preventable via pre-breeding DNA screening",
      "Inherited Retinal Dysplasia (RD) — a novel autosomal-dominant eye disorder documented in a 2016 peer-reviewed American Pit Bull Terrier breeding study, causing retinal folds, rosettes, occasional detachment, and shorter stature; monitored via specialist eye exams",
      "Hip dysplasia, elbow dysplasia, and cranial cruciate ligament rupture (CCLR) — developmental and injury-related joint problems noted in gait research for muscular APBTs, worsened by excess weight and monitored via pre-breeding X-rays",
      "Hyperuricosuria (SLC2A9-related) — an autosomal-recessive uric-acid trait raising the risk of urate urinary stones, detectable through breed-listed DNA testing",
      "Pigment-linked sensory and skin risks (merle and albinism) — merle patterning and albinism are flagged as major faults because they increase risks of hereditary deafness, eye defects, and sun-induced skin damage",
      "Atopic skin allergies, demodectic mange, hypothyroidism, and congenital heart defects — general bull-and-terrier clinical considerations warranting attentive skin care, thyroid checks, and pre-breeding cardiac exams"
    ],

    preventiveCare: [
      "Ask breeders for documented pre-breeding clearances on both parents: DNA tests for Cone-Rod Dystrophy 2 (crd2 / IQCB1), Neuronal Ceroid Lipofuscinosis (NCL-4A / ARSG), and Hyperuricosuria, along with hip and elbow X-rays, specialist eye exams, cardiac exams, and adult thyroid screening.",
      "Avoid breeding or choosing merle or albino dogs due to well-known pigment-linked hereditary health risks.",
      "Keep puppies and adults lean on measured portions to ease hip, elbow, and cruciate ligament strain, and warm up before hard athletic activity.",
      "Check skin and ears regularly for allergic redness or itching, use a warm coat in freezing weather, brush teeth often, and keep up with yearly vet exams, core vaccines, and parasite prevention."
    ],

    recommendedScreenings: [
      "Pre-breeding DNA test for Cone-Rod Dystrophy 2 (crd2 / IQCB1)",
      "Pre-breeding DNA test for Neuronal Ceroid Lipofuscinosis Type 4A / Cerebellar Ataxia (NCL-4A / ARSG)",
      "Pre-breeding DNA test for Hyperuricosuria",
      "Pre-breeding eye exam by a board-certified veterinary ophthalmologist (screening for retinal dysplasia and progressive retinal atrophy)",
      "Pre-breeding radiographic hip and elbow evaluations, veterinary cardiac exam, and adult autoimmune thyroiditis panel"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the complete scissor bite, wide canines, and gums healthy.",

    earCare:
      "Check ears weekly for wax, moisture, odour, or allergy redness, cleaning gently with a vet-approved cleanser when needed.",

    skinCare:
      "Brush the short single coat weekly with a rubber mitt and inspect the skin—especially loose neck and chest folds, paws, and belly—for hives, dryness, parasites, or sunburn on pale areas."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, confident, physically active owners dedicated to positive lifelong training, strong leash control, and 60 to 120 minutes of vigorous daily exercise",
      "Dog-sport enthusiasts interested in weight pulling, agility, dock diving, obedience, rally, tracking, or scent work",
      "Active, dog-savvy households in homes with tall, securely fenced yards in areas without breed restrictions",
      "Single-dog homes (or skilled multi-dog handlers) seeking a deeply affectionate, athletic, low-grooming companion"
    ],

    notIdealFor: [
      "First-time or passive owners unprepared to manage strong athletic drive and potential dog- or animal-directed selectivity",
      "City flats, unfenced yards, or housing and regions with breed-specific legal or insurance restrictions",
      "Households expecting unsupervised off-leash dog-park visits or casual mixing with unfamiliar pets and small animals",
      "Sedentary routines that leave a people-bonded, high-energy working terrier alone indoors for long hours"
    ]
  },

  funFacts: [
    "Rather than carrying heavy mastiff-like bulk, a properly conditioned adult American Pit Bull Terrier is lean and athletic, showing smooth defined muscle and even a faint hint of rib.",
    "Even in lean, heavily exercised adults, the breed's thick skin forms distinctive loose vertical folds around the neck and chest while fitting tightly across the rest of the body.",
    "Although they share nineteenth-century bull-and-terrier roots, the American Pit Bull Terrier, the heavier American Staffordshire Terrier, and the much stockier American Bully are separate breeds with distinct build goals.",
    "Its relaxed tail is traditionally nicknamed a 'pump handle' because it starts thick at the base, tapers smoothly to the hock, and hangs straight with a gentle curve at rest.",
    "In 2013, veterinary geneticists at Cornell University and the University of Pennsylvania mapped two distinct early-onset retinal blindness genes in closely related bull-and-terrier breeds—PDE6B (crd1) in the American Staffordshire Terrier and IQCB1 (crd2) in the American Pit Bull Terrier."
  ],

  faq: [
    {
      question: "What is an American Pit Bull Terrier?",
      answer:
        "The American Pit Bull Terrier (APBT) is a lean, medium-sized, muscular American working terrier descended from nineteenth-century British bull-and-terrier dogs, valued for balanced athleticism, confident energy, affectionate loyalty to people, and versatility in dog sports."
    },
    {
      question: "How tall and heavy is an American Pit Bull Terrier?",
      answer:
        "Adult males typically stand 46 to 53 cm at the shoulder and females 43 to 51 cm, with conditioned adult weights between 30 and 75 lb. Overall height-to-weight balance matters more than rigid size limits."
    },
    {
      question: "How long does an American Pit Bull Terrier live?",
      answer:
        "The American Pit Bull Terrier has a typical lifespan of 12 to 16 years when kept lean, well-exercised, and supported with preventive veterinary care."
    },
    {
      question: "How is an American Pit Bull Terrier different from an American Staffordshire Terrier or American Bully?",
      answer:
        "While all three share nineteenth-century bull-and-terrier heritage, the American Pit Bull Terrier maintains a leaner, more agile, square working-athlete frame (30 to 75 lb) with higher sporting drive; the American Staffordshire Terrier tends to be slightly heavier; and the American Bully is a separate, far stockier, heavier-boned companion breed."
    },
    {
      question: "Are American Pit Bull Terriers good with families and other dogs?",
      answer:
        "Well-bred, well-socialized adults are typically gentle, playful, and deeply affectionate with familiar people and respectful family members, and human aggression is strictly unacceptable. However, some dog- or animal-directed aggression and strong prey drive are characteristic of the breed, so responsible owners supervise animal interactions closely and use sturdy leashes and fencing."
    },
    {
      question: "Can an American Pit Bull Terrier live in an apartment?",
      answer:
        "Usually no. Its high athletic stamina (60 to 120 minutes of vigorous daily exercise), physical strength, need for secure outdoor space, and common rental breed restrictions make a house with a tall, securely fenced yard a much better fit."
    },
    {
      question: "How much grooming and shedding should I expect from an American Pit Bull Terrier?",
      answer:
        "Grooming is minimal: brush weekly with a rubber curry brush or soft mitt to manage moderate shedding on the short glossy single coat, bathe only when needed, trim nails regularly, check ears weekly, brush teeth often, and use a warm coat in freezing weather."
    },
    {
      question: "What are the main health concerns for an American Pit Bull Terrier?",
      answer:
        "Documented priorities include DNA-testable recessive disorders—Cone-Rod Dystrophy 2 (crd2 / IQCB1), Neuronal Ceroid Lipofuscinosis Type 4A (NCL-4A / ARSG), and Hyperuricosuria—along with inherited retinal dysplasia, hip and elbow dysplasia, cranial cruciate ligament rupture, skin allergies, hypothyroidism, cardiac checks, and avoiding pigment-linked merle or albino lines."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "adba-apbt-heritage-conformation-standard",
    "adba-breed-reclassification-2016",
    "ofa-apbt-dna-tests",
    "ofa-order-ncl4a-dna-test",
    "pmc-goldstein-2013-apbt-iqcb1-crd2",
    "american-staffordshire-terrier-ataxia-arsg-study-2010",
    "pubmed-rodarte-almeida-2016-apbt-retinal-dysplasia",
    "pmc-desouza-2021-apbt-kinematics",
    "pubmed-roccaro-2024-italy-dog-longevity",
    "wikimedia-000-american-pit-bull-terrier-stacy",
    "wikimedia-005-american-pit-bull-terrier-stacy",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic dog taxonomy: Canis lupus familiaris Linnaeus, 1758 (ITIS TSN 726821)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Canis lupus familiaris verified via NatureServe Explorer / ITIS taxonomy."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Uses standard abbreviation 'APBT' alongside full name 'American Pit Bull Terrier'."
        },
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "Refers to the breed as 'American Pit Bull Terrier' and 'Pit Bull Terrier'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: APBT, Pit Bull, Pit."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "APBT, Pit Bull Terrier, and Pit Bull verified from ADBA, peer-reviewed literature, and The Dog API; Yankee Terrier is an established historical English name."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Heritage working bull-and-terrier conformation standard (American Pit Bull Terrier)."
        },
        {
          id: "adba-breed-reclassification-2016",
          role: "verified",
          locator: "Documents traditional working terrier / historic English working Bulldog foundation."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "reliable_source",
      sources: [
        {
          id: "adba-breed-reclassification-2016",
          role: "verified",
          locator: "Documents American development from historic working Bulldog and terrier stock tracing back to England."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: United States."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "United States origin with historic British bull-and-terrier roots verified from ADBA and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "Neither the ADBA Heritage Conformation Standard, historical breed records, nor The Dog API restrict the American Pit Bull Terrier's origin to a single U.S. state or sub-region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Overall Appearance (square, sturdy, athletic not bulky, smooth defined musculature, lean conditioned adult), Attitude (confident, alert, gentle with loved ones; dog/animal aggression characteristic; man aggression disqualifying), Head/Neck, Tail/Coat, ideal conditioned show weight 30 to 75 pounds."
        },
        {
          id: "adba-breed-reclassification-2016",
          role: "verified",
          locator: "Historical bulldog-and-terrier foundation and breed divergence among American Pit Bull Terrier, American Staffordshire Terrier, and American Bully."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (late-19th-century US development, 1898 recognition, athletic muscular terrier)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Rewritten in original prose from ADBA Heritage APBT Conformation Standard, ADBA breed-reclassification records, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Overall Appearance (square, heavy-boned front, light springy rear, smooth defined muscle), Back End (broad loin, 30° hip slope, low tail set), Front End (deep elliptical ribcage to elbow, 45° laid-back scapula, solid forearms twice metatarsal thickness, small tight feet with thick pads), Head & Neck (2/3 shoulder width, wedge from top/side and round from front, equal nose-to-stop and stop-to-occiput, box-like muzzle, tight lips, complete scissor bite, small deep-set elliptical/triangular eyes, cropped or natural ears without preference), Coat & Skin (thick loose skin with vertical neck/chest folds, short glossy bristled coat, any colour except merle/albinism major faults), Tail (tapering to hock, relaxed 'pump handle')."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours includes Merle in its 17-colour list; official ADBA standard flags merle and albinism as major faults."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All anatomical proportions, skin-fold details, coat texture, colour restrictions, and faults follow the ADBA Heritage American Pit Bull Terrier Conformation Standard."
    },

    "physical.height": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: males 46-53 cm, females 43-51 cm."
        },
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Balance section specifies height-to-weight proportion without publishing fixed numeric height bounds."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Filled from The Dog API (males 46 to 53 cm, females 43 to 51 cm), while noting ADBA emphasizes overall height-to-weight proportion rather than rigid height cutoffs."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "The ADBA APBT Heritage Conformation Standard includes an ideal conditioned show weight between 30 and 75 pounds."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: males 16-27 kg, females 14-23 kg (narrower range in kg); official ADBA standard's 30-75 lb retained per Rule 9."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published pounds (30 to 75 lb, published unsexed across conditioned adults) from the official ADBA Heritage American Pit Bull Terrier Conformation Standard."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-16 years."
        },
        {
          id: "pubmed-roccaro-2024-italy-dog-longevity",
          role: "cited",
          locator: "Prev Vet Med 2024 (PMID 38394961): Notes APBT among breeds with lower median age at death in an Italian teaching-hospital cohort."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Filled from The Dog API (12 to 16 years), alongside contextual Italian veterinary-hospital mortality data."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Coat: Short and bristled single coat."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial estimate inferred from the short, bristled single coat specified in the ADBA Heritage Conformation Standard."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Head (item 9 & Faults): Lips tight; 'lippy' listed as a fault."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Tight, clean-fitting lips keep everyday drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Attitude (confident, alert, interested in surroundings, gentle with loved ones; shy/timid major fault), Presentation (some degree of dog/animal aggressiveness is characteristic of the breed), Disqualifications (man aggression)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Confident, intelligent, loyal, affectionate, eager to please, energetic."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Gentle with loved ones, confident/alert, high athletic energy, characteristic dog/animal selectivity."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family devotion, human friendliness, high athletic drive, and characteristic dog/animal selectivity."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Short glossy bristled coat, trimmed nails, lean exercised athletic conditioning, socialization."
        }
      ],
      verifiedOn: null,
      note:
        "General working-terrier care combining vigorous daily physical/mental exercise and responsible animal management with minimal single-coat grooming."
    },

    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "All-around athlete called upon for speed, power, agility, and stamina; adult presentation requires a lean, exercised animal with firm defined muscles."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "High-stamina all-around athletic working terrier."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 120 minutes) suited to a lean, muscular, high-drive adult American Pit Bull Terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "High-stamina athletic build and characteristic animal selectivity requiring controlled space."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that high athletic exercise demands, secure containment needs, and frequent housing restrictions make apartments generally unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Active athletic dog benefitting from secure, fenced outdoor exercise space."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a house with tall, sturdy, escape-proof fencing suits this breed well."
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Short glossy single coat without undercoat."
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from short single coat without undercoat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "People-bonded, alert, high-energy athletic dog."
        }
      ],
      verifiedOn: null,
      note: "General behavioural guidance for high-drive, human-oriented working terriers."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Adult dogs should be maintained lean and exercised (hint of rib, defined muscle without protruding hipbones)."
        },
        {
          id: "pmc-desouza-2021-apbt-kinematics",
          role: "cited",
          locator: "Notes obesity among conditions causing locomotion and musculoskeletal alterations in APBTs."
        }
      ],
      verifiedOn: null,
      note:
        "General veterinary nutrition principles emphasizing lean athletic conditioning across a 30-to-75-pound weight span."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-athletic-breed life-stage feeding schedule dividing adult rations into two meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "Invest Ophthalmol Vis Sci 2013 (PMC3809947, PMID 24045995): Identifies exon-10 cytosine insertion in IQCB1 causing autosomal-recessive early-onset cone-rod dystrophy 2 (crd2) in purebred American Pit Bull Terriers (photoreceptor changes by 3 weeks, severe ONL thinning by 12 weeks)."
        },
        {
          id: "american-staffordshire-terrier-ataxia-arsg-study-2010",
          role: "verified",
          locator: "PNAS 2010 (PMC2890731): Identifies autosomal-recessive ARSG mutation causing adult-onset cerebellar ataxia / NCL-4A."
        },
        {
          id: "ofa-order-ncl4a-dna-test",
          role: "verified",
          locator: "Confirms OFA NCL-4A DNA testing applies to American Staffordshire Terriers, American Pit Bull Terriers, and Staffordshire Bull Terriers."
        },
        {
          id: "pubmed-rodarte-almeida-2016-apbt-retinal-dysplasia",
          role: "verified",
          locator: "Vet Ophthalmol 2016 (PMID 25522758): Documents novel autosomal-dominant inherited retinal dysplasia (multifocal/geographic lesions, retinal detachment, shorter stature) in an APBT breeding colony."
        },
        {
          id: "pmc-desouza-2021-apbt-kinematics",
          role: "verified",
          locator: "Vet Med (Praha) 2021 (PMC11927105): Notes hip dysplasia, elbow dysplasia, cranial cruciate ligament rupture, and obesity among musculoskeletal disorders affecting APBTs."
        },
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Flags merle pattern and albinism as major faults genetically linked to health issues."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 12-16 years."
        },
        {
          id: "pubmed-roccaro-2024-italy-dog-longevity",
          role: "cited",
          locator: "Prev Vet Med 2024 (PMID 38394961): Italian veterinary-hospital mortality cohort notes."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes peer-reviewed molecular genetics and ophthalmology publications, OFA DNA test listings, ADBA health-fault rules, and The Dog API lifespan without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "IQCB1 Cone-Rod Dystrophy 2 (crd2) in American Pit Bull Terriers."
        },
        {
          id: "ofa-order-ncl4a-dna-test",
          role: "verified",
          locator: "ARSG Neuronal Ceroid Lipofuscinosis Type 4A (NCL-4A) in American Pit Bull Terriers."
        },
        {
          id: "ofa-apbt-dna-tests",
          role: "verified",
          locator: "Lists Cone Rod Dystrophy 2 (crd2), Neuronal Ceroid Lipofuscinosis (NCL-4A), and Hyperuricosuria DNA tests for American Pit Bull Terrier."
        },
        {
          id: "pubmed-rodarte-almeida-2016-apbt-retinal-dysplasia",
          role: "verified",
          locator: "Autosomal-dominant inherited Retinal Dysplasia (RD) in APBTs."
        },
        {
          id: "pmc-desouza-2021-apbt-kinematics",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, and cranial cruciate ligament rupture in APBTs."
        },
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Pigment-linked merle and albinism health faults."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly distinguishes peer-reviewed Mendelian ocular/neurological disorders (IQCB1 crd2, ARSG NCL-4A, inherited retinal dysplasia, Hyperuricosuria), orthopaedic risks (HD, ED, CCLR), pigment-linked faults (merle/albinism), and general bull-and-terrier allergy/thyroid/cardiac precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ofa-apbt-dna-tests",
          role: "cited",
          locator: "DNA tests for crd2, NCL-4A, and Hyperuricosuria."
        },
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Avoidance of merle and albinism; lean athletic conditioning."
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to American Pit Bull Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-apbt-dna-tests",
          role: "verified",
          locator: "Lists crd2, NCL-4A, and Hyperuricosuria DNA tests for the American Pit Bull Terrier."
        },
        {
          id: "ofa-order-ncl4a-dna-test",
          role: "verified",
          locator: "Confirms OFA NCL-4A DNA testing for American Pit Bull Terriers."
        },
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "Supports IQCB1 crd2 DNA screening."
        },
        {
          id: "pubmed-rodarte-almeida-2016-apbt-retinal-dysplasia",
          role: "verified",
          locator: "Supports veterinary ophthalmologist screening for inherited retinal dysplasia."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes DNA-testable conditions and prudent orthopaedic, ophthalmic, cardiac, and thyroid screenings without naming registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Complete scissor bite with wide tapering canines, none missing."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Natural or cropped ears."
        }
      ],
      verifiedOn: null,
      note: "Routine ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "Short bristled coat; thick loose skin around neck and chest."
        }
      ],
      verifiedOn: null,
      note: "General skin, fold-hygiene, and allergy-monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "cited",
          locator: "High-stamina athlete, gentle with loved ones, characteristic dog/animal selectivity."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing human affection, athletic versatility, and low grooming against very high exercise needs, animal selectivity, and need for experienced, responsible management."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Lean exercised presentation (hint of rib), thick loose vertical neck/chest skin folds, and relaxed 'pump handle' tail."
        },
        {
          id: "adba-breed-reclassification-2016",
          role: "verified",
          locator: "Separate breed distinctions among American Pit Bull Terrier, American Staffordshire Terrier, and American Bully."
        },
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "2013 Cornell/Penn discovery of non-allelic crd1 (PDE6B in AmStaff) vs. crd2 (IQCB1 in APBT)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified anatomical, historical, and canine-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "adba-apbt-heritage-conformation-standard",
          role: "verified",
          locator: "Weight (30-75 pounds), height-to-weight proportion focus, gentle with loved ones / man aggression disqualifying / characteristic dog-animal selectivity, merle/albinism faults."
        },
        {
          id: "adba-breed-reclassification-2016",
          role: "verified",
          locator: "Differences among APBT, American Staffordshire Terrier, and American Bully."
        },
        {
          id: "pmc-goldstein-2013-apbt-iqcb1-crd2",
          role: "verified",
          locator: "IQCB1 crd2 retinal degeneration."
        },
        {
          id: "ofa-order-ncl4a-dna-test",
          role: "verified",
          locator: "ARSG NCL-4A DNA screening."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric (46-53 cm males, 43-51 cm females) and breed.life_span (12-16 years)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize ADBA Heritage APBT Standard, ADBA reclassification records, OFA DNA listings, peer-reviewed studies, and The Dog API without naming registries or standards in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
