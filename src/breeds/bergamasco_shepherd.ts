import type { Breed } from "../schema/breed.types";

export const bergamasco_shepherd: Breed = {
  slug: "bergamasco-shepherd",
  name: "Bergamasco Shepherd",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Bergamasco Sheepdog",
    "Bergamasco Shepherd Dog",
    "Cane da Pastore Bergamasco",
    "Berger Bergamasque",
    "Berger de Bergame",
    "Bergamasker Hirtenhund",
    "Perro de Pastor Bergamasco",
    "Bergamasco"
  ],

  group: "Herding and Pastoral Sheepdogs",

  origin: {
    country: "Italy",
    region: "Italian Alps and pre-Alpine valleys of Bergamo (Lombardy)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Pastore_bergamasco.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Pastore_bergamasco.jpg",
      title: "Pastore bergamasco.jpg",
      description:
        "Outdoor view of an adult grey-patched Bergamasco Shepherd showing its rustic felted flocks ('taccole' or 'bioccoli') draping from the back down the sides and legs, shaggy facial hair shading calm eyes, and solid mountain build.",
      creator: "CT M",
      uploader: "Flickr upload bot",
      capturedOn: "2008-01-11",
      uploadedOn: "2008-10-22",
      width: 3072,
      height: 2304,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by CT M, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Pastore_bergamasco.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Bergamascomusta1.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Bergamascomusta1.jpg",
      title: "Bergamascomusta1.jpg",
      description:
        "Adult matte-black Bergamasco Shepherd standing outdoors, highlighting its square muscular alpine outline, thick weatherproof flocks along the torso and legs, fringed semi-drop ears, and composed, watchful bearing.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2026-06-07",
      uploadedOn: "2026-06-07",
      width: 4025,
      height: 2956,
      licenseId: "cc-by-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY 4.0. Source: https://commons.wikimedia.org/wiki/File:Bergamascomusta1.jpg. License: https://creativecommons.org/licenses/by/4.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "An ancient, composed, and deeply devoted alpine sheepdog from northern Italy, famed for its triple-textured coat that naturally felts into flat, weatherproof, virtually non-shedding flocks and for its patient, discerning protective nature.",

    description:
      "The Bergamasco Shepherd (Cane da Pastore Bergamasco) is a sturdy, square-proportioned rustic mountain herder built for steady endurance over steep alpine slopes rather than brief bursts of speed. With body length matching shoulder height and chest depth reaching half the height at the withers, it combines a straight muscular back, short convex loin, broad sloping croup, solid straight limbs, tight dark-padded oval feet, and a low-set thick sabre tail that waves sideways like a flag in motion. Its free, economical extended trot covers rough ground with minimal wasted energy. Under abundant shaggy facial hair sits a clean, wrinkle-free head with parallel skull and muzzle planes of equal length, a blunt truncated muzzle, black nose, tight black lips without dewlap, a complete scissor bite, high-set triangular semi-drop ears (11 to 13 cm long), and large chestnut eyes protected by unusually long eyelashes that lift forehead hair like a natural sun visor. Its defining feature is a three-texture coat—dense fine undercoat, harsh goat-like hair over the front, and non-moulting wool across the middle and hindquarters—that weaves naturally into broad, flat felted mats ('flocks', 'taccole', or 'bioccoli') in shades of grey, merle-patched grey, or matte black. Calm, observant, and fiercely loyal, the Bergamasco acts like a thoughtful partner rather than a blind follower.",

    history:
      "Originating centuries ago across the Italian Alps and pre-Alpine valleys—above all around Bergamo in Lombardy—the Bergamasco Shepherd helped shepherds move and guard large flocks of up to a thousand sheep and cattle during seasonal migrations between high summer pastures and the winter plains of the Po Valley, as well as into neighbouring Swiss valleys such as Graubünden. Its long lineage is echoed in a sixteenth-century painting attributed to Lorenzo Lotto, eighteenth-century accounts remarking that despite a gentle disposition the dog feared no wolf, and the breed's earliest Italian stud-book entries in 1891. As traditional alpine herding shrank after World War II, numbers fell perilously low until Italian geneticist Dr. Maria Andreoli—who bred over 500 dogs through her Dell'Albera breeding line—and dedicated Italian fanciers revived sound bloodlines and shared them across Europe and North America. Definitive international recognition arrived in February 1956, followed by full American recognition in 2015. Still uncommon worldwide, the Bergamasco is prized today as a serene family guardian, working sheepdog, and steady therapy partner.",

    originalPurpose:
      "Moving, gathering, and independently guarding large flocks of sheep and cattle against wolves and harsh alpine weather across northern Italy and the Po Valley.",

    currentRoles: [
      "Serene, deeply loyal family companion and protective household guardian",
      "Working mountain sheepdog and livestock-herding competition partner",
      "Patient, steady partner in therapy, assistance, civil-protection, rally, and agility activities"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 58,
        max: 62
      },
      female: {
        min: 54,
        max: 58
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 32,
        max: 38
      },
      female: {
        min: 26,
        max: 32
      }
    },

    lifespanYears: {
      min: 13,
      max: 15
    },

    coatType:
      "Distinctive, non-moulting triple-textured coat pairing a short, dense, fine water-resistant undercoat, harsh wavy 'goat hair' mainly over the front half of the body, and abundant woolly hair across the mid-chest, hindquarters, and legs. Starting around 10 to 15 months of age, the goat and woolly hairs naturally weave into broad, flat, irregular felt strands called 'flocks' ('taccole' or 'bioccoli')—quite different from round Puli or Komondor cords—that hang from the topline down the flanks, mature by about age 3, and can reach the ground by 5 to 6 years. Never brushed out or shaved down; trimming is limited to paw and sanitary tidiness or shortening heavy ground-dragging length in older dogs.",

    coatLength: "Long",

    coatColors: [
      "Solid grey in every shade from light silver-grey to deep charcoal (often lightening from darker puppy coats)",
      "Merle-patched grey blending light grey, dark grey, and black (with warm isabella or light fawn sun-tinging allowed on older flock tips)",
      "Solid matte (opaque) black",
      "White markings are allowed only if covering no more than one-fifth of the body (solid white or white over one-fifth of the body is disqualifying)"
    ],

    sheddingLevel:
      "Very low to virtually non-shedding once mature flocks form; the woolly coat does not shed seasonally and locks loose undercoat inside the felted flocks (though leaves, pollen, and outdoor allergens can still cling to the coat).",

    droolingLevel:
      "Low; thin, tight black lips without loose flews and a dry, dewlap-free neck keep drooling minimal, though long beard hair can drip after drinking.",

    distinctiveFeatures: [
      "Square, powerfully built rustic alpine sheepdog (body length equals shoulder height; chest depth is 50% of height; head length is 40% of height)",
      "Shoulder height of 58 to 62 cm for males (ideal 60 cm) and 54 to 58 cm for females (ideal 56 cm)",
      "Adult weight of 32 to 38 kg for males and 26 to 32 kg for females",
      "Parallel skull and muzzle planes of equal length (1:1 ratio), tight wrinkle-free skin, clear frontal furrow and occipital crest, blunt truncated muzzle, black nose, tight black lips, and complete white scissor bite",
      "Large, slightly oval chestnut eyes with tight black rims and extraordinarily long eyelashes that prop forehead hair upward like a natural sun visor",
      "High-set, wide-based triangular semi-drop ears measuring 11 to 13 cm long and 6.5 to 8 cm wide, covered in soft wavy fringed hair that lifts slightly when alert",
      "Strong dewlap-free neck, level muscular back, short convex loin, broad 30-degree sloping croup, and tight oval feet with dark pads and nails",
      "Low-set thick tapering sabre tail clothed in wavy goat-like hair, hanging near the hock at rest and waving sideways like a flag in action",
      "Triple-textured coat (undercoat, harsh goat hair in front, non-moulting wool behind) felting naturally into broad flat 'flocks' ('taccole' / 'bioccoli') rather than round cords",
      "Grey, grey-patched/merle, or solid matte black colour with optional isabella or light fawn tones (white over one-fifth of the body is not accepted)"
    ]
  },

  temperament: {
    traits: [
      "Serene, patient, observant, and level-headed—projecting calm alpine poise rather than restless hyperactivity",
      "Deeply devoted and affectionate with family, preferring to stay close by and quietly keep track of everyone",
      "Clever and bred for independent judgment in the mountains, acting more like an equal partner than a blind follower",
      "Watchful, brave, and discerning guardian that evaluates strangers calmly before warming up and intervenes only when truly needed",
      "Gentle and steady with respectful children and seniors, though natural herding urges call for supervision around toddlers and small pets",
      "Generally warm with puppies, while mature adults may be selective or aloof with unfamiliar adult dogs"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 3,
      withStrangers: 3,
      protectiveness: 5,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 3
    }
  },

  care: {
    exercise: {
      level:
        "Moderate; a steady, enduring mountain trotter satisfied by roughly 45 to 60 minutes of daily brisk walks, trail hikes, yard games, or herding and agility work alongside relaxed indoor family time.",

      minutesPerDay: {
        min: 45,
        max: 60
      },

      activities: [
        "Daily brisk neighbourhood walks and steady hillside or woodland hikes",
        "Interactive backyard ball games, scent searches, and relaxed play in a securely fenced yard",
        "Mental-engagement activities such as herding competitions, rally, obedience, agility, or therapy visits",
        "Avoid frequent deep swimming or water sports—soaked flocks get very heavy and take a long time to dry completely"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Unique two-stage lifetime routine: brush the soft puppy coat gently until about 10 to 15 months of age when goat and woolly hairs arrive, then spend several focused hours doing a one-time manual 'ripping' to separate emerging mats from the skin outward into flat flocks (checking briefly as they set). Once mature flocks form around age 2 to 3, the coat is never brushed out and stays remarkably easy to manage—needing only weekly checks to pull out twigs or leaves and keep the beard, muzzle, and ear flaps tangle-free.",

      bathing:
        "Bathe the full adult flocked coat only two or three times a year (similar to washing a heavy wool garment), rinsing cleanly and drying completely down to the skin, while washing the beard, belly, and sanitary areas more often as needed.",

      notes: [
        "Never shave down the natural flocked coat; its layers insulate against both alpine cold and strong sun.",
        "Keep paw pads and sanitary areas neatly trimmed for grip and hygiene, and shorten heavy ground-dragging flocks in older dogs if they hinder comfortable walking.",
        "Inspect the fringed semi-drop ears weekly for burrs, wax, or trapped moisture, trim dark nails routinely, and brush teeth several times a week with dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; smart, observant, and happy to work once trust and mutual respect are built, but too independent for rigid repetitive drills or harsh corrections.",

      tips: [
        "Use calm, respectful positive reinforcement and varied, logical lessons—a Bergamasco cooperates willingly once it grasps the point of a task.",
        "Start early socialization and calm visitor routines so natural guarding vigilance stays balanced and discerning rather than overly territorial.",
        "Appreciate that an independent mountain thinker often shines more in practical partnership, herding, rally, or therapy work than robotic drill obedience.",
        "Get puppies comfortable early with gentle paw, ear, beard, and coat handling well before the one-year flock-separation stage."
      ],

      socialization:
        "Consistent, positive early exposure to diverse people, calm visitors, polite adult dogs, children, and everyday sounds helps its natural sheepdog reserve grow into steady, confident judgment."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, snowy, alpine, and four-season temperate climates—its layered wool-and-goat-hair flocks evolved for rugged northern Italian mountains",
        "Spacious suburban or rural homes with a securely fenced yard where the dog lives indoors with its family (never kept isolated outdoors in an enclosure)",
        "Very hot, persistently humid tropical climates are unsuitable because thick flocks trap humidity and frequent wetting makes thorough drying difficult"
      ],

      aloneTimeTolerance:
        "Low; deeply bonded to its people and happiest sharing indoor daily life, a Bergamasco Shepherd struggles when left isolated for long stretches."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large-breed dog food matched to age and moderate activity level, using a controlled-calcium large-breed puppy diet during skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until about six months of age on a controlled large-breed puppy diet to support steady hip and elbow growth.",
      adult:
        "Two measured meals daily to keep a lean muscular build and help lower acute bloat risk.",
      senior:
        "Two portion-controlled meals daily adjusted for slower senior metabolism and joint comfort."
    },

    guidelines:
      "Measure every meal carefully—historically a frugal mountain worker, a pet Bergamasco can quietly gain weight beneath thick flocks unless ribs and waist are checked by hand. Keep adults lean near 32 to 38 kg for males and 26 to 32 kg for females to protect hips and elbows, split daily food into two meals with quiet rest afterward, wipe the beard after eating, and keep fresh water available at all times.",

    considerations: [
      "Feel ribs and waistline regularly through the dense flocks so gradual weight gain is caught early.",
      "Because a 26-to-38-kg deep-chested dog carries general large-breed risk for gastric dilatation-volvulus (GDV / bloat), feed two daily meals and avoid vigorous play right before or after eating.",
      "Feed growing puppies a balanced large-breed formula rather than overly rich high-calorie diets to protect developing joints, switching foods gradually over five to seven days."
    ],

    note:
      "Daily calorie needs differ greatly between active mountain herding dogs and calm house pets; confirm exact gram portions with a veterinarian."
  },

  health: {
    overview:
      "The Bergamasco Shepherd is generally a sturdy, rustic, long-lived large breed with a typical life expectancy of 13 to 15 years and no widespread breed-specific genetic disease established in DNA-tested lines. A 2015 Italian microsatellite study found that native Italian shepherds including the Bergamasco maintain higher within-breed genetic diversity than many closed cosmopolitan breeds, though small global numbers make thoughtful pedigree management essential. Core pre-breeding screening centers on joint soundness—official radiographic hip dysplasia (HD) and elbow dysplasia (ED) evaluations—alongside specialist veterinary ophthalmologist eye exams and cardiac murmur checks after 4 months of age. Because the grey-patched coat comes from the merle gene, breeders must avoid merle-to-merle matings to prevent blue-eye, heterochromia, and microphthalmia faults. An isolated historical case of dystrophin-deficient muscular dystrophy has been noted in veterinary review literature without evidence of breed-wide prevalence. Deep-chested bloat awareness and keeping heavy flocks clean and dry round out everyday care.",

    commonConditions: [
      "Hip dysplasia (HD) and elbow dysplasia (ED) — primary orthopaedic screening priorities for this 26- to 38-kg mountain breed (both HD and ED X-rays are required in Italian selected-breeding programs, and hip radiography is the core recommended screening in North America)",
      "Hereditary eye concerns and merle-linked ocular anomalies — specialist eye exams screen for cataracts or retinal issues; because patched grey coats stem from the merle gene, iris heterochromia, blue eyes, and microphthalmia can appear if merle-to-merle matings are not avoided",
      "Congenital heart murmurs — checked via veterinary cardiac auscultation, recommended after 4 months of age in puppies and breeding stock",
      "Gastric dilatation-volvulus (GDV / bloat) — general deep-chested large-breed emergency risk reduced through split daily meals and post-meal rest",
      "Moisture-related skin irritation (hot spots) and senior coat heaviness — preventable care issues if wet flocks are not dried completely down to the skin, if beard or ear mats trap dampness, or if ground-dragging flocks in older dogs are left untrimmed",
      "Small global gene-pool conservation — modest global population numbers call for open multi-generation health records and careful mate selection to protect diversity (an isolated case of dystrophin-deficient muscular dystrophy has also been documented historically without established breed-wide frequency)"
    ],

    preventiveCare: [
      "Work with responsible breeders who share multi-generation health histories and documented pre-breeding clearances: hip dysplasia radiographs (and elbow radiographs where practiced), a recent board-certified veterinary ophthalmologist eye exam, and a veterinary cardiac murmur check after 4 months of age, while avoiding merle-to-merle matings.",
      "Check body condition by hand beneath the thick flocks to keep adults lean, feed two measured daily meals with post-meal rest as a bloat (GDV) precaution, and use controlled large-breed puppy nutrition during growth.",
      "Keep beard, muzzle, sanitary areas, and ear flaps clean, and dry flocks thoroughly down to the skin after occasional baths or heavy rain to prevent hidden skin irritation.",
      "Stay current on core vaccinations, year-round parasite control (inspecting flocks for ticks and burrs after woodland walks), routine toothbrushing, nail trims, and yearly veterinary wellness checks."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation before breeding (required in Italian selected-breeding rules and the primary recommended screening in North America)",
      "Radiographic elbow dysplasia (ED) evaluation before breeding (required alongside HD in Italian selected-breeding programs)",
      "Eye examination by a board-certified veterinary ophthalmologist before breeding",
      "Veterinary cardiac auscultation (checking for heart murmurs after 4 months of age) before breeding, paired with multi-generation pedigree diversity tracking"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the strong complete scissor bite and healthy gums.",

    earCare:
      "Check the high-set fringed semi-drop ears weekly for burrs, wax, moisture, or tight mats on the ear leather, cleaning gently with a vet-approved cleanser as needed.",

    skinCare:
      "Part and inspect beneath the flocks weekly for twigs, burrs, ticks, or trapped dampness, keep beard and muzzle tidy, never shave the insulating coat, and dry flocks completely down to the skin after bathing."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Calm, patient families in cool or temperate climates with a house and securely fenced yard where someone is regularly home",
      "Experienced or well-prepared owners who value a thoughtful, independent, serene guardian that acts as an equal partner and sheds virtually nothing once adult flocks mature",
      "Walkers, hikers, and herding or therapy-dog enthusiasts seeking a steady, enduring 26-to-38-kg mountain companion",
      "Owners ready to spend several hours on the one-year coat-ripping stage and comfortable with a rustic coat that collects twigs and attracts curiosity on walks"
    ],

    notIdealFor: [
      "Homes in very hot, persistently humid climates or owners hoping for a frequent swimming and water-sports dog",
      "Busy households where a deeply family-bonded sheepdog would be left alone all day or expected to live outdoors",
      "Neat households bothered by leaves, sticks, and mud clinging to long flocks, or owners who want to shave the coat short",
      "Small city apartments or strict trainers expecting instant mechanical obedience without mutual respect"
    ]
  },

  funFacts: [
    "Unlike the round rope-like cords of a Puli or Komondor, a Bergamasco's coat blends three hair types—fine undercoat, harsh 'goat hair,' and non-moulting wool—into broad, flat felt mats known as 'flocks' (taccole or bioccoli).",
    "To keep forehead hair out of its eyes on bright snowy mountain slopes, the Bergamasco has extraordinarily long eyelashes that prop falling hair upward like a built-in sun visor.",
    "Despite its dramatic look, an adult Bergamasco coat is remarkably low-maintenance: after a one-time manual 'ripping' of emerging mats around one year of age, mature flocks never need brushing, virtually never shed, and only need bathing two or three times a year.",
    "After World War II left the breed near extinction in Italy, Italian geneticist Dr. Maria Andreoli helped save the Bergamasco—breeding more than 500 dogs in her Dell'Albera breeding program and sharing lines across Europe, North America, and Australia.",
    "The breed's alpine heritage appears in a sixteenth-century painting attributed to Renaissance artist Lorenzo Lotto, and eighteenth-century writers noted that despite its gentle nature the Bergamasco showed no fear of wolves."
  ],

  faq: [
    {
      question: "What is a Bergamasco Shepherd?",
      answer:
        "The Bergamasco Shepherd (Cane da Pastore Bergamasco) is an ancient, calm, powerfully built sheepdog from the Italian Alps around Bergamo, celebrated for its triple-textured coat that naturally felts into flat, weatherproof, virtually non-shedding flocks and for its patient, loyal guarding nature."
    },
    {
      question: "How tall and heavy is a Bergamasco Shepherd?",
      answer:
        "Adult males stand 58 to 62 cm at the withers (ideally 60 cm) and weigh 32 to 38 kg, while adult females stand 54 to 58 cm (ideally 56 cm) and weigh 26 to 32 kg."
    },
    {
      question: "How long does a Bergamasco Shepherd live?",
      answer:
        "A hardy, rustic mountain breed, the Bergamasco Shepherd typically lives 13 to 15 years with lean weight control, steady daily exercise, and regular veterinary care."
    },
    {
      question: "How hard is it to care for a Bergamasco Shepherd's flocked coat, and do they shed?",
      answer:
        "It is much easier than it looks once mature. Puppies keep a soft coat until about 10 to 15 months of age, when the owner spends several hours doing a one-time manual 'ripping' to separate emerging goat and wool hairs into flat flocks. Once mature flocks form around age 2 to 3, the coat practically never sheds, is never brushed out or shaved, and needs bathing only two or three times a year alongside weekly twig checks and beard/ear upkeep."
    },
    {
      question: "Can a Bergamasco Shepherd live in an apartment or a hot humid climate?",
      answer:
        "Generally no. Although calm indoors, its 26- to 38-kg frame, watchful guarding instincts, and preference for cool outdoor space fit a house with a fenced yard much better than a small apartment—and very hot, persistently humid climates or frequent swimming do not suit its heavy felted flocks."
    },
    {
      question: "Are Bergamasco Shepherds good with children, other dogs, and strangers?",
      answer:
        "They are patient, gentle, and protective with family children and seniors, with sensible supervision around toddlers due to herding instincts. They tend to be reserved and observant with strangers until introduced, warm with puppies, and sometimes selective with unfamiliar adult dogs."
    },
    {
      question: "How much exercise and training does a Bergamasco Shepherd need?",
      answer:
        "Built for steady alpine endurance rather than frantic speed, adults do well with 45 to 60 minutes of daily brisk walks, hikes, or interactive herding and agility games. Intelligent and independent, they respond best to calm, respectful, reward-based partnership rather than harsh repetitive drills."
    },
    {
      question: "What are the main health concerns for a Bergamasco Shepherd?",
      answer:
        "Generally a robust, long-lived breed with no widespread breed-specific genetic disease established, its key screening and care priorities are hip and elbow dysplasia X-rays, specialist eye exams (plus avoiding merle-to-merle matings to prevent ocular faults), heart-murmur checks, deep-chested bloat (GDV) precautions, and keeping heavy flocks clean and dry."
    }
  ],

  references: [
    "fci-bergamasco-shepherd-official-standard",
    "fci-bergamasco-shepherd-nomenclature",
    "enci-cane-da-pastore-bergamasco-profile",
    "akc-bergamasco-sheepdog-official-standard",
    "akc-bergamasco-sheepdog-breed-profile",
    "akc-bergamasco-flocked-coat-2024",
    "rkc-bergamasco-breed-standard",
    "rkc-bergamasco-breed-profile",
    "skk-bergamasco-profile",
    "bsca-bergamasco-considerations",
    "nbsa-bergamasco-health",
    "pubmed-bigi-2015-italian-shepherds-genetics",
    "pmc-mcgreevy-2015-dystrophin-models",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-pastore-bergamasco-ctm",
    "wikimedia-bergamascomusta1-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy / Scientific Name (Canis lupus familiaris)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Domestic dog subspecies scientific name."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-nomenclature",
          role: "verified",
          locator: "Official multilingual names: CANE DA PASTORE BERGAMASCO (IT), BERGAMASCO SHEPHERD DOG (EN), BERGER BERGAMASQUE (FR), BERGAMASKER HIRTENHUND (DE), PERRO DE PASTOR BERGAMASCO (ES)"
        },
        {
          id: "akc-bergamasco-sheepdog-official-standard",
          role: "verified",
          locator: "Official AKC name: Bergamasco Sheepdog (short name: Bergamasco)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names ('Bergamasco Sheepdog', 'Bergamasco', 'Cane da Pastore Bergamasco')"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across FCI Nomenclature No. 194, AKC Official Standard, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Group 1 Sheepdogs and cattledogs, except Swiss cattledogs; Section 1 Sheepdogs; with working trial"
        },
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "AKC Herding Group"
        },
        {
          id: "rkc-bergamasco-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Pastoral Group (Imported Breed Register)"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group ('Herding')"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "User-facing group label phrased without registry names or trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "ORIGIN: Italy; Italian Alpine and pre-Alpine regions, particularly the valleys of the Bergamo region"
        },
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Alpine and pre-Alpine arc concentrated in the Bergamo valleys (Lombardy) and Po Valley transhumance"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin ('Italian Alps')"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (Italy) and region (Bergamo valleys, Italian Alps) verified from FCI Standard No. 194 and ENCI."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Brief Historical Summary, General Appearance, Important Proportions, Coat"
        },
        {
          id: "fci-bergamasco-shepherd-nomenclature",
          role: "verified",
          locator: "Definitive acceptance date: 1956-02-23"
        },
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Lorenzo Lotto painting, Po Valley and Graubünden transhumance, 'taccole'/'bioccoli' terms, post-WWII recovery"
        },
        {
          id: "akc-bergamasco-flocked-coat-2024",
          role: "verified",
          locator: "Dr. Maria Andreoli's rescue and re-establishment of the breed"
        },
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "AKC recognition 2015; BSCA parent club"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "18th-century literary praise for wolf fearlessness"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Synthesized in original prose from FCI Standard No. 194 (2020), ENCI, AKC, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Important Proportions, Head, Eyes, Ears, Neck, Body, Tail, Coat (goat hair + non-moulting wool flocks), Colour"
        },
        {
          id: "akc-bergamasco-sheepdog-official-standard",
          role: "verified",
          locator: "Three hair types (undercoat, goat hair, woolly hair), ground-length flocks by 5-6 yr, merle/eumelanin notes, disqualifications"
        },
        {
          id: "rkc-bergamasco-breed-standard",
          role: "verified",
          locator: "Square build, loose flat mats rather than cords, colour limits"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Proportions, 11-13 cm semi-drop ears, long eyelashes, triple-textured flocked coat, and colour rules verified across FCI, RKC, and AKC standards."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Males: ideal 60 cm (+/- 2 cm, i.e. 58-62 cm); Females: ideal 56 cm (+/- 2 cm, i.e. 54-58 cm)"
        },
        {
          id: "rkc-bergamasco-breed-standard",
          role: "verified",
          locator: "Dogs: 58-62 cm; Bitches: 54-58 cm"
        },
        {
          id: "akc-bergamasco-sheepdog-official-standard",
          role: "cited",
          locator: "Ideal 23.5 in (male) and 22 in (female) within 21-25 in range"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "physical.height (60-62 cm males; 56-60 cm females)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Preserved verbatim in centimetres (58-62 cm males, 54-58 cm females) from FCI Standard No. 194 and RKC; The Dog API lists a slightly shifted range (60-62 cm M / 56-60 cm F)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Males: 32-38 kg; Females: 26-32 kg"
        },
        {
          id: "rkc-bergamasco-breed-standard",
          role: "verified",
          locator: "Dogs: 32-38 kg; Bitches: 26-32 kg"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "physical.weight (32-38 kg males; 26-32 kg females)"
        },
        {
          id: "akc-bergamasco-sheepdog-official-standard",
          role: "cited",
          locator: "70-84 lb males; 57-71 lb females"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Preserved verbatim in kilograms (32-38 kg males, 26-32 kg females) matching FCI Standard No. 194, RKC, and The Dog API."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Solid grey, grey patches/merle, opaque black, isabella/light fawn tinges; white >1/5 body disqualified"
        },
        {
          id: "rkc-bergamasco-breed-standard",
          role: "verified",
          locator: "Solid grey, grey patches, black, isabella, light fawn; white <=1/5 coat"
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "physical.coatColors (generic 17-colour list excluded)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Official FCI and RKC breed-standard colours take precedence over The Dog API's generic 17-colour list."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 13-15 years"
        },
        {
          id: "rkc-bergamasco-breed-profile",
          role: "verified",
          locator: "Lifespan: Over 12 years"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified from AKC breed profile and corroborated by RKC."
    },

    "physical.sheddingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Woolly coat does not moult and traps undercoat inside felted flocks"
        },
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "Once flocked, a Bergamasco does not shed"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "Fully flocked Bergamasco does not shed ('fäller ingen päls')"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "Pollen and outdoor allergens can still adhere to the coat"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified non-moulting flocked wool structure."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Thin, tight lips without pendulous flews; dewlap-free neck"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Tight lips and clean neck keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Vigilant, concentrated, patient, moderate, close bond with humans, slight natural sheepdog reserve"
        },
        {
          id: "akc-bergamasco-sheepdog-official-standard",
          role: "verified",
          locator: "Calm, patient, independent thinker, eager-to-please family bond, watchful"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "Warm with puppies, sometimes selective with unfamiliar adult dogs; herding caution around toddlers/small pets"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "Stays near family and tracks everyone; guards territory calmly"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "temperament.traits (Intelligent, independent, loyal, alert, gentle, calm)"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "cited",
          locator: "Independent, intelligent, sociable, patient, protective, calm moderate energy"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "Selective around unfamiliar adult dogs; devoted family companion"
        }
      ],
      verifiedOn: null,
      note: "Editorial 1-5 summary scores reflecting family devotion, strong guarding instinct, independence, calm moderate energy, and adult-dog selectivity."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "cited",
          locator: "One-time ripping around 1 year, low-maintenance adult coat (no brushing, 2-3 baths/year, never shave), moderate exercise, respectful training"
        },
        {
          id: "skk-bergamasco-profile",
          role: "cited",
          locator: "Early ripping of bioccoli around 1 year; wash sparingly like a wool coat"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "Unsuited to frequent swimming due to wet coat weight; collects twigs/leaves; never shaved"
        },
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "cited",
          locator: "Keep beard, muzzle, and ear flaps tangle-free; avoid movement-impeding length in older dogs"
        }
      ],
      verifiedOn: null,
      note: "General Bergamasco care combining the one-time flock-ripping stage and low-maintenance adult coat with moderate exercise and respectful training."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "Moderate daily exercise while remaining generally calm"
        },
        {
          id: "rkc-bergamasco-breed-profile",
          role: "verified",
          locator: "Exercise: Up to 1 hour per day"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "Activity level: Moderate"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-bergamasco-breed-profile",
          role: "cited",
          locator: "Up to 1 hour per day baseline"
        },
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "cited",
          locator: "Moderate daily exercise needs"
        }
      ],
      verifiedOn: null,
      note: "Editorial daily range (45 to 60 minutes) matching a calm, enduring alpine sheepdog."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-bergamasco-breed-profile",
          role: "cited",
          locator: "Large house, country setting, small/medium garden"
        },
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "cited",
          locator: "Calm indoors alongside owners despite alpine outdoor heritage"
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment that 26 to 38 kg size, guarding nature, and alpine heritage suit a house with a yard far better than a small apartment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-bergamasco-breed-profile",
          role: "verified",
          locator: "Large house; small/medium garden"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "Should not be shaved or live in very hot, humid climates; should not live isolated outdoors"
        },
        {
          id: "rkc-bergamasco-breed-profile",
          role: "verified",
          locator: "Matted coat insulates against extreme Alpine pasture climates"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "Does not do well without human companionship or family atmosphere"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "Does not thrive apart from its family"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "cited",
          locator: "Rustic heritage accustomed to modest rations rather than overly rich diets"
        }
      ],
      verifiedOn: null,
      note: "General large-breed veterinary nutrition guidance emphasizing hands-on rib checks beneath heavy flocks and bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage meal schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Selected breeding requires HD (A/B/C) and ED (0/BL/1); notes merle eye faults"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "PennHIP hip testing recommended; no testable breed-specific genetic defects noted in tested lines"
        },
        {
          id: "nbsa-bergamasco-health",
          role: "verified",
          locator: "Generally healthy yet rare limited gene pool; recommends hip, specialist eye, and >4-month cardiac murmur checks"
        },
        {
          id: "pubmed-bigi-2015-italian-shepherds-genetics",
          role: "verified",
          locator: "Animal 2015 (PMID 26245492): Higher genetic diversity in native Italian shepherds vs. cosmopolitan breeds; supports conservation breeding"
        },
        {
          id: "pmc-mcgreevy-2015-dystrophin-models",
          role: "verified",
          locator: "PMC4568789 catalogs an isolated case of dystrophin-deficient muscular dystrophy in a female Bergamasco"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Synthesizes ENCI, BSCA, NBSA, Bigi et al. (2015), and isolated literature transparently without naming clubs or registries in user-facing prose."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Hip dysplasia (HD), elbow dysplasia (ED), and merle-linked eye faults"
        },
        {
          id: "nbsa-bergamasco-health",
          role: "verified",
          locator: "Hip dysplasia, eye screening, heart murmurs (>4 mo), and small gene pool"
        },
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "cited",
          locator: "Senior coat welfare and merle ocular disqualifications"
        },
        {
          id: "pmc-mcgreevy-2015-dystrophin-models",
          role: "verified",
          locator: "Isolated historical case of dystrophin-deficient muscular dystrophy"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Distinguishes primary screened orthopaedic/ocular/cardiac priorities from general bloat/coat-moisture care and an isolated muscular dystrophy case report."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "cited",
          locator: "Pre-breeding HD and ED radiographic evaluations"
        },
        {
          id: "nbsa-bergamasco-health",
          role: "cited",
          locator: "Hip, ophthalmologist eye, and >4-month cardiac checks plus multi-generation tracking"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "PennHIP hip testing and keeping flocks clean and dry"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care tailored to Bergamasco Shepherds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Selected breeding requires HD (A/B/C) and ED (0/BL/1) radiographs"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "Recommends PennHIP hip dysplasia testing"
        },
        {
          id: "nbsa-bergamasco-health",
          role: "verified",
          locator: "Recommends OFA hip evaluation, recent veterinary ophthalmologist eye exam, and cardiac murmur check after 4 months"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Summarizes ENCI, BSCA, and NBSA pre-breeding screening panels without naming clubs or registries in user-facing text."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "cited",
          locator: "Complete, white, well-developed teeth in a scissor bite"
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "cited",
          locator: "High-set semi-drop ears (11-13 cm); avoid matted flocks on ear flaps"
        }
      ],
      verifiedOn: null,
      note: "Routine semi-drop ear inspection and mat prevention."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "cited",
          locator: "Keep coat clean and avoid tight mats on beard, muzzle, and ear flaps"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "Never shave coat; keep flocks from staying wet too often"
        }
      ],
      verifiedOn: null,
      note: "General skin and flocked-coat hygiene and dryness guidance."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "bsca-bergamasco-considerations",
          role: "cited",
          locator: "Not suited to hot humid climates, frequent swimming, outdoor-only living, or prolonged solitude; collects twigs; herding caution with toddlers"
        },
        {
          id: "rkc-bergamasco-breed-profile",
          role: "cited",
          locator: "Large house, country setting, small/medium garden, up to 1 hour daily exercise"
        },
        {
          id: "skk-bergamasco-profile",
          role: "cited",
          locator: "Independent guardian needing a committed owner; dislikes being apart from family"
        }
      ],
      verifiedOn: null,
      note: "Editorial suitability assessment weighing serene family devotion and virtually non-shedding adult flocks against independent guarding instincts, low alone-time tolerance, climate/water limits, and one-year flock ripping."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-bergamasco-flocked-coat-2024",
          role: "verified",
          locator: "Flat flocks distinct from Puli/Komondor cords, one-time ripping around 1 year, and Dr. Maria Andreoli's rescue"
        },
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Long eyelashes lifting forehead hair, triple-textured non-moulting coat, 16th-century painting"
        },
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "Lorenzo Lotto painting; Italian flock terms 'taccole' and 'bioccoli'"
        },
        {
          id: "skk-bergamasco-profile",
          role: "verified",
          locator: "18th-century praise for fearlessness toward wolves"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified coat, anatomical, art-historical, and breed-rescue facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-bergamasco-shepherd-official-standard",
          role: "verified",
          locator: "Bergamo Alpine origin, 58-62 cm / 32-38 kg males, 54-58 cm / 26-32 kg females, non-moulting flocked coat"
        },
        {
          id: "akc-bergamasco-sheepdog-breed-profile",
          role: "verified",
          locator: "13-15 yr lifespan, one-time ripping around 1 year, 2-3 baths/year, never shave, moderate exercise, respectful training"
        },
        {
          id: "bsca-bergamasco-considerations",
          role: "verified",
          locator: "Unsuited to very hot humid climates or frequent swimming; adult-dog selectivity; PennHIP hip testing"
        },
        {
          id: "enci-cane-da-pastore-bergamasco-profile",
          role: "verified",
          locator: "HD and ED screening, merle eye-fault awareness"
        },
        {
          id: "nbsa-bergamasco-health",
          role: "verified",
          locator: "Hip, eye, and >4-month cardiac checks"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "FAQ answers synthesize FCI, ENCI, AKC, RKC, SKK, BSCA, NBSA, and peer-reviewed Italian genetics research without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
