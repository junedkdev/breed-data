import type { Breed } from "../schema/breed.types";

export const borzoi: Breed = {
  slug: "borzoi",
  name: "Borzoi",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Russkaya Psovaya Borzaya",
    "Psovaya Borzaya",
    "Russian Hunting Sighthound",
    "Russian Wolfhound",
    "Barzoï",
    "Barsoi"
  ],

  group:
    "Sighthounds — Long-haired or fringed Sighthounds (also grouped as Hounds)",

  origin: {
    country: "Russia",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Borzoi_white_%26_grey_2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Borzoi_white_%26_grey_2.jpg",
      title: "Borzoi white & grey 2.jpg",
      description:
        "A white-and-grey adult male Borzoi standing outdoors, showcasing its tall narrow silhouette, smoothly arched loin, slender head, small folded ears, and flowing feathered coat.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 1708,
      height: 1471,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Borzoi_white_%26_grey_2.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Borzoi_red_%26_white.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Borzoi_red_%26_white.jpg",
      title: "Borzoi red & white.jpg",
      description:
        "A red-and-white adult female Borzoi seen outdoors in side profile, highlighting her long graceful frame, deep narrow chest, wavy silky coat with full neck frill, and low-set feathered tail.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 1950,
      height: 1699,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Borzoi_red_%26_white.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A tall, swift, silky-coated giant Russian sighthound originally bred by the aristocracy to course wolves, hares, and foxes across open steppes, prized today for its quiet indoor poise and explosive outdoor speed.",

    description:
      "The Borzoi—called Russkaya Psovaya Borzaya in its homeland and once known as the Russian Wolfhound—is a towering, lean, narrow-built sighthound engineered for effortless speed and agile pursuit. Slightly longer than tall (with females a touch longer in body than males), it combines a deep, narrow brisket, a smoothly arched muscular loin, and flat, blade-like straight forelegs with a long, slender head curving softly toward a subtle Roman nose and barely perceptible stop. Large, dark almond-shaped eyes rimmed in black give a gentle, intelligent look, framed by small, thin, mobile ears folded back toward the nape when relaxed. Its signature coat is long, fine, and silky—lying flat, wavy, or in loose curls over the body, short and smooth on the head, ears, and front of the legs, with a rich curly frill around the neck and abundant feathering along the chest, hindquarters, and low-carried curved tail. Serene, tidy, and almost cat-like indoors, the Borzoi switches instantly into a lightning-fast sprinter outdoors, reaching 35 to 40 miles per hour when chasing fleeing game.",

    history:
      "Borzoi history in Russia dates back to at least the fifteenth century, when swift Arab-type coursing hounds met sturdy local Russian hunting dogs, later refined with Polish Greyhound, bearded Courland sighthound, Greyhound, Mountain (Gorsky), and Crimean sighthound blood to produce a fast, cold-weather coursing dog. By the sixteenth and seventeenth centuries, Russian noble estates kept extensive kennels and organised grand open-country hunts in which matched pairs of Borzoi pursued hares, foxes, and wolves—holding wolves down until mounted hunters arrived. Known in English as the Russian Wolfhound until 1936, the breed takes its modern name from an old Russian word meaning 'swift.' Many imperial kennels vanished after the 1917 Russian Revolution, and the breed endured thanks largely to dogs previously gifted to enthusiasts in Western Europe and North America. International recognition was granted in January 1956. Today, the Borzoi shines in lure coursing and sighthound racing while serving as a quiet, dignified companion in peaceful homes.",

    originalPurpose:
      "Sight-coursing wild game—mainly hare and fox, and historically wolves in matched pairs—across open Russian plains.",

    currentRoles: [
      "Quiet, dignified household companion",
      "Lure-coursing and sighthound-racing athlete",
      "Gentle, calm therapy-dog partner"
    ]
  },

  physical: {
    sizeCategory: "Giant",

    height: {
      unit: "cm",
      male: {
        min: 75,
        max: 85
      },
      female: {
        min: 68,
        max: 78
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 75,
        max: 105
      },
      female: {
        min: 60,
        max: 85
      }
    },

    lifespanYears: {
      min: 9,
      max: 14
    },

    coatType:
      "Long, light, supple, silky coat (never woolly or harsh) lying flat, wavy, or in loose curls over thin, elastic, wrinkle-free skin. Hair stays short and smooth on the head, ears, and fronts of the legs, while forming a thick curly frill around the neck and rich silky feathering down the chest, backs of the forelegs, thighs, and long tail.",

    coatLength: "Long",

    coatColors: [
      "Any colour or colour combination—solid or patched on a white base—including white, gold, sable, red, grey, brindle, and black with tan markings",
      "Nose, lips, and eye rims must always be black regardless of coat colour (brown/chocolate, blue, lilac/isabella, and dilute coats with non-black noses are not accepted)"
    ],

    sheddingLevel:
      "Moderate to high; sheds steadily year-round and drops heavy volumes of long silky hair during seasonal coat blows (about once or twice a year).",

    droolingLevel:
      "Low; thin, tight, fold-free skin and clean, snug black-rimmed lips keep drooling minimal.",

    distinctiveFeatures: [
      "Tall, narrow, lean giant sighthound slightly longer than tall (body length roughly 5 to 10 percent greater than height at the withers; females longer than males)",
      "Desirable withers height of 75 to 85 cm for males and 68 to 78 cm for females, with elbows positioned slightly above half the withers height",
      "Adult weight typically 75 to 105 lb for males and 60 to 85 lb for females",
      "Long, narrow oval skull that is nearly flat or gently domed with a clear occiput, barely visible stop, and a long deep muzzle sloping into a subtle Roman nose",
      "Large, prominent always-black nose, flat cheeks, tight lips, and strong clean jaws closing in a scissor or even bite",
      "Large, obliquely placed dark brown almond eyes with tight black-edged lids giving a gentle, intelligent gaze",
      "Small, thin, mobile pointed ears covered in short hair, set above eye level and folded neatly backward toward the neck at rest",
      "Long, lean, muscular laterally flattened neck with a slight arch, unpronounced withers, smoothly arched back and loin, and deeply tucked abdomen",
      "Narrow yet very deep brisket, flat blade-like straight forelegs, long muscular hindquarters wider than the front, and narrow hare-shaped feet with arched tight toes",
      "Long, low-set, richly feathered tail carried low in a graceful curve",
      "Flowing, ground-covering trot that converges toward the centreline at speed and opens into an explosive coursing gallop"
    ]
  },

  temperament: {
    traits: [
      "Quiet, poised, and calm indoors—seldom barking without good reason",
      "Gentle, loving, and loyal to its family, often displaying an endearing cat-like independence",
      "Polite and mildly aloof with strangers rather than overly effusive, without nervousness or aggression",
      "Bright, observant, and self-directed rather than mechanically eager to obey, thriving on respectful partnership",
      "Clear in canine body language and usually easygoing with other sighthounds and polite large dogs",
      "Driven by a sudden, powerful visual chase instinct outdoors whenever rabbits, squirrels, cats, or small running animals appear",
      "Sensitive to rough play, so calm supervision is important around young children"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 4,
      withStrangers: 2,
      protectiveness: 2,
      independence: 5,
      trainability: 2,
      barking: 1,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; calm and content lounging indoors for much of the day, adult Borzoi need brisk daily leashed walks plus regular safe sprints in large, securely fenced areas.",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily leashed walks along quiet streets or trails (always on leash outside secure enclosures)",
        "Short, joyful full-speed sprints in a large, high-fenced yard or paddock",
        "Organised lure coursing and sighthound racing for fit adults",
        "Low-pressure trick or obedience sessions and relaxed indoor lounging"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "The long silky coat is surprisingly easy to manage; brush and comb two to three times a week (and daily during heavy seasonal shedding) using a pin brush and wide-toothed comb, checking behind the ears, neck frill, armpits, chest, leg feathering, and tail to stop tangles.",

      bathing:
        "Bathe periodically with mild dog shampoo, adding extra baths during seasonal coat blows to loosen and clear dead hair quickly.",

      notes: [
        "Keep excess hair neatly trimmed around the hare-shaped paw pads for better traction and clip strong nails regularly.",
        "Check the small backward-folded ears every week for wax, dirt, or redness.",
        "Offer thick, soft bedding to cushion lean sighthound joints and help prevent elbow calluses.",
        "Brush teeth several times weekly with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; clever and gently mannered, yet strongly independent and quick to lose interest in repetitive drills—and its hardwired visual chase drive makes off-leash recall unreliable near moving wildlife.",

      tips: [
        "Start calm, positive puppy socialization and obedience early using patience, consistency, and high-value treats; harsh corrections make this sensitive hound shut down.",
        "Keep practice sessions short, upbeat, and varied instead of repeating monotonous drills.",
        "Never let a Borzoi off-leash in unfenced parks, fields, or near roads—at 35 to 40 miles per hour, a chasing hound can vanish out of earshot in seconds.",
        "Walk on a snug Martingale collar or well-fitted sighthound harness, since the narrow head and sleek neck slip easily out of ordinary flat buckle collars."
      ],

      socialization:
        "Early, unhurried, positive exposure to unfamiliar people, polite dogs, everyday sounds, and gentle veterinary handling builds quiet confidence while respecting its naturally reserved sighthound nature."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, crisp, and snowy climates—shaped for Russian winters, where its long silky coat keeps it comfortable during active outdoor exercise",
        "Temperate four-season climates with roomy indoor lounging areas",
        "Warm climates are fine indoors with air conditioning; schedule brisk walks and sprints for cool early mornings or evenings with shade and cool water"
      ],

      aloneTimeTolerance:
        "Moderate; calm, clean, and quiet indoors once exercised, though many Borzoi appreciate the quiet company of their family or another compatible sighthound."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large- or giant-breed dog food, using a controlled-growth large-breed puppy formula during rapid skeletal development.",

    feedingFrequency: {
      puppy:
        "Three measured meals daily during rapid growth, as growing Borzoi puppies typically eat noticeably more than mature adults.",
      adult:
        "Two measured meals daily to help reduce stomach overload in a deep-chested giant sighthound.",
      senior:
        "Two portion-controlled meals daily tailored for slower metabolism, heart health, and joint support."
    },

    guidelines:
      "Mature Borzoi often eat less than their towering size suggests, while fast-growing puppies need carefully balanced nutrition to support steady bone growth without excess weight. Measure every portion so the dog stays lean and hard-muscled with a clean tuck-up. Split adult rations into two smaller daily meals, enforce quiet rest before and for a couple of hours after eating, and keep fresh water available at all times.",

    considerations: [
      "Because this giant sighthound has a very deep, narrow chest, avoid vigorous running right before or for a couple of hours after meals to lower the risk of life-threatening gastric dilatation-volvulus (GDV / bloat), and ask a veterinarian about preventive gastropexy.",
      "Keep growing puppies trim on a balanced large-breed growth formula, since rapid skeletal growth paired with high-speed play increases orthopaedic injury risk.",
      "Count training treats within the daily calorie budget and transition gradually between foods over five to seven days."
    ],

    note:
      "Calorie needs differ sharply between rapidly growing puppies, coursing athletes, and quiet indoor adults. Consult a veterinarian experienced with giant sighthounds to fine-tune portions."
  },

  health: {
    overview:
      "The Borzoi is generally a resilient, athletic giant sighthound with a typical lifespan of 9 to 14 years (a 2021 Swedish owner survey recorded a mean age of 8.8 years overall—7.4 years in males and 9.8 years in females—reflecting giant-breed longevity patterns). Peer-reviewed cardiology, genetics, endocrinology, and ophthalmology studies point to five primary breed health priorities: ventricular arrhythmias and dilated cardiomyopathy (DCM, with a 2023 multicenter study of 152 Borzoi finding ventricular arrhythmias in 19%—76% without major structural disease—and a 2024 study publishing breed-specific echocardiographic reference values), acute gastric dilatation-volvulus (bloat), autosomal-recessive degenerative myelopathy (SOD1:c.118G>A allele frequency 0.17 across 787 tested Borzoi), familial autoimmune lymphocytic thyroiditis (hypothyroidism), and multifocal chorioretinopathy ('Borzoi retinopathy'), along with senior bone cancer (osteosarcoma) and sighthound anaesthetic sensitivity.",

    commonConditions: [
      "Cardiac arrhythmias, dilated cardiomyopathy (DCM), and sudden cardiac death — a 2023 multicenter study of 152 Borzoi across 14 cardiology centres detected ventricular arrhythmias in 19% (25/131, of which 76% had minimal or no structural heart disease) alongside DCM (n = 13), mostly mild myxomatous mitral valve disease (n = 12), tricuspid valve dysplasia (n = 6), and sudden death in 5% (3/55) with follow-up; a 2024 study of 146 clinically healthy adult Borzoi established sex-specific echocardiographic reference values, noted common physiologic murmurs (53.8% of structurally normal dogs), and found structural heart disease in 14.4% (6.2% DCM, 6.2% stage B1 MMVD)",
      "Gastric dilatation-volvulus (GDV / bloat) — sudden, life-threatening gas distension and twisting of the stomach requiring immediate emergency surgery; a top non-testable emergency risk in this deep-chested giant breed",
      "Degenerative myelopathy (DM, SOD1-related) — a late-onset, painless, progressive spinal cord disease (usually beginning around age 8) linked to homozygosity for the SOD1:c.118G>A variant (allele frequency 0.17 across 787 tested Borzoi, with incomplete penetrance); managed through pre-breeding DNA screening",
      "Autoimmune lymphocytic thyroiditis (primary hypothyroidism) — a familial endocrine condition documented across three successive generations of Borzoi, causing lethargy, coat thinning, or weight gain and treated with thyroid hormone replacement; monitored via pre-breeding thyroid panels",
      "Multifocal chorioretinopathy ('Borzoi retinopathy') and cataracts — focal chorioretinal lesions documented in Borzoi (observed as non-progressive peripheral tapetal lesions distinct from progressive retinal atrophy) alongside cataracts, monitored through periodic specialist eye exams",
      "Osteosarcoma (bone cancer) and other senior cancers — a major non-testable cause of senior mortality in giant sighthounds",
      "Sighthound anaesthetic sensitivity and rapid-growth musculoskeletal injuries — low body fat and sighthound drug metabolism heighten sensitivity to certain anaesthetics, while rapid giant puppy growth increases vulnerability to developmental or high-speed running injuries"
    ],

    preventiveCare: [
      "Ask breeders for documented parental health clearances: veterinary cardiac evaluation (ideally cardiologist echocardiogram plus ECG/Holter monitoring where available), board-certified veterinary ophthalmologist eye exam, thyroid panel, and degenerative myelopathy (SOD1) DNA test.",
      "Feed adults two measured meals daily, keep the dog calm before and for a couple of hours after eating, know the emergency signs of bloat (unproductive retching, tight swollen belly, restlessness), and discuss preventive gastropexy with a veterinarian.",
      "Remind veterinarians before any surgery or dental procedure that sighthounds have heightened anaesthetic sensitivity and distinct sighthound blood-work baselines.",
      "Protect fast-growing puppies from heavy jumping or rough collisions during high-speed play, and book annual veterinary wellness exams including cardiac auscultation."
    ],

    recommendedScreenings: [
      "Cardiac evaluation by a veterinary cardiologist (echocardiogram using Borzoi-specific reference values plus ECG / 24-hour Holter monitoring for arrhythmias and DCM)",
      "Eye examination by a board-certified veterinary ophthalmologist (screening for Borzoi multifocal chorioretinopathy and cataracts)",
      "Pre-breeding thyroid panel evaluation",
      "DNA test for degenerative myelopathy (SOD1:c.118G>A)"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks—especially checking lower canine tooth alignment in growing dogs, as narrow jaws can occasionally cause misplaced lower canines.",

    earCare:
      "Check the small, thin, backward-folded ears each week for wax buildup, dirt, or irritation, cleaning gently with a vet-approved solution when needed.",

    skinCare:
      "Part the long silky coat during brushing to spot mats behind the ears or in the feathering, ticks, sprint scrapes, or pressure calluses on lean elbows."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Calm, spacious homes with a large, securely fenced yard looking for a quiet, dignified, cat-like giant companion",
      "Sighthound fans interested in lure coursing, oval racing, or living with an aristocratic long-coated hound",
      "Peaceful families with older, respectful children who enjoy a gentle, low-barking household dog",
      "Owners prepared for regular silky-coat brushing, strict on-leash safety, and proactive heart and bloat awareness"
    ],

    notIdealFor: [
      "Small apartments or homes without access to safe, spacious fenced areas for high-speed sprinting",
      "Owners wanting an off-leash hiking partner or snappy, repetitive obedience outdoors",
      "Households with loose cats, rabbits, small rodents, or boisterous roughhousing toddlers",
      "People seeking a loud guard dog or unwilling to deal with heavy seasonal long-coat shedding"
    ]
  },

  funFacts: [
    "The Russian word 'borzoi' means 'swift'—and at full gallop across open ground, a fit Borzoi can reach 35 to 40 miles per hour.",
    "Until 1936, the breed was known in English as the 'Russian Wolfhound,' reflecting imperial hunts where matched pairs of Borzoi coursed wolves across open plains and pinned them until mounted hunters arrived.",
    "Before the 1917 Russian Revolution, Russian aristocrats kept vast estate kennels of Borzoi and often celebrated successful hunts with elaborate feasts in field tents.",
    "Despite standing 75 to 85 cm tall at the shoulder in males, the Borzoi is famously quiet, tidy, and serene indoors—often compared to a giant aristocratic cat that may refuse to step outside in the rain.",
    "Because sighthounds have uniquely proportioned athletic hearts, veterinary cardiologists published dedicated sex-specific Borzoi echocardiographic reference values in 2024 to improve screening for dilated cardiomyopathy and arrhythmias."
  ],

  faq: [
    {
      question: "What is a Borzoi?",
      answer:
        "The Borzoi (Russkaya Psovaya Borzaya, formerly called the Russian Wolfhound) is a tall, lean, silky-coated giant Russian sighthound originally bred by the nobility to course hares, foxes, and wolves across open terrain."
    },
    {
      question: "How tall and heavy is a Borzoi?",
      answer:
        "Desirable height at the withers is 75 to 85 cm for males and 68 to 78 cm for females, with adult males typically weighing 75 to 105 lb and adult females typically weighing 60 to 85 lb."
    },
    {
      question: "How long does a Borzoi live?",
      answer:
        "Typical life expectancy is 9 to 14 years, though giant-breed owner surveys report an average lifespan around 9 years, with females often living slightly longer than males."
    },
    {
      question: "Can a Borzoi live in an apartment?",
      answer:
        "Generally no. Even though it is remarkably calm, quiet, and clean indoors, its giant size and need for safe, spacious fenced areas to sprint make a large house with a securely fenced yard much more practical."
    },
    {
      question: "Do Borzoi shed heavily, and how much grooming do they need?",
      answer:
        "They shed moderately throughout the year and drop heavy volumes of long silky hair once or twice a year during seasonal coat blows. Brushing two to three times weekly—and daily plus extra baths during heavy shedding—keeps the coat smooth and mat-free."
    },
    {
      question: "Are Borzoi good with children and other pets?",
      answer:
        "They are gentle and affectionate with older, respectful children (always supervised, as they dislike roughhousing) and usually live smoothly with other polite large dogs. Because of their powerful visual chase instinct, they should never be trusted loose around small running animals or unfamiliar outdoor cats."
    },
    {
      question: "Are Borzoi easy to train?",
      answer:
        "They are smart and polite, but deeply independent rather than eager for repetitive drills. Short, patient, reward-based sessions work best—and they must always stay on a leash outside secure fences because fleeing prey triggers an instant chase."
    },
    {
      question: "What are the main health concerns in Borzoi?",
      answer:
        "Key breed health priorities include ventricular arrhythmias and dilated cardiomyopathy (DCM, screened via cardiologist echocardiogram and ECG/Holter monitoring), acute bloat (gastric dilatation-volvulus), degenerative myelopathy (SOD1 DNA-screenable), autoimmune hypothyroidism, multifocal chorioretinopathy ('Borzoi retinopathy'), senior bone cancer (osteosarcoma), and sighthound anaesthetic sensitivity."
    }
  ],

  references: [
    "fci-borzoi-official-standard",
    "fci-borzoi-nomenclature",
    "bcoa-borzoi-breed-standard",
    "akc-borzoi-breed-profile",
    "rkc-borzoi-breed-profile",
    "skk-borzoi-breed-profile",
    "skk-borzoi-ras-2022",
    "bcoa-health-information",
    "pmc-sykes-2023-borzoi-cardiac-disease",
    "pubmed-borzoi-echocardiography-2024",
    "pmc-zeng-2014-sod1-dm-breeds",
    "pmc-grahn-2006-borzoi-retinopathy",
    "pubmed-conaway-1985-borzoi-lymphocytic-thyroiditis",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-borzoi-white-grey-2-canarian",
    "wikimedia-borzoi-red-white-canarian"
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
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "Standard heading: RUSSKAYA PSOVAYA BORZAYA (Borzoi – Russian Hunting Sighthound)"
        },
        {
          id: "fci-borzoi-nomenclature",
          role: "verified",
          locator: "Official multilingual names: RUSSKAYA PSOVAYA BORZAYA, BORZOI - RUSSIAN HUNTING SIGHTHOUND, BARZOI"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Russian Wolfhound, Psovaya Borzaya"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Standard No. 193, FCI Nomenclature No. 193, and The Dog API; Russian Wolfhound (used until 1936) and Barsoi (German) are established historical and multilingual names."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 10 Sighthounds; Section 1 Long-haired or fringed Sighthounds; Without working trial"
        },
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Hound Group classification"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group label omits registry names, section numbers, and working-trial phrasing per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "ORIGIN: Russia; BRIEF HISTORICAL SUMMARY: dates from the 15th century in Russia"
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Ryssland"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: Russia"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country of origin (Russia) verified directly from FCI Standard No. 193, SKK, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 193, AKC, RKC, SKK, and The Dog API specify Russia as a whole without restricting the breed's origin to one province."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "UTILIZATION (hare, fox, less wolf hunting; coursing and racing), BRIEF HISTORICAL SUMMARY (15th-century Russian roots: Koutsi, Loshaya, Polish Greyhound, Courland Sighthound, Greyhound, Mountain Gorsky, and Crimean Sighthound), GENERAL APPEARANCE"
        },
        {
          id: "fci-borzoi-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1956-01-13"
        },
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Imperial Russian aristocracy heritage, 'Borzoi' meaning 'swift', hunting in pairs to pin wolves, established by 16th century"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Running speed of 35 to 40 miles per hour and calm agreeable indoor character"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (Russian Wolfhound name until 1936, post-1917 survival outside Russia)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 193, FCI Nomenclature No. 193, RKC, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (5-10% longer than tall, elbow height slightly above half withers height), HEAD, EYES, EARS, NECK, BODY, LIMBS, COAT (long supple silky, fold-free thin skin), COLOUR (disqualifying brown/blue/isabella/dilute with non-black nose), SIZE"
        },
        {
          id: "bcoa-borzoi-breed-standard",
          role: "verified",
          locator: "Roman-nosed profile, scissor or even bite, blade-like flattened forelegs, hare-shaped feet, silky flat/wavy/curly coat with curly neck frill, low-carried curved tail, single-tracking fast trot"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Proportions, head geometry, thin fold-free skin, silky feathered coat, black-pigment rules, and gait details follow FCI Standard No. 193 (2019) and BCOA/AKC Official Standard. The Dog API's generic 17-colour species list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "SIZE: Desirable height at the withers: males: 75–85 cm; females: 68–78 cm."
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 75–85 cm och tikar 68–78 cm."
        },
        {
          id: "bcoa-borzoi-breed-standard",
          role: "cited",
          locator: "Publishes minimum heights in inches: mature males at least 28 inches, mature bitches at least 26 inches."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: males 71-81 cm, females 66-76 cm"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Kept verbatim in published centimetres (males 75–85 cm, females 68–78 cm) from FCI Standard No. 193 (2019) and SKK. The Dog API lists slightly lower metric bounds (71–81 cm males, 66–76 cm females); official standard values take precedence."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Weight: 75-105 pounds (male), 60-85 pounds (female)."
        },
        {
          id: "bcoa-borzoi-breed-standard",
          role: "verified",
          locator: "Range in weight for males from 75 to 105 pounds and for bitches from 15 to 20 pounds less."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: males 34-48 kg, females 27-39 kg"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 193 omits weight; stored verbatim in published pounds (75–105 lb males, 60–85 lb females) from AKC and BCOA. The Dog API lists corresponding metric values (34–48 kg males, 27–39 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 9-14 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 9-14 years"
        },
        {
          id: "skk-borzoi-ras-2022",
          role: "cited",
          locator: "2021 Swedish Borzoi-Ringen owner survey reported mean age of 8.8 years (7.4 males, 9.8 females)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Stored verbatim as 9 to 14 years (confirmed by both AKC and The Dog API), with 2021 Swedish survey mean longevity noted in health and FAQ text."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Grooming: Sheds steadily year-round and more heavily for several weeks about once a year."
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Skötsel: Seasonal shedding roughly twice a year producing substantial loose hair indoors."
        },
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming more than once a week."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE: Skin is thin, elastic, without folds; SEVERE FAULTS: loose thick skin, pendulous lips."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight, non-pendulous lips and fold-free skin prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Temperament is calm; visual response is well developed."
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Devoted family dog, good pack behaviour and clear dog language, intelligent and independent, somewhat aloof with strangers, calm indoors (may refuse rainy outings) yet explosive outdoors, rarely barks."
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Gentle, well-mannered companion; strong visual chase instinct toward small running animals requiring on-leash control."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Gentle, independent, calm, intelligent, affectionate"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-borzoi-breed-profile",
          role: "cited",
          locator: "Calm indoors, rarely barks, independent, reserved with strangers, strong pack sociability with other dogs"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "Gentle family affection, self-willed trainability, strong outdoor chase instinct"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented quiet indoor serenity, low barking, high independence, stranger reserve, and sighthound pack sociability."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-borzoi-breed-profile",
          role: "cited",
          locator: "Brushing a couple of times weekly, extra brushing and bathing during shedding periods, on-leash control due to hunting instinct"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "Regular baths, nail trims, ear checks, frequent toothbrushing, early positive socialization, and strict leash safety"
        }
      ],
      verifiedOn: null,
      note:
        "General giant-sighthound care combining moderate leashed walks and fenced sprinting with weekly silky-coat brushing and bloat-safe routines."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Graceful, athletic animals that make calm housedogs when given daily exercise and safe space to run."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "cited",
          locator: "Up to 1 hour daily exercise baseline"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (45 to 60 minutes) combining brisk leashed walks with safe fenced sprinting."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Hunting instinct limits off-leash freedom, requiring safe enclosed areas for running."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "cited",
          locator: "Russian origin and long silky feathered coat"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Russian heritage and long silky coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-borzoi-breed-profile",
          role: "cited",
          locator: "Calm quiet indoor demeanour and strong pack orientation"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Nutrition: Adult Borzoi tend to eat less than assumed for their size, while rapidly growing Borzoi puppies consume more food than adults; monitor treats and provide fresh water."
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Hälsa: Do not exercise immediately before or for a couple of hours after feeding due to gastric dilatation-volvulus (bloat) risk."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Feeding intake contrast and post-meal bloat rest guidance verified directly from AKC and SKK."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "General giant deep-chested breed life-stage feeding schedule dividing adult food into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-sykes-2023-borzoi-cardiac-disease",
          role: "verified",
          locator: "Front Vet Sci 2023 (PMC9909344, PMID 36777677): Multicenter study of 152 Borzoi finding ventricular arrhythmias in 25/131 (19%, 76% with minimal/no structural disease), DCM (n=13), mostly mild MMVD (n=12), tricuspid valve dysplasia (n=6), and sudden death in 3/55 (5%)."
        },
        {
          id: "pubmed-borzoi-echocardiography-2024",
          role: "verified",
          locator: "Am J Vet Res 2024 (PMID 38154250): Evaluates 146 clinically healthy adult Borzoi, establishes sex-specific echocardiographic reference values, and advises screening for DCM."
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "JVIM 2014 (PMC4238831): Reports SOD1:c.118G>A genotypes in 787 tested Borzoi (548 G/G, 209 G/A, 30 A/A; A allele frequency 0.17)."
        },
        {
          id: "pmc-grahn-2006-borzoi-retinopathy",
          role: "verified",
          locator: "PMC1482450 (citing Storey, Grahn, & Alcorn, Vet Ophthalmol 2005): Documents multifocal chorioretinopathy of Borzoi dogs (observed as non-progressive focal peripheral tapetal lesions distinct from PRA)."
        },
        {
          id: "pubmed-conaway-1985-borzoi-lymphocytic-thyroiditis",
          role: "verified",
          locator: "PMID 3840332: Documents familial primary hypothyroidism / lymphocytic thyroiditis across three successive generations of Borzoi."
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Recommended national breed-club screenings (Cardiac, Ophthalmologist, Thyroid, DM DNA SOD1A), bloat awareness, and sighthound anaesthetic sensitivity."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes peer-reviewed cardiology, molecular genetics, ophthalmology, and endocrinology studies alongside AKC, BCOA, and SKK records without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-sykes-2023-borzoi-cardiac-disease",
          role: "verified",
          locator: "Ventricular arrhythmias (19%), DCM, mostly mild MMVD, tricuspid valve dysplasia, and sudden cardiac death"
        },
        {
          id: "pubmed-borzoi-echocardiography-2024",
          role: "verified",
          locator: "146 clinically healthy adult Borzoi: physiologic murmurs in 53.8% of structurally normal dogs, structural heart disease in 14.4% (6.2% DCM, 6.2% stage B1 MMVD)"
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "Degenerative Myelopathy SOD1:c.118G>A (allele frequency 0.17 in 787 tested Borzoi)"
        },
        {
          id: "pubmed-conaway-1985-borzoi-lymphocytic-thyroiditis",
          role: "verified",
          locator: "Familial lymphocytic thyroiditis (primary hypothyroidism) across three successive generations"
        },
        {
          id: "pmc-grahn-2006-borzoi-retinopathy",
          role: "verified",
          locator: "Multifocal chorioretinopathy ('Borzoi retinopathy')"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Bloat/GDV and sighthound anaesthetic sensitivity"
        },
        {
          id: "skk-borzoi-ras-2022",
          role: "verified",
          locator: "Rapid-growth musculoskeletal/traumatic injuries, senior cancer (8%), bloat, thyroid, and cardiac notes"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Distinguishes peer-reviewed cardiac, genetic (SOD1 DM), endocrine (lymphocytic thyroiditis), and ocular (Borzoi retinopathy) conditions alongside GDV, senior cancer, and sighthound anaesthetic sensitivity."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "Pre-breeding cardiac, eye, thyroid, and DM screening; bloat readiness; sighthound anaesthesia awareness"
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "cited",
          locator: "Avoid exercise immediately before or for a couple of hours after feeding"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Borzoi."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests from the National Breed Club: Cardiac Exam, Ophthalmologist Evaluation, Thyroid Evaluation, and Degenerative Myelopathy (DM) DNA SOD1A."
        },
        {
          id: "bcoa-health-information",
          role: "verified",
          locator: "BCOA Health Committee Holter monitor rental program and OFA health clinic screening support."
        },
        {
          id: "pubmed-borzoi-echocardiography-2024",
          role: "verified",
          locator: "Supports echocardiographic screening for DCM using Borzoi-specific reference values."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes BCOA/OFA CHIC recommended screening panel and peer-reviewed cardiac screening guidance without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed often."
        },
        {
          id: "bcoa-borzoi-breed-standard",
          role: "cited",
          locator: "Teeth strong and clean with either an even or a scissors bite."
        },
        {
          id: "rkc-borzoi-breed-profile",
          role: "cited",
          locator: "Breed Watch Category 2 monitors misplaced lower canine teeth and excessively narrow jaws."
        }
      ],
      verifiedOn: null,
      note: "Routine home and veterinary dental care guidelines including lower canine alignment checks."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "A Borzoi's ears should be checked regularly."
        },
        {
          id: "fci-borzoi-official-standard",
          role: "cited",
          locator: "EARS: Small, thin, mobile, pointed-tipped, set closely and backwards toward the nape."
        }
      ],
      verifiedOn: null,
      note: "Routine folded-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "cited",
          locator: "Skin is thin, elastic, without folds; long silky feathered coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, and sighthound pressure-point padding guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "cited",
          locator: "Large house requirement, up to 1 hour daily exercise, shedding, dignified aloof yet trustworthy sighthound"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "cited",
          locator: "Strict on-leash safety due to visual chase instinct, gentle indoor manners, careful child/dog supervision"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing serene indoor quietness and elegance against giant space needs, strict off-leash limits, prey drive, and seasonal shedding."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "'Borzoi' means 'swift'; imperial aristocratic kennels; hunting wolves in pairs and ceremonial field-tent feasts"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Top coursing speed of 35 to 40 miles per hour"
        },
        {
          id: "skk-borzoi-breed-profile",
          role: "verified",
          locator: "Quiet indoor nature and tendency to refuse stepping outside on rainy days"
        },
        {
          id: "pubmed-borzoi-echocardiography-2024",
          role: "verified",
          locator: "2024 publication of dedicated sex-specific Borzoi echocardiographic reference values"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified etymological, historical, behavioural, and veterinary-cardiology facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-borzoi-official-standard",
          role: "verified",
          locator: "Origin (Russia), height (75-85 cm males / 68-78 cm females), silky coat"
        },
        {
          id: "akc-borzoi-breed-profile",
          role: "verified",
          locator: "Weight (75-105 lb males / 60-85 lb females), lifespan (9-14 years), shedding, leash safety, bloat/anaesthesia/screenings"
        },
        {
          id: "rkc-borzoi-breed-profile",
          role: "verified",
          locator: "Large house requirement, grooming frequency"
        },
        {
          id: "pmc-sykes-2023-borzoi-cardiac-disease",
          role: "verified",
          locator: "Ventricular arrhythmias and DCM screening"
        },
        {
          id: "pmc-zeng-2014-sod1-dm-breeds",
          role: "verified",
          locator: "SOD1 Degenerative Myelopathy"
        },
        {
          id: "pmc-grahn-2006-borzoi-retinopathy",
          role: "verified",
          locator: "Borzoi multifocal chorioretinopathy"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 193, AKC, BCOA, RKC, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
