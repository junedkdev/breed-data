import type { Breed } from "../schema/breed.types";

export const cesky_terrier: Breed = {
  slug: "cesky-terrier",
  name: "Cesky Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Český teriér",
    "Czech Terrier",
    "Bohemian Terrier",
    "Terrier Tchèque",
    "Tschechischer Terrier",
    "Terrier Checo",
    "Ceskyterrier"
  ],

  group: "Terriers (Small-sized Terriers)",

  origin: {
    country: "Czech Republic",
    region: "Klánovice (Prague, Bohemia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cesky-terrier-144741_640.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Cesky-terrier-144741_640.jpg",
      title: "Cesky-terrier-144741 640.jpg",
      description:
        "An adult grey-blue Cesky Terrier outdoors, showing its clipped silky coat with long eyebrows and beard, triangular drop ears folded neatly against the cheeks, dark nose, and gentle expression.",
      creator: "ceskyfreund36",
      uploader: "Frei sein",
      capturedOn: "2013-04-29",
      uploadedOn: "2014-02-22",
      width: 3264,
      height: 2448,
      licenseId: "cc0-1.0",
      attribution:
        "Photo by ceskyfreund36, Wikimedia Commons, Creative Commons CC0 1.0 Universal Public Domain Dedication. Source: https://commons.wikimedia.org/wiki/File:Cesky-terrier-144741_640.jpg. License: https://creativecommons.org/publicdomain/zero/1.0/.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Cesky-Terier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Cesky-Terier.jpg",
      title: "Cesky-Terier.jpg",
      description:
        "An adult Cesky Terrier photographed outdoors in side profile during an agility event, highlighting its short-legged rectangular frame, gently arched loin, clipped body blending into feathered legs and belly skirt, and natural sabre tail.",
      creator: "Steffen Heinz",
      uploader: "Caronna",
      capturedOn: "2005-04-24",
      uploadedOn: "2005-04-24",
      width: 1582,
      height: 1125,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Steffen Heinz (Caronna), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Cesky-Terier.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "The rare national dog of the Czech Republic—a short-legged, rectangular, silky-coated hunting terrier created in 1949 from Sealyham and Scottish Terriers, valued for its clipped Continental outline, low-shedding wavy coat, gentle family loyalty, and noticeably calmer trainability than most earthdogs.",

    description:
      "Known in its homeland as the Český teriér and historically as the Bohemian Terrier, the Cesky Terrier is a compact, muscular, short-legged small terrier built with a trim rectangular silhouette rather than a heavy boxy frame. Unlike flat-backed terriers, its firm back rises gently over a long, strong, moderately arched loin and muscular rump (where the hip bones often sit slightly higher than the shoulders). Its cylindrical ribcage—measuring no more than 50 cm around—was shaped for slipping into narrow burrows, paired with straight well-boned forelegs, large arched front paws, and a natural 18 to 20 cm sabre tail. The long, blunt, moderately narrow wedge head carries a slight stop, strong jaws with a complete scissor or level bite, kindly slightly deep-set eyes shaded by long brows, and high-set triangular drop ears lying close to the cheeks. Maintained by clipping and scissoring rather than hand-stripping, its fine, slightly wavy silky coat keeps long furnishings on the eyebrows, beard, lower legs, and belly in either grey-blue (born black) or rare light-coffee-brown (born chocolate), combining real hunting determination outdoors with calm, cheerful affection at home.",

    history:
      "Few modern dog breeds have an origin as clearly documented as the Cesky Terrier. Czech geneticist and avid hunter František Horák began developing the breed in 1949 in Klánovice near Prague by crossing a male Sealyham Terrier with a female Scottish Terrier. His goal was a lighter, narrower-chested, well-pigmented pack hunting terrier with practical drop ears to block dirt underground, an easily clipped coat, and a calmer, more cooperative nature for working fox and badger dens in Bohemian woods. After ten years of careful selection, the dogs made their first public appearance in 1959 and received full international recognition in May 1963. Recognition in Britain followed in 1990, early U.S. tracking began in 1996, and full American recognition arrived in 2011. Celebrated on Czech postage stamps as the national dog of the Czech Republic, the Cesky Terrier remains scarce worldwide (with roughly 600 dogs in the United States), appreciated today primarily as an affectionate home companion and nimble dog-sport partner.",

    originalPurpose:
      "Working fox and badger burrows and hunting small vermin in Bohemian forests as a lighter, more cooperative, drop-eared pack earthdog.",

    currentRoles: [
      "Calm, affectionate, closely bonded family and household companion",
      "Watchful yet non-yappy home alert dog",
      "Agile partner in canine sports such as agility, obedience, rally, earthdog, barn hunt, and tracking"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 25,
        max: 32
      },
      female: {
        min: 25,
        max: 32
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 6,
        max: 10
      },
      female: {
        min: 6,
        max: 10
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Long, fine yet firm, gently wavy coat with a silky sheen that is never harsh, wiry, or cottony. Unlike most rough-coated terriers, it is maintained by clipping and scissoring rather than hand-stripping: trimmed to 1 to 1.5 cm over the upper neck, shoulders, and back (shorter on the sides, ears, cheeks, throat, thighs, and tail) and blended smoothly into long furnishings on the eyebrows, beard, lower legs, chest, and belly.",

    coatLength: "Medium",

    coatColors: [
      "Grey-blue (ranging from deep charcoal to platinum silver-grey in adulthood; puppies are born solid black and lighten gradually over up to two years)",
      "Light-coffee-brown (very rare; puppies are born chocolate brown)",
      "Both varieties may carry yellow, grey, or white markings on the beard, cheeks, neck, chest, belly, legs, and around the vent, plus an optional white collar or tail tip, while the base shade must remain dominant; white over 20%, a white blaze on the head, or brindling past two years of age are not accepted"
    ],

    sheddingLevel:
      "Low; the clipped fine silky coat drops minimal loose hair around the house, though it picks up outdoor dirt more readily than harsh wire coats and requires routine combing and periodic baths",

    droolingLevel:
      "Low; neatly fitting lips and firm, dewlap-free throat skin keep drooling minimal",

    distinctiveFeatures: [
      "Short-legged, muscular, rectangular small terrier with a streamlined outline (ideal body length 43 cm for males and 40 cm for females)",
      "Shoulder height of 25 to 32 cm, ideally 29 cm for males and 27 cm for females",
      "Adult weight strictly between 6 and 10 kg",
      "Distinctive gently rising topline arching moderately over the long muscular loin and rump, where the hip bones often sit slightly higher than the shoulders",
      "Cylindrical, well-sprung ribcage shaped for narrow burrows (ideal chest girth 45 cm for males and 44 cm for females; never over 50 cm)",
      "Long, blunt, moderately narrow wedge head (ideal skull length 21 cm males / 20 cm females) with a slight stop, straight nasal bridge, black nose on grey-blue dogs (liver on coffee-brown), and strong jaws with a complete scissor or level bite",
      "Medium-sized, slightly deep-set friendly eyes shaded by long eyebrows—dark brown with black rims in grey-blue dogs and light brown with liver rims in coffee-brown dogs",
      "Medium-sized, high-set triangular drop ears lying flat against the cheeks and shielding the ear opening",
      "Natural low-set tail ideally 18 to 20 cm long, hanging downward with a gentle tip curve at rest and carried sabre-like horizontally or higher when alert",
      "Large, arched, thick-padded front paws noticeably larger than the hind paws, paired with a clipped silky coat leaving long brows, beard, leg fringes, and belly skirt"
    ]
  },

  temperament: {
    traits: [
      "Calm, balanced, kind, cheerful, and non-aggressive—noticeably softer, quieter, and less headstrong than many traditional terriers",
      "Deeply loyal, playful, and people-oriented, thriving on close daily contact with both adults and respectful children",
      "Alert around the home and mildly reserved when first meeting strangers, without being nervous, overly shy, or excessively vocal",
      "Generally friendly and cooperative with fellow dogs, reflecting its pack-hunting origins",
      "Bright, sensible, and responsive to gentle reward-based guidance, though sensitive enough to withdraw if handled harshly",
      "Still carries a genuine hunting drive toward small animals outdoors, calling for secure fencing or a leash near wildlife and careful supervision around small cage pets"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; a sturdy, willing walking partner easily kept fit with brisk daily walks, interactive games, and optional dog sports (up to an hour a day for healthy adults)",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily neighbourhood walks and trail hikes on a secure leash",
        "Interactive fetch and puzzle games inside a securely fenced yard",
        "Companion and terrier sports such as agility, obedience, rally, earthdog, barn hunt, and tracking",
        "Short trick sessions and indoor scent-finding games"
      ]
    },

    grooming: {
      level: "Moderate to high",

      brushing:
        "Comb and brush the silky coat and long furnishings (eyebrows, beard, lower legs, chest, and belly skirt) two to three times a week—or daily when kept long—with a pin brush and metal comb to prevent mats and remove twigs. Clip and scissor the body coat every 6 to 12 weeks (about four times a year for pet trims); never hand-strip.",

      bathing:
        "Bathe every few weeks with a mild dog shampoo and conditioner, since the soft silky coat catches trail dust more easily than wire hair; wipe the beard clean after meals.",

      notes: [
        "Have excess hair gently cleared from inside the ear canals at grooming visits and clean the folded drop ears regularly to prevent wax buildup and infection.",
        "Trim strong nails routinely and inspect the large arched front paws after outdoor walks.",
        "Brush the teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, willing to please, and less stubborn than many terriers, responding best to gentle, upbeat, reward-based consistency",

      tips: [
        "Stick to positive, reward-based training—Cesky Terriers are sensitive and easily lose confidence under harsh corrections.",
        "Practice recall and impulse control early around interesting outdoor scents, while keeping the dog leashed or in a secure yard near roads and wildlife.",
        "Introduce guests calmly during puppyhood so mild natural reserve stays polite and relaxed.",
        "Put its intelligence and stamina to work in enjoyable agility, rally, or earthdog classes."
      ],

      socialization:
        "Steady, positive early exposure to friendly visitors, calm dogs, children, and routine grooming-table clipping builds lifelong confidence and easy grooming manners."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Temperate four-season environments across apartments, townhomes, and suburban or rural houses",
        "Handles cool, brisk walks comfortably thanks to thick skin and a protective clipped coat, though freshly trimmed dogs benefit from a light coat in freezing winds",
        "During hot summer weather, plan walks for cooler mornings or evenings with shade and fresh water"
      ],

      aloneTimeTolerance:
        "Moderate; calmer indoors than high-strung terriers once exercised, yet strongly bonded to its family and happiest sharing daily home life rather than being left alone for long workdays."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-breed dog food formulated to keep lean muscle within the breed's 6 to 10 kg frame.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until around six months old for steady bone and muscle growth.",
      adult:
        "Two measured meals daily on a set schedule to manage a hearty appetite and maintain lean body condition.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism, dental care, and joint comfort."
    },

    guidelines:
      "Measure every portion carefully—Cesky Terriers have enthusiastic appetites and put on extra weight quickly if free-fed or given too many treats. Keeping adults trim within 6 to 10 kg protects their short-legged spine, kneecaps, and easy movement. Include training treats in the daily calorie budget and provide clean water at all times.",

    considerations: [
      "Monitor meal portions closely in food-motivated adults to prevent excess weight from straining the knees and back.",
      "Skip rich table scraps and wipe the facial beard dry after wet meals.",
      "Switch diets gradually over five to seven days to prevent stomach upset."
    ],

    note:
      "Calorie requirements vary between active sport dogs and quieter household pets; consult a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Cesky Terrier is generally a hardy, long-lived small terrier with a typical lifespan of 12 to 15 years and no widespread, high-prevalence breed-exclusive genetic disorder—though its small global population (around 600 dogs in the United States) makes careful pre-breeding screening essential. Its best-known documented inherited neurological condition is Scottie Cramp, a non-fatal paroxysmal non-kinesigenic dyskinesia passed down from Scottish Terrier ancestry: triggered by excitement, stress, or exercise (typically first seen between 6 weeks and 18 months), it causes brief 5-to-20-minute episodes of hind-limb stiffness, arched back, or spasmodic skipping while the dog stays fully alert, and irregular spasmodic gait is an explicit disqualifying fault. Pre-breeding health screening centers on veterinary patellar luxation exams, cardiac evaluations, full-dentition checks, and optional specialist ophthalmologist eye exams (watching for cataracts and progressive retinal atrophy), hip evaluations, autoimmune thyroiditis panels, and Primary Lens Luxation (PLL) DNA testing, alongside regular ear-canal care.",

    commonConditions: [
      "Scottie Cramp (Canine Paroxysmal Non-Kinesigenic Dyskinesia) — a documented inherited, non-painful, non-fatal episodic movement disorder inherited from Scottish Terrier ancestry; triggered by excitement, stress, or exercise (often starting between 6 weeks and 18 months), it produces 5-to-20-minute episodes of hind-limb spasticity, skipping, or cramping while fully conscious, often easing with age, trigger management, or veterinary medication when severe",
      "Patellar luxation (slipped kneecaps) — intermittent or persistent kneecap displacement common across small terriers, targeted by core pre-breeding veterinary orthopaedic evaluations",
      "Cardiac conditions — congenital or acquired heart murmurs and valve abnormalities screened through core pre-breeding veterinary cardiac evaluations",
      "Hereditary eye conditions (cataracts, progressive retinal atrophy, Primary Lens Luxation / PLL, and eyelid faults) — eye risks monitored via specialist veterinary ophthalmologist exams and optional PLL DNA testing (entropion and ectropion are disqualifying physical faults)",
      "Missing teeth and dental crowding — monitored through core pre-breeding veterinary full-dentition certification",
      "Small gene-pool management and drop-ear infections — limited worldwide breeding numbers call for careful pedigree diversity, while abundant hair inside the folded drop ears can trap wax and trigger ear infections if not routinely cleared"
    ],

    preventiveCare: [
      "Ask for documented pre-breeding health clearances for both parents: veterinary patellar luxation evaluation, cardiac exam, certified full-dentition check, plus optional specialist veterinary ophthalmologist eye exam, hip evaluation, autoimmune thyroiditis panel, and Primary Lens Luxation (PLL) DNA test.",
      "Maintain a trim 6 to 10 kg adult weight with measured meals to protect kneecaps and spinal joints, and do not breed dogs that experience Scottie Cramp episodes.",
      "Have excess ear-canal hair gently removed at grooming appointments, clean the drop ears regularly, and brush teeth several times a week.",
      "Keep up with annual veterinary wellness exams (twice yearly in senior years), core vaccinations, and year-round parasite control."
    ],

    recommendedScreenings: [
      "Pre-breeding clinical veterinary patellar luxation evaluation",
      "Pre-breeding veterinary cardiac evaluation (basic/congenital or advanced)",
      "Pre-breeding veterinary full-dentition exam",
      "Optional/recommended pre-breeding eye exam by a board-certified veterinary ophthalmologist",
      "Optional pre-breeding hip dysplasia evaluation, autoimmune thyroiditis panel, and Primary Lens Luxation (PLL) DNA test"
    ],

    dentalCare:
      "Brush the teeth several times weekly with canine enzymatic toothpaste and arrange routine veterinary dental checks to keep the scissor or level bite and gums healthy.",

    earCare:
      "Have excess hair inside the ear canals gently cleared at grooming visits and inspect and clean the triangular drop ears weekly to prevent wax buildup, moisture, and infection.",

    skinCare:
      "Comb the fine silky coat and long furnishings two to three times weekly to prevent mats, bathe periodically with gentle shampoo, and inspect the thick, wrinkle-free skin for ticks or irritation."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: false,
    apartmentLiving: true,

    idealFor: [
      "Attentive first-time owners, active seniors, singles, and families with respectful children looking for a calmer, gentler, quieter small terrier",
      "Apartment or small-house households able to provide 45 to 60 minutes of daily leashed walks, interactive play, and routine brushing and clipping",
      "Owners wanting a portable 6 to 10 kg low-shedding companion with distinctive Continental style that still enjoys agility, rally, or earthdog games",
      "Multi-dog homes seeking a pack-bred terrier that typically coexists well with other dogs"
    ],

    notIdealFor: [
      "Owners unwilling to keep up with regular coat care—brushing two to three times weekly, periodic baths, ear-hair maintenance, and clipping every 6 to 12 weeks",
      "Homes with free-roaming pet rodents or small cage animals given its persistent hunting drive",
      "People expecting reliable off-leash walks near open roads or wildlife without strong recall management",
      "Buyers unwilling to wait for a responsible breeder, as the Cesky Terrier is among the rarest recognized terrier breeds"
    ]
  },

  funFacts: [
    "Czech geneticist František Horák created the Cesky Terrier in 1949 in Klánovice near Prague by crossing a Sealyham Terrier and a Scottish Terrier—specifically seeking a narrower chest for Bohemian fox and badger dens and drop ears to keep out soil.",
    "Unlike almost all rough-coated British terriers that are hand-stripped, the Cesky Terrier's silky coat is uniquely maintained by clipping and scissoring into its signature streamlined silhouette.",
    "Grey-blue Cesky Terriers undergo a dramatic coat shift: puppies are born solid black and lighten gradually over up to two years into shades from deep charcoal to platinum grey.",
    "Because František Horák bred the dogs to work cooperatively in packs, Cesky Terriers are notably more sociable with fellow dogs than many terriers and are expressly never pitted face-to-face against rivals in dog events.",
    "Honoured as the national dog of the Czech Republic on official Czech postage stamps, the Cesky Terrier remains one of the world's scarcest recognized terriers, with only about 600 living in the United States."
  ],

  faq: [
    {
      question: "What kind of dog is a Cesky Terrier?",
      answer:
        "The Cesky Terrier (Český teriér or Bohemian Terrier) is the rare national dog of the Czech Republic—a short-legged, rectangular, silky-coated small terrier created in 1949 from Sealyham and Scottish Terriers, valued for its clipped coat, calm friendly disposition, and easier trainability."
    },
    {
      question: "How big does a Cesky Terrier get?",
      answer:
        "Adults stand 25 to 32 cm at the shoulder (ideally 29 cm for males and 27 cm for females) and weigh strictly between 6 and 10 kg."
    },
    {
      question: "What is the typical lifespan of a Cesky Terrier?",
      answer:
        "As a hardy small terrier, the Cesky Terrier typically lives 12 to 15 years with measured meals, regular dental and ear care, and routine veterinary checkups."
    },
    {
      question: "Is a Cesky Terrier suited to apartment living and first-time owners?",
      answer:
        "Yes. Its compact 6 to 10 kg size, moderate daily exercise needs (45 to 60 minutes), quieter watchdog habits, and gentler, willing-to-please nature make it a great match for apartments, small homes, active seniors, and committed first-time owners."
    },
    {
      question: "Do Cesky Terriers shed, and how is their coat groomed?",
      answer:
        "They shed very little, but their coat needs steady care: comb the silky furnishings two to three times a week, bathe periodically (as soft hair traps dirt more readily than wire coats), keep ear canals clear of hair, and clip and scissor the coat every 6 to 12 weeks rather than hand-stripping."
    },
    {
      question: "How do Cesky Terriers get along with children, other dogs, and strangers?",
      answer:
        "They are gentle, playful, and affectionate with family and respectful children, and—having been bred for pack work—usually get along well with other dogs. Around unfamiliar people they tend to be polite yet slightly reserved, while strong hunting instincts call for supervision around small pets and a leash near wildlife."
    },
    {
      question: "What coat colours occur in the Cesky Terrier?",
      answer:
        "There are two accepted base varieties: grey-blue (born solid black and lightening gradually from charcoal to platinum grey) and very rare light-coffee-brown (born chocolate brown). Modest yellow, grey, or white markings are allowed, though white must not exceed 20% or form a blaze on the head."
    },
    {
      question: "What health concerns should Cesky Terrier owners watch for?",
      answer:
        "Overall a resilient small breed, its main documented clinical and screening priorities are Scottie Cramp (a non-fatal episodic movement disorder inherited from Scottish Terrier ancestry), patellar luxation, cardiac evaluations, full dentition checks, hereditary eye conditions (cataracts, PRA, and optional PLL DNA testing), ear-canal hair infections, and weight control."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-cesky-terrier-official-standard",
    "fci-cesky-terrier-nomenclature",
    "rkc-cesky-terrier-breed-standard",
    "rkc-cesky-terrier-breed-profile",
    "akc-cesky-terrier-official-standard",
    "akc-cesky-terrier-breed-profile",
    "actfa-cesky-terrier-health-statement-2021",
    "skk-ceskyterrier-profile",
    "pubmed-scottie-cramp-2015",
    "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
    "wikimedia-cesky-terrier-144741-ceskyfreund36",
    "wikimedia-cesky-terier-steffen-heinz"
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
          id: "fci-cesky-terrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: CESKÝ TERIER (CS), CZECH TERRIER (EN), TERRIER TCHEQUE (FR), TSCHECHISCHER TERRIER (DE), TERRIER CHECO (ES)"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Notes alternate English names 'Czech Terrier' and 'Bohemian Terrier'"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Ceskyterrier"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Bohemian Terrier"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Nomenclature No. 246, AKC, SKK, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "CLASSIFICATION FCI: Group 3 Terriers. Section 2 Small sized Terriers. Without working trial."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "AKC Terrier Group"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Terrier Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Terrier"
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
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Czech Republic; BRIEF HISTORICAL SUMMARY: In 1949 Mr. František Horák from Klánovice near Prague started to improve the breed."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Ursprungsland/hemland: Tjeckien; František Horák från Klánovice i närheten av Prag (1949)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Czech Republic"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (Czech Republic) and locality (Klánovice near Prague, Bohemia) verified across FCI Standard No. 246, SKK, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "UTILIZATION (formerly fox/badger hunting terrier, today house and companion dog), BRIEF HISTORICAL SUMMARY (Sealyham Terrier male x Scottish Terrier female; 1949 František Horák in Klánovice near Prague; 1959 first shown; 1963 FCI recognition), GENERAL APPEARANCE, BODY, COAT, COLOUR"
        },
        {
          id: "fci-cesky-terrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-05-24"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Recognised by The Kennel Club in 1990; gentle national dog of the Czech Republic"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "AKC FSS since 1996, full AKC recognition 2011 (172nd breed); roughly 600 living in the US; featured on Czech postage stamps"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (František Horák, Scottish x Sealyham Terrier, Bohemian forests, 1963 FCI and 2011 AKC recognition)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesized in original prose from FCI Standard No. 246, FCI Nomenclature No. 246, RKC, AKC, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "IDEAL MEASURES (height 29/27 cm, skull length 21/20 cm, skull width 10/9 cm, thorax girth 45/44 cm, body length 43/40 cm), HEAD (long blunt wedge, slight stop, black nose grey-blue / liver coffee-brown, scissor or level complete bite allowing missing lower M3; >4 missing teeth or >=2 incisors disqualified), EYES (medium slightly deep-set shaded by brows; entropion/ectropion disqualified), EARS (medium triangular high-set flat drop), BODY (oblong, moderately arched loin/rump, hip bones often higher than withers, cylindrical chest <=50 cm girth), TAIL (ideal 18-20 cm, low-set sabre; curled/over back disqualified), LIMBS/FEET (straight parallel forelegs, large arched forefeet larger than hindfeet), COAT (long fine firm slightly wavy silky gloss, clipped/scissored to 1-1.5 cm on neck/back/shoulders with long brows, beard, lower legs, chest, belly; coarse/cottony disqualified), COLOUR (grey-blue born black, light-coffee-brown born chocolate; white >20%, head blaze, or brindling >2 yr disqualified)"
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Confirms coffee variety is extremely rare, charcoal-to-platinum grey range, clipped not hand-stripped coat, and not to be sparred in the show ring"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, ideal measurements, rising topline, cylindrical chest limit (50 cm), clipped silky coat, colour varieties, and disqualifications follow FCI Standard No. 246 (1998), RKC Standard (2025), and AKC Standard (2018)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "COLOUR: Two accepted coat varieties—grey-blue (born black) and light-coffee-brown (born chocolate brown), with permitted yellow/grey/white markings."
        },
        {
          id: "rkc-cesky-terrier-breed-standard",
          role: "verified",
          locator: "Colour: Grey-blue and light-brown varieties."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists 17 broad species-wide labels (including Black, Brindle, Cream, Merle, Pied / Piebald, Red, and White) that are not accepted adult breed colours."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official FCI and RKC breed standards govern accepted coat colours; broad species-wide colour labels from The Dog API are excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "HEIGHT AND WEIGHT: Height at withers between 25 - 32 cm. Ideal size for a dog = 29 cm, for a bitch = 27 cm."
        },
        {
          id: "rkc-cesky-terrier-breed-standard",
          role: "verified",
          locator: "Size: Height 25-32 cms (9¾-12½ ins). Ideal height: dogs 29 cms (11½ ins); bitches 27 cms (10½ ins)."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 10-13 inches."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists 25-33 cm, exceeding the official FCI/RKC 32 cm upper bound by 1 cm."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of centimetres (25 to 32 cm; ideal 29 cm males, 27 cm females) from country-of-origin FCI Standard No. 246 and RKC Standard."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "HEIGHT AND WEIGHT: The weight must not be less than 6 kg and more than 10 kg. (Weight above 10 kg or less than 6 kg is a disqualifying fault.)"
        },
        {
          id: "rkc-cesky-terrier-breed-standard",
          role: "verified",
          locator: "Weight 6-10 kgs (13¼-22 lbs)."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Vikten är 6–10 kg."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "AKC web profile separately publishes 14-24 pounds."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric lists 6-11 kg, exceeding the official FCI/RKC/SKK 10 kg disqualifying ceiling by 1 kg."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in published unit of kilograms (6 to 10 kg) from country-of-origin FCI Standard No. 246, RKC Standard, and SKK."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Notes lifespan around 11-13 years is not uncommon."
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
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Skötsel: Coat does not shed heavily ('Pälsen fäller inte') but requires regular combing, brushing, and clipping ~4 times per year."
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Lists Sheds Yes; Grooming More than once a week."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Low-shedding clipped silky coat requiring routine combing and clipping."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Lips: Relatively thick, fitting neatly; NECK/SKIN: without forming a dewlap."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Neatly fitting lips and dewlap-free throat keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Balanced, non-aggressive, pleasant and cheerful companion, easy to train; somewhat reserved towards strangers; calm and kind disposition; aggressive or overly shy disqualified."
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Temperament: Not to be sparred in the show ring; balanced, non-aggressive, somewhat reserved with strangers."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Clever, adventurous, family-oriented; mellower and less stubborn than typical terriers; shuts down under harsh training; good non-yappy watchdog; strong prey drive."
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Social, biddable, enjoys living with other dogs as a pack member; prioritises family closely."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Calm, gentle, playful, intelligent, loyal, devoted"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Affectionate with family, good with kids and other dogs, reserved with strangers, not yappy, more trainable than typical terriers"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Social, pack-friendly, biddable, enjoys walks"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented calm family devotion, pack sociability, mild stranger reserve, moderate vocalization, and gentler terrier trainability."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Clipped not hand-stripped, regular baths since silky coat holds dirt, ear-canal hair removal and ear cleaning, positive reward-based training, leash/fenced yard for prey drive"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Regular combing/brushing and clipping roughly four times per year"
        }
      ],
      verifiedOn: null,
      note:
        "General companion-terrier care combining moderate daily walks and positive training with routine silky-coat combing, periodic clipping (never hand-stripping), and ear-canal hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: Up to 1 hour per day."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Enjoys daily walks and play sessions with its owner on a leash or in a fenced yard."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day benchmark"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (45 to 60 minutes) matching a compact, moderately active companion terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Mellower than typical terriers and good watchdog without being particularly yappy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that compact 6 to 10 kg size, moderate exercise needs, and calmer indoor manners suit apartments well when walked daily."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Size of home: Small house; Size of garden: Small/medium garden."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Recommends a securely fenced yard due to prey drive."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Central European (Bohemian) origin, firm thick skin, and clipped medium silky coat."
        }
      ],
      verifiedOn: null,
      note: "General indoor-companion climate guidance for a clipped silky-coated small terrier."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Strong desire to stay close to its family and pack-oriented nature"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Nutrition: Loves to eat, so monitor food intake carefully to maintain healthy weight."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Portion-controlled feeding guidance grounded in documented strong food enthusiasm and strict 6 to 10 kg weight bounds."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "ACTFA/OFA CHIC health testing statement (Sept 14, 2021): Required Cardiac Evaluation (Basic/Congenital or Advanced), OFA Patellar Luxation, and Certified Full Dentition; Optional ACVO Eye Exam, Hip Dysplasia (OFA/PennHIP), Autoimmune Thyroiditis, and Primary Lens Luxation (PLL) DNA test."
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Health: Small U.S. gene pool (~600 dogs); documents patellar luxation, cardiac issues, PRA, cataracts, and Scottie Cramp (non-life-threatening spasmodic movement disorder)."
        },
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: Irregular, jerky, spasmodic movements ('Scottie cramp'), entropion, ectropion, and missing >4 teeth or >=2 incisors."
        },
        {
          id: "pubmed-scottie-cramp-2015",
          role: "verified",
          locator: "J Small Anim Pract 2015 (PMID 25599802): Characterizes Scottie Cramp (hind-limb spasticity and generalized cramping, typically improving over time without specific treatment)."
        },
        {
          id: "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
          role: "verified",
          locator: "Front Vet Sci 2024 (PMC11308868, PMID 39119350): Classifies Scottie Cramp as a presumed hereditary paroxysmal non-kinesigenic dyskinesia (PNKD), onset typically 6 weeks to 18 months, triggered by excitement/stress/exercise, episodes 5-20 minutes without loss of consciousness."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes ACTFA/OFA CHIC health testing statement (2021), FCI Standard No. 246, AKC, SKK, and peer-reviewed Scottie Cramp / paroxysmal dyskinesia literature without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Scottie cramp, entropion/ectropion, and missing teeth disqualifications"
        },
        {
          id: "pmc-mandigers-2024-canine-paroxysmal-dyskinesia",
          role: "verified",
          locator: "Clinical phenomenology and trigger profile of Scottie Cramp (PNKD)"
        },
        {
          id: "pubmed-scottie-cramp-2015",
          role: "verified",
          locator: "Clinical characteristics and prognosis of Scottie Cramp"
        },
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Patellar luxation, cardiac disease, dentition, eyes, hips, thyroid, and PLL"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Patellar luxation, cardiac problems, PRA, cataracts, Scottie Cramp, small gene pool, and ear-canal hair infection risk"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly distinguishes documented neurological Scottie Cramp, CHIC-screened orthopaedic/cardiac/dental/ocular priorities, small-population genetic management, and conformation-linked ear-canal care."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "cited",
          locator: "Pre-breeding patella, cardiac, dentition, and optional eye/hip/thyroid/PLL clearances"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Ear-canal hair removal, regular ear cleaning, and portion control"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Cesky Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Required CHIC screenings: Cardiac Evaluation (Basic/Congenital or Advanced), OFA Patellar Luxation, and Full Dentition Database; Optional ACVO Eye Exam, Hip Dysplasia (OFA/PennHIP), Autoimmune Thyroiditis, and Primary Lens Luxation (PLL) DNA test."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes ACTFA/OFA CHIC pre-breeding health testing requirements (September 14, 2021) without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "cited",
          locator: "Full-dentition veterinary certification prior to breeding."
        },
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Strong jaws with complete scissor or level bite."
        }
      ],
      verifiedOn: null,
      note: "Standard small-terrier home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Grooming: Tend to grow abundant hair inside the ears that should be removed during grooming appointments to prevent ear infections, alongside regular ear cleaning."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Directly grounded in AKC Cesky Terrier ear-hair grooming guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "cited",
          locator: "Firm, thick, wrinkle-free pigmented skin beneath fine silky coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, mat-prevention, and regular bathing guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Wonderful family dog, mellower and more trainable than typical terriers, good non-yappy watchdog, scarce (~600 in US), strong prey drive"
        },
        {
          id: "rkc-cesky-terrier-breed-profile",
          role: "cited",
          locator: "Small size, small house, up to 1 hour daily exercise, grooming more than once weekly"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "cited",
          locator: "Thrives with other dogs and family closeness"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, apartment adaptability, mellower temperament, and low shedding against regular clipping/combing needs, prey drive, and breed rarity."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "1949 František Horák creation in Klánovice (Sealyham x Scottish Terrier), clipped not hand-stripped coat, grey-blue adults born black"
        },
        {
          id: "akc-cesky-terrier-official-standard",
          role: "verified",
          locator: "Expressly not to be sparred in the show ring"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "National dog of the Czech Republic, featured on Czech postage stamps, and scarce (~600 in the US)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, grooming, coat-development, cultural, and behavioural facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-cesky-terrier-official-standard",
          role: "verified",
          locator: "Origin (Czech Republic), height (25-32 cm; ideal 29/27 cm), weight (6-10 kg), clipped silky coat, grey-blue and light-coffee-brown colours, Scottie cramp disqualification"
        },
        {
          id: "akc-cesky-terrier-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), mellower temperament, non-yappy watchdog, ear-canal hair care, patellar luxation/cardiac/eye/Scottie Cramp health overview"
        },
        {
          id: "actfa-cesky-terrier-health-statement-2021",
          role: "verified",
          locator: "Patella, cardiac, dentition, and optional eye/hip/thyroid/PLL screenings"
        },
        {
          id: "skk-ceskyterrier-profile",
          role: "verified",
          locator: "Low shedding, clipping ~4x/year, and pack-friendly dog sociability"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 246, RKC, AKC, ACTFA, SKK, and peer-reviewed Scottie Cramp studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
