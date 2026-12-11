import type { Breed } from "../schema/breed.types";

export const dunker: Breed = {
  slug: "dunker",
  name: "Dunker",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Norwegian Hound",
    "Dunkerstövare",
    "Dunkerinajokoira",
    "Chien Courant Norvégien",
    "Dunkerbracke",
    "Norwegischer Laufhund",
    "Sabueso Noruego"
  ],

  group:
    "Scenthounds and related breeds; Section 1.2 — Medium-sized Hounds (with working trial)",

  origin: {
    country: "Norway",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Norwegian_Hound_Dunker.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Norwegian_Hound_Dunker.jpg",
      title: "Norwegian Hound Dunker.jpg",
      description:
        "An adult male Dunker (Norwegian Hound) showing its classic rectangular endurance build, clean parallel-planed head with flat close-hanging pendant ears, blue-merle ('droplet') coat with pale fawn and white markings, and sturdy furred paws.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 2172,
      height: 1781,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Norwegian_Hound_Dunker.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/DunkerSto1.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:DunkerSto1.jpg",
      title: "DunkerSto1.jpg",
      description:
        "An adult Dunker outdoors displaying its straight, hard, dense weatherproof coat, deep spacious ribcage, dry muscular limbs built for rugged snow and crust, and calm, steady expression.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2021-07-04",
      uploadedOn: "2021-07-05",
      width: 1968,
      height: 1560,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:DunkerSto1.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "Norway's iconic blue-merle hare-hunting scenthound—one of Norway's seven national dog breeds, prized by Nordic hunters for its extraordinarily tough ice-and-crust-resistant paws, clear trailing voice, steady nerves, and warm, easygoing family nature once its vigorous fieldwork needs are met.",

    description:
      "The Dunker—known internationally as the Norwegian Hound—is a medium-sized, distinctly rectangular Scandinavian scenthound engineered for tireless endurance over frozen snow, slush, and rugged northern woodlands without ever appearing heavy. Standing 50 to 58 cm in males (ideally 52 to 54 cm) and 47 to 54 cm in females (ideally 49 to 51 cm), with chest depth approximately half its withers height and never less, it pairs a horizontal firm back, broad muscular loin, long spacious ribcage, sturdy dry sinewy legs, tightly arched well-furred paws famous for resisting ice and crust, and a low-carried tapering tail reaching the hock in a gentle upward curve with free, ground-covering movement. Its noble, clean-lined head—never carried high—features parallel skull and muzzle planes (muzzle equal to or slightly longer than skull), a slightly domed skull with prominent occiput, mild defined stop, square-cut straight nasal bridge, black nose, complete scissor bite, dark expressive round eyes (with blue 'glass' or wall eyes uniquely permitted in blue-merle dogs), and soft flat uncreased pendant ears reaching halfway down the muzzle over a long, dewlap-free neck. Clothed in a straight, hard, dense coat in signature blue-merle ('droplet') or black with pale fawn and white markings, the Dunker blends extraordinary hunting stamina and close forest cooperation with a trusting, sociable, easily trained disposition.",

    history:
      "Named after Norwegian army captain Wilhelm Conrad Dunker, who developed the breed starting around 1830 by crossing several European and Russian-type scent-trailing hound varieties with local Norwegian hare-hunting strains, the Dunker is one of Norway's seven official national dog breeds. When the Special Club for Norwegian Hare Hounds formed in 1902, Norway's regional hare hounds were organized into two principal lineages—the Dunker and the Hygenhund—with the Dunker drawing from widespread local populations across the country and becoming famous for its marbled blue-merle coat and occasional glass-blue eyes. After declining during World War II, booming into the 1970s, and dipping again amid competition from imported hounds, the breed achieved remarkable hunting homogeneity in the 1980s at the cost of rising inbreeding. Following an initial 1987 refusal, Norwegian authorities approved carefully managed crossbreeding in 1989—introducing selected Hamiltonstövare, Hygenhund, and Finnish Hound genetics alongside a frozen semen gene bank launched in 1992—which noticeably improved fertility, litter sizes (averaging 8.4 registered puppies in 2019–2023), and genetic health while preserving classic Dunker type. Definitively recognized internationally in February 1956, the Dunker remains rare outside Norway (typically registering roughly 130 to 180 puppies annually in recent Norwegian figures) and is actively safeguarded through a dedicated national breeding program.",

    originalPurpose:
      "Enduring Nordic driving scenthound bred primarily for hunting hare (and fox) by scent across ice, crusty snow, and dense Norwegian forest in close, responsive cooperation with a hunter on foot.",

    currentRoles: [
      "Specialist Nordic driving scenthound for hare and fox hunting across rugged winter terrain",
      "Competitive hunting-trial and scent-tracking working hound",
      "Devoted, sociable family hunting dog for active rural Nordic households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 50,
        max: 58
      },
      female: {
        min: 47,
        max: 54
      }
    },

    weight: {
      unit: null,
      male: null,
      female: null
    },

    lifespanYears: {
      min: 11,
      max: 14
    },

    coatType:
      "Straight, hard, dense, weatherproof coat that is not too short, lying cleanly over tight well-pigmented skin; slightly fuller coat on the backs of the thighs and underside of the tail is permitted provided overall coat texture is particularly strong.",

    coatLength: "Short",

    coatColors: [
      "Blue merle ('droplet' / harlequin-mottled grey-blue and black) with pale fawn ('blakk') and white markings",
      "Black (or diluted black) with pale fawn ('blakk') and white markings (predominantly white exceeding 50%, warm brown or reddish tones, jet-black over-marked masks with dark-tan points extending below the hocks, or missing nose/eyelid pigment are serious faults)"
    ],

    sheddingLevel:
      "Moderate; the dense, straight, harsh coat sheds steadily year-round with seasonal changes, staying clean easily with simple weekly brushing",

    droolingLevel:
      "Low; dry cheeks, clean lips, and a long dewlap-free neck keep everyday drooling minimal",

    distinctiveFeatures: [
      "Medium-sized, slightly low-set, distinctly rectangular Norwegian hare hound built for tireless winter endurance without heaviness (chest depth roughly half withers height, never less)",
      "Height at the withers of 50 to 58 cm for males (ideal 52 to 54 cm) and 47 to 54 cm for females (ideal 49 to 51 cm; outside limits seriously faulted)",
      "Dry, noble, parallel-planed head (never wedge-shaped or carried high) with slightly domed skull, prominent occiput, defined mild stop, long square-ended straight muzzle equal to or slightly longer than skull, black nose, and complete scissor bite (over-/undershot bite disqualifying)",
      "Large, calm, dark round eyes with tight eyelids—while blue/whitish 'glass' (wall) eyes or heterochromia are uniquely permitted on blue-merle dogs (disqualifying on black-and-tan dogs)",
      "Medium-to-low-set, soft, flat, uncreased pendant ears hanging close to the cheeks and reaching midway down the muzzle when drawn forward",
      "Long dewlap-free neck, horizontal firm back, broad muscular loin, long spacious ribcage with well-developed back ribs, and low-carried tapering tail reaching the hock in a gentle upward curve (never over the back)",
      "Famously tough, tightly arched paws with firm pads and abundant protective hair between the toes—prized by hunters for withstanding ice, slush, and crusty snow where other hounds fail",
      "Straight, hard, dense weatherproof coat in signature blue-merle ('droplet') or black with pale fawn ('blakk') and white markings"
    ]
  },

  temperament: {
    traits: [
      "Steady-nerved, extraordinarily sociable, open, and trusting—widely celebrated in Norway as an ideal bridge between dedicated hunting dog and gentle family companion (94% of owners rated behaviour good or very good in a 2022 Norwegian survey)",
      "Cooperative, closely bonded worker in the forest that stays attuned to its handler while driving hare or fox with a clear, carrying voice",
      "Hardy, resilient, and tireless outdoors, maintaining stamina over difficult snowy and icy terrain",
      "Affectionate, calm, and friendly around household members and children indoors once thoroughly exercised",
      "Easy to train thanks to its open, willing nature—yet driven by a powerful scenting instinct that overrides casual off-leash recall when fresh hare tracks cross its path",
      "Unsuitable solely as a sedentary house pet; needs an active hunting or intensive scent-working lifestyle to thrive"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 3,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "High; an endurance-bred Nordic hare hound requiring extensive daily physical running, wooded hikes, and regular hunting or structured scent tracking—not suited to short city strolls",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Active hare and fox hunting fieldwork across northern woods and snowy terrain where legally practiced",
        "Structured tracking, mantrailing, nosework, and long-line countryside scent outings",
        "Long brisk trail hikes, ski-joring, trail running, and rugged winter countryside walks",
        "Energetic play and scent games inside a large, securely fenced rural yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple, minimal upkeep—brush weekly with a stiff bristle brush or rubber hound mitt to lift loose hair and woodland dirt from the straight, harsh, dense coat, brushing more frequently during seasonal sheds.",

      bathing:
        "Bathe only as needed when muddy or smelly using a mild canine shampoo.",

      notes: [
        "Inspect the flat, close-hanging pendant ears weekly—and after every snowy or wet woodland run—to clear moisture, wax buildup, or burrs and prevent occasional outer ear infections.",
        "Trim strong nails regularly and check the famously hardy, well-furred paws after crust-snow hunting for ice balls or rare pad abrasions.",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; notably more cooperative, responsive, and easy to train than many independent scenthounds, thriving on calm positive teamwork and early recall proofing",

      tips: [
        "Leverage its open, handler-oriented disposition with upbeat, reward-based recall, whistle, and impulse-control training starting in early puppyhood.",
        "Give it regular hunting, tracking, or nosework jobs so strong natural hare-driving instincts have a healthy, structured outlet.",
        "Use a secure leash or long tracking line outside securely fenced yards or approved hunting grounds, since fresh hare or fox scent triggers determined trailing.",
        "Keep training calm and consistent without harsh corrections to protect its naturally trusting, steady nerves."
      ],

      socialization:
        "Early positive exposure to diverse people, calm dogs, household routines, and everyday sounds reinforces its naturally open, confident, low-stress character."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, snowy, icy Nordic and temperate four-season climates—its straight harsh weatherproof coat and thick-furred ice-resistant paws are purpose-built for winter hunting",
        "Rural houses or spacious countryside homes with a large securely fenced yard and direct access to forests, trails, or hunting grounds",
        "Unsuitable for city apartments or purely companion urban living due to high daily exercise requirements, strong hunting drive, and clear trailing voice"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply sociable and trusting with its family, it does best with active daily engagement and companionship rather than prolonged solitary kennel confinement."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced active-working medium-breed dog food matched to age and seasonal hunting workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a balanced medium-breed growth formula to support healthy hip and skeletal maturation.",
      adult:
        "Two measured meals daily on a consistent schedule, increasing energy and fat density during strenuous cold-weather autumn-winter hunting seasons.",
      senior:
        "Two portion-controlled meals daily calibrated for lower activity, lean joint health, and thyroid/metabolic monitoring."
    },

    guidelines:
      "Measure every meal carefully to keep this athletic medium-sized hound lean and hard-muscled—active winter hare hounds running for hours in snow demand substantially higher caloric density than off-season dogs, whereas sudden unexplained weight gain, lethargy, or cold intolerance in an adult Dunker warrants prompt veterinary thyroid screening (hypothyroidism). Divide adult rations into two daily meals with calm rest around heavy exercise, and provide fresh water continuously.",

    considerations: [
      "Keep growing puppies strictly lean and watch for any juvenile lameness (5 to 12 months) to protect developing joints and rule out rare epiphyseal dysplasia.",
      "Adjust calories seasonally between heavy winter hunting work and quieter spring-summer months.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Exact daily gram quantities depend on individual adult build (a fixed numeric adult weight range is not published internationally) and winter hunting workload. Consult a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Dunker is broadly regarded as a hardy, functional Norwegian working hound with an average life expectancy of 11 to 14 years—in a 2022 Norwegian veterinary-faculty survey of 380 Dunkers, 92% of owners rated their dog's overall health as good or very good. Nevertheless, its small global gene pool (effective population size estimated at 57 in 2023) and merle coat genetics create several clearly documented health priorities actively managed under Norway's national breeding program (effective July 2026). First, Primary Hypothyroidism (autoimmune lymphocytic thyroiditis)—a 2022 peer-reviewed Norwegian epidemiological study ranked the Dunker among Norway's top four highest-risk breeds, and 22 of 380 surveyed Dunkers (5.8%) were diagnosed. Second, Idiopathic Epilepsy—16 of 380 surveyed Dunkers (4.2%) had epilepsy or seizure episodes (typical onset around 3 years), prompting strict breeding exclusions for affected dogs and closely related pairs. Third, Multiple Epiphyseal Dysplasia (MED / epifysedysplasi)—a severe suspected autosomal-recessive juvenile skeletal disorder (onset typically 5 to 8 months) historically shared with the Hygenhund that has been substantially reduced through careful breeding while whole-genome research for a DNA test continues. Fourth, Merle-gene (PMEL/SILV) breeding safety—because homozygous double-merle (MM) puppies carry markedly elevated congenital deafness (10% unilateral, 15% bilateral in a 2009 study) and ocular defects, merle-to-merle matings must never be performed. Hip dysplasia (radiographic grades A/B/C recommended, with C bred only to HD-free), birthing/caesarean monitoring (14.5% caesarean rate in 2019–2024 Norwegian records; average litter size 8.4), occasional skin itching/ear irritation, and controlled F1 outcrossing (targeting 5% of litters) round out proactive stewardship.",

    commonConditions: [
      "Primary hypothyroidism (autoimmune lymphocytic thyroiditis) — a top documented health priority in the Dunker; a 2022 peer-reviewed Norwegian study ranked the Dunker among Norway's four highest-risk breeds, and 22 of 380 dogs (5.8%) in the 2022 Norwegian health survey were diagnosed; affected dogs are excluded from breeding",
      "Idiopathic epilepsy — a top documented health priority alongside hypothyroidism; 16 of 380 dogs (4.2%) in the 2022 Norwegian survey had epilepsy/seizure reports (typical onset around 3 years); affected dogs, repeat affected matings, and litters with two or more cases are barred from breeding",
      "Double-merle (homozygous PMEL / SILV) congenital deafness and ocular defects — because blue merle ('droplet') is a signature Dunker coat, mating two merle parents produces homozygous double-merle offspring at high risk of deafness (10% unilateral, 15% bilateral in a 2009 study) and severe eye malformations; completely preventable by never mating merle to merle",
      "Multiple Epiphyseal Dysplasia (MED / epifysedysplasi) — a severe suspected autosomal-recessive juvenile skeletal disorder causing progressive lameness (typically at 5 to 8 months, occasionally up to 12 to 24 months) historically seen in Dunker and Hygenhund; markedly reduced today through strict exclusions of affected dogs, parents, and full siblings while researchers seek a DNA test",
      "Hip dysplasia (HD) and occasional forelimb lameness — monitored via recommended pre-breeding radiographic hip screening (only grades A, B, or C bred, with C mated only to HD-free)",
      "Dystocia / caesarean deliveries, skin itching, infrequent ear infections, sore paws, and anal-gland irritation — the 2022 survey noted birthing difficulties in 17% of litters (14.5% caesarean rate in 2019–2024 Norwegian registry data; mating two caesarean-born dogs is discouraged) alongside minor skin, ear, and paw complaints"
    ],

    preventiveCare: [
      "Insist on transparent national breeding-program compliance: official radiographic hip dysplasia (HD) clearances for both parents (grades A or B, or C mated strictly to HD-free), strict verification that two blue-merle ('droplet') dogs are never mated together (or PMEL DNA testing if merle status is ambiguous), low 5-generation inbreeding (<=6.25%), and pedigree screening clear of hypothyroidism, epilepsy, and epiphyseal dysplasia.",
      "Watch adult Dunkers for subtle signs of hypothyroidism (unexplained weight gain, fatigue, coat thinning, or cold intolerance) and discuss periodic thyroid hormone screening with your veterinarian.",
      "Inspect flat pendant ears weekly for early irritation, keep nails short, check well-furred paws after winter crust-snow runs, and seek prompt veterinary assessment for any juvenile lameness or seizure episodes.",
      "Maintain core vaccinations, year-round parasite control, regular toothbrushing, and annual veterinary wellness examinations."
    ],

    recommendedScreenings: [
      "Radiographic hip dysplasia (HD) evaluation prior to breeding (recommended under Norway's 2026 national hare-hound program: only grades A, B, or C bred, with C mated strictly to HD-free)",
      "Merle-coat breeding verification (strictly avoiding merle-to-merle matings—plus PMEL DNA testing where cryptic merle status is uncertain—to prevent double-merle deafness and eye defects)",
      "Pedigree health and genetic-diversity review prior to breeding (5-generation inbreeding <=6.25%, maximum 35 lifetime offspring, and strict exclusions for epilepsy, hypothyroidism, and epiphyseal dysplasia)",
      "Veterinary thyroid function screening (TT4, FT4, TSH, TgAA) for breeding stock or symptomatic adults, plus routine ophthalmic and general soundness exams"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to maintain the complete scissor bite and healthy gums.",

    earCare:
      "Inspect the soft, flat, close-hanging pendant ears weekly—and dry thoroughly after snowy or wet forest runs—cleaning gently with a veterinarian-approved solution if wax or redness develops.",

    skinCare:
      "Brush the straight, hard, dense coat weekly and monitor for occasional skin itching, irritation, or coat thinning (which can also signal hypothyroidism in adults)."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active Nordic or rural hunters seeking a tireless, steady-nerved hare and fox driving hound with famously ice-resistant paws and close forest cooperation",
      "Outdoorsy countryside families with a large securely fenced property able to commit 90 to 120 minutes or more daily to vigorous hiking, hunting, or structured scent tracking",
      "Experienced active owners who want an unusually sociable, trusting, easy-to-train, low-grooming hound that transitions smoothly from tough winter fieldwork to gentle indoor family life"
    ],

    notIdealFor: [
      "Purely sedentary companion households or urban apartment dwellers—Nordic canine authorities explicitly advise that the Dunker is not suited solely as a casual house pet",
      "Noise-sensitive close urban neighbours or owners unable to channel a clear trailing voice and strong hare-chasing instinct",
      "First-time owners unfamiliar with high-energy hunting scenthounds or unwilling to maintain secure fencing and long-line recall management"
    ]
  },

  funFacts: [
    "Nordic hunters prize the Dunker above almost all other scenthounds in harsh winter conditions for its extraordinarily tough, tightly arched, well-furred paws—capable of running over sharp ice and crusty snow where other hare hounds give up.",
    "Named after Norwegian army captain Wilhelm Conrad Dunker, who developed the breed around 1830, the Dunker is one of Norway's seven official national dog breeds and has been backed by a national frozen-semen gene bank since 1992.",
    "Unlike most black-and-tan scenthounds, the Dunker is famous for its marbled blue-merle ('droplet') coat—and blue or whitish 'glass' eyes are uniquely permitted in merle Dunkers, though disqualifying in black-and-tan individuals.",
    "When severe 1980s inbreeding threatened the breed's future, Norwegian geneticists and breeders launched an approved controlled outcrossing program in 1989 (introducing Hamiltonstövare, Hygenhund, and Finnish Hound lines), boosting average Dunker litter sizes to 8.4 registered puppies while preserving classic breed type.",
    "In a 2022 Norwegian veterinary-faculty survey of 380 Dunkers, 94% of owners rated their dog's overall behaviour as good or very good and 92% rated its health as good or very good."
  ],

  faq: [
    {
      question: "What is a Dunker?",
      answer:
        "The Dunker (Norwegian Hound) is a medium-sized, distinctly rectangular Norwegian hare-hunting scenthound created around 1830 by Captain Wilhelm Conrad Dunker—one of Norway's seven national breeds, celebrated for its signature blue-merle ('droplet') or black-and-tan coat, tough winter paws, clear trailing voice, and trusting family nature."
    },
    {
      question: "How tall and heavy is a Dunker?",
      answer:
        "Adult males stand 50 to 58 cm at the withers (ideally 52 to 54 cm) and adult females stand 47 to 54 cm (ideally 49 to 51 cm). Official international and Norwegian breed authorities do not publish a fixed numeric weight range, prioritizing balanced medium-hound strength without heaviness."
    },
    {
      question: "How long does a Dunker live?",
      answer:
        "Generally a robust, functional Nordic hunting hound, the Dunker has a typical average life expectancy of 11 to 14 years with lean nutrition, active outdoor conditioning, and regular veterinary care."
    },
    {
      question: "Can a Dunker live in an apartment or as a purely companion pet?",
      answer:
        "No. Although calm, sociable, and warmly affectionate inside a family home, its high daily energy (90 to 120 minutes or more), intense hare-hunting drive, and clear trailing voice make a rural house with a securely fenced yard and regular hunting or tracking outlets essential."
    },
    {
      question: "How much grooming and shedding should I expect from a Dunker?",
      answer:
        "Grooming is minimal: its straight, hard, dense weatherproof coat sheds moderately and stays clean with weekly brushing and occasional baths. Pair simple coat care with weekly flat pendant-ear checks, nail trims, winter paw checks, and regular toothbrushing."
    },
    {
      question: "Are Dunkers good with children and easy to train?",
      answer:
        "Yes—unlike some more aloof scenthounds, Dunkers are renowned for steady nerves, open sociability, family gentleness, and willing trainability (94% owner behaviour satisfaction in a 2022 Norwegian survey), though strong hunting instincts still require early positive recall training and secure fencing outdoors."
    },
    {
      question: "Why are blue eyes allowed in some Dunkers and not others?",
      answer:
        "The pale blue or whitish 'glass' eye (or odd eyes) is linked to the merle pigment gene; consequently, glass eyes are uniquely accepted in blue-merle ('droplet') Dunkers, whereas blue eyes in non-merle black-and-tan Dunkers are disqualifying. To prevent double-merle deafness and eye defects, two merle Dunkers must never be bred together."
    },
    {
      question: "What are the main health concerns for a Dunker?",
      answer:
        "Overall a hardy breed (92% of owners rated health good or very good in a 2022 Norwegian survey), its top documented priorities are primary hypothyroidism (Dunkers ranked among Norway's four highest-risk breeds in a 2022 study) and idiopathic epilepsy—alongside strict avoidance of merle-to-merle matings (preventing congenital deafness/eye defects), recommended hip dysplasia screening, historical recessive Multiple Epiphyseal Dysplasia (now greatly reduced), and monitoring for birthing/caesarean difficulties."
    }
  ],

  references: [
    "fci-dunker-official-standard",
    "fci-dunker-nomenclature",
    "nkk-dunker-breed-standard-2021",
    "nkk-dunker-profile",
    "nkk-avlsprogram-norske-harehunder-2026",
    "dunkerringen-dunker-profile",
    "nku-norwegian-hound-profile",
    "skk-dunkerstovare-profile",
    "royal-canin-norwegian-hound",
    "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
    "pubmed-rorvik-2008-hygenhund-med",
    "pubmed-strain-2009-merle-deafness",
    "pmc-canine-tbxt-bobtail-review-2025",
    "wikimedia-norwegian-hound-dunker-canarian",
    "wikimedia-dunkersto1-canarian"
  ],

  evidence: {
    scientificName: {
      reliability: "unverified",
      sources: [],
      verifiedOn: null,
      note:
        "Canis lupus familiaris is used as the standard domestic-dog taxonomic label across the catalog; it is not stated in breed standards."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Official multilingual names: DUNKER (NO), NORWEGIAN HOUND (EN), CHIEN COURANT NORVEGIEN (FR), DUNKERBRACKE - NORWEGISCHER LAUFHUND (DE), SABUESO NORUEGO (ES)."
        },
        {
          id: "nku-norwegian-hound-profile",
          role: "verified",
          locator: "Also known as: Dunkerstövare (SE), Dunkerinajokoira (FI)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Nomenclature No. 203 and Nordic Kennel Union."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "CLASSIFICATION FCI: Groupe 6 Chiens courants, chiens de recherche au sang et races apparentées; Section 1.2 Chiens courants de taille moyenne; Avec épreuve de travail."
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Group 6 Scent hounds and related breeds; Section Scent hounds; Subsection Medium-sized Hounds; Subject to a working trial."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "ORIGINE: Norvège; historical stock compiled from local hare-hound strains from all regions of Norway."
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: NORWAY."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country of origin (Norway) verified directly from FCI Standard No. 203 and NKK."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Notes the Dunker drew from local hare-hound populations across multiple regions of Norway rather than a single province."
        }
      ],
      verifiedOn: null,
      note: "Neither FCI Standard No. 203 nor NKK restricts the Dunker's origin to a single Norwegian region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "BREF APERCU HISTORIQUE (Captain Wilhelm Conrad Dunker, first half 19th century, WWII decline, 1980s inbreeding, controlled outcrossing), ASPECT GENERAL, PROPORTIONS IMPORTANTES, COMPORTEMENT, ROBE, TAILLE"
        },
        {
          id: "fci-dunker-nomenclature",
          role: "verified",
          locator: "Definitive FCI acceptance date: 1956-02-07"
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "ca. 1830 origin; skull-to-muzzle 1:1 or slightly longer muzzle; chest depth never less than half height; glass eyes allowed only on merle."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "One of Norway's seven national breeds; 1902 Special Club for Norwegian Hare Hounds splitting Dunker & Hygenhund; 1989 crossbreeding approval; ice/crust-resistant paws; 130–180 annual NKK registrations."
        },
        {
          id: "dunkerringen-dunker-profile",
          role: "verified",
          locator: "1992 frozen semen gene bank; controlled outcrossing with Hamiltonstövare, Hygenhund, and Finnish Hound."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Improved fertility and 8.4 average registered litter size (2019–2023) following outcrossing."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 203, NKK Standard (2021), NKK Profile, NKK 2026 Breeding Program, Dunkerringen, NKU, and SKK."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "ASPECT GENERAL (distinctly rectangular medium frame, endurance without heaviness), PROPORTIONS (chest depth ~half height), TETE (noble parallel lines, not carried high, not wedge-shaped, slightly domed skull, prominent occiput, mild defined stop, square-cut straight muzzle, complete scissor bite), YEUX (dark large round tight lids; wall eyes allowed on merle), OREILLES (flat uncreased reaching mid-muzzle), COU (dewlap-free), CORPS (horizontal firm back, broad muscular loin, long spacious ribcage), QUEUE (to hock, slight upward curve), PIEDS (arched tight toes, abundant hair between toes, firm pads), ROBE (straight hard dense not too short; black or blue merle with pale fawn and white markings; >=50% white undesirable)."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Confirms over-/undershot bite and blue eyes in black-and-tan dogs as disqualifying faults; warm brown/reddish tones, >50% white, black mask/over-marked pattern, flat/splayed feet, and missing teeth as severe faults."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Highlights famously strong ice- and crust-resistant paws."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All anatomical proportions, glass-eye merle rules, coat textures, colours, and disqualifications follow FCI Standard No. 203 (2017) and NKK Standard (2021)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "TAILLE: Mâles: 50–58 cm, idéal 52–54 cm; Femelles: 47–54 cm, idéal 49–51 cm."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "MANKEHØYDE: Hannhund: 50-58 cm, ideal 52-54 cm; Tispe: 47–54 cm, ideal 49-51 cm."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 50–58 cm och för tikar 47–54 cm."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of centimetres (males 50 to 58 cm, ideal 52 to 54 cm; females 47 to 54 cm, ideal 49 to 51 cm) from FCI Standard No. 203 and NKK Standard (2021)."
    },

    "physical.weight": {
      reliability: "unavailable",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "TAILLE section specifies height at withers only and omits numeric weight bounds."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "cited",
          locator: "STØRRELSE OG VEKT specifies height at withers only without numeric weight bounds."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "Omits numeric weight bounds."
        }
      ],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 203, NKK Standard (2021), NKK Breed Profile, NKU, Dunkerringen, nor SKK publishes a numeric weight range for the Dunker; left null rather than adopting unverified secondary estimates."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Breed specifics: Avg life expectancy: 11-14 years."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from the FCI-partner Royal Canin Norwegian Hound breed profile."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "ROBE: Straight, hard, dense coat not too short."
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "cited",
          locator: "Key facts: Requires minimal grooming."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from the short-to-medium dense harsh Scandinavian hound coat."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Joues: Lignes nettes; COU: sans fanon perceptible."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Dry cheeks and neck without noticeable loose throat skin."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Dry cheeks and dewlap-free neck keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "COMPORTEMENT/CARACTERE: Hardy resilient hound with excellent temperament, strong nerves, great sociability and trust; ideal blend of hunting and companion dog; easy to train."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Cooperates closely with owner in the woods with clear baying voice; steady nerves, especially sociable and trusting; easy to train."
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "High energy and strong hunting instinct; affectionate, friendly, social family dog; unsuitable solely as a companion pet."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "2022 NMBU Dunker survey: 94% of owners rated general behaviour good or very good."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Strong nerves, especially sociable and trusting, close cooperation, easy to train"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High activity/energy, strong hunting drive, friendly family hound"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented open sociability, high hunting energy, strong trainability, carrying hunting voice, and low guardian aggression."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Minimal coat care, bath as needed, sufficient physical and mental stimulation, easy trainability"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "Easy-care short harsh coat, high hunting activity, unsuitable solely as companion pet"
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "cited",
          locator: "Requires minimal grooming, enjoys training"
        }
      ],
      verifiedOn: null,
      note:
        "General Nordic scenthound care balancing effortless short-coat grooming with high daily outdoor hunting/scent outlets and routine ear/paw checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); high energy and strong hunting instinct requiring active hunting/tracking engagement."
        },
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Working hare hound requiring sufficient daily physical and mental stimulation."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High-energy enduring Nordic hare and fox hound"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active hunting days far exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Explicitly states the breed is a pronounced hunting dog unsuitable solely as a companion pet ('inte lämplig som enbart sällskapshund')."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High-energy hunting scenthound suited to rural homes with outdoor space and forest access."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment favouring rural or spacious suburban houses with tall secure fencing."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "Tough Norwegian winter hare hound whose paws tolerate ice and crusty snow better than other scenthounds."
        },
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Straight, hard, dense weatherproof coat and well-furred arched paws."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Especially sociable, trusting, and closely cooperative with its owner."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on strong human sociability and high daily activity needs."
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Heightened breed predisposition to hypothyroidism supports monitoring unexplained weight gain."
        }
      ],
      verifiedOn: null,
      note:
        "General active Nordic hunting-breed veterinary nutrition guidance emphasizing seasonal caloric adjustment and metabolic weight monitoring."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium hunting-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Official NKK Breeding Program (effective July 1, 2026): 2022 NMBU Dunker survey (n=380: 92% good/very good health, 22 hypothyroidism, 16 epilepsy/seizures with ~3-yr onset, 17% birthing difficulties), 2019–2024 Dogweb 14.5% caesarean rate (avg litter 8.4), historical recessive epiphyseal dysplasia (MED, now reduced; WGS ongoing), Ne=57 effective population size, HD A/B/C recommendations, <=6.25% 5-gen inbreeding, max 35 offspring, 5% F1 outcrosses target, and strict exclusions for epilepsy/hypothyroidism/MED."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Canine Med Genet 2022 (PMC9128090, PMID 35610669): Identifies Dunker among Norway's top four highest-risk breeds for primary hypothyroidism."
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "JAVMA 2008 (PMID 18710316): Clinical, radiographic, and pathologic abnormalities of Multiple Epiphyseal Dysplasia (MED) in Norwegian hounds."
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "JVIM 2009 (PMID 19192156): Significantly elevated congenital deafness in homozygous double-merle (MM: 10% unilateral, 15% bilateral) vs. single-merle (Mm: 2.7%, 0.9%) dogs."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "Animals 2025 (PMC12291656, PMID 40723514): Explicitly lists the Norwegian Dunker hound among PMEL merle breeds where merle-to-merle interbreeding should be prohibited."
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Avg life expectancy: 11-14 years."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes NKK's 2026 Norwegian Hare Hounds Breeding Program (incorporating the 2022 NMBU n=380 survey), Ringstad et al. (2022), Rørvik et al. (2008), Strain et al. (2009), and Schwartz et al. (2025) without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Hypothyroidism (22/380), idiopathic epilepsy (16/380), historical recessive epiphyseal dysplasia (MED), hip dysplasia screening (A/B/C), birthing difficulties (17%) / caesarean rate (14.5%), occasional skin itching, infrequent ear infections, sore paws, anal-gland issues, and forelimb lameness."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Dunker among top four Norwegian breeds at highest risk for primary hypothyroidism."
        },
        {
          id: "pubmed-rorvik-2008-hygenhund-med",
          role: "verified",
          locator: "Multiple Epiphyseal Dysplasia in Norwegian hounds."
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "Homozygous double-merle congenital deafness risk."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "Norwegian Dunker hound listed among PMEL merle breeds at risk if merle-to-merle bred."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Explicitly stratifies documented national priorities (hypothyroidism, idiopathic epilepsy), preventable double-merle defects, reduced historical MED, HD screening, and minor survey-reported complaints."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "HD A/B/C screening, <=6.25% inbreeding, epilepsy/hypothyroidism/MED exclusions"
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "cited",
          locator: "Prohibition of merle-to-merle matings in PMEL merle breeds including Norwegian Dunker hound"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Norwegian Dunker hounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "NKK 2026 Breeding Program: Recommended radiographic HD evaluation (grades A/B/C only; C bred only to HD-free), 5-generation inbreeding <=6.25%, max 35 lifetime offspring, and strict exclusions for epilepsy, hypothyroidism, and epiphyseal dysplasia."
        },
        {
          id: "pmc-canine-tbxt-bobtail-review-2025",
          role: "verified",
          locator: "PMEL merle-to-merle avoidance in Norwegian Dunker hound."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Supports veterinary thyroid hormone evaluation (TT4, FT4, TSH, TgAA) in breeding stock and symptomatic adults."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Summarizes NKK's 2026 national breeding-program recommendations alongside merle and thyroid screening without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "Complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "cited",
          locator: "Soft, flat, uncreased pendant ears hanging close to the head."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "Notes infrequent ear infections among minor survey-reported complaints."
        }
      ],
      verifiedOn: null,
      note: "Routine pendant-ear inspection and drying guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "cited",
          locator: "2022 survey noted occasional itching/skin irritation among minor skin findings."
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "cited",
          locator: "Coat thinning can signal adult hypothyroidism."
        }
      ],
      verifiedOn: null,
      note: "General short-coat skin and thyroid-coat monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "cited",
          locator: "Excellent hunting and family combination; sociable, trusting, easy to train; needs physical and mental stimulation"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "cited",
          locator: "High activity and strong hunting drive; unsuitable solely as a companion pet"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing exceptional family friendliness and trainability against intense daily hunting/scent demands and unsuitability for apartments or sedentary pet homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "nkk-dunker-profile",
          role: "verified",
          locator: "One of Norway's seven national breeds; ice- and crust-resistant paws; Captain Wilhelm Conrad Dunker."
        },
        {
          id: "dunkerringen-dunker-profile",
          role: "verified",
          locator: "1992 national frozen semen gene bank; controlled outcrossing with Hamiltonstövare, Hygenhund, and Finnish Hound."
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "ca. 1830 origin; glass/blue eyes permitted on merle dogs but disqualifying on black-and-tan dogs."
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "Average litter size 8.4 registered puppies (2019–2023); 2022 NMBU survey (n=380: 94% good/very good behaviour, 92% good/very good health)."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical, anatomical, conservation, genetic-rescue, and survey facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-dunker-official-standard",
          role: "verified",
          locator: "Origin (Norway), height (50-58 cm males / 47-54 cm females), weight omitted, straight harsh coat, blue merle or black with pale fawn and white"
        },
        {
          id: "nkk-dunker-breed-standard-2021",
          role: "verified",
          locator: "Glass eyes allowed only on blue-merle dogs; disqualifying on black-and-tan dogs"
        },
        {
          id: "royal-canin-norwegian-hound",
          role: "verified",
          locator: "Average life expectancy (11-14 years), minimal grooming"
        },
        {
          id: "skk-dunkerstovare-profile",
          role: "verified",
          locator: "Unsuitable solely as a companion pet; high energy and strong hunting instinct"
        },
        {
          id: "nkk-avlsprogram-norske-harehunder-2026",
          role: "verified",
          locator: "92% good/very good health, 94% good/very good behaviour, hypothyroidism, epilepsy, MED, HD screening, 14.5% caesarean rate"
        },
        {
          id: "pmc-ringstad-2022-norwegian-dogs-hypothyroidism",
          role: "verified",
          locator: "Dunker among top four Norwegian breeds for primary hypothyroidism"
        },
        {
          id: "pubmed-strain-2009-merle-deafness",
          role: "verified",
          locator: "Double-merle deafness risk"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 203, NKK Standard (2021), NKK 2026 Breeding Program, Dunkerringen, NKU, SKK, Royal Canin, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
