import type { Breed } from "../schema/breed.types";

export const beagle: Breed = {
  slug: "beagle",
  name: "Beagle",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "English Beagle",
    "Pocket Beagle (miniature variety)"
  ],

  group:
    "Scent Hounds and Related Breeds (Small-Sized Hounds; also placed in the Hound Group)",

  origin: {
    country: "United Kingdom",
    region:
      "Great Britain (established in England by the 15th century as the smallest British pack scenthound followed on foot)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Beagle_b%C3%ADgl.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Beagle_b%C3%ADgl.jpg",
      title: "Beagle bígl.jpg",
      description:
        "A mature tricolour Beagle photographed outdoors, showing its compact athletic build, smooth close-lying coat, low-set rounded ears resting along the cheeks, warm dark eyes, and cheerful gaze.",
      creator: "Kopyto5a",
      uploader: "Kopyto5a",
      capturedOn: "2007-10-16",
      uploadedOn: "2010-07-02",
      width: 2304,
      height: 1728,
      licenseId: "cc-by-3.0",
      attribution:
        "Photo by Kopyto5a, Wikimedia Commons, CC BY 3.0. Source: https://commons.wikimedia.org/wiki/File:Beagle_b%C3%ADgl.jpg. License: https://creativecommons.org/licenses/by/3.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-16"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Beagle_Tricolor.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Beagle_Tricolor.jpg",
      title: "Beagle Tricolor.jpg",
      description:
        "A nine-month-old tricolour Beagle displaying traditional black, tan, and white markings, a wide black nose, short dense coat, straight sturdy forelegs, and a curious, gentle expression.",
      creator: "Juansecanencio",
      uploader: "Juansecanencio",
      capturedOn: "2013-12-28",
      uploadedOn: "2014-04-13",
      width: 2560,
      height: 1920,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Juansecanencio, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Beagle_Tricolor.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-16"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Beagle.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Beagle.jpg",
      title: "Beagle.jpg",
      description:
        "A six-year-old female tricolour Beagle resting outdoors in a park, showing its well-proportioned compact frame, deep chest, soft appealing expression, and long velvety pendant ears.",
      creator: "Tobycat",
      uploader: "Tobycat",
      capturedOn: null,
      uploadedOn: "2005-06-30",
      width: 1434,
      height: 1076,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Tobycat, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Beagle.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-16"
    }
  ],

  overview: {
    summary:
      "A compact, cheerful British pack scenthound measuring 33 to 40 cm at the withers and weighing 10 to 15 kg in lean condition, known for its long soft ears, expressive dark eyes, white-tipped upright tail, ringing bay, friendly pack nature, strong appetite, and five DNA-testable inherited disorders.",

    description:
      "As the smallest and probably oldest member of Britain's traditional pack scenthound trio alongside the Harrier and Foxhound, the Beagle combines compact muscle with refined, athletic lines. Standing 33 to 40 cm tall and weighing 10 to 15 kg when kept trim—though household pets often exceed this range if overfed—it has straight, round-boned forelegs with elbows positioned near half the shoulder height, a deep chest reaching below the elbows, a level and short-coupled back, strong hindquarters, tight well-padded feet, and a sturdy high-set tail carried cheerfully upright with a white tip that stays easy to spot in thick cover. Its smooth, unwrinkled head divides evenly at a clear stop between a gently domed skull and a square, non-snipy muzzle with wide nostrils, moderately full lips, and a complete scissor bite. Fairly large dark-brown or hazel eyes give a famously soft, appealing look, framed by long, fine, low-set rounded ears that reach close to the nose tip when drawn forward. Its short, dense, weather-resistant coat comes in traditional hound patterns including tricolour, pied, lemon and white, red and white, tan and white, blue-white-and-tan, mottled varieties, or solid white. Naturally merry, sociable, and steady with people and other dogs, the Beagle does best with careful portion control, regular ear and dental care, escape-proof fencing, and responsible genetic health screening.",

    history:
      "Known in England by the 15th century, the Beagle was shaped from larger hunting hounds so hunters could follow packs on foot after hares and rabbits—a sport known as beagling that survives in parts of Britain, including at schools and colleges. Its name is widely linked to the Old French term begueule, referring to its open-throated musical bay. During the Tudor era under King Henry VIII and Queen Elizabeth I, tiny smooth and wirehaired 'pocket Beagles' small enough to travel in a coat pocket or saddlebag were kept at court, before 19th-century breeding—especially from the 1830s onward—fixed the sturdier 33 to 40 cm modern hound. Officially recognized in Britain and North America in 1885 and granted full international recognition in April 1955, the Beagle has remained a top family companion worldwide while continuing to hunt hare, deer, and fox and working in airport agricultural scent-detection teams.",

    originalPurpose:
      "Small British pack scenthound bred to trail hares and rabbits by scent while hunters followed the pack on foot.",

    currentRoles: [
      "Friendly, outgoing family companion suited to active homes and multi-dog households",
      "Working pack or solo scenthound and airport agricultural scent-detection dog",
      "Active participant in tracking, nosework, scenting sports, agility, and rally"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "cm",
      male: {
        min: 33,
        max: 40
      },
      female: {
        min: 33,
        max: 40
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 10,
        max: 15
      },
      female: {
        min: 10,
        max: 15
      }
    },

    lifespanYears: {
      min: 10,
      max: 15
    },

    coatType:
      "Short, dense, smooth, weather-resistant coat that shields against rain and brush while staying easy to brush.",

    coatLength: "Short",

    coatColors: [
      "Traditional accepted hound colours are tricolour (black, tan, and white), blue-white-and-tan, badger pied, hare pied, lemon pied, lemon and white, red and white, tan and white, black and white, and all white",
      "Every accepted colour apart from all white may also occur in a mottled pattern; the tail tip is traditionally white, and colours outside this set are not accepted"
    ],

    sheddingLevel:
      "Moderate with heavier seasonal sheds; drops short stiff hairs throughout the year that cling easily to fabrics, with two main shedding peaks in spring and autumn",

    droolingLevel:
      "Low; moderately full hound lips and minimal throat skin keep everyday drooling minimal",

    distinctiveFeatures: [
      "Compact, muscular small British pack scenthound measuring 33 to 40 cm tall and weighing 10 to 15 kg when lean, with elbow height roughly half the withers height",
      "Smooth, wrinkle-free head divided evenly by a clear stop between a gently domed skull and a non-snipy muzzle with wide nostrils and a complete scissor bite",
      "Fairly large, wide-set dark-brown or hazel eyes with a gentle, appealing expression, bordered by long, fine, low-set rounded ears reaching almost to the nose tip",
      "Deep chest extending below the elbow, straight level topline, sturdy round-boned straight forelegs, and tight, strongly padded feet",
      "High-set, sturdy tail carried upright without curling over the back and finished with a bright white tip for visibility in tall grass",
      "Short, dense, weatherproof coat in traditional tricolour, pied, bicolour, mottled, or all-white hound markings",
      "Smooth, level, long-reaching stride paired with a resonant musical bay"
    ]
  },

  temperament: {
    traits: [
      "Cheerful, bold, curious, and even-tempered, showing friendliness toward family, children, and visitors without aggression or shyness",
      "Strongly pack-minded and social, enjoying company from people and other dogs while struggling with long periods alone",
      "Keenly scent-driven and determined, easily tuning out recall once locked onto an interesting trail",
      "Highly food-motivated, making reward-based training engaging while requiring locked bins and tidy counters to prevent scavenging",
      "Vocal and expressive, using an ordinary bark, a ringing hunting bay, and a drawn-out howl when excited, bored, or trailing a scent"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 5,
      withStrangers: 5,
      protectiveness: 2,
      independence: 4,
      trainability: 3,
      barking: 5,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an energetic scenthound with strong endurance that benefits from at least 60 to 90 minutes of daily brisk scent walks, play, and nose-led enrichment on a leash or within a secure fence",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Daily brisk scent-focused walks and wooded hikes on a secure leash or long line",
        "Organized scenting games such as nosework, tracking, barn hunt, and agility",
        "Snuffle mats, puzzle feeders, and hide-and-seek scent drills inside a securely fenced yard",
        "Keep on a leash or inside a dig-proof enclosure—strong scenting instincts quickly override off-leash recall"
      ]
    },

    grooming: {
      level:
        "Low for coat upkeep, paired with essential weekly ear cleaning, regular nail trims, and daily toothbrushing",

      brushing:
        "Brush once a week with a rubber grooming mitt or soft bristle brush, increasing frequency during spring and autumn shedding to lift loose short hairs.",

      bathing:
        "Bathe every 4 to 8 weeks or after muddy or smelly outdoor adventures using mild dog shampoo, then gently dry the ears.",

      notes: [
        "Check and clean the long drooping ears weekly with a vet-approved cleanser to lower the risk of moisture-related ear infections.",
        "Brush teeth daily or several times a week with canine toothpaste and arrange routine veterinary dental checks, as gum disease is very frequent in this breed.",
        "Keep nails trimmed short on the compact feet; overgrown nails are among the most common everyday clinical findings."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright and eager to work for food, yet easily sidetracked by outdoor scents and persistent in its own plans, so short, upbeat, reward-based sessions work best",

      tips: [
        "Use measured pieces from the daily kibble allowance as training treats so frequent rewards do not cause weight gain.",
        "Build early habits around 'leave it,' polite food manners, and a calm 'quiet' cue.",
        "Introduce alone-time gradually with stuffed food puzzles to ease separation vocalizing and kitchen raiding.",
        "Check yard fences thoroughly at ground level and gate latches, as determined scenthounds can dig under or climb weak barriers."
      ],

      socialization:
        "Early, positive exposure to varied people, friendly dogs, calm solo time, ear handling, and toothbrushing helps channel pack sociability into relaxed daily habits."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Well suited to temperate and cool four-season climates thanks to its dense weather-resistant coat, with shade and water needed in hot weather and light protection in freezing cold",
        "Best matched to a detached home with a securely fenced, dig-proof small-to-medium yard where loud baying will not disturb close neighbours",
        "Thrives indoors alongside its family or a friendly canine companion rather than living isolated outdoors"
      ],

      aloneTimeTolerance:
        "Low; bred for centuries to live and hunt in close packs, Beagles left alone for long stretches often howl, dig, or scavenge out of boredom."
    }
  },

  nutrition: {
    dietType:
      "Portion-controlled, complete and balanced small-to-medium dog food matched to life stage, or a veterinary weight-management diet when needed.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals per day on a steady schedule to support growth and maintain stable blood sugar.",
      adult:
        "Two to three strictly measured meals daily—avoid free-feeding and use a slow-feeder bowl if your dog gulps food.",
      senior:
        "Two smaller, carefully measured meals daily adjusted for lower senior energy needs and joint health."
    },

    guidelines:
      "Keeping calories in check is the most practical way to protect a Beagle's long-term health. A large 2025 UK veterinary study of 19,906 companion Beagles recorded obesity in nearly one in four dogs (24.27%), with a median adult pet weight of 18.19 kg—well above the lean 10 to 15 kg athletic range. Measure every meal, count training treats within the daily ration, keep bins and human food locked away to avoid scavenging-related stomach upset or blockages, and provide fresh water at all times.",

    considerations: [
      "Serve meals in slow-feeder bowls or food-dispensing puzzles to slow eager eating and add mental stimulation.",
      "Store rubbish, pantry items, and garden compost safely out of reach of persistent scavengers.",
      "Switch diets gradually over five to seven days to avoid digestive upset."
    ],

    note: "Exact daily gram portions depend on lean target weight (10 to 15 kg), neuter status, and activity level. Ask your veterinarian to set exact calorie targets and check body condition regularly."
  },

  health: {
    overview:
      "Generally a sturdy, unexaggerated breed living 10 to 15 years—with a median age at death of 11.28 years across 322 deaths in a 2025 UK primary-care study of 19,906 companion Beagles—the Beagle has two clear health tiers. First, in everyday veterinary care (3,729 sampled clinical records in that 2025 study), the most frequent diagnoses were obesity (24.27%), periodontal disease (17.78%; dental disorders overall 21.48%), overgrown nails (11.61%), otitis externa or ear infections (11.18%, often linked to allergies), and anal sac impaction (10.59%), while neoplasia (19.26%) was the leading recorded cause of death. Second, five scientifically established autosomal-recessive hereditary conditions have targeted DNA tests used in responsible breeding: Lafora disease (NHLRC1 / EPM2B 12-nucleotide repeat expansion causing late-onset myoclonic epilepsy at roughly 6 to 13 years, studied across 166 genotyped Beagles in 2024), Neonatal Cerebellar Cortical Degeneration (NCCD; SPTBN2 8-bp deletion causing severe early-onset puppy ataxia), Musladin-Lueke Syndrome (MLS; ADAMTSL2 c.660C>T causing stiff fibrotic skin and joint contractures), Imerslund-Gräsbeck Syndrome (IGS-2; CUBN c.786delC causing juvenile vitamin B12 malabsorption with proteinuria, manageable once diagnosed), and Factor VII deficiency (FVIID; F7 clotting variant). Alongside these DNA tests, breeding guidelines also recommend hip, cardiac, specialist eye, and thyroid screenings, while clinicians remain alert to hypothyroidism, idiopathic epilepsy, cherry eye, allergies, intervertebral disc disease (IVDD), hip dysplasia, patellar luxation, aseptic meningitis (SRMA), and limber tail syndrome.",

    commonConditions: [
      "Everyday primary-care priorities (2025 UK cohort of 3,729 Beagles): obesity (24.27%), periodontal disease (17.78%), overgrown nails (11.61%), otitis externa / ear infections (11.18%), and anal sac impaction (10.59%), with neoplasia accounting for 19.26% of recorded deaths",
      "Scientifically established DNA-testable hereditary disorders: Lafora disease (NHLRC1 repeat expansion; late-onset progressive myoclonic epilepsy) and Neonatal Cerebellar Cortical Degeneration (NCCD; SPTBN2 8-bp deletion; early-onset puppy ataxia)",
      "Additional DNA-testable inherited disorders: Musladin-Lueke Syndrome (MLS; ADAMTSL2 stiff skin and joint contractures), Imerslund-Gräsbeck Syndrome (IGS-2; CUBN juvenile vitamin B12 malabsorption), and Factor VII deficiency (FVIID; F7 clotting disorder)",
      "Other reported or screened conditions: hypothyroidism, idiopathic epilepsy, cherry eye (prolapsed third-eyelid gland), cataracts/eye disorders, allergies, intervertebral disc disease (IVDD), hip dysplasia, patellar luxation, aseptic meningitis (SRMA), and limber tail syndrome"
    ],

    preventiveCare: [
      "Ask breeders for documented pre-breeding health clearances for both parents covering Lafora (NHLRC1), NCCD (SPTBN2), MLS (ADAMTSL2), IGS-2 (CUBN), and Factor VII (F7) DNA tests alongside hip, cardiac, specialist eye, and thyroid checks.",
      "Keep adults lean within 10 to 15 kg through measured meals, slow-feeder bowls, and secure rubbish bins to lower risks of obesity, pancreatitis, and spinal or joint strain.",
      "Brush teeth daily or several times weekly with canine toothpaste, clean long drooping ears weekly, and trim nails regularly.",
      "Keep vaccinations and parasite control up to date and schedule yearly veterinary checkups, watching for sudden weight gain, ear irritation, stiff neck with fever, or seizure-like episodes."
    ],

    recommendedScreenings: [
      "DNA tests for Lafora disease (NHLRC1 / EPM2B) and Neonatal Cerebellar Cortical Degeneration (NCCD; SPTBN2) before breeding",
      "DNA tests for Musladin-Lueke Syndrome (MLS; ADAMTSL2), Imerslund-Gräsbeck Syndrome (IGS-2; CUBN), and Factor VII deficiency (FVIID; F7) before breeding",
      "Radiographic hip evaluation and veterinary cardiac examination before breeding",
      "Specialist veterinary eye examination and thyroid evaluation before breeding"
    ],

    dentalCare:
      "Brush teeth daily or several times a week with canine enzymatic toothpaste and arrange routine veterinary dental cleanings, since periodontal disease affected 17.78% of companion Beagles in a large UK clinical study.",

    earCare:
      "Inspect and clean the long, low-set ears every week and after baths or swimming using a vet-recommended cleanser, checking early for scratching, odour, redness, or dark wax.",

    skinCare:
      "Brush weekly with a rubber mitt or soft brush, bathe gently every 4 to 8 weeks when needed, keep nails clipped short, and watch for allergy-related itching, dry coat changes linked to low thyroid levels, or anal-sac irritation."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active families with supervised children and committed first-time or experienced owners in a detached house with a secure, dig-proof yard",
      "Multi-dog homes seeking a friendly, pack-loving, easy-to-brush 10 to 15 kg companion",
      "Daily walkers and scent-sport enthusiasts (nosework, tracking, agility) who appreciate a food-motivated hound and do not mind vocal baying"
    ],

    notIdealFor: [
      "Shared-wall apartments where loud baying and howling can disturb neighbours",
      "Owners expecting reliable off-leash park recall or households unable to control food portions and secure rubbish bins",
      "Busy routines that leave a pack-oriented hound alone for long hours every day"
    ]
  },

  funFacts: [
    "Traditional Beagles carry a bright white tip on their high-held tail—a trait prized by foot hunters so they could keep track of their compact hounds moving through tall grass and brambles.",
    "The breed's name is often traced to the Old French word begueule ('gaped throat'), reflecting the Beagle's ringing musical bay alongside its ordinary bark and howl.",
    "During the 16th century, Queen Elizabeth I kept tiny 'Pocket Beagles' small enough to ride inside a hunting coat pocket or saddle pannier.",
    "Thanks to their sharp noses and approachable, cheerful manner, Beagles work at international airports in agricultural inspection teams detecting banned fruit, meat, and plant pests in luggage.",
    "A 2025 UK primary-care study of 19,906 companion Beagles found no extreme anatomical traits in the breed, yet showed that nearly one in four pet Beagles (24.27%) was obese—making careful portion control the single biggest everyday health win."
  ],

  faq: [
    {
      question: "What is a Beagle?",
      answer:
        "The Beagle is Britain's smallest traditional foot-pack scenthound—a sturdy, compact 10 to 15 kg dog recognized for its long soft ears, expressive dark eyes, white-tipped upright tail, musical bay, and cheerful, family-friendly personality."
    },
    {
      question: "How tall and heavy is a Beagle?",
      answer:
        "Mature height at the withers is 33 to 40 cm, and lean athletic adults weigh 10 to 15 kg, though companion pets frequently weigh more if portions are not carefully measured."
    },
    {
      question: "How long does a Beagle live?",
      answer:
        "Most Beagles live 10 to 15 years, with a 2025 UK veterinary study of 19,906 companion Beagles reporting a median age at death of 11.28 years. Lean body weight, dental care, and health-tested parents all support longevity."
    },
    {
      question:
        "Do Beagles bark and howl a lot, and can they live in an apartment?",
      answer:
        "Beagles are vocal pack hounds that bark, bay, and howl when excited, bored, or left alone. Because of their strong voice and scent-roaming instincts, a detached house with a secure, dig-proof fenced yard is usually a better fit than a shared-wall apartment."
    },
    {
      question: "Can a Beagle be trusted off-leash?",
      answer:
        "Usually not in unfenced areas. Centuries of scent-trailing created a powerful drive to follow smells—once a Beagle locks onto a trail, even a well-trained dog can ignore recall and wander toward roads, so stick to a leash or secure fenced space."
    },
    {
      question:
        "How much grooming and shedding should I expect from a Beagle?",
      answer:
        "Coat care is straightforward: brush weekly with a rubber hound mitt to catch loose short hairs (shedding peaks in spring and autumn) and bathe every 4 to 8 weeks. Plan regular weekly ear cleaning, nail trims, and daily toothbrushing."
    },
    {
      question:
        "Are Beagles good with children, other pets, and first-time owners?",
      answer:
        "Yes. Cheerful, sturdy, and pack-oriented, Beagles typically get along warmly with supervised children and other dogs. They can suit active, patient first-time owners ready to manage food portions, secure fencing, vocal habits, and reward-based training."
    },
    {
      question: "What are the main health concerns for a Beagle?",
      answer:
        "In everyday pet care, top clinical findings are obesity (24.27%), periodontal disease (17.78%), overgrown nails (11.61%), ear infections (11.18%), and anal sac impaction (10.59%). For breeding, five DNA-testable inherited disorders—Lafora disease (NHLRC1), Neonatal Cerebellar Cortical Degeneration (NCCD; SPTBN2), Musladin-Lueke Syndrome (MLS; ADAMTSL2), Imerslund-Gräsbeck Syndrome (IGS-2; CUBN), and Factor VII deficiency (F7)—plus hip, cardiac, eye, and thyroid checks are key priorities."
    }
  ],

  references: [
    "fci-beagle-official-standard",
    "fci-beagle-nomenclature",
    "rkc-beagle-breed-standard",
    "rkc-beagle-breed-profile",
    "akc-beagle-breed-profile",
    "akc-hound-group-health-testing-requirements",
    "skk-beagle-profile",
    "petmd-beagle-2026",
    "pmc-oneill-2025-uk-beagle-vetcompass",
    "pmc-bader-2010-beagle-adamtsl2-mls",
    "pubmed-forman-2012-beagle-sptbn2-nccd",
    "pmc-flegel-2024-beagle-nhlrc1-lafora",
    "pmc-fyfe-2014-beagle-cubn-igs",
    "pmc-clark-2022-canine-f7-bleeding",
    "wikimedia-beagle-bigl-kopyto5a",
    "wikimedia-beagle-tricolor-juansecanencio",
    "wikimedia-beagle-tobycat",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomic classification for domestic dog (Canis lupus familiaris)."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified domestic dog binomial/trinomial classification from NatureServe."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator: "Mentions historical and smaller 'pocket Beagles'."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Mentions Queen Elizabeth I's miniature 'Pocket Beagle' variety."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified from FCI Standard No. 161 and RKC alongside the common geographic disambiguator 'English Beagle'."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "FCI-CLASSIFICATION: Group 6 Scent hounds and related breeds; Section 1.3 Small-sized Hounds; With working trial."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Hound Group."
        },
        {
          id: "akc-beagle-breed-profile",
          role: "verified",
          locator: "AKC Hound Group."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group: Hound."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Group classification verified from FCI, RKC, and AKC, corroborated by The Dog API, written without restricted terms."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "ORIGIN: Great Britain; bred down from larger Foxhound to hunt hare on foot."
        },
        {
          id: "fci-beagle-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GREAT BRITAIN."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Smallest of the British pack hounds with English foot-pack heritage."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin: England."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Country (United Kingdom / Great Britain) and English foot-pack roots verified from FCI Standard No. 161, Nomenclature No. 161, and RKC, corroborated by The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "Great Britain foot-pack hare hunting, Tudor pocket Beagles, sturdy compact build (elbow ~half height), merry bold amiable disposition, white-tipped high-set tail, short dense coat, accepted hound colours, height 33–40 cm."
        },
        {
          id: "fci-beagle-nomenclature",
          role: "verified",
          locator:
            "Definitive FCI acceptance date: 1955-04-26; valid official standard 2026-09-08."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Smallest British pack hound, Good/Best Practice DNA tests (Lafora, NCCD, FVIID, IGS-2, MLS)."
        },
        {
          id: "akc-beagle-breed-profile",
          role: "verified",
          locator: "Hound Group profile and 10–15 yr lifespan."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator:
            "Weight 10–15 kg, smallest and likely oldest of British pack-hound trio (Beagle, Harrier, Foxhound), 15th-century name mention."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "UK companion demography, obesity prevalence (24.27%), and median adult bodyweight (18.19 kg)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.description & breed.history: compact merry foot-pack hare hound developed in modern form in Great Britain around the 1830s."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Synthesized in original prose from FCI Standard No. 161 (2026) & Nomenclature, RKC, AKC, SKK, PetMD (2026), peer-reviewed studies, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "Sturdy compact build (elbow ~half height), frown-free slightly domed skull, equal stop division, non-snipy muzzle, reasonably flewed lips, complete scissor bite, dark-brown/hazel mild appealing eyes, long low-set rounded ears reaching nearly to nose tip, level short-coupled back, deep chest below elbow, high-set sturdy gaily carried white-tipped tail (never curled over back), tight knuckled-up padded feet (not hare-footed), short dense weatherproof coat, accepted colours (tricolour, pied, lemon/red/tan/black & white, blue-white-tan, all white, mottle; other colours unacceptable), height 33–40 cm."
        },
        {
          id: "rkc-beagle-breed-standard",
          role: "verified",
          locator:
            "Corroborates identical anatomy, colours, white stern tip, and 33–40 cm height."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator: "Corroborates 33–40 cm height and 10–15 kg adult weight."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator:
            "GET /breeds/{id}/colours lists 20 generic colours including unacceptable Brindle, Chocolate Tri, Cream, Fawn, Liver, Merle, and Sable."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Anatomical proportions, accepted hound colours, and measurements follow FCI Standard No. 161 (2026), RKC Standard (2025), and SKK; generic non-accepted colours from The Dog API are excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "SIZE: Desirable minimum height at the withers: 33 cm; Desirable maximum height at the withers: 40 cm."
        },
        {
          id: "rkc-beagle-breed-standard",
          role: "verified",
          locator:
            "Size: Desirable minimum height at withers: 33 cms; Desirable maximum height at withers: 40 cms."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator: "Mankhöjden är 33–40 cm."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator:
            "breed.height.metric lists 33–41 cm for males and 33–38 cm for females."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Kept in exact published whole-number centimetres (33 to 40 cm) from FCI Standard No. 161, RKC Standard, and SKK over The Dog API's sex-split 33–41 / 33–38 cm range."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator: "Storlek och utseende: Den väger som vuxen 10–15 kg."
        },
        {
          id: "fci-beagle-official-standard",
          role: "cited",
          locator:
            "FCI Standard No. 161 and RKC Standard omit numeric weight."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "cited",
          locator:
            "Notes UK primary-care companion Beagles had a median adult weight of 18.19 kg amid 24.27% obesity prevalence."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric lists 9–14 kg for males and females."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Kept in exact published whole-number kilograms (10 to 15 kg) from SKK without conversion; The Dog API lists a slightly lower 9–14 kg range."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-beagle-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-15 years."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator: "Average Beagle lifespan is 10–15 years."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "cited",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "cited",
          locator:
            "Median age at death 11.28 years (IQR 9.32–13.08) across 322 UK deaths."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.life_span: 10–15 years."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified across AKC and PetMD (10–15 years), corroborated by The Dog API, RKC ('Over 12 years'), and 2025 UK VetCompass median mortality (11.28 yr)."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator:
            "Skötsel: Short easy-care coat shedding twice a year, with short hairs clinging to clothing."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds: Yes; Grooming: Once a week."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator: "Lips: Reasonably well flewed; Neck showing little dewlap."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Moderately full hound lips and minimal dewlap keep everyday drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "BEHAVIOUR/TEMPERAMENT: Merry hound, bold, great activity/stamina/determination, alert, intelligent, even-tempered, amiable, zero aggression or timidity."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Pack-bred sociability and adaptable, engaging temperament."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator:
            "Very food-motivated (scavenges outdoors), open, friendly with children, dogs, and household pets."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Affectionate, energetic, scent-driven, and strongly food-motivated."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator:
            "breed.temperament: Friendly, gentle, alert, outgoing, curious, energetic."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-beagle-profile",
          role: "cited",
          locator:
            "High family/child/dog sociability, strong independent hunting drive, high food motivation."
        },
        {
          id: "petmd-beagle-2026",
          role: "cited",
          locator:
            "Friendly affectionate family dog, strong vocalization, active daily exercise."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting high friendliness toward family, children, dogs, and strangers alongside strong vocal baying, independent scent drive, and low guarding instinct."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "cited",
          locator:
            "Daily exercise and mental stimulation, measured meals, regular floppy-ear cleaning, secure supervision."
        },
        {
          id: "skk-beagle-profile",
          role: "cited",
          locator:
            "Easy-care short coat, daily exercise and tracking/agility/obedience stimulation."
        }
      ],
      verifiedOn: null,
      note:
        "General pack scenthound care balancing daily scent-rich walks, escape-proof fencing, and vocal-manner training with weight control and weekly ear/dental care."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Requires daily physical exercise and plenty of mental stimulation."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator:
            "Endurance hunting breed requiring daily physical exercise and mental stimulation."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "cited",
          locator: "Exercise: Up to 1 hour per day minimum baseline."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "cited",
          locator: "Daily exercise plus mental stimulation."
        },
        {
          id: "skk-beagle-profile",
          role: "cited",
          locator: "Stamina-built scenthound needing daily outdoor activity."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) aligned with RKC/PetMD baselines and SKK scenthound endurance."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Size of home: Small house; Size of garden: Small/ medium garden."
        },
        {
          id: "akc-beagle-breed-profile",
          role: "cited",
          locator: "Vocal baying/howling pack hound."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator: "Small house with small/medium secure garden recommended."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Securely supervised outdoor space needed to prevent nose-led roaming."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator: "British origin; short, dense, weatherproof coat."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Historically developed to work in packs; thrives on companionship."
        },
        {
          id: "akc-beagle-breed-profile",
          role: "verified",
          locator: "Pack hound that enjoys steady company."
        }
      ],
      verifiedOn: "2026-12-16",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Portion-controlled balanced meals, slow-feeder bowls, and preventing scavenging."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "2025 VetCompass study of 19,906 Beagles: obesity is #1 diagnosed disorder (24.27%), median adult weight 18.19 kg."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Grounded in PetMD nutrition guidance and 2025 UK VetCompass epidemiology."
    },

    "nutrition.feedingFrequency": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Measured adult meals daily (no free-feeding) and more frequent puppy meals."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Grounded in PetMD feeding schedule guidance."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "Companion Anim Health Genet 2025 (PMC11827713, PMID 42135833): 19,906 UK Beagles (3,729 sampled records; 322 deaths) — obesity 24.27%, periodontal disease 17.78% (dental 21.48%), overgrown nails 11.61%, otitis externa 11.18%, anal sac impaction 10.59%; median age at death 11.28 yr; top mortality neoplasia 19.26%."
        },
        {
          id: "pmc-flegel-2024-beagle-nhlrc1-lafora",
          role: "verified",
          locator:
            "Genes 2024 (PMC10815021, PMID 38275603): 166 Beagles genotyped for NHLRC1 (EPM2B) 12-nt repeat expansion causing late-onset (6–13 yr) myoclonic Lafora disease."
        },
        {
          id: "pubmed-forman-2012-beagle-sptbn2-nccd",
          role: "verified",
          locator:
            "BMC Genet 2012 (PMID 22781464): SPTBN2 8-bp deletion causing autosomal-recessive Neonatal Cerebellar Cortical Degeneration (NCCD) in Beagles."
        },
        {
          id: "pmc-bader-2010-beagle-adamtsl2-mls",
          role: "verified",
          locator:
            "PLoS One 2010 (PMC2941456, PMID 20862248): ADAMTSL2 c.660C>T (p.R221C) founder mutation causing Musladin-Lueke Syndrome (MLS) in Beagles."
        },
        {
          id: "pmc-fyfe-2014-beagle-cubn-igs",
          role: "verified",
          locator:
            "JVIM 2014 (PMC3959579, PMID 24433284): CUBN c.786delC mutation causing juvenile Imerslund-Gräsbeck Syndrome (IGS-2) vitamin B12 malabsorption in Beagles."
        },
        {
          id: "pmc-clark-2022-canine-f7-bleeding",
          role: "verified",
          locator:
            "Peer-reviewed Factor VII deficiency (F7) canine bleeding study."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Good Practice: Lafora's DNA, NCCD DNA; Best Practice: FVIID DNA, IGS-2 DNA, MLS DNA; Breed Watch Category 1."
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator:
            "Beagle National Breed Club recommended tests: Hip, Cardiac, Ophthalmologist, Thyroid, MLS DNA."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Ear infections, obesity, limber tail syndrome, allergies, cherry eye, epilepsy, hypothyroidism, IVDD, hip dysplasia, patellar luxation."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator:
            "Thyroid disorders, IVDD, epilepsy, aseptic meningitis (SRMA), hip dysplasia."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Synthesizes O'Neill et al. (2025) VetCompass, Flegel et al. (2024) Lafora, Forman et al. (2012) NCCD, Bader et al. (2010) MLS, Fyfe et al. (2014) IGS, Clark et al. (2022) F7, RKC Good/Best Practice, AKC Hound Group, SKK, and PetMD (2026)."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "Obesity 24.27%, periodontal disease 17.78%, overgrown nails 11.61%, otitis externa 11.18%, anal sac impaction 10.59%, neoplasia 19.26% of deaths."
        },
        {
          id: "pmc-flegel-2024-beagle-nhlrc1-lafora",
          role: "verified",
          locator: "NHLRC1 Lafora disease."
        },
        {
          id: "pubmed-forman-2012-beagle-sptbn2-nccd",
          role: "verified",
          locator: "SPTBN2 NCCD."
        },
        {
          id: "pmc-bader-2010-beagle-adamtsl2-mls",
          role: "verified",
          locator: "ADAMTSL2 MLS."
        },
        {
          id: "pmc-fyfe-2014-beagle-cubn-igs",
          role: "verified",
          locator: "CUBN IGS-2."
        },
        {
          id: "pmc-clark-2022-canine-f7-bleeding",
          role: "verified",
          locator: "F7 Factor VII deficiency."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Hypothyroidism, epilepsy, cherry eye, allergies, IVDD, hip dysplasia, patellar luxation, limber tail syndrome."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator: "Aseptic meningitis (SRMA)."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Separates primary-care clinical prevalence (2025 VetCompass), five DNA-testable genetic disorders, and other reported endocrine/neurological/ocular/orthopaedic conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "cited",
          locator: "Lafora, NCCD, FVIID, IGS-2, and MLS DNA clearances."
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "cited",
          locator:
            "Hip, Cardiac, Ophthalmologist, Thyroid, and MLS DNA clearances."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "cited",
          locator:
            "Weight control and dental hygiene emphasized as top owner priorities."
        },
        {
          id: "petmd-beagle-2026",
          role: "cited",
          locator:
            "Measured meals, slow-feeders, locked bins, weekly ear cleaning."
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Beagles."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator:
            "Good Practice: Lafora's DNA, NCCD DNA; Best Practice: FVIID DNA, IGS-2 DNA, MLS DNA."
        },
        {
          id: "akc-hound-group-health-testing-requirements",
          role: "verified",
          locator:
            "Recommended Health Tests: Hip Evaluation, Cardiac Exam, Ophthalmologist Evaluation, Thyroid Evaluation, Musladin-Lueke Syndrome (MLS) - DNA Test."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Summarizes RKC Good/Best Practice and AKC Hound Group pre-breeding screening frameworks."
    },

    "health.dentalCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "Periodontal disease 17.78% (dental disorders 21.48%); authors emphasize dental hygiene as a top Beagle priority."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Directly grounded in 2025 UK VetCompass Beagle clinical epidemiology."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Regular cleaning with vet-recommended cleanser to help prevent ear infections."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "Otitis externa 11.18% (ear disorders 13.62%) among top 4 Beagle diagnoses."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Grounded in PetMD (2026) and 2025 UK VetCompass data."
    },

    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Notes allergies, thyroid-related coat changes, and simple weekly coat care."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "Overgrown nails (11.61%) and anal sac impaction (10.59%) among top 5 Beagle diagnoses."
        }
      ],
      verifiedOn: "2026-12-16",
      note: "Grounded in PetMD (2026) and 2025 UK VetCompass data."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-beagle-breed-profile",
          role: "cited",
          locator:
            "Small house, small/medium garden, weekly grooming, sociable family hound."
        },
        {
          id: "petmd-beagle-2026",
          role: "cited",
          locator:
            "Friendly family companion needing daily exercise, supervision, and weight control."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing family friendliness and simple coat care against loud baying, low alone-time tolerance, scent roaming, and weight gain risk."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "White tip of stern (tail) and Tudor pocket Beagles under Henry VIII & Elizabeth I."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "2025 study of 19,906 Beagles finding 24.27% obesity and no extreme anatomical conformation."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator: "Smallest British pack hound heritage."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "Verified morphological, historical, working, and epidemiological facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-beagle-official-standard",
          role: "verified",
          locator:
            "British origin, height (33–40 cm), white tail tip, merry temperament."
        },
        {
          id: "skk-beagle-profile",
          role: "verified",
          locator: "Weight (10–15 kg), twice-yearly shedding, child/dog sociability."
        },
        {
          id: "petmd-beagle-2026",
          role: "verified",
          locator:
            "Lifespan (10–15 yr), ear cleaning, weight control, nose-led roaming."
        },
        {
          id: "pmc-oneill-2025-uk-beagle-vetcompass",
          role: "verified",
          locator:
            "24.27% obesity, 17.78% periodontal disease, 11.61% overgrown nails, 11.18% otitis externa, 10.59% anal sac impaction, 11.28 yr median age at death."
        },
        {
          id: "rkc-beagle-breed-profile",
          role: "verified",
          locator: "Lafora, NCCD, FVIID, IGS-2, and MLS DNA tests."
        }
      ],
      verifiedOn: "2026-12-16",
      note:
        "FAQ answers synthesize FCI Standard No. 161 (2026), RKC, AKC, SKK, PetMD (2026), and peer-reviewed VetCompass & genetics studies."
    }
  },

  updatedOn: "2026-12-16"
};
