import type { Breed } from "../schema/breed.types";

export const majorca_shepherd_dog: Breed = {
  slug: "majorca-shepherd-dog",
  name: "Majorca Shepherd Dog",
  scientificName: "Canis lupus familiaris",
  alternateNames: [
    "Ca de Bestiar",
    "Perro de Pastor Mallorquín",
    "Ca de Pastor Mallorquí",
    "Chien de Berger de Majorque",
    "Mallorca-Schäferhund",
    "Majorcan Shepherd",
    "Mallorca Sheepdog",
  ],
  group: "Sheepdogs and Cattledogs / Sheepdogs",
  origin: {
    country: "Spain",
    region: "Mallorca, Balearic Islands",
  },
  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Majorcanshepherdshort.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Majorcanshepherdshort.jpg",
      title: "File:Majorcanshepherdshort.jpg",
      description: "Adult male short-haired Majorca Shepherd Dog showing its jet-black close-lying coat, athletic frame, folded triangular ears, and honey-toned eyes.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2022-04-23",
      uploadedOn: "2022-04-23",
      width: 3099,
      height: 2687,
      licenseId: "cc-by-sa-4.0",
      attribution: "Canarian, CC BY-SA 4.0, via Wikimedia Commons",
      restrictions: null,
      metadataCheckedOn: "2026-12-16",
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Ca_de_bestiar.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Ca_de_bestiar.jpg",
      title: "File:Ca de bestiar.jpg",
      description: "Adult Majorca Shepherd Dog standing alertly, showing its solid black coat, muscular neck, straight legs, and watchful guardian gaze.",
      creator: "Kriegerkalle",
      uploader: "Kriegerkalle",
      capturedOn: "2009-08-07",
      uploadedOn: "2009-08-23",
      width: 1920,
      height: 2560,
      licenseId: "public-domain",
      attribution: "Kriegerkalle, Public Domain, via Wikimedia Commons",
      restrictions: null,
      metadataCheckedOn: "2026-12-16",
    },
  ],
  overview: {
    summary:
      "An endangered, jet-black pastoral and estate-guarding breed from the Spanish island of Mallorca, known for its galloping agility, honey-toned eyes, intense one-owner loyalty, and strong territorial instincts.",
    description:
      "The Majorca Shepherd Dog (locally known as Ca de Bestiar) is a large, rustic, agile black herding and guarding breed developed on the Balearic island of Mallorca. Males stand 66 to 73 cm at the withers (permissible weight 30 to 50 kg) and females stand 62 to 68 cm (permissible weight 25 to 45 kg), with typical adults weighing around 40 kg. Built for speed and endurance without heavy mastiff bulk, it has a level back, muscular loin, deep elbow-level chest, strong vertical legs on hard-padded semi-hare feet, and an undocked hock-length tail slightly flattened underneath that curves upward like a sickle in motion. Its slightly triangular, non-molossoid head features small, high-set folded triangular ears, a black nose and palate, tight black lips, a strong scissor bite, and its signature almond-shaped eyes shaded strictly between rosemary honey and carob honey. Appearing in a predominant short-haired variety (1.5 to 3 cm on the loin) and a rarer long-haired variety (Ca cabrer, over 7 cm with a plumed tail), it is strictly black with only minimal white permitted on the chest or a few hind toes. Deeply sensitive, very shy in youth, intensely loyal to one owner, and strongly protective, it requires an experienced rural handler.",
    history:
      "Native to the island of Mallorca in Spain's Balearic Islands, the Ca de Bestiar (Catalan for livestock dog) is traditionally linked to medieval Iberian working dogs brought during King James I of Aragon's thirteenth-century conquest of Mallorca, alongside later mastiff influences noted in nineteenth-century island accounts by Archduke Lluís Salvador of Austria. For generations, Mallorcan shepherds and rural estates relied on these hardy black dogs to herd sheep, goats, cattle, pigs, and poultry while fiercely guarding isolated properties. After foreign breeds diluted island numbers in the mid-twentieth century, organized preservation began in the 1970s, leading to a formal written breed description in 1980, international recognition in 1982, and Spanish legal protection under Royal Decree 558/2001. It remains an endangered heritage breed actively stewarded through Balearic conservation programmes.",
    originalPurpose:
      "All-purpose Mallorcan livestock herding (sheep, goats, cattle, pigs, and poultry) and fearless defense of isolated rural estates and mountain flocks.",
    currentRoles: [
      "Working livestock herder and rural property guardian in Mallorca and mainland Spain",
      "Devoted, protective one-owner companion for experienced countryside households",
      "Endangered Balearic heritage breed maintained under conservation breeding programmes",
    ],
  },
  physical: {
    sizeCategory: "Large",
    height: {
      unit: "cm",
      male: {
        min: 66,
        max: 73,
      },
      female: {
        min: 62,
        max: 68,
      },
    },
    weight: {
      unit: "kg",
      male: {
        min: 30,
        max: 50,
      },
      female: {
        min: 25,
        max: 45,
      },
    },
    lifespanYears: {
      min: 11,
      max: 13,
    },
    coatType: "Two black varieties over elastic, wrinkle-free light-grey skin: the common Short-Haired variety (flat, close-lying hair 1.5 to 3 cm on the loin with scant fine undercoat) and the rarer Long-Haired Ca cabrer variety (slightly wavy hair over 7 cm with thin undercoat, leg feathering, and a plumed tail)",
    coatLength: "Short",
    coatColors: [
      "Jet black",
      "Black",
      "Black with small permitted white chest patch or minimal hind-toe white",
    ],
    sheddingLevel: "Moderate",
    droolingLevel: "Low",
    distinctiveFeatures: [
      "Large, agile, subconvex jet-black island shepherd (males 66 to 73 cm, females 62 to 68 cm; typical weight around 40 kg)",
      "Slightly almond eyes shaded strictly between rosemary honey and carob honey with tight black eyelids",
      "Slightly triangular, non-molossoid head with black nose, black palate, tight black lips, and small high-set folded triangular ears",
      "Undocked hock-length tail slightly flattened underneath that rises sickle-like in motion",
      "Two strictly black coat varieties: predominant short-haired (1.5 to 3 cm) and rarer long-haired Ca cabrer (over 7 cm)",
      "Preferred working gait is a rapid, leaping gallop rather than a slow trot",
    ],
  },
  temperament: {
    traits: [
      "Loyal",
      "Protective",
      "Courageous",
      "Intelligent",
      "Sensitive",
      "Reserved with strangers",
      "Territorial",
      "One-owner devoted",
    ],
    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 1,
      protectiveness: 5,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 4,
    },
  },
  care: {
    exercise: {
      level: "High",
      minutesPerDay: {
        min: 60,
        max: 90,
      },
      activities: [
        "Daily brisk countryside walks and trail hikes",
        "Structured territory patrolling and galloping inside tall, securely fenced rural grounds",
        "Herding, tracking, obedience, and scent-work exercises",
        "Calm, leashed public outings to reinforce steady manners around unfamiliar dogs and people",
      ],
    },
    grooming: {
      level: "Low",
      brushing: "Brush short-haired dogs once a week with a rubber grooming glove or bristle brush (more during seasonal sheds); brush long-haired Ca cabrer dogs 2 to 3 times a week with a pin brush and comb to prevent tangles in the leg feathering and plumed tail.",
      bathing: "Bathe only rarely when genuinely dirty using a gentle dog shampoo to preserve natural coat oils and sheen.",
      notes: [
        "Inspect the small folded triangular ears weekly for wax, redness, or Mediterranean grass awns.",
        "Trim strong black nails routinely and check paw pads after rocky terrain.",
      ],
    },
    training: {
      difficulty: "Moderate to Challenging",
      tips: [
        "Socialize gently and steadily throughout puppyhood and adolescence so natural youthful shyness matures into calm guardian confidence.",
        "Use firm, fair, respectful positive training—harsh scolding or physical coercion quickly damages trust in this deeply sensitive breed.",
        "Establish reliable recall, calm neutrality when passing unfamiliar dogs, and a clear settle cue for vetted visitors.",
        "Provide a structured daily job or routine to keep strong protective instincts balanced and predictable.",
      ],
      socialization:
        "Patient, calm, non-overwhelming early exposure to neutral strangers, everyday environments, and controlled dog encounters is essential to temper extreme youthful reserve.",
    },
    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,
      climates: [
        "Mediterranean",
        "Warm dry",
        "Temperate countryside",
      ],
      aloneTimeTolerance: "Moderate",
    },
  },
  nutrition: {
    dietType: "Complete, balanced large-breed active or working dog food matched to life stage and workload",
    feedingFrequency: {
      puppy: "3 to 4 evenly spaced measured meals per day on a controlled-growth large-breed puppy formula",
      adult: "2 measured meals per day (morning and evening) with calm rest before and after eating",
      senior: "2 portion-controlled meals per day calibrated for slower senior metabolism",
    },
    guidelines:
      "Keep adults lean and muscular around 40 kg (within 30 to 50 kg for males and 25 to 45 kg for females), avoiding both underweight gauntness and excess weight. Split daily food into two meals with calm rest around mealtimes as a deep-chested bloat (GDV) precaution, and provide cool fresh water at all times—especially in hot summer weather.",
    considerations: [
      "Controlled-calcium large-breed puppy nutrition supports steady hip and elbow skeletal development.",
      "Avoid vigorous galloping immediately before or after meals.",
      "Transition gradually between diet formulas over 5 to 7 days.",
    ],
    note: "Exact daily portions depend on lean body weight (25 to 50 kg), neuter status, and daily workload; confirm calorie targets with a veterinarian.",
  },
  health: {
    overview:
      "The Majorca Shepherd Dog is a hardy, rustic Balearic working breed with a typical lifespan of 11 to 13 years, though published clinical disease statistics are limited because its population remains small and endangered. Conservation genetics studies offer encouraging news: a 2020 pedigree study traced the endangered reference population to 53 founders with low historical inbreeding (0.27%), and a 2024 molecular study across six endangered Balearic dog breeds found that the Ca de Bestiar retained the highest genetic diversity of all six (6.17 mean alleles, observed heterozygosity 0.754, expected heterozygosity 0.761), while still noting marker deviations that make proactive mating management essential. As a large, active, deep-chested shepherd, precautionary priorities include hip and elbow dysplasia screening, bloat (GDV) mealtime precautions, folded-ear hygiene, shade in summer heat, and year-round Mediterranean vector-borne parasite protection (such as sandfly/leishmaniasis and heartworm prevention) in endemic areas.",
    commonConditions: [
      "Limited breed-specific clinical prevalence data due to small endangered population size",
      "Hip dysplasia and elbow dysplasia (precautionary large-shepherd orthopaedic risks)",
      "Gastric dilatation-volvulus (GDV / bloat) (precautionary deep-chested large-breed risk)",
      "Mediterranean vector-borne infections such as leishmaniasis, ehrlichiosis, and heartworm in southern European environments, plus occasional folded-ear irritation and summer heat stress",
    ],
    preventiveCare: [
      "Select breeders who prioritize genetic diversity, stable non-fearful temperament, and precautionary hip and elbow evaluations.",
      "Feed two measured meals daily with calm rest before and after eating, and maintain a lean working weight around 40 kg.",
      "Maintain core vaccinations and year-round parasite protection—including sandfly/leishmaniasis and tick prevention in Mediterranean climates.",
      "Inspect folded ears weekly, provide shade and cool water in hot sun, and schedule annual veterinary wellness examinations.",
    ],
    recommendedScreenings: [
      "Radiographic hip dysplasia and elbow dysplasia evaluations prior to breeding",
      "Pedigree inbreeding and molecular genetic-diversity evaluation prior to mating to protect the endangered Balearic gene pool",
      "Routine veterinary wellness, eye, cardiac, and behavioural soundness checks",
    ],
    dentalCare:
      "Brush teeth several times per week with veterinary toothpaste and pair with regular veterinary dental checks to protect the strong scissor bite.",
    earCare:
      "Inspect the small folded triangular ears weekly for wax, redness, burrs, or odour after outdoor outings, cleaning gently with a veterinarian-approved cleanser as needed.",
    skinCare:
      "Brush weekly for short coats (2 to 3 times weekly for long-haired Ca cabrer coats), check elastic light-grey skin for ticks or scrapes after patrols, bathe rarely, and provide shade to protect the heat-absorbing black coat.",
  },
  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,
    idealFor: [
      "Experienced, calm countryside or estate owners seeking a deeply devoted one-owner black livestock or property guardian",
      "Farmers, ranchers, and active rural handlers with tall, securely fenced acreage able to provide 60 to 90 minutes of daily engagement and patient socialization",
      "Dedicated stewards interested in conserving an endangered Balearic heritage breed",
    ],
    notIdealFor: [
      "First-time dog owners, harsh trainers, or apartment dwellers without secure outdoor territory",
      "Homes with frequent unannounced visitors or crowded multi-dog households (especially same-sex territorial males)",
      "Families with young toddlers or sedentary owners unable to commit to careful early socialization",
    ],
  },
  funFacts: [
    "A Majorca Shepherd Dog's almond-shaped eyes must fall strictly between the golden hues of rosemary honey and carob honey—two signature botanical flavours of its native island of Mallorca.",
    "Alongside the common 1.5-to-3-cm short-haired variety, the breed has a rarer long-haired variety called Ca cabrer (goat dog) with slightly wavy hair over 7 cm long and a plumed tail.",
    "Its preferred working gait is a fast, leaping gallop rather than a trot, and the underside of its undocked tail is slightly flattened near the base.",
    "Despite being an endangered island breed traced to 53 founders in a 2020 pedigree study, a 2024 molecular study across six endangered Balearic breeds found that the Ca de Bestiar retains the highest genetic diversity of the entire archipelago (observed heterozygosity 0.754).",
    "While tiny white markings on the chest or a few hind toes are tolerated, even a single white toe on a front foot is disqualifying—yet white hairs from old working scars or natural age-related greying are exempted.",
  ],
  faq: [
    {
      question: "How big is a Majorca Shepherd Dog?",
      answer:
        "Adult males stand 66 to 73 cm at the withers (permissible weight 30 to 50 kg) and adult females stand 62 to 68 cm (permissible weight 25 to 45 kg), with typical adults weighing around 40 kg.",
    },
    {
      question: "How long do Majorca Shepherd Dogs live?",
      answer:
        "This hardy, rustic working shepherd typically lives 11 to 13 years with lean nutrition, daily countryside activity, and preventive veterinary care.",
    },
    {
      question: "Are there two coat varieties of Majorca Shepherd Dog?",
      answer:
        "Yes. Both are strictly black with at most tiny permitted white chest or hind-toe markings: the predominant Short-Haired variety has flat hair 1.5 to 3 cm long on the loin, while the rarer Long-Haired variety (Ca cabrer) has slightly wavy hair over 7 cm long with feathered legs and a plumed tail.",
    },
    {
      question: "Is a Majorca Shepherd Dog good for first-time owners or apartments?",
      answer:
        "No. Very shy in youth, deeply sensitive, intensely bonded to one primary owner, wary of strangers, and strongly territorial (especially males around unfamiliar dogs), it needs an experienced, calm countryside owner with tall, securely fenced grounds.",
    },
    {
      question: "How is the Majorca Shepherd Dog different from the Majorca Mastiff (Ca de Bou)?",
      answer:
        "Both are endangered native breeds of Mallorca, but the Ca de Bestiar is a taller, sleeker, jet-black galloping sheepdog and estate guardian (62 to 73 cm) with a non-molossoid head, whereas the Ca de Bou is a shorter, heavier-boned, broad-headed mastiff in brindle, fawn, or black.",
    },
    {
      question: "What are the main health concerns for a Majorca Shepherd Dog?",
      answer:
        "Published clinical disease statistics are limited due to its small endangered population, though a 2024 Balearic study confirmed strong molecular diversity (observed heterozygosity 0.754). Key priorities are precautionary hip and elbow dysplasia screening, bloat (GDV) mealtime precautions, Mediterranean vector-borne parasite protection, and careful genetic-diversity stewardship.",
    },
  ],
  references: [
    "fci-majorca-shepherd-dog-official-standard",
    "rsce-ca-de-bestiar-english-standard",
    "fci-majorca-shepherd-dog-nomenclature",
    "scc-chien-de-berger-de-majorque-profile",
    "royal-canin-ca-de-bestiar",
    "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
    "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-majorcanshepherdshort-canarian",
    "wikimedia-ca-de-bestiar-kriegerkalle",
  ],
  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy: Canis lupus familiaris",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-nomenclature",
          role: "verified",
          locator: "Multilingual nomenclature: CA DE BESTIAR, MAJORCA SHEPHERD DOG, CHIEN DE BERGER DE MAJORQUE, MALLORCA-SCHÄFERHUND",
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names (Perro de Pastor Mallorquín, Ca de Bestiar, Majorcan Shepherd, Mallorca Sheepdog)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "CLASIFICACIÓN FCI: Grupo 1 Perros de pastor y perros boyeros; Sección 1 Perros de pastor",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Herding)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "ORIGEN: España (Islas Baleares)",
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "Autochthonous breed of Mallorca, Balearic Islands, Spain",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin (Majorca, Balearic Islands, Spain)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "General appearance, proportions, eyes, coat varieties, height, weight, and temperament",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "English FCI Standard No. 321",
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "Mallorcan history, 1970s recovery, 2001 Royal Decree 558/2001, endangered status",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Subconvex frame, head, honey eyes, folded triangular ears, tail, gallop gait, short/long black coats, height, and weight",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "Corroborates anatomical proportions, coat rules, and disqualifications",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Altura a la cruz: 66-73 cm males, 62-68 cm females",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "Height at withers: 66-73 cm males, 62-68 cm females",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric (65-73 cm male, 60-68 cm female)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "Kept exact official FCI/RSCE centimetres (66-73 cm males, 62-68 cm females); The Dog API lists slightly lower minimum bounds.",
    },
    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Weight around 40 kg; eliminating limits 30-50 kg males, 25-45 kg females",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "Weight around 40 kg; eliminating limits 30-50 kg males, 25-45 kg females",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric (35-40 kg male, 30-35 kg female)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "Kept official FCI/RSCE permissible kilogram limits (30-50 kg males, 25-45 kg females; typical ~40 kg); The Dog API gives narrower weight ranges.",
    },
    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Avg life expectancy: 11-13 years",
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span (11-13 years)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Strictly black only; limited white tolerated solely on chest, thin neck tie, or minimal hind toes",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "Black coat and permitted minimal white markings",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "The Dog API lists 17 species-wide colours including non-black coats that are strictly disqualifying under FCI Standard No. 321.",
    },
    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Short flat coat with scant undercoat; long-haired variety with seasonal winter growth",
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "cited",
          locator: "Requires minimal grooming",
        },
      ],
      verifiedOn: null,
      note: "Estimated moderate seasonal shedding across short and long coat varieties.",
    },
    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Tight close-fitting black lips; slobbering dogs listed as a serious fault",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "One-owner dog, accepts strangers with difficulty, intelligent, sensitive, shy in youth, loyal, brave, quarrelsome",
        },
        {
          id: "rsce-ca-de-bestiar-english-standard",
          role: "verified",
          locator: "Temperament and behaviour",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "One-owner loyalty, stranger distrust, protective and quarrelsome nature",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Galloping pastoral guardian, shy in youth, short or long black coat",
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "cited",
          locator: "Minimal grooming needs and strong watchdog",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "care.exercise.level": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Herding, guard, and defense breed with rapid leaping gallop as preferred gait",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Large agile galloping working shepherd",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Large 62-73 cm territorial guardian distrustful of strangers",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "Rural estate and livestock guarding heritage in Mallorca",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Mallorca (Balearic Islands) Mediterranean origin and scant undercoat",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Independent guardian yet deeply bonded to one owner",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Large ~40 kg athletic build",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large-breed split meal schedule for bloat precaution.",
    },
    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "PMC7602865: 53 founders, low historical inbreeding F = 0.27%",
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator: "PMID 38473952: Highest molecular diversity among 6 Balearic breeds (Ho = 0.754, He = 0.761)",
        },
        {
          id: "scc-chien-de-berger-de-majorque-profile",
          role: "verified",
          locator: "Rare even in Spain, limiting broad clinical datasets",
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Lifespan 11-13 years",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-chien-de-berger-de-majorque-profile",
          role: "cited",
          locator: "Small population limits formal disease prevalence data",
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Large deep-chested black shepherd with folded ears",
        },
      ],
      verifiedOn: null,
      note: "Reflects limited breed-specific clinical statistics alongside precautionary large-breed and Mediterranean care considerations.",
    },
    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "cited",
          locator: "Proactive genetic-diversity breeding management",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "cited",
          locator: "Genetic-diversity conservation management",
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Functional and clinical health for breeding",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Strong white scissor bite",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Small high-set folded triangular ears",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    "health.skinCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Minimal grooming needs",
        },
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "Elastic light-grey skin under short or long black coat",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "cited",
          locator: "One-owner loyalty, juvenile shyness, stranger wariness, and territoriality",
        },
      ],
      verifiedOn: null,
      note: null,
    },
    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Rosemary-to-carob honey eyes, Ca cabrer long coat, leaping gallop, flattened underside of tail, white forefoot toe DQ",
        },
        {
          id: "pmc-alanzor-puente-2020-ca-de-bestiar-pedigree",
          role: "verified",
          locator: "53 founders in endangered reference population",
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator: "Highest molecular genetic diversity among 6 Balearic breeds (Ho = 0.754)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-majorca-shepherd-dog-official-standard",
          role: "verified",
          locator: "Height 66-73 / 62-68 cm, weight limits 30-50 / 25-45 kg, short and long Ca cabrer coats, temperament",
        },
        {
          id: "royal-canin-ca-de-bestiar",
          role: "verified",
          locator: "Lifespan 11-13 years",
        },
        {
          id: "pubmed-alanzor-puente-2024-balearic-genetic-diversity",
          role: "verified",
          locator: "Molecular diversity Ho = 0.754 and Balearic breed context",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
  },
  updatedOn: "2026-12-16",
};
