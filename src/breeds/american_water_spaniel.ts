import type { Breed } from "../schema/breed.types";

export const american_water_spaniel: Breed = {
  slug: "american-water-spaniel",
  name: "American Water Spaniel",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "American Brown Water Spaniel",
    "American Brown Spaniel",
    "Brown Spaniel",
    "Chien d'Eau Américain",
    "Amerikanischer Wasserspaniel",
    "Perro de Agua Americano",
    "AWS"
  ],

  group: "Sporting Retrievers, Flushing Dogs, and Water Dogs",

  origin: {
    country: "United States",
    region: "Fox and Wolf River valleys of Wisconsin (Great Lakes region)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/American_Water_Spaniel_04.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:American_Water_Spaniel_04.jpg",
      title: "American Water Spaniel 04.jpg",
      description:
        "Side-view portrait of an adult liver-brown male American Water Spaniel showing his sturdy rectangular build, wavy-to-curly weatherproof coat, smooth forehead free of a topknot, feathered hanging ears, and gently curved tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-08",
      uploadedOn: "2018-01-29",
      width: 2067,
      height: 1915,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:American_Water_Spaniel_04.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/American_Water_Spaniel.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:American_Water_Spaniel.jpg",
      title: "American Water Spaniel.jpg",
      description:
        "Close-up of an adult dark-chocolate male American Water Spaniel displaying his wide skull, dark alert eyes with tight rims, clean square muzzle, dense curled jacket, and compact athletic frame.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-08",
      uploadedOn: "2018-01-29",
      width: 1802,
      height: 1593,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:American_Water_Spaniel.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "Honoured as Wisconsin's state dog, the American Water Spaniel is a sturdy, energetic midsize hunting companion dressed in a weatherproof brown, liver, or dark chocolate wavy-to-curly double coat—compact enough to work from small boats in freezing marshes and steady enough to flush upland birds on land.",

    description:
      "Built for versatility across both icy lakes and thick brush, the American Water Spaniel combines the careful flushing style of a land spaniel with the water-loving stamina of a duck retriever. Measuring 15 to 18 inches at the shoulder and slightly longer in body than tall, it has a muscular, agile silhouette free of heaviness. Strong straight legs end in thickly cushioned webbed paws, a deep chest reaches the elbows, the loin is firm without a tuck-up, and the tapered tail curves gently like a rocker with light feathering. Its broad skull meets a square, deep muzzle with tight lips, a wide dark nose, a scissor or level bite, and medium rounded brown or hazel eyes that match the coat (bright lemon-yellow eyes are not permitted). Long, wide, lobular ears reach the tip of the nose, while the forehead stays short and smooth with no curly crest. Wrapped in a dense double coat that shifts from uniform marcel waves to tight curls in solid liver, brown, or dark chocolate—sometimes with minor white on the chest or toes—this lively, affectionate gun dog bonds deeply with its household and flourishes with daily exercise and kind, encouraging guidance.",

    history:
      "This rare sporting breed took shape in the mid-1800s along Wisconsin's Fox and Wolf River valleys, where Great Lakes hunters needed a single compact dog able to sit steadily inside narrow canoes, punts, and skiffs, plunge into cold marshes for waterfowl, and work upland cover for game birds. Early owners often called it the American Brown Water Spaniel. Although exact matings were never written down, breed historians trace its likely roots to the Irish Water Spaniel, Curly-Coated Retriever, Field Spaniel, and extinct English and Tweed Water Spaniels. During the early 1900s, Wisconsin physician Dr. Fred J. Pfeifer of New London led efforts to preserve and promote the breed; his dog 'Curly Pfeifer' became the first officially recorded individual in 1920, followed by sporting stud-book entry in 1938, full national sporting recognition in 1940, and international acceptance in November 1979. Named Wisconsin's official state dog under legislation passed in 1985–1986, the breed remains uncommon today, with an estimated population of roughly 3,000 dogs mostly found in Wisconsin, Michigan, and Minnesota.",

    originalPurpose:
      "Working from small skiffs, canoes, and punts to retrieve waterfowl in cold Great Lakes marshes while also flushing and recovering upland game birds through dense cover.",

    currentRoles: [
      "All-around hunting partner for waterfowl retrieving and upland game-bird flushing",
      "Working competitor in upland flushing, water retrieving, and structured hunt tests",
      "Active sports dog in dock diving, agility, obedience, tracking, flyball, and barn hunt",
      "Loyal, lively family companion for outdoors-focused homes"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "in",
      male: {
        min: 15,
        max: 18
      },
      female: {
        min: 15,
        max: 18
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 30,
        max: 45
      },
      female: {
        min: 25,
        max: 40
      }
    },

    lifespanYears: {
      min: 10,
      max: 14
    },

    coatType:
      "Dense, slightly oily, water-repelling double coat with an insulating undercoat beneath outer hair that ranges from uniform marcel waves to tight curls across different parts of the body. The texture feels neither harsh nor overly soft, protecting against cold water and thick brush. Hair on the forehead stays short and smooth with no topknot, whereas the ears, throat, neck, legs, and tail show moderate wavy or curly feathering.",

    coatLength: "Medium",

    coatColors: [
      "Solid liver",
      "Solid brown",
      "Solid dark chocolate (small white markings on the chest or toes are allowed)"
    ],

    sheddingLevel:
      "Moderate; curls catch some loose strands between grooming sessions, though seasonal undercoat shedding increases and stays manageable with weekly brushing",

    droolingLevel:
      "Low to moderate; clean, tight lips keep everyday drooling minimal, though eager drinkers may drip water around the bowl",

    distinctiveFeatures: [
      "Compact, muscular midsize frame slightly longer than tall—sized to climb in and out of small hunting boats without upsetting balance",
      "Shoulder height of 15 to 18 inches for both males and females",
      "Adult weight of 30 to 45 pounds for males and 25 to 40 pounds for females, with females generally slightly lighter",
      "Broad skull, moderate stop, square deep muzzle, tight clean lips, wide black or dark brown nose, and a scissor or level bite",
      "Wide-set, medium rounded eyes with tight lids in light yellowish brown, hazel, or dark brown tones matching the coat (bright lemon-yellow eyes are not accepted)",
      "Long, wide, lobular ears set slightly above eye level with hair on both surfaces and ear leather reaching the nose",
      "Smooth, short-haired forehead with no curly topknot, distinguishing it immediately from the taller Irish Water Spaniel",
      "Strong neck without loose throat skin, deep chest to the elbows, firm untucked loin, and tightly knit webbed toes with thick pads",
      "Medium-length tapered tail held near back level in a gentle rocker curve and lightly feathered to the tip",
      "Waterproof marcel-waved to tightly curled double coat in solid liver, brown, or dark chocolate, with minor white permitted on the chest and toes"
    ]
  },

  temperament: {
    traits: [
      "Cheerful, affectionate, and deeply loyal to its household, seeking close daily interaction and doing best when people are home regularly",
      "Driven, steady, and focused outdoors—sweeping cover methodically with a gentle upland flush and diving eagerly into cold water",
      "Bright, willing, and quick to learn through upbeat rewards, though it can show a mild independent or stubborn streak",
      "Sensitive to scolding or rough handling, responding much better to patient, encouraging, positive coaching",
      "Polite but somewhat reserved with unfamiliar people and strange dogs until acquainted, bonding primarily as a devoted family dog",
      "Vocal and expressive—prone to whining, barking, or chewing if bored, under-exercised, or left alone too long"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; a tireless water and field athlete requiring at least an hour of daily vigorous activity—such as swimming, retrieving, running, or mental games—to avoid boredom barking or destructive chewing",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Swimming, water retrieves, and dock diving",
        "Upland bird flushing, waterfowl hunting, and organized hunt tests",
        "Energetic daily fetch, trail hiking, or jogging with an active owner",
        "Dog sports including agility, tracking, obedience, flyball, and barn hunt"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush one to two times weekly—switching to a rubber-tipped pin brush during lighter summer coats and a slicker brush during heavier cool-weather shedding—to lift dead undercoat, stop tangles, and spread natural oils.",

      bathing:
        "Bathe about once a month, or sooner after muddy outings, with a mild dog shampoo that cleans without stripping the coat's protective water-repelling oils.",

      notes: [
        "Check and dry the long, hair-covered hanging ears every week and after every swim to prevent moisture buildup and outer ear infections.",
        "Trim nails every one to two weeks and check between the webbed toes for burrs, thorns, or snow clumps.",
        "Light neatening trim work is optional, and brushing teeth daily or several times weekly with dog-safe enzymatic toothpaste protects gum health."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; clever and eager to work alongside its owner, yet emotionally sensitive to harsh corrections and sometimes mildly stubborn or distracted without engaging rewards",

      tips: [
        "Train with upbeat, gentle reward-based methods using treats or retrieving toys—avoid harsh voices or rough corrections that can make this sensitive breed withdraw.",
        "Keep lessons brief, varied, and fun—mixing whistle recalls, blind retrieves, scent games, or agility—to maintain enthusiasm.",
        "Provide calm, positive early socialization between 7 weeks and 4 months of age with new people, friendly dogs, and varied settings to balance natural reserve.",
        "Give daily mental and physical outlets so excess energy does not turn into whining, barking, or chewing."
      ],

      socialization:
        "Structured, positive exposure between 7 weeks and 4 months to unfamiliar people, children, calm dogs, and everyday sights helps foster steady adult confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, damp, and four-season northern climates where its oily, waterproof double coat excels",
        "Suburban or rural homes with a securely fenced yard and easy access to parks, trails, or swimming spots",
        "In warm summer weather, plan vigorous exercise for cooler mornings or evenings with shade, swimming breaks, and fresh water"
      ],

      aloneTimeTolerance:
        "Low; this people-focused spaniel craves steady company, suits homes where someone is around during the day, and may whine, bark, or chew when left alone and idle."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced medium-breed dog food matched to life stage and daily activity level.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day until about six months of age using a balanced growth diet to support steady hip and bone development.",
      adult:
        "Two measured meals per day on a regular schedule to maintain a lean, athletic build.",
      senior:
        "Two portion-controlled meals per day tailored for lower calorie burn, heart support, and joint comfort."
    },

    guidelines:
      "Measure every portion carefully because American Water Spaniels put on extra pounds quickly if overfed or given too many treats, which adds stress to hips and heart. Keep adult weight trim within working ranges (30 to 45 pounds for males and 25 to 40 pounds for females) with ribs easily felt under the curled coat, count training snacks within the daily calorie allowance, and provide clean drinking water at all times.",

    considerations: [
      "Careful calorie control helps prevent obesity, a common issue in the breed that aggravates hip dysplasia and heart workload.",
      "Increase food gradually during demanding autumn cold-water hunting seasons and reduce portions during quieter periods.",
      "Switch between foods slowly over five to seven days to avoid stomach upset."
    ],

    note:
      "Daily calorie needs vary widely between hard-working marsh retrievers and moderately active household pets. Ask a veterinarian to confirm exact meal portions."
  },

  health: {
    overview:
      "Generally a robust, active medium-sized sporting dog with a typical lifespan of 10 to 14 years (and often 12 to 15 years with attentive care), the American Water Spaniel has a small global population of roughly 3,000 dogs, making careful pre-breeding health screening essential. Three core areas anchor recommended breeding evaluations: hip dysplasia (hip X-rays at 2 years or older), inherited eye diseases (annual board-certified veterinary ophthalmologist exams through age 8 checking for cataracts, retinal disorders, and glaucoma), and heart conditions (basic cardiac screening within a year of breeding or a cardiologist exam at 1 year or older, watching for mitral valve disease—noted in veterinary profiles as a key concern—as well as pulmonic stenosis and patent ductus arteriosus). Two further breed-relevant conditions are documented: degenerative myelopathy, a late-onset spinal cord disorder for which a 2014 peer-reviewed genetic survey of 91 tested dogs found a 0.51 SOD1:c.118G>A mutant allele frequency (22 clear, 46 carriers, 23 homozygous at-risk), prompting optional DNA testing so pairing at least one clear parent prevents affected puppies without narrowing genetic diversity; and non-inflammatory pattern baldness (alopecia), a fairly common young-onset cosmetic coat thinning beginning around 6 to 12 months on the thighs, tail, neck, or eye rims that is currently under university veterinary genetic study. Occasional epilepsy, hypothyroidism, diabetes, swimmer's ear infections, and easy weight gain also merit attention.",

    commonConditions: [
      "Heart conditions (mitral valve disease, pulmonic stenosis, and patent ductus arteriosus / PDA) — a primary pre-breeding screening priority (with mitral valve disease highlighted in veterinary guidance as a notable concern), checked through pre-breeding cardiac exams and routine veterinary checkups",
      "Hip dysplasia — developmental looseness of the hip joint and one of the three core pre-breeding X-ray evaluations recommended at 2 years of age or older",
      "Inherited eye conditions (cataracts, retinal disease, and glaucoma) — a core pre-breeding screening priority monitored via annual board-certified veterinary ophthalmologist exams through age 8",
      "Degenerative myelopathy (SOD1:c.118G>A) — painless, progressive adult-onset spinal cord weakness (commonly appearing around 8 to 11 years); a 2014 peer-reviewed multi-breed genetic survey of 91 American Water Spaniels reported a 0.51 mutant allele frequency (22 clear G/G, 46 carriers G/A, 23 homozygous at-risk A/A), making DNA testing helpful so at least one parent is clear while preserving a small gene pool",
      "Pattern baldness / non-inflammatory alopecia — relatively common young-onset, non-itchy hair thinning typically starting between 6 months and 1 year of age on the hind legs, tail, neck, or around the eyes, with normal or darkened skin; currently being studied by university veterinary geneticists",
      "Outer ear infections (otitis externa), excess weight, and occasional neurological or endocrine issues — trapped water inside long hairy ears encourages infections in swimmers, easy weight gain stresses joints, and sporadic cases of epilepsy, hypothyroidism, and diabetes are reported"
    ],

    preventiveCare: [
      "Request documented pre-breeding health clearances for both parents (and grandparents when available): hip X-rays at 2 years or older, a current board-certified veterinary ophthalmologist eye exam, and a recent cardiac exam (basic within 1 year or advanced cardiologist exam at 1 year or older), along with optional SOD1 degenerative myelopathy and thyroid checks.",
      "Check and gently dry the long, hair-lined ears every week and after every swim to guard against moisture-related ear infections.",
      "Maintain a slim adult weight through measured feeding to protect joints and heart health, and brush teeth daily or several times each week.",
      "Keep up with core vaccines (including leptospirosis for dogs that swim or hunt in marshes), year-round flea, tick, and heartworm prevention, and annual veterinary exams."
    ],

    recommendedScreenings: [
      "Hip dysplasia X-ray evaluation at 2 years of age or older before breeding (core screening)",
      "Eye examination by a board-certified veterinary ophthalmologist within 1 year before breeding and yearly through age 8 (core screening)",
      "Basic cardiac exam within 1 year before breeding or advanced veterinary cardiologist exam at 1 year of age or older (core screening)",
      "Optional DNA screening for degenerative myelopathy (SOD1:c.118G>A, ensuring at least one parent is clear to prevent affected litters while safeguarding breed diversity) and periodic thyroid testing"
    ],

    dentalCare:
      "Brush teeth daily or several times per week with dog-safe enzymatic toothpaste and arrange routine veterinary dental checkups to maintain healthy gums and a clean scissor or level bite.",

    earCare:
      "Examine and dry the long, wide, hairy hanging ears weekly and after every swim or marsh trip, using a vet-recommended ear cleanser when needed to stop trapped moisture and infection.",

    skinCare:
      "Brush the dense, mildly oily coat once or twice weekly to support healthy skin and avoid mats, while watching for non-itchy symmetrical coat thinning (pattern baldness) along the thighs, tail, neck, or around the eyes."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families and hunters living in houses with fenced yards near water, trails, or fields who can provide 60 to 90 minutes of energetic daily exercise",
      "Homes where someone is present during the day to meet this social spaniel's need for close companionship",
      "Dedicated first-time or seasoned owners wanting a compact 25-to-45-pound all-purpose sporting dog for hunting, dock diving, agility, tracking, or barn hunt",
      "Patient, positive trainers who enjoy working with a cheerful, sensitive, eager partner"
    ],

    notIdealFor: [
      "Apartments, noise-sensitive close neighbours, or busy households where the dog would spend long days alone",
      "Low-activity owners unable to provide daily energetic outdoor play, retrieving, or swimming",
      "Harsh or impatient handlers whose scolding could dampen a sensitive spaniel's confidence",
      "Owners expecting a dog that greets every unfamiliar person or strange dog with instant exuberance"
    ]
  },

  funFacts: [
    "Under state legislation enacted in 1985–1986, the American Water Spaniel serves as Wisconsin's official state dog, celebrating its roots in the Fox and Wolf River valleys.",
    "It was the first sporting breed developed in the United States specifically as an all-purpose hunter small enough to ride and launch cleanly from narrow canoes, skiffs, and punts in cold Great Lakes marshes.",
    "Early twentieth-century Wisconsin physician Dr. Fred J. Pfeifer championed the breed's preservation, and his own dog, 'Curly Pfeifer,' became the first officially recorded American Water Spaniel in 1920.",
    "Unlike the taller Irish Water Spaniel, it has short, smooth forehead hair with no curly topknot and carries a lightly feathered rocker-curved tail instead of a hairless 'rat tail.'",
    "Even with more than a century and a half of Midwest sporting heritage, it remains quite rare, with roughly 3,000 individuals estimated worldwide at any given time."
  ],

  faq: [
    {
      question: "What is an American Water Spaniel?",
      answer:
        "It is a compact, muscular, wavy-to-curly brown sporting spaniel created in Wisconsin's Fox and Wolf River valleys to both retrieve waterfowl from small boats and flush upland game birds, and it is Wisconsin's official state dog."
    },
    {
      question: "How tall and heavy is an American Water Spaniel?",
      answer:
        "Both males and females stand 15 to 18 inches at the shoulder, while males typically weigh 30 to 45 pounds and females weigh 25 to 40 pounds."
    },
    {
      question: "How long does an American Water Spaniel live?",
      answer:
        "This hardy sporting breed has a typical lifespan of 10 to 14 years, and many dogs reach 12 to 15 years with lean weight control and steady veterinary care."
    },
    {
      question: "Can an American Water Spaniel live in an apartment?",
      answer:
        "Usually not. Even though it is medium-sized, its need for 60 to 90 minutes of vigorous daily outdoor exercise, love of water and space, and tendency to whine or bark when bored fit a house with a fenced yard much better."
    },
    {
      question: "How much grooming and shedding should I expect?",
      answer:
        "Its dense, slightly oily wavy-to-curly double coat sheds moderately—especially during seasonal coat blows—and stays in good shape with weekly brushing (pin brush in summer, slicker brush during shedding), monthly baths, regular nail trims, frequent toothbrushing, and careful ear drying after swimming."
    },
    {
      question: "Are American Water Spaniels good with kids, strangers, and training?",
      answer:
        "They are warm, playful companions with family children and eager learners when coached with gentle, reward-based methods, as harsh scolding hurts their sensitive nature. Because they can be reserved with unfamiliar people and strange dogs, early positive puppy socialization is important."
    },
    {
      question: "How is an American Water Spaniel different from an Irish Water Spaniel or Boykin Spaniel?",
      answer:
        "It is smaller than the Irish Water Spaniel and has a smooth topknot-free forehead and a feathered rocker tail rather than a curly crest and bare tail. Compared with the Boykin Spaniel—which drew on American Water Spaniel ancestry—it hails from Wisconsin rather than South Carolina, has brown or hazel eyes (bright lemon-yellow eyes are not accepted), and keeps a natural full-length feathered tail."
    },
    {
      question: "What are the main health concerns for an American Water Spaniel?",
      answer:
        "Overall a sturdy breed, its key documented health priorities include heart conditions (mitral valve disease, pulmonic stenosis, and PDA), hip dysplasia, inherited eye disorders (cataracts, retinal disease, and glaucoma), degenerative myelopathy (SOD1:c.118G>A, showing a 0.51 mutant allele frequency in a 2014 study and avoidable in puppies by pairing at least one DNA-clear parent), non-inflammatory pattern baldness, swimmer's ear infections, and easy weight gain."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "akc-american-water-spaniel-official-standard",
    "fci-american-water-spaniel-nomenclature",
    "akc-american-water-spaniel-breed-profile",
    "awsc-field-working-qualities",
    "awsc-american-water-spaniel-history",
    "awsc-health-clearances",
    "awsc-health-diseases",
    "awsc-research-alopecia-study",
    "scc-chien-deau-americain-profile",
    "vca-american-water-spaniel-profile",
    "wisconsin-statute-state-dog",
    "pmc-zeng-2014-sod1-dm-breeds",
    "pmc-sod1-dm-allele-frequencies-8304418",
    "wikimedia-american-water-spaniel-04-canarian",
    "wikimedia-american-water-spaniel-canarian",
    "the-dog-api"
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
        "Verified domestic dog scientific name from NatureServe Explorer taxonomic record."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-american-water-spaniel-nomenclature",
          role: "verified",
          locator: "Official multilingual names: CHIEN D'EAU AMERICAIN (FR), AMERIKANISCHER WASSERSPANIEL (DE), PERRO DE AGUA AMERICANO (ES)"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "History: Early regional name 'American Brown Water Spaniel'."
        },
        {
          id: "awsc-american-water-spaniel-history",
          role: "verified",
          locator: "Uses standard breed abbreviation 'AWS'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: AWS, Brown Spaniel, American Brown Spaniel"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across FCI Nomenclature No. 301, VCA, AWSC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-american-water-spaniel-nomenclature",
          role: "verified",
          locator: "Group n°8 - Retrievers - Flushing Dogs - Water Dogs; Section Water Dogs; Subject to a working trial."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group classification formulated without prohibited registry, section, or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "General Appearance: Developed in the United States as an all-around hunting dog."
        },
        {
          id: "awsc-american-water-spaniel-history",
          role: "verified",
          locator: "Developed during the mid-1800s in the Fox and Wolf River valleys of Wisconsin (Great Lakes region)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Wisconsin, United States"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (United States) and region (Fox and Wolf River valleys of Wisconsin, Great Lakes region) verified directly from AKC Official Standard and AWSC History."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "General Appearance (all-around hunting dog bred to retrieve from skiff or canoes and work ground), Size/Proportion, Head, Coat, Color, Temperament"
        },
        {
          id: "awsc-american-water-spaniel-history",
          role: "verified",
          locator: "Mid-1800s Fox and Wolf River valleys of Wisconsin, Great Lakes punt/skiff market-hunting retrieval, ~3,000 estimated population, Dr. Pfeifer of New London, UKC 1920, Field Dog Stud Book 1938, AKC 1940"
        },
        {
          id: "fci-american-water-spaniel-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1979-11-02"
        },
        {
          id: "wisconsin-statute-state-dog",
          role: "verified",
          locator: "Wis. Stat. s. 1.10(3)(k), enacted by 1985 Wisconsin Act 295: Official state dog of Wisconsin."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "American Brown Water Spaniel early name, Irish/Tweed/English Water Spaniel and Curly-Coated Retriever probable roots, Curly Pfeifer"
        },
        {
          id: "awsc-field-working-qualities",
          role: "verified",
          locator: "Methodical sweeping upland flushing, soft flush, and eager waterfowl retrieving versatility"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate Wisconsin origin, Great Lakes marsh skiff hunting, 1940 AKC recognition, and 1985 Wisconsin state dog designation"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Rewritten in original prose from AKC Official Standard (1990), FCI Nomenclature No. 301, AWSC History & Field Qualities, Wisconsin Statutes, VCA, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Proportion (slightly longer than tall), Head (broad full skull, moderate stop, square deep muzzle, clean tight lips, black/dark brown wide nose, scissor or level bite), Eyes (medium slightly rounded, tight lids, light yellowish brown to dark brown; bright lemon-yellow disqualified), Ears (set slightly above eye line, lobular extending to nose, hairy both sides with canal visible), Neck/Body (throatiness-free, brisket to elbow, strong untucked loins), Tail (moderate length, rocker-curved, tapered, moderately feathered to tip), Feet (closely grouped webbed well-padded toes), Coat (marcel uniform waves to closely curled with dense waterproof undercoat; smooth forehead without topknot; trimming/ear shaving optional), Color (solid liver, brown, or dark chocolate; minor white on toes/chest permissible)"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, topknot-free forehead, webbed feet, rocker-curved feathered tail, marcel-to-curly double coat, liver/brown/chocolate colours, and yellow-eye disqualification follow the Official AKC Standard (1990)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Color: Solid liver, brown, or dark chocolate; small amount of white on toes and chest permissible."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 17-colour species-wide array (including Black, Blue, Brindle, Merle, Pied, etc.) that conflicts with the official breed standard."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Official AKC standard colours take precedence; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: 15 to 18 inches for either sex."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Height: 15-18 inches."
        },
        {
          id: "scc-chien-deau-americain-profile",
          role: "cited",
          locator: "French metric summary lists 38 to 46 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 38-46 cm (metric equivalent of 15-18 in)"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published unit of inches (15 to 18 in for either sex) from country-of-origin Official AKC Standard (1990)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Males weighing 30 to 45 pounds. Females weighing 25 to 40 pounds."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Weight: 30-45 pounds (male), 25-40 pounds (female)."
        },
        {
          id: "scc-chien-deau-americain-profile",
          role: "cited",
          locator: "French metric summary lists 13.5 to 20.5 kg (males) and 11.5 to 18 kg (females)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 14-20 kg (male), 11-18 kg (female) — metric equivalent of 30-45 lb / 25-40 lb"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published unit of pounds (males 30 to 45 lb, females 25 to 40 lb) from country-of-origin Official AKC Standard (1990)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-14 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10-14 years"
        },
        {
          id: "awsc-health-diseases",
          role: "cited",
          locator: "AWSC Health Information separately notes an average 12 to 15 years with proper feeding, exercise, and veterinary care."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "VCA Animal Hospitals separately lists 11 to 12 years."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified from official AKC Breed Profile and The Dog API (10–14 years), noting parent-club (12–15 years) and VCA (11–12 years) companion ranges."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Grooming: Notes seasonal shedding of dead undercoat hair requiring weekly slicker brushing."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Notes curly coat holds loose hair cleanly indoors when brushed weekly."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Head: Lips are clean and tight without excess skin or flews."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Notes some individuals drip water after drinking."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Clean, tight lips without flews keep dry-land drooling low, with mild water dripping after drinking."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Temperament: Demeanor indicates intelligence, eagerness to please and friendly; great energy and eagerness for the hunt yet controllable in the field."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Charming, eager, happy, aloof with strangers, a bit stubborn, craves companionship, barky and destructive if underemployed."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "One-family dog slower to warm to strangers/strange dogs, emotionally sensitive to harsh words or rough treatment, whines and barks when unhappy."
        },
        {
          id: "awsc-field-working-qualities",
          role: "verified",
          locator: "Methodical sweeping search, soft upland flush, persistent scenting, and eager water entries."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Eager to please, intelligent, energetic, alert, happy"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "cited",
          locator: "Charming, eager, family-devoted, aloof with strangers, slightly stubborn, energetic, vocal if underemployed"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Excellent with kids, wary with strangers/strange dogs, vocal whiner/barker, sensitive learner"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family devotion, stranger/dog reserve, vocal expressiveness, sensitive trainability, and high sporting energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "cited",
          locator: "Weekly brushing (rubber-tipped pin brush in summer, slicker brush during shedding), regular nail trims, vigorous daily play/hunting/swimming/dock diving/agility/tracking/barn hunt/flyball, early socialization 7 weeks to 4 months"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Monthly baths for oily water-repelling coat, regular long-ear moisture/irritation checks, daily toothbrushing, gentle positive treat/fetch training"
        }
      ],
      verifiedOn: null,
      note:
        "General sporting water-spaniel care combining high daily activity and gentle positive training with weekly brushing and post-swim ear drying."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Exercise: Outdoorsy athlete needing ample daily exercise (vigorous play, hunting, swimming, dock diving, agility, obedience); becomes barky/destructive if underemployed."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Grooming & Care / Quick Facts: High exercise—needs an hour of vigorous daily exercise (running, swimming, hunting, fetch)."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "1 hour of vigorous daily exercise baseline"
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "cited",
          locator: "Ample daily activity required to prevent boredom behaviours"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) matching an athletic midsize water-retrieving gun dog."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-chien-deau-americain-profile",
          role: "cited",
          locator: "Vivre en ville: Needs space and exercise."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Fenced yard or access to one; vocal whining/barking unsuitable for sound-sensitive settings."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "cited",
          locator: "Barky and destructive if underemployed; thrives on outdoor water and field access."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that high outdoor sporting needs and vocal expressiveness make a house with a yard far better suited than an apartment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Exercise: Vigorous daily play in a park or large backyard."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Ideal Owner Home: Fenced yard or access to one."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Dense waterproof double coat protecting against weather, cold water, and punishing cover."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Bred to work the icy waters and marshy banks of the Great Lakes region."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Did You Know: Craves companionship; best suited for households where someone is home during the day; underemployed dogs become barky and destructive."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Nutrition & Did You Know: Tends to gain weight easily so should not be overfed; monitor calories and training treats carefully; clean fresh water always available."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Directly grounded in documented AKC weight-gain tendency and calorie-monitoring guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium sporting-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "awsc-health-clearances",
          role: "verified",
          locator: "AWSC/OFA CHIC three required clearances: OFA Hips (>=2 yr), board-certified Ophthalmologist CAER Eye exam (within 1 yr prior to breeding up to age 8: cataracts, retinal problems, glaucoma), and OFA Basic Cardiac (within 1 yr) or Advanced Cardiac (>=1 yr); optional thyroid and DM testing."
        },
        {
          id: "awsc-health-diseases",
          role: "verified",
          locator: "Confirms 12-15 yr lifespan with good care; occasional epilepsy, hypothyroidism, degenerative myelopathy, pattern baldness, and diabetes; breeding at least one DM-clear parent prevents affected puppies."
        },
        {
          id: "awsc-research-alopecia-study",
          role: "verified",
          locator: "Ongoing genetic study (Drs. Husbands, Torres, Friedenberg) of non-inflammatory, non-itchy alopecia/pattern baldness (onset 6 mo–1 yr on hind legs, tail, neck, or around eyes)."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Highlights mitral valve disease as a primary cardiac concern alongside pulmonic stenosis, patent ductus arteriosus (PDA), and hip dysplasia."
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "J Vet Intern Med 2014 (PMC4238831): 91 tested American Water Spaniels showed 22 G/G, 46 G/A, 23 A/A (0.51 SOD1:c.118A mutant allele frequency)."
        },
        {
          id: "pmc-sod1-dm-allele-frequencies-8304418",
          role: "verified",
          locator: "Corroborates elevated SOD1:c.118G>A allele frequency (0.45–0.51) in American Water Spaniels."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes AWSC/OFA CHIC health portals, VCA clinical profile, and peer-reviewed SOD1 DM distribution studies without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "awsc-health-clearances",
          role: "verified",
          locator: "Hip dysplasia, eye disorders (cataracts, retinal issues, glaucoma), and cardiac abnormalities (murmurs, valve malfunctions)"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Mitral valve disease, pulmonic stenosis, patent ductus arteriosus (PDA), hip dysplasia, and long-ear irritation"
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "SOD1:c.118G>A degenerative myelopathy allele frequency 0.51 in 91 tested AWS"
        },
        {
          id: "awsc-research-alopecia-study",
          role: "verified",
          locator: "Relatively common young-onset non-inflammatory alopecia / pattern baldness under genetic study"
        },
        {
          id: "awsc-health-diseases",
          role: "verified",
          locator: "Occasional epilepsy, hypothyroidism, degenerative myelopathy, pattern baldness, and diabetes"
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Easy weight gain / obesity tendency"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Explicitly stratifies core CHIC-screened cardiac/hip/ocular conditions, peer-reviewed SOD1 DM allele prevalence, ongoing alopecia/pattern-baldness research, and occasional endocrine/neurological/ear/weight issues."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "awsc-health-clearances",
          role: "cited",
          locator: "Verify parental and grandparental hip, eye, and cardiac clearances"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Check long ears for wetness/irritation regularly, daily toothbrushing, weight management"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to American Water Spaniels."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "awsc-health-clearances",
          role: "verified",
          locator: "Three CHIC required clearances: OFA Hips (>=2 yr), board-certified Ophthalmologist CAER Eye exam (within 1 yr prior to breeding up to age 8), and OFA Basic Cardiac (within 1 yr) or Advanced Cardiac (>=1 yr); optional thyroid and DM testing."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests: Hip Evaluation, Cardiac Exam, Ophthalmologist Evaluation (plus DM awareness)."
        },
        {
          id: "awsc-health-diseases",
          role: "verified",
          locator: "DM DNA test guidance ensuring at least one parent is DNA-clear."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes AWSC/OFA CHIC required and optional screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Brush teeth daily."
        },
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "cited",
          locator: "Scissor or level bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Grooming & Care: Check long ears for wetness and irritation regularly."
        },
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Lobular long wide ears extending to nose, well-covered with hair on both sides with ear canal evident upon inspection."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in VCA water-spaniel ear-wetness guidance and AKC lobular ear conformation."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Weekly brushing encourages skin circulation and prevents matting in oily curly coat."
        },
        {
          id: "awsc-research-alopecia-study",
          role: "cited",
          locator: "Monitor for non-inflammatory hair thinning on hind legs, tail, neck, or eye rims."
        }
      ],
      verifiedOn: null,
      note: "General skin, curly-coat circulation, and pattern-baldness observation guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "cited",
          locator: "Best for households where someone is home during the day; high activity needed; outdoorsy athlete; charming family dog"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "cited",
          locator: "Active outdoorsy owner, fenced yard, great with kids, wary with strangers, vocal whiner/barker, experience not strictly necessary with gentle training"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, family devotion, and eager trainability against high daily exercise needs, vocal expressiveness, stranger aloofness, and low alone-time tolerance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "wisconsin-statute-state-dog",
          role: "verified",
          locator: "Wisconsin official state dog under Wis. Stat. s. 1.10(3)(k) / 1985 Act 295."
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "First breed developed in the U.S. as an all-around hunter retrieving from boats; 1986 state dog milestone."
        },
        {
          id: "awsc-american-water-spaniel-history",
          role: "verified",
          locator: "Dr. Pfeifer of New London, Wisconsin, UKC 1920 recognition, and ~3,000 estimated population."
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "First registered AWS named 'Curly Pfeifer'."
        },
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Short smooth forehead without topknot and moderately feathered rocker tail."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified state-symbol, historical, anatomical, and population facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-american-water-spaniel-official-standard",
          role: "verified",
          locator: "Height (15-18 in), weight (30-45 lb male / 25-40 lb female), smooth topknot-free forehead, rocker feathered tail, solid liver/brown/dark chocolate, yellow eyes disqualified"
        },
        {
          id: "akc-american-water-spaniel-breed-profile",
          role: "verified",
          locator: "Lifespan (10-14 yr), weekly pin/slicker brushing, high exercise, stranger aloofness, weight-gain tendency"
        },
        {
          id: "awsc-health-clearances",
          role: "verified",
          locator: "Hips, eyes, and cardiac pre-breeding screenings"
        },
        {
          id: "awsc-health-diseases",
          role: "verified",
          locator: "12-15 yr lifespan range, DM breeding guidance, pattern baldness"
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "0.51 SOD1:c.118A mutant allele frequency in 91 tested AWS"
        },
        {
          id: "vca-american-water-spaniel-profile",
          role: "verified",
          locator: "Mitral valve disease, pulmonic stenosis, PDA, monthly baths, gentle training"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize AKC Official Standard, AKC Breed Profile, AWSC, VCA, Wisconsin Statutes, and peer-reviewed SOD1 genetics without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
