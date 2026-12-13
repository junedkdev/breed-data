import type { Breed } from "../schema/breed.types";

export const rat_terrier: Breed = {
  slug: "rat-terrier",
  name: "Rat Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Rattie",
    "American Rat Terrier",
    "RT"
  ],

  group: "Terriers",

  origin: {
    country: "United States",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Amberina_the_Rat_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Amberina_the_Rat_Terrier.jpg",
      title: "Amberina the Rat Terrier.jpg",
      description:
        "Outdoor portrait of a mature pied Rat Terrier with a full, uncropped tail, showing its lean muscular frame, sleek short coat, wedge-shaped head, and upright ears.",
      creator: "Jadenschaul",
      uploader: "Jadenschaul",
      capturedOn: "2020-10-19",
      uploadedOn: "2024-08-31",
      width: 3070,
      height: 2456,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Jadenschaul, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Amberina_the_Rat_Terrier.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rat_Terrier.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Rat_Terrier.jpg",
      title: "Rat Terrier.jpg",
      description:
        "Full-body outdoor view of an adult male tricolour pied Rat Terrier displaying crisp white, black, and tan markings, dark oval eyes, a glossy close coat, and a sturdy athletic stance.",
      creator: "Bree Bailey",
      uploader: "Pharaoh Hound",
      capturedOn: "2006-09-28",
      uploadedOn: "2007-02-19",
      width: 1280,
      height: 960,
      licenseId: "cc-by-sa-2.0",
      attribution:
        "Photo by Bree Bailey, Wikimedia Commons, CC BY-SA 2.0. Source: https://commons.wikimedia.org/wiki/File:Rat_Terrier.jpg. License: https://creativecommons.org/licenses/by-sa/2.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "An agile, muscular American farm terrier bred in Miniature and Standard sizes, pairing quick vermin-hunting instincts with an affectionate, eager-to-please family temperament.",

    description:
      "Often nicknamed the Rattie, the Rat Terrier is a sleek, sturdy working terrier from the United States that balances athletic grace with rugged farmyard toughness. It appears in two height divisions—Miniature at 10 to 13 inches and Standard over 13 up to 18 inches—with moderate bone, firm flat muscle under tight skin, and a chest reaching the elbow so body depth matches leg length. The head forms a smooth, blunt wedge with flat muscular cheeks, a clear moderate stop, a tapering muzzle slightly shorter than the skull, tight lips, wide-set oblique oval eyes, and matching ears that stand erect, tip semi-erect, or fold as button ears. Its short, shiny coat lies close to the body in pied patterns pairing white with shades such as black, chocolate, red, apricot, lemon, pearl, or blue, often accented by tan points, while the tail may be docked, naturally bobbed, or left full and tapered. Unlike more quarrelsome terriers, the Rat Terrier is a non-sparring breed that bonds warmly with its household and adapts smoothly from active canine sports to relaxed evenings indoors.",

    history:
      "The Rat Terrier emerged on American family farms during the nineteenth century, when barns, granaries, and poultry coops relied on fast, fearless dogs to keep rats and mice in check. Rural owners crossed working terriers brought from Britain—among them early Smooth Fox Terriers, Manchester Terriers, and Old English White Terriers—with local feists, later mixing in Whippets and Beagles on some farms to add sprinting speed, agility, and scenting skill. Longstanding American folklore links the breed's straightforward name to President Theodore Roosevelt, an admirer of hardworking farm ratters. Numbers peaked across rural America in the 1920s and 1930s before farm mechanization and chemical rodenticides caused a steep drop. Early litters produced both longer-legged dogs known as Type A and shorter-legged, heavier-boned dogs called Type B; in 1999 the shorter-legged line branched off as the Teddy Roosevelt Terrier. Earlier, a naturally hairless puppy born to Rat Terrier parents in Louisiana in 1972 founded the American Hairless Terrier. Renewed interest from companion and dog-sport enthusiasts brought the Rat Terrier full national terrier recognition in 2013.",

    originalPurpose:
      "Clearing rats and other pests from barns and grain stores, hunting small game, watching over farmsteads, and acting as an all-purpose family farm dog.",

    currentRoles: [
      "Affectionate companion for active houses and apartments",
      "All-around canine sports partner in agility, barn hunt, lure coursing, rally, obedience, and earthdog events",
      "Alert household watchdog and rural vermin hunter",
      "Certified therapy dog"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "in",
      male: {
        min: 10,
        max: 18
      },
      female: {
        min: 10,
        max: 18
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 10,
        max: 25
      },
      female: {
        min: 10,
        max: 25
      }
    },

    lifespanYears: {
      min: 12,
      max: 18
    },

    coatType:
      "Short, smooth, glossy single coat lying flat over taut skin. Slight variation in texture or a faint wave along the back can occur, though curls, kinks, and genetic hairlessness are excluded, and facial whiskers are kept intact.",

    coatLength: "Short",

    coatColors: [
      "Pied patterning combining large patches of colour with white, including black, chocolate, red, apricot, lemon, pearl/fawn, or blue, with or without cream-to-rust tan points",
      "Extreme piebald white coat over visibly spotted or mottled skin pigment",
      "Badger markings, light ticking or speckling, and sabling are permitted, while solid non-white coats, bicolours lacking at least one inch of white, brindle, and merle are excluded"
    ],

    sheddingLevel:
      "Moderate; fine short hairs shed steadily year-round with heavier seasonal turnover",

    droolingLevel:
      "Low; tight, clean-fitting lips and a dry throat keep drooling to a minimum",

    distinctiveFeatures: [
      "Athletic, compact working build with moderate bone and firm flat musculature, with chest depth at the elbow matching leg height from elbow to ground",
      "Two height divisions measured at the withers: Miniature (10 to 13 inches) and Standard (over 13 up to 18 inches); adults under 10 inches or over 18 inches fall outside breed limits",
      "Typical adult weight between 10 and 25 pounds across both height divisions",
      "Blunt wedge-shaped head broadening gently toward the ears, with flat cheeks, a moderate stop, a sturdy tapering muzzle slightly shorter than the skull, and tight lips",
      "Fully pigmented nose harmonizing with coat colour (light winter fading permitted) and strong teeth meeting in a scissor or level bite",
      "Wide-set, slightly slanted oval eyes in dark brown to hazel matching the coat (grey accepted only in blue or blue-fawn dogs; blue eyes excluded)",
      "Matching ears placed in line with the outer eye corners and carried erect, semi-erect with tipped ends, or button-folded (cropped ears excluded)",
      "Firm level topline, short muscular loin with a gentle arch, moderately broad chest, well-angled hindquarters, and compact oval feet with thick pads",
      "Tail continuing the line of the back—traditionally docked between the second and third joints, naturally bobbed, or left full and tapered to the hock",
      "Short, shiny pied coat with untouched whiskers (curls, kinks, genetic hairlessness, brindle, and merle excluded)"
    ]
  },

  temperament: {
    traits: [
      "Curiously alert, upbeat, playful, and full of lively energy",
      "Warmly affectionate and loyal, wanting close daily involvement with its household",
      "More sociable and less confrontational with other dogs than sparring terriers, though supervised introductions remain sensible",
      "Quick-witted, attentive, and more responsive to guidance than many stubborn terriers",
      "Watchful around the home, voicing crisp alerts for visitors or unusual noises without constant barking",
      "Sometimes politely reserved with unfamiliar people while remaining steady and free of shyness or aggression",
      "Carries a fast, determined hunting and digging instinct toward rodents, squirrels, and other small animals outdoors"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 3,
      protectiveness: 3,
      independence: 3,
      trainability: 5,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an active small terrier that needs brisk daily walks, energetic play, and mental outlets, then settles comfortably indoors with its people",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Brisk daily on-leash walks through neighbourhoods or trails",
        "Fast-paced canine sports such as agility, barn hunt, lure coursing, rally, obedience, and earthdog events",
        "Fetch, tug, nose-work searches, and interactive puzzle toys",
        "Supervised sprints and play inside a secure, dig-proof fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Quick weekly brushing with a rubber curry glove or soft bristle brush removes loose fine hair and keeps the smooth coat shining.",

      bathing:
        "Occasional baths with a gentle dog shampoo whenever outdoor play or digging leaves the coat muddy.",

      notes: [
        "Leave facial whiskers untrimmed.",
        "Check ears every week for wax, debris, or signs of irritation.",
        "Clip strong nails every two to three weeks to keep the compact oval feet healthy.",
        "Brush teeth several times a week with canine enzymatic toothpaste to curb tartar buildup."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, curious, and eager to cooperate, making positive obedience training straightforward, though strong prey drive and digging habits call for firm boundaries and secure containment",

      tips: [
        "Start cheerful, consistent puppy training early with small food rewards, toys, and praise; these dogs pick up cues quickly and do best with clear routines.",
        "Keep the dog on a leash or inside secure fencing near wildlife or traffic, because a sudden dash after a squirrel or rabbit can override recall.",
        "Give natural hunting and digging urges a productive outlet through barn hunt, agility, lure coursing, or scent games.",
        "Reinforce the base of backyard fences to prevent tunneling under gaps."
      ],

      socialization:
        "Steady, positive early introductions to diverse people, public environments, calm dogs, and gentle children keep the breed's mild wariness around strangers balanced and confident."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate and four-season regions, adapting smoothly to apartments, suburban houses, and rural properties",
        "In hot sunny weather, offer shade, plenty of fresh water, and sun protection on thin-haired white skin patches",
        "In cold winters, use a fitted sweater or coat outdoors because the short single coat gives minimal cold insulation"
      ],

      aloneTimeTolerance:
        "Low to moderate; closely attached to its family, a Rat Terrier left alone and under-stimulated for long stretches may resort to chewing, digging, or excess barking."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced small-to-medium adult dog food formulated for an active terrier.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day until about six months old to fuel steady growth and energy.",
      adult:
        "Two measured meals per day on a regular timetable to hold lean, muscular working condition.",
      senior:
        "Two portion-controlled meals daily adjusted for lower calorie needs, dental comfort, and joint and heart support."
    },

    guidelines:
      "Weigh or measure each meal carefully so the dog stays lean and well-muscled rather than carrying extra weight, which helps protect knees, hips, and heart health over a 12- to 18-year life. Factor training treats into daily calories and keep fresh water available at all times.",

    considerations: [
      "Adjust kibble size and daily calories to match whether an adult is a compact Miniature near 10 pounds or an athletic Standard up to 25 pounds.",
      "Keep body weight trim throughout adulthood to reduce mechanical load on patellas and hip joints.",
      "Switch foods gradually over five to seven days to prevent stomach upset."
    ],

    note:
      "Daily calorie needs differ widely between a 10-pound Miniature and a 25-pound Standard; ask a veterinarian to set exact portions."
  },

  health: {
    overview:
      "Rat Terriers are generally sturdy, vigorous dogs with an impressive life expectancy of 12 to 18 years. Responsible breeders focus pre-breeding health screening on four main areas: patellar luxation, hip dysplasia (along with Legg-Calvé-Perthes disease in smaller lines), cardiac disease (ideally checked by a veterinary cardiologist), and Primary Lens Luxation (PLL), an autosomal-recessive eye condition tied to ADAMTS17 that DNA testing can reliably prevent. Breeders also monitor hereditary eye disorders via specialist exams (plus optional prcd-PRA DNA testing), consider elbow radiographs, and can screen with DNA tests for a rare autosomal-recessive thyroid peroxidase (TPO c.331C>T; p.(Gln111*)) mutation documented in veterinary research that causes congenital hypothyroidism with goiter and nervous-system hypomyelination in affected puppies.",

    commonConditions: [
      "Primary Lens Luxation (PLL, ADAMTS17-related) — an inherited weakening of the fibers holding the eye lens in place, leading to painful lens displacement, intraocular inflammation, and potentially blinding secondary glaucoma (often appearing between 4 and 8 years of age); preventable in breeding pairs through pre-breeding DNA screening",
      "Patellar luxation — slipping of the kneecap out of its normal groove, a recognized small-terrier orthopedic concern evaluated clinically before breeding",
      "Hip dysplasia and Legg-Calvé-Perthes disease — developmental hip-joint malformation and, in smaller individuals, reduced blood supply to the femoral head in young dogs, both addressed through pre-breeding radiographic hip screening",
      "Cardiac disease — congenital or acquired heart murmurs and structural heart conditions that motivate pre-breeding cardiac exams, preferably by a board-certified veterinary cardiologist",
      "Congenital Hypothyroidism with Goiter (CHG, TPO-related) — a rare autosomal-recessive thyroid-hormone defect confirmed in peer-reviewed veterinary pathology research in Rat Terriers (caused by the TPO c.331C>T; p.(Gln111*) nonsense mutation shared with Toy Fox Terriers), resulting in neonatal goiter, stunted growth, and central nervous system hypomyelination; preventable via DNA testing",
      "Hereditary eye disorders (including prcd-PRA), occasional allergies, and small-breed dental disease — managed through veterinary ophthalmologist exams, optional DNA screening, and routine skin and oral care"
    ],

    preventiveCare: [
      "Request public pre-breeding health clearances for both parents (bred at age 2 or older): patellar luxation exam, hip radiographs (plus optional elbow radiographs), cardiac evaluation (cardiologist preferred), specialist veterinary ophthalmologist exam, and PLL DNA testing, alongside optional DNA tests for prcd-PRA and TPO congenital hypothyroidism with goiter.",
      "Maintain a lean, muscular weight throughout life to protect knees and hip joints.",
      "Brush teeth several times weekly, inspect ears weekly, and keep vaccinations and parasite control up to date.",
      "Book annual veterinary checkups (twice yearly in senior years) and seek prompt care for sudden eye redness, cloudiness, or squinting."
    ],

    recommendedScreenings: [
      "Clinical patellar luxation examination prior to breeding",
      "Radiographic hip evaluation prior to breeding (at 24 months or older, with attention to Legg-Calvé-Perthes disease in smaller lines)",
      "Cardiac evaluation, preferably by a board-certified veterinary cardiologist",
      "DNA test for Primary Lens Luxation (PLL / ADAMTS17)",
      "Specialist veterinary ophthalmologist eye exam, plus optional elbow radiographs and DNA tests for prcd-PRA and Congenital Hypothyroidism with Goiter (TPO)"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and arrange periodic professional dental cleanings to keep gums and teeth healthy.",

    earCare:
      "Inspect the erect, tipped, or button ears once a week for wax, dirt, or redness, cleaning gently with a veterinarian-approved ear cleanser as needed.",

    skinCare:
      "Look over the short coat and taut skin after outdoor play or digging for ticks, minor scratches, allergy flare-ups, or sunburn on thinly furred white patches."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active singles, couples, families with respectful children, and energetic seniors seeking a portable, affectionate, long-lived small dog",
      "Apartment or house residents ready to provide 45 to 60 minutes of daily brisk walks, interactive play, and secure leash or yard containment",
      "Dedicated first-time owners wanting a low-grooming, non-sparring, eager-to-please terrier that responds well to positive training",
      "Canine-sports enthusiasts interested in agility, barn hunt, lure coursing, rally, obedience, or earthdog events"
    ],

    notIdealFor: [
      "Households with loose pet rodents, hamsters, rabbits, or similar small animals because of its strong vermin-chasing drive",
      "Owners expecting reliable off-leash hiking around wildlife or unwilling to secure fence bottoms against digging",
      "Homes where an affectionate, curious dog would be left alone all day with little mental activity",
      "Outdoor-only living or freezing outdoor housing without warm indoor shelter"
    ]
  },

  funFacts: [
    "American folklore credits President Theodore Roosevelt with giving this hardworking farm ratter its down-to-earth name; when the shorter-legged Type B line became its own breed in 1999, it was named the Teddy Roosevelt Terrier in his honour.",
    "The American Hairless Terrier descends directly from Rat Terriers, beginning with a single naturally hairless female puppy named Josephine born into a Rat Terrier litter in Louisiana in 1972.",
    "Unlike terriers bred to spar head-to-head, the Rat Terrier is explicitly a non-sparring breed that tends to be much more sociable with other dogs.",
    "Recognized Rat Terriers carry pied patterning or extreme piebald white over spotted skin, whereas solid non-white coats, brindle, merle, curls, and genetic hairlessness are excluded.",
    "Many Rat Terriers stay lively well into their teens, commonly living 12 to 18 years."
  ],

  faq: [
    {
      question: "What is a Rat Terrier?",
      answer:
        "The Rat Terrier, often called a Rattie, is a compact, smooth-coated American working terrier developed on nineteenth-century farms for rodent control and family companionship, prized for its pied coat, bright curiosity, and affectionate, trainable personality."
    },
    {
      question: "How tall and heavy is a Rat Terrier?",
      answer:
        "Rat Terriers come in two height divisions measured at the withers: Miniature (10 to 13 inches) and Standard (over 13 up to 18 inches). Adults generally weigh 10 to 25 pounds across both divisions."
    },
    {
      question: "How long does a Rat Terrier live?",
      answer:
        "Rat Terriers are notably long-lived, typically reaching 12 to 18 years with healthy weight management and regular veterinary care."
    },
    {
      question: "Can a Rat Terrier live in an apartment?",
      answer:
        "Yes. Both Miniature and Standard Rat Terriers adjust well to apartments provided they get 45 to 60 minutes of daily brisk walks, active play, and mental enrichment."
    },
    {
      question: "Are Rat Terriers good with children, other dogs, and small pets?",
      answer:
        "They are sturdy, playful companions for families with respectful children and are typically friendlier with other dogs than sparring terriers when properly introduced. Because of their strong ratting instinct, they should not be left loose with pet rodents, rabbits, or other small animals."
    },
    {
      question: "How much grooming and shedding should I expect from a Rat Terrier?",
      answer:
        "Coat care is minimal: weekly brushing with a rubber glove or soft brush handles moderate shedding and keeps the short coat glossy, paired with occasional baths, regular nail trims, weekly ear checks, and frequent toothbrushing. Facial whiskers should never be trimmed."
    },
    {
      question: "Are Rat Terriers easy to train?",
      answer:
        "Yes. They are clever, alert, and eager to please, doing well in obedience, rally, agility, barn hunt, and lure coursing with upbeat reward-based training. Secure leashes and dig-proof fencing remain essential to manage chasing and digging urges."
    },
    {
      question: "What are the main health concerns for a Rat Terrier?",
      answer:
        "Overall a hardy breed, key health priorities include Primary Lens Luxation (PLL / ADAMTS17, preventable via DNA testing), patellar luxation, hip dysplasia, Legg-Calvé-Perthes disease, cardiac disease, hereditary eye conditions, and rare DNA-screenable Congenital Hypothyroidism with Goiter (TPO)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "akc-rat-terrier-official-standard",
    "akc-rat-terrier-breed-profile",
    "rtca-about-the-rat-terrier",
    "rtca-health-and-genetics",
    "rtca-find-a-rat-terrier",
    "ofa-rat-terrier-chic-requirements",
    "ofa-primary-lens-luxation",
    "pubmed-pettigrew-2007-rat-terrier-tpo-chg",
    "omia-canine-congenital-hypothyroidism-tpo",
    "the-dog-api",
    "wikimedia-amberina-the-rat-terrier-jadenschaul",
    "wikimedia-rat-terrier-bree-bailey"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxon record: Canis familiaris / Canis lupus familiaris (ITIS TSN 726821)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified domestic dog binomial/trinomial taxonomy from NatureServe Explorer (ITIS TSN 726821)."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "About the Rat Terrier ('Rattie')"
        },
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "Breed code RT"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names ('Rattie', 'American Rat Terrier')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "RTCA uses 'Rattie', OFA uses breed code 'RT', and The Dog API lists 'Rattie' and 'American Rat Terrier'."
    },

    group: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Terrier Group"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Breed Group: Terrier Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group ('Terrier')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Classified in the AKC Terrier Group; The Dog API also lists 'Terrier'."
    },

    "origin.country": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "History (United States)"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Origin and History (United States)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin ('United States')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Developed in the United States on nineteenth-century farms; confirmed by AKC, RTCA, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note: "No single narrow sub-national region is designated in official AKC or RTCA sources."
    },

    "overview.summary": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "General Appearance; Size, Proportion, Substance; Temperament"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Synthesized in original wording from the AKC official standard and breed profile."
    },

    "overview.description": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "General Appearance; Size; Head; Coat; Color; Tail; Temperament"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "About the Rat Terrier"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Rewritten in original prose grounded in the AKC official standard, RTCA overview, and The Dog API summary."
    },

    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "History (19th-century US farms, Theodore Roosevelt folklore, 2013 AKC recognition)"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "History (British terrier crosses, Type A/B split, Teddy Roosevelt Terrier, American Hairless Terrier)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.history"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Cross-checked across AKC, RTCA, and The Dog API; all agree on US farm-terrier origin, Theodore Roosevelt naming folklore, and 2013 AKC recognition."
    },

    "overview.originalPurpose": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "General Appearance (multipurpose companion and ratter)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "History (farm ratting and vermin control)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC official standard and breed profile."
    },

    "overview.currentRoles": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "About the Breed; Companion and dog sports"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Versatility and companion roles"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and RTCA versatility overview."
    },

    "physical.sizeCategory": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Size (10-13 in Miniature; 13-18 in Standard)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Weight (10-25 pounds)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "10-18 inches and 10-25 pounds corresponds to the Small size category."
    },

    "physical.height": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance (Miniature 10-13 in; Standard >13 to 18 in)"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Size divisions (10-13 in Miniature; 13-18 in Standard)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric (25-46 cm)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Kept in exact official AKC/RTCA inches (10-18 in across Miniature and Standard divisions, sexes combined). The Dog API gives the approximate metric equivalent 25-46 cm."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Weight: 10-25 pounds"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Weight: 10-25 pounds"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric (4-11 kg)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Kept in exact official AKC/RTCA pounds (10-25 lb, sexes combined). The Dog API gives the approximate metric equivalent 4-11 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-18 years"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Life Expectancy: 12-18 years"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span ('12 - 18 years')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "AKC, RTCA About the Rat Terrier, and The Dog API all agree on 12-18 years (RTCA's buyer guide also notes 13-16 years informally)."
    },

    "physical.coatType": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Coat (short, close-lying, smooth, shiny; no curl/kink/hairlessness; whiskers intact)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC Official Standard."
    },

    "physical.coatLength": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Coat (short, close-lying)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC Official Standard."
    },

    "physical.coatColors": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Color (pied patterning, extreme piebald white, disqualifications for solid non-white, brindle, merle)"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (excluded generic species list)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Follows official AKC pied coat color rules. Excluded The Dog API's generic 17-colour species list because it includes disqualified patterns (brindle, merle, and solid non-white coats)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Shedding Level (moderate / seasonal)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile."
    },

    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Head / Lips (clean, tight lips; dry neck)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Drooling Level (low)"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and tight-lip head anatomy in the official standard."
    },

    "physical.distinctiveFeatures": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "General Appearance; Size; Head; Neck, Topline, Body; Forequarters; Hindquarters; Coat; Color; Tail"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Weight: 10-25 pounds"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Synthesized in original wording directly from the AKC official standard and breed profile."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Temperament (observant, inquisitive, devoted, non-sparring, trainable)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Temperament (Friendly, Inquisitive, Lovable)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament ('Alert, intelligent, energetic, friendly, playful, loyal')"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Aligned across AKC official standard, AKC breed profile, and The Dog API temperament traits."
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Breed Traits & Characteristics"
        },
        {
          id: "akc-rat-terrier-official-standard",
          role: "cited",
          locator: "Temperament"
        }
      ],
      verifiedOn: null,
      note: "Normalized 1-5 scores estimated from AKC trait ratings and official temperament descriptions."
    },

    "care.exercise": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Exercise & Energy Level; Lure Coursing / Agility / Barn Hunt"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Activity level and canine sports"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "45-60 minutes/day is a practical estimate grounded in AKC and RTCA activity guidance."
    },

    "care.grooming": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Coat (whiskers never removed)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Grooming"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Low-maintenance weekly brushing and whisker-preservation rule verified from AKC sources."
    },

    "care.training": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Temperament (easily trained)"
        },
        {
          id: "rtca-find-a-rat-terrier",
          role: "verified",
          locator: "Puppy obedience, socialization, containment"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC official standard and RTCA owner guidance."
    },

    "care.livingEnvironment": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Portable companion suited to apartments, houses, and farms"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Coat and lifestyle adaptability"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Adaptability and short-coat climate precautions grounded in RTCA and AKC guidance."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Nutrition & Weight (10-25 pounds)"
        }
      ],
      verifiedOn: null,
      note: "General small-to-medium active terrier feeding guidance aligned to AKC breed weight and lifespan."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "Rat Terrier CHIC screening requirements"
        },
        {
          id: "rtca-health-and-genetics",
          role: "verified",
          locator: "Health & Genetics portal"
        },
        {
          id: "rtca-find-a-rat-terrier",
          role: "verified",
          locator: "Health & Genetics Committee pre-breeding recommendations"
        },
        {
          id: "ofa-primary-lens-luxation",
          role: "verified",
          locator: "Primary Lens Luxation (PLL) DNA testing"
        },
        {
          id: "pubmed-pettigrew-2007-rat-terrier-tpo-chg",
          role: "verified",
          locator: "Vet Pathol 2007;44(1):50-56 (TPO mutation in Rat Terriers)"
        },
        {
          id: "omia-canine-congenital-hypothyroidism-tpo",
          role: "verified",
          locator: "OMIA:000536-9615 (TPO c.331C>T; p.(Gln111*))"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across OFA CHIC, RTCA, OFA PLL, PubMed Pettigrew 2007, and OMIA:000536-9615 (corrected TPO protein change to p.(Gln111*) per OMIA)."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-primary-lens-luxation",
          role: "verified",
          locator: "PLL mechanism, onset 4-8 years, DNA test"
        },
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "CHIC screening targets (Patella, Hip, Cardiac, PLL)"
        },
        {
          id: "rtca-find-a-rat-terrier",
          role: "verified",
          locator: "Hips, elbows, patellas, eyes, cardiac (cardiologist preferred)"
        },
        {
          id: "pubmed-pettigrew-2007-rat-terrier-tpo-chg",
          role: "verified",
          locator: "Congenital goiter and CNS hypomyelination (TPO)"
        },
        {
          id: "omia-canine-congenital-hypothyroidism-tpo",
          role: "verified",
          locator: "OMIA:000536-9615 (NM_001003009.2:c.331C>T; NP_001003009.2:p.(Q111*))"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Removed an earlier unverified 93.2%/6.8% (n=74) hip statistic that belonged to the Smooth Fox Terrier row in OFA tables, and corrected TPO c.331C>T protein notation to p.(Gln111*) per OMIA:000536-9615."
    },

    "health.preventiveCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rtca-find-a-rat-terrier",
          role: "verified",
          locator: "Pre-breeding testing checklist and breeding age >=2 years"
        },
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "CHIC screening program"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Grounded in RTCA buyer/breeder health checklist and OFA CHIC requirements."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "CHIC required and optional tests for Rat Terrier (RT)"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Recommended Health Tests from the National Breed Club"
        },
        {
          id: "rtca-find-a-rat-terrier",
          role: "verified",
          locator: "Health & Genetics Committee testing recommendations"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from OFA CHIC, AKC National Breed Club testing list, and RTCA Health & Genetics guidance."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Grooming & Health (regular toothbrushing)"
        }
      ],
      verifiedOn: null,
      note: "General small-terrier dental hygiene guidance aligned with AKC breed care recommendations."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Grooming (regular ear checks)"
        }
      ],
      verifiedOn: null,
      note: "General weekly ear inspection guidance aligned with AKC breed care recommendations."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Coat & Grooming"
        }
      ],
      verifiedOn: null,
      note: "General short-coat skin and sun-protection guidance aligned with AKC breed care recommendations."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-rat-terrier-breed-profile",
          role: "cited",
          locator: "Breed Traits & Lifestyle"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "cited",
          locator: "Family and apartment suitability"
        }
      ],
      verifiedOn: null,
      note: "Practical ownership fit derived from AKC and RTCA temperament, size, and prey-drive profiles."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Non-sparring temperament; pied coat rules"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Theodore Roosevelt folklore; 12-18 year lifespan"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Type B / Teddy Roosevelt Terrier; American Hairless Terrier origin"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Every fact cross-checked against AKC and RTCA breed documentation."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rat-terrier-official-standard",
          role: "verified",
          locator: "Size, Coat, Temperament"
        },
        {
          id: "akc-rat-terrier-breed-profile",
          role: "verified",
          locator: "Weight, Lifespan, Grooming, Health Tests"
        },
        {
          id: "rtca-about-the-rat-terrier",
          role: "verified",
          locator: "Overview and lifestyle"
        },
        {
          id: "ofa-rat-terrier-chic-requirements",
          role: "verified",
          locator: "Health screenings"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "All FAQ answers rewritten in original wording and verified against official AKC, RTCA, and OFA sources."
    }
  },

  updatedOn: "2026-12-13"
};
