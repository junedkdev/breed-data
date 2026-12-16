import type { Breed } from "../schema/breed.types";

export const pointer: Breed = {
  slug: "pointer",
  name: "Pointer",
  scientificName: "Canis lupus familiaris",
  alternateNames: [
    "English Pointer",
    "Pointer Anglais",
    "Englischer Pointer",
    "Pointer Inglés",
  ],
  group: "Pointing Dogs (British and Irish Pointers and Setters); Gundog; Sporting",
  origin: {
    country: "Great Britain",
    region: "England",
  },
  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English_Pointer_Dog_-1.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:English_Pointer_Dog_-1.jpg",
      title: "English Pointer Dog -1",
      description: "Full-body side profile of a liver-and-white Pointer standing outdoors.",
      creator: "claralieu",
      uploader: "Ser Amantio di Nicolao",
      capturedOn: "2022-04-02",
      uploadedOn: "2022-11-14",
      width: 4489,
      height: 2244,
      licenseId: "cc-by-2.0",
      attribution: "claralieu, CC BY 2.0, via Wikimedia Commons",
      restrictions: null,
      metadataCheckedOn: "2026-12-16",
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English_Pointer_Dog_-8.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:English_Pointer_Dog_-8.jpg",
      title: "English Pointer Dog -8",
      description: "Close-up outdoor portrait of a liver-and-white Pointer showing the distinctive slightly concave muzzle and bright expression.",
      creator: "claralieu",
      uploader: "Ser Amantio di Nicolao",
      capturedOn: "2022-04-02",
      uploadedOn: "2022-11-14",
      width: 5131,
      height: 3324,
      licenseId: "cc-by-2.0",
      attribution: "claralieu, CC BY 2.0, via Wikimedia Commons",
      restrictions: null,
      metadataCheckedOn: "2026-12-16",
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/English-pointer-164115.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:English-pointer-164115.jpg",
      title: "English-pointer-164115",
      description: "White-and-lemon Pointer resting outdoors with its fine, short glossy coat visible.",
      creator: "No-longer-here (Pixabay)",
      uploader: "Atsme",
      capturedOn: null,
      uploadedOn: "2020-11-25",
      width: 1920,
      height: 1056,
      licenseId: "cc0-1.0",
      attribution: "No-longer-here (Pixabay), CC0 1.0, via Wikimedia Commons",
      restrictions: null,
      metadataCheckedOn: "2026-12-16",
    },
  ],
  overview: {
    summary:
      "A sleek, symmetrical British bird dog shaped for sustained speed, scenting power, and motionless game-pointing, balancing intense outdoor stamina with an amiable, affectionate temperament indoors.",
    description:
      "The Pointer is a clean-lined, athletic hunting dog built on smooth, flowing curves rather than heavy bulk. Its sculpted head features a pronounced stop and a slightly concave muzzle profile in British lines (with parallel head planes also seen in North American lines), paired with high-set, thin drop ears and a bright, gentle expression. A deep chest, muscular loin, cushioned oval feet, and a tapering level tail support an effortless, ground-covering stride across open terrain. Wearing a short, tight-fitting, glossy coat, the breed combines tireless drive in the open field with an easygoing, people-oriented nature at home.",
    history:
      "Short-haired pointing dogs appeared in England by the mid-17th century, initially working alongside sighthounds to locate hares before shifting to upland bird hunting as wing-shooting replaced netting in the early 1700s. British sportsmen blended continental short-haired bird dogs from Spain, France, and Italy with local setting spaniels and swift hound lines to build speed, endurance, and a staunch, upright point. Late-19th- and early-20th-century breeder William Arkwright played a major role in shaping the modern type. The Pointer was among the earliest sporting breeds formally documented in North America in the late 1870s and 1880s, and remains a dedicated upland bird-finding specialist.",
    originalPurpose:
      "Locating upland game birds (and earlier, hares) by airborne scent across open country and freezing into a steady point to mark quarry for hunters.",
    currentRoles: [
      "Upland bird hunting and game-pointing companion",
      "Endurance running, hiking, and outdoor sporting partner",
      "Canine scent work, tracking, and agility participant",
      "Affectionate family companion for highly active households",
    ],
  },
  physical: {
    sizeCategory: "Large",
    height: {
      unit: "cm",
      male: {
        min: 63,
        max: 69,
      },
      female: {
        min: 61,
        max: 66,
      },
    },
    weight: {
      unit: "lb",
      male: {
        min: 55,
        max: 75,
      },
      female: {
        min: 44,
        max: 65,
      },
    },
    lifespanYears: {
      min: 12,
      max: 15,
    },
    coatType: "Fine, short, hard, evenly distributed, smooth, and glossy",
    coatLength: "Short",
    coatColors: [
      "Lemon and white",
      "Orange and white",
      "Liver and white",
      "Black and white",
      "Solid lemon",
      "Solid orange",
      "Solid liver",
      "Solid black",
      "Tricolour",
    ],
    sheddingLevel: "Moderate",
    droolingLevel: "Low",
    distinctiveFeatures: [
      "Slightly concave dish-faced muzzle profile with a well-defined stop",
      "High-set, thin, close-lying ears with slightly pointed tips",
      "Deep, well-ribbed chest paired with a trim, muscular waist and sweeping outline",
      "Medium-length tapering tail carried level with the back and lashing in motion",
      "Oval, well-arched, thickly cushioned feet built for rough ground",
      "Smooth, ground-covering stride with strong rear drive",
    ],
  },
  temperament: {
    traits: [
      "Friendly",
      "Even-tempered",
      "Energetic",
      "Loyal",
      "Affectionate",
      "Intelligent",
      "Eager to please",
      "Adaptable",
    ],
    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 5,
    },
  },
  care: {
    exercise: {
      level: "Very high",
      minutesPerDay: {
        min: 120,
        max: 180,
      },
      activities: [
        "Brisk off-leash running in securely fenced areas",
        "Long-distance trail running, hiking, or canicross",
        "Upland bird-finding and structured scent-work games",
        "Agility, fetch, and mental enrichment drills",
      ],
    },
    grooming: {
      level: "Low",
      brushing: "Once a week with a rubber grooming mitt or soft bristle brush",
      bathing: "Every few months or whenever the dog gets muddy or rolls in field debris",
      notes: [
        "Wipe the sleek coat with a damp cloth or chamois between baths to remove dust and loose hair.",
        "Trim nails regularly so the oval feet stay compact and well-arched.",
        "Check paw pads, ears, and skin after runs through tall grass or brush for burrs, thorns, and ticks.",
      ],
    },
    training: {
      difficulty: "Moderate",
      tips: [
        "Use upbeat, reward-based sessions with food or play to keep this sensitive sporting dog motivated.",
        "Begin recall and impulse-control training early, because strong airborne scenting instincts can pull the dog far ahead outdoors.",
        "Keep drills short, varied, and engaging rather than repetitive, and channel natural pointing instincts into structured scent games.",
        "Avoid harsh corrections, which can dampen willingness and trust.",
      ],
      socialization:
        "Introduce puppies early to varied people, friendly dogs, everyday sounds, and busy outdoor settings so their naturally outgoing, steady temperament develops smoothly.",
    },
    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,
      climates: ["Temperate", "Warm"],
      aloneTimeTolerance:
        "Low to moderate; bonds closely with household members and can grow restless or vocal if left alone for long stretches without thorough prior exercise.",
    },
  },
  nutrition: {
    dietType: "Complete, balanced dry or wet diet formulated for large, active sporting dogs",
    feedingFrequency: {
      puppy: "3 to 4 measured meals per day",
      adult: "2 measured meals per day",
      senior: "2 measured meals per day, adjusted for lower calorie needs",
    },
    guidelines:
      "Active adult Pointers often need higher-protein, higher-fat sporting formulas to sustain lean muscle during heavy work, while less active dogs require careful portion control to prevent excess weight. Splitting daily food into two measured meals and avoiding vigorous running right before or after eating helps lower the risk of stomach bloat.",
    considerations: [
      "Adjust calorie intake seasonally if hunting or running mileage changes between active and off-season months.",
      "Serve the evening meal after exercise has wound down rather than immediately before intense activity.",
      "Keep clean drinking water available, especially during warm-weather workouts.",
    ],
    note: "Work with a veterinarian to tailor daily portions and formula choice to your dog's age, lean body condition, and workload.",
  },
  health: {
    overview:
      "The Pointer is generally a sturdy, athletic sporting breed with a typical lifespan of 12 to 15 years. Hip dysplasia is the most consistently tracked structural condition, while breed-club health reviews also note epilepsy, autoimmune thyroiditis, certain cancers (including bone, liver, and mammary tumours), and contact or autoimmune skin hives. In addition, a rare inherited sensory neuropathy (acral mutilation syndrome) linked to a GDNF regulatory mutation has been documented scientifically in hunting lines of Pointers, and the breed's deep chest carries a general risk of gastric dilatation-volvulus (bloat).",
    commonConditions: [
      "Hip dysplasia (established structural concern tracked across breeding programs)",
      "Autoimmune thyroiditis / hypothyroidism (noted by breed-club health guidance)",
      "Idiopathic epilepsy (noted by breed-club health guidance)",
      "Gastric dilatation-volvulus / bloat (deep-chested breed risk)",
      "Cancers including bone, liver, and mammary tumours (noted in breed-club health reviews)",
      "Contact-allergy or autoimmune hives (noted in breed-club health reviews)",
      "Acral mutilation syndrome / inherited sensory neuropathy (rare, scientifically documented in specific hunting lines)",
    ],
    preventiveCare: [
      "Keep the dog lean and well-conditioned to protect hips, elbows, and cardiovascular health.",
      "Feed two measured meals daily and rest before and after eating to help reduce bloat risk.",
      "Inspect ears, paws, and skin after outdoor outings and maintain routine parasite prevention and vaccinations.",
      "Monitor for sudden abdominal swelling, unproductive retching, skin lumps, or changes in energy or coat quality.",
    ],
    recommendedScreenings: [
      "Hip dysplasia radiographic evaluation",
      "Elbow dysplasia radiographic evaluation",
      "Annual veterinary ophthalmologist eye examination",
      "Thyroid panel for autoimmune thyroiditis",
    ],
    dentalCare:
      "Brush teeth several times a week with dog-safe toothpaste and schedule routine veterinary dental checks to curb tartar buildup.",
    earCare:
      "Inspect and gently dry the thin, drop ears weekly—especially after swimming or bathing—to help prevent moisture buildup and ear infections.",
    skinCare:
      "Check the short coat after outdoor runs for scratches, ticks, or sudden hives, and protect thinly furred areas in very cold or wet weather with a fitted coat.",
  },
  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,
    idealFor: [
      "Experienced outdoor enthusiasts, runners, and hikers who enjoy daily vigorous activity",
      "Upland bird hunters seeking a fast, wide-ranging pointing partner",
      "Active families with a securely fenced yard who want an affectionate, playful housemate",
    ],
    notIdealFor: [
      "Sedentary households or owners looking for a low-exercise companion",
      "Apartment living without immediate access to safe, extensive daily running space",
      "Unfenced yards where a strong scent trail could lead the dog to wander",
    ],
  },
  funFacts: [
    "Many Pointer puppies begin locking into an instinctive pointing stance as young as two months old.",
    "During the mid-1600s in England, early Pointers worked alongside Greyhounds to locate hares before evolving into specialist upland bird dogs.",
    "The breed was among the very first eight breeds documented in North American sporting records in 1878.",
  ],
  faq: [
    {
      question: "How much daily exercise does a Pointer need?",
      answer:
        "Adult Pointers need more than two hours of vigorous daily activity, ideally combining brisk running, structured scent work, or open-field exercise rather than short casual leash walks alone.",
    },
    {
      question: "Are Pointers good family dogs?",
      answer:
        "Yes, in active households. They are typically friendly, gentle, and affectionate with family members and children, provided their high daily exercise needs are met and young children are supervised around exuberant play.",
    },
    {
      question: "Do Pointers shed heavily or need lots of grooming?",
      answer:
        "Their short, smooth coat is very easy to maintain, needing only a weekly brush and occasional baths, though they do shed moderately year-round.",
    },
    {
      question: "What health screenings should prospective Pointer owners ask about?",
      answer:
        "Responsible breeders commonly screen breeding stock for hip and elbow structural health, annual eye health, and thyroid function, and discuss any family history of epilepsy or inherited sensory neuropathy.",
    },
    {
      question: "Can a Pointer live in an apartment?",
      answer:
        "Apartment living is generally not recommended because of the breed's large size, high stamina, and strong need for safe, wide-ranging daily exercise.",
    },
  ],
  references: [
    "fci-english-pointer-official-standard",
    "fci-english-pointer-nomenclature",
    "rkc-pointer-breed-standard",
    "rkc-pointer-breed-profile",
    "akc-pointer-official-standard",
    "akc-pointer-breed-profile",
    "apc-pointer-health-statement-2025",
    "american-kennel-club-sporting-group-health-testing",
    "skk-pointer-profile",
    "petmd-pointer-2022",
    "pmc-french-spaniel-ams-gdnf-2016",
    "omia-french-spaniel-ams",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-english-pointer-dog-1-claralieu",
    "wikimedia-english-pointer-dog-8-claralieu",
    "wikimedia-english-pointer-164115-pixabay",
  ],
  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Taxonomy / Scientific Name (Canis lupus familiaris)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-english-pointer-nomenclature",
          role: "verified",
          locator: "Official FCI multilingual names (English Pointer, Pointer Anglais, Englischer Pointer, Pointer Inglés)",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.alt_names (English Pointer)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Classification: Group 7 Pointing Dogs, Section 2.1 British and Irish Pointers and Setters",
        },
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Group: Gundog",
        },
        {
          id: "akc-pointer-breed-profile",
          role: "cited",
          locator: "Group: Sporting",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.breed_group (Sporting)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "origin.country": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Origin: Great Britain",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Ursprungsland/hemland: Storbritannien",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin (England)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "origin.region": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "History (England, c. 1650)",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Historik (England)",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.origin (England)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "overview.summary": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "General Appearance; Behaviour / Temperament",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "General Appearance; Characteristics; Temperament",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "overview.description": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "General Appearance; Head; Body; Tail; Feet; Gait; Coat",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "General Appearance; Head and Skull; Body; Tail; Feet; Gait/Movement; Coat",
        },
        {
          id: "akc-pointer-official-standard",
          role: "verified",
          locator: "Head (dish-face or parallel planes); General Appearance",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "overview.history": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "History (c. 1650 England, hares with Greyhounds, 1878/1884)",
        },
        {
          id: "skk-pointer-profile",
          role: "verified",
          locator: "Historik (Spanish, French, Italian bird dogs, setting spaniels, William Arkwright)",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.history",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "overview.originalPurpose": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Utilization: Pointing Dog",
        },
        {
          id: "akc-pointer-breed-profile",
          role: "cited",
          locator: "History (locating hares and upland game birds)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "overview.currentRoles": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "About the Breed; Activities",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Allmänt (specialized upland bird hunter)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.sizeCategory": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "verified",
          locator: "Size: Large",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Size: Dogs 63–69 cm, Bitches 61–66 cm",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "Size: Dogs 63–69 cms (25–27 ins), Bitches 61–66 cms (24–26 ins)",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Mankhöjd: hanar 63–69 cm, tikar 61–66 cm",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric (64–71 cm males / 58–66 cm females)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "FCI Standard No. 1 and RKC official standard both specify 63–69 cm for males and 61–66 cm for females; The Dog API lists slightly wider converted ranges (64–71 cm / 58–66 cm).",
    },
    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-pointer-official-standard",
          role: "verified",
          locator: "Size: Desirable weight dogs 55 to 75 pounds, bitches 44 to 65 pounds",
        },
        {
          id: "fci-english-pointer-official-standard",
          role: "cited",
          locator: "Size (omits weight range)",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric (25–34 kg males / 20–30 kg females)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "FCI and RKC standards omit weight; AKC Official Standard specifies 55–75 lb for males and 44–65 lb for females. The Dog API reports rounded metric equivalents (25–34 kg / 20–30 kg).",
    },
    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12–15 years",
        },
        {
          id: "apc-pointer-health-statement-2025",
          role: "cited",
          locator: "Average lifespan: 12–14 years",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.life_span (12–17 years)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "AKC reports 12–15 years and the American Pointer Club notes an average of 12–14 years; The Dog API lists a wider upper bound of 12–17 years.",
    },
    "physical.coatType": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Coat: Fine, short, hard and evenly distributed, perfectly smooth and straight with decided sheen",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "Coat: Fine, short, hard and evenly distributed, smooth and glossy",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.coatLength": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Coat: Short",
        },
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Coat length: Short",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Colour: Lemon and white, orange and white, liver and white, black and white; self colours and tricolours also correct",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "Colour: Lemon/orange/liver/black and white, self colours, tricolours",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Storlek och utseende (colour summary)",
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (17 generic canine colours including merle, brindle, blue)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: "Retained only official FCI/RKC accepted colours; excluded generic species-wide colours (such as merle, brindle, blue, sable) from The Dog API.",
    },
    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "verified",
          locator: "Sheds: Yes",
        },
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Coat Care (average shedder)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.droolingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "Breed Traits (low drooling)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "physical.distinctiveFeatures": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Head; Ears; Body; Tail; Feet; Gait / Movement",
        },
        {
          id: "rkc-pointer-breed-standard",
          role: "verified",
          locator: "Head and Skull; Ears; Body; Tail; Feet; Gait / Movement",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-english-pointer-official-standard",
          role: "verified",
          locator: "Behaviour / Temperament (kind, even disposition)",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Egenskaper och mentalitet (outgoing, cheerful, eager to please, loyal, affectionate)",
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament (Intelligent, loyal, energetic, affectionate, even-tempered, adaptable)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "cited",
          locator: "Breed Traits",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Egenskaper och mentalitet",
        },
      ],
      verifiedOn: null,
      note: "1–5 scale scores synthesized from kennel-club temperament profiles.",
    },
    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "verified",
          locator: "Exercise: More than 2 hours per day",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Egenskaper och mentalitet (very active outdoors)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Exercise: More than 2 hours per day",
        },
      ],
      verifiedOn: null,
      note: "Numeric range reflects Royal Kennel Club guidance of more than 2 hours daily.",
    },
    "care.exercise.activities": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "Exercise; Activities",
        },
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Exercise and Outdoor Safety",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.grooming": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "verified",
          locator: "Grooming: Once a week",
        },
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Coat Care (weekly brushing, bathe every few months)",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Skötsel (easy-care short coat, bathe as needed)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.training": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "Training",
        },
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Training and Behavior (strong scent-following instinct)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "care.livingEnvironment": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "verified",
          locator: "Size of home: Large house",
        },
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Enclosed yard requirement due to strong scenting drive",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Diet and Nutrition (sporting formula, two meals daily, evening meal after activity)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pointer-health-statement-2025",
          role: "verified",
          locator: "Health Statement (hip dysplasia, epilepsy, thyroiditis, cancers, hives)",
        },
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "GDNF regulatory mutation in acral mutilation syndrome in pointing breeds including English Pointers",
        },
        {
          id: "omia-french-spaniel-ams",
          role: "cited",
          locator: "OMIA Acral mutilation syndrome entry",
        },
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Health (GDV / bloat, SMA)",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Hälsa (generally healthy; hip dysplasia occurs)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pointer-health-statement-2025",
          role: "verified",
          locator: "Health concerns list",
        },
        {
          id: "pmc-french-spaniel-ams-gdnf-2016",
          role: "verified",
          locator: "Acral mutilation syndrome / sensory neuropathy in hunting lines",
        },
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "GDV / bloat",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "apc-pointer-health-statement-2025",
          role: "verified",
          locator: "Recommended Health Testing (Hips, Elbows, Eyes, Thyroid)",
        },
        {
          id: "american-kennel-club-sporting-group-health-testing",
          role: "verified",
          locator: "Pointer recommended tests",
        },
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Best Practice: BVA/KC Hip Dysplasia Scheme",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Preventive Care, GDV precautions, routine checks",
        },
      ],
      verifiedOn: null,
      note: "General veterinary preventive care tailored to an active, deep-chested sporting breed.",
    },
    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Dental care guidance",
        },
      ],
      verifiedOn: null,
      note: "Routine canine dental hygiene guidance.",
    },
    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "petmd-pointer-2022",
          role: "verified",
          locator: "Ear care (routine cleaning, especially after swimming and bathing)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Skin and coat care",
        },
        {
          id: "apc-pointer-health-statement-2025",
          role: "cited",
          locator: "Contact-allergy / autoimmune hives",
        },
      ],
      verifiedOn: null,
      note: "General skin monitoring and cold-weather protection for a short-coated breed.",
    },
    suitability: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Exercise (>2 hours/day); Large house",
        },
        {
          id: "skk-pointer-profile",
          role: "cited",
          locator: "Allmänt (dedicated hunting dog, not suited as a purely sedentary companion)",
        },
        {
          id: "akc-pointer-breed-profile",
          role: "cited",
          locator: "About the Breed",
        },
      ],
      verifiedOn: null,
      note: "Household suitability guidance synthesized from kennel-club profiles.",
    },
    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-pointer-breed-profile",
          role: "verified",
          locator: "History (pointing at ~2 months, 1650 England with Greyhounds, 1878 first 8 breeds)",
        },
      ],
      verifiedOn: "2026-12-16",
      note: null,
    },
    faq: {
      reliability: "general_guidance",
      sources: [
        {
          id: "rkc-pointer-breed-profile",
          role: "cited",
          locator: "Exercise; Grooming; Home size",
        },
        {
          id: "apc-pointer-health-statement-2025",
          role: "cited",
          locator: "Recommended Health Testing",
        },
        {
          id: "petmd-pointer-2022",
          role: "cited",
          locator: "Care and Health overview",
        },
      ],
      verifiedOn: null,
      note: "Reader-facing Q&A summarizing verified breed facts and general care guidance.",
    },
  },
  updatedOn: "2026-12-16",
};
