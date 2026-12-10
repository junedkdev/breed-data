import type { Breed } from "../schema/breed.types";

export const jagdterrier: Breed = {
  slug: "jagdterrier",
  name: "Jagdterrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Deutscher Jagdterrier",
    "German Hunting Terrier",
    "German Hunt Terrier",
    "Terrier de Chasse Allemand",
    "Terrier Cazador Alemán",
    "Tysk Jaktterrier",
    "DJT"
  ],

  group:
    "Terriers; Section 1 — Large and medium-sized Terriers (with working trial; also assigned to the Terrier group)",

  origin: {
    country: "Germany",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg",
      title: "Deutscher Jagdterrier Maxi, FCI-Standard Nr. 103.jpg",
      description:
        "An adult black-and-tan Jagdterrier outdoors, displaying its compact, well-proportioned working frame, slightly wedge-shaped head with clearly defined yellow-red facial markings, dark deep-set resolute eyes, high-set V-shaped semi-drop ears, and dense hard coat.",
      creator: "Barbara Arand",
      uploader: "Nadar13a",
      capturedOn: "2026-10-05",
      uploadedOn: "2026-10-08",
      width: 2048,
      height: 1872,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Barbara Arand, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Deutscher_Jagdterrier_Maxi,_FCI-Standard_Nr._103.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Jagdterrier_223.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Jagdterrier_223.jpg",
      title: "Jagdterrier 223.jpg",
      description:
        "A rough-coated black-and-tan Jagdterrier photographed at a European dog show, showcasing its strong square-muscled jaws, dense weather-resistant wire coat, deep chest, sturdy parallel limbs, and alert, fearless bearing.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2007-03-16",
      uploadedOn: "2007-03-27",
      width: 2442,
      height: 2084,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Jagdterrier_223.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "Germany's relentless, dark-coated, all-purpose hunting terrier—a compact, fearless, and intensely driven working specialist engineered after World War I to bolt foxes and badgers underground, drive wild boar, track wounded deer, and retrieve from icy water, suited almost exclusively to active hunters and experienced working-dog handlers.",

    description:
      "The Jagdterrier—known natively as the Deutscher Jagdterrier and in English as the German Hunting Terrier (pronounced 'Yahk Terrier')—is a smallish, compact, powerfully muscled working terrier built purely for functional versatility above and below ground. Standing 33 to 40 cm at the withers and insignificantly longer than tall, it combines a deep, narrow-enough-for-earths chest (measuring 55 to 60% of withers height in depth and 10 to 12 cm greater than height in circumference), straight strong back, well-muscled loin and flat croup, straight parallel well-boned limbs, thick-padded tight toes, and a horizontal or slightly sabre-formed tail (traditionally docked by roughly a third where legally permitted, or left natural) with free, ground-covering reach and drive. Its elongated, slightly wedge-shaped head pairs a flat skull broad between the ears and slightly marked stop with a powerful deep lower jaw, pronounced chin, big teeth locking in a complete 42-tooth scissor bite, small deep-set dark oval eyes projecting resolute grit, and high-set V-shaped semi-drop ears. Wrapped in thick fold-free skin beneath a plain, dense, hard rough or coarse smooth weatherproof coat in black, dark brown, or greyish-black with crisp yellow-red markings, the Jagdterrier is loyal, vital, trainable, and tireless—yet possesses such formidable hunting passion that it is unsuited to life as a casual, purely companion house pet.",

    history:
      "Following World War I, a dedicated circle of German hunters—Rudolf Frieß, Walter Zangenberg, and Carl-Erich Grünewald—broke away from the dominant show-oriented Fox Terrier movement to forge a dark-coated, purely functional working terrier focused exclusively on hunting utility. Their project gained a crucial breakthrough when zoo director Lutz Heck (Hagenbeck) presented Zangenberg with four black-and-tan terriers said to descend from pure Fox Terrier lines. Joined shortly afterward by Dr. Herbert Lackner, the founders spent years crossing this foundation stock with Old English Wirehaired Terriers and Welsh Terriers (with historical accounts also noting possible Dachshund and Pinscher influence) to lock in a versatile, tough, tongue-giving, water-loving, trainable hunting dog. A dedicated national German society was founded in 1926, and definitive international recognition arrived in December 1954. Today, the breed remains fiercely working-oriented—with German breeding rules still restricting kennel registration to licensed hunters and roughly 99% of French dogs (where about 1,100 births are registered annually since imports began in 1965) serving actively in the hunting field, while U.S. foundation-stock recording opened in June 2014 and Earthdog trial eligibility began in January 2016.",

    originalPurpose:
      "All-around versatile German hunting dog—specializing in underground earthwork on fox and badger, flushing and short-driving wild boar and deer with carrying voice, blood-tracking wounded game, and retrieving from water.",

    currentRoles: [
      "Working all-purpose hunting terrier for earthwork (fox and badger), wild boar, deer short-driving, blood-tracking wounded game, and water retrieving",
      "Organised hunting-aptitude, earthdog, and field-trial working dog",
      "High-drive canine-sports partner (earthdog, tracking, barn hunt, nosework, and agility) for highly experienced handlers"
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
        min: 9,
        max: 10
      },
      female: {
        min: 7.5,
        max: 8.5
      }
    },

    lifespanYears: {
      min: 10,
      max: 12
    },

    coatType:
      "Plain, dense, weatherproof coat occurring in two accepted varieties—hard rough (wire) hair or coarse smooth hair—paired with a dense protective undercoat over thick, tight, fold-free skin. Short, woolly, open, or thin coats—or bareness on the belly or inner thighs—are severe faults.",

    coatLength: "Short",

    coatColors: [
      "Black with clearly defined yellow-red (tan) markings on the eyebrows, muzzle, chest, legs, and base of the tail",
      "Dark brown with clearly defined yellow-red markings (a brown nose is permitted when the dominant coat colour is brown)",
      "Greyish-black with clearly defined yellow-red markings (light or dark facial masks are equally permitted, and small white markings on the chest and toes are tolerated; any colour outside these patterns is disqualifying)"
    ],

    sheddingLevel:
      "Moderate; both the dense hard rough coat and coarse smooth coat shed moderately year-round, with rough-coated individuals shedding less when dead outer hair is hand-stripped periodically",

    droolingLevel:
      "Low; tight, well-pigmented lips keep everyday drooling minimal",

    distinctiveFeatures: [
      "Smallish, compact, powerfully built German working hunting terrier whose body is insignificantly longer than its withers height",
      "Height at the withers strictly 33 to 40 cm for both males and females (oversize or undersize disqualified)",
      "Working adult weight typically 9 to 10 kg for males and 7.5 to 8.5 kg for females (proportionate to build, neither too light nor too heavy)",
      "Functional earthdog ribcage proportions: chest depth 55 to 60% of withers height and chest circumference 10 to 12 cm greater than height at the withers",
      "Elongated, slightly wedge-shaped (never pointed) head with flat broad skull, slightly marked stop, muzzle slightly shorter than skull, pronounced jaw muscles and chin, tight pigmented lips, and black nose (brown nose permitted in predominantly brown dogs)",
      "Big teeth set vertically in strong jaws with a perfect, regular, complete 42-tooth scissor bite (missing teeth except M3, pincer/cross/wry/over-/undershot bites disqualified)",
      "Dark, small, oval, deep-set eyes with tight eyelids projecting resolute grit (entropion, ectropion, heterochromia, blue, or spotted eyes disqualified)",
      "High-set, V-shaped, slightly touching semi-drop ears (never small, erect, flying, or heavy)",
      "Well-set tail carried horizontally or slightly sabre-formed when natural—or traditionally docked by roughly one-third where legal—never inclining over the back",
      "Thick, tight, fold-free skin under a dense hard rough or coarse smooth double coat in black, dark brown, or greyish-black with crisp yellow-red markings"
    ]
  },

  temperament: {
    traits: [
      "Courageous, hard, enduring, vital, and overflowing with working drive—approaching underground quarries, wild boar, and cold water with fearless tenacity",
      "Deeply devoted, loyal, reliable, and affectionate with its own handler and family once firmly and consistently trained from puppyhood",
      "Intelligent, alert, and highly trainable for purposeful fieldwork and tasks, yet strong-willed and demanding—requiring an energetic, consistent, experienced leader",
      "Naturally watchful and cautious around unfamiliar strangers, functioning as a keen, vocal watchdog",
      "Possesses an extraordinarily intense prey and game drive ('viltskärpa')—generally unsafe around cats, rabbits, rodents, poultry, and small pets, and requiring vigilant management around unfamiliar dogs",
      "Unsuited to purely sedentary pet life; an under-stimulated or under-trained Jagdterrier rapidly becomes frustrated, noisy, and difficult to manage"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 2,
      protectiveness: 4,
      independence: 4,
      trainability: 4,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an intense, tireless working hunter that must channel massive physical and mental energy daily through hunting, tracking, earthdog work, swimming, or demanding interactive training",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Active hunting fieldwork (earthwork, flushing, blood-tracking wounded game, and water retrieving where legally practiced)",
        "Structured scent and earth sports including earthdog trials, tracking, barn hunt, and nosework",
        "High-intensity canine sports such as agility, obedience, rally, hiking, swimming, and vigorous retrieving",
        "Supervised energetic play inside a tall, dig-proof, escape-proof fenced yard (never trusted off leash near wildlife or roads)"
      ]
    },

    grooming: {
      level: "Low to moderate",

      brushing:
        "Brush weekly with a stiff bristle brush or rubber hound mitt to lift loose hair and woodland dust; rough-coated individuals with denser wire jackets benefit from periodic hand-stripping (plucking) to keep the harsh protective coat tidy.",

      bathing:
        "Bathe only occasionally when muddy or messy after fieldwork using a mild canine shampoo.",

      notes: [
        "Inspect the high-set V-shaped semi-drop ears weekly—and after every underground or woodland outing—for dirt, wax buildup, thorns, or ticks.",
        "Trim strong, fast-growing nails regularly with a clipper or grinder to prevent splitting and cracking.",
        "Check thick-padded feet, skin, and eyes carefully after brush or earth work, and brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Challenging; sharp, eager to work, and capable of impressive obedience in skilled hands, yet intense, strong-willed, and hardwired for game—demanding firm, fair, calm, consistent leadership from day one",

      tips: [
        "Begin structured obedience, impulse control, and calm handling the day the puppy arrives—establishing firm, fair boundaries before adolescent drive peaks.",
        "Channel its relentless hunting passion into legitimate outlets (hunting, tracking, earthdog, barn hunt, or agility) rather than attempting to suppress instincts through idleness.",
        "Always maintain secure leash control or a dig-proof fenced perimeter outside approved hunting grounds, as fresh wildlife scent overrides casual recall.",
        "Never skip early, calm exposure to unfamiliar people and controlled neutral dog interactions, which prevents fear- or frustration-driven reactivity."
      ],

      socialization:
        "Intensive, structured, positive early puppy socialization with diverse people, friendly calm dogs, household routines, and everyday noises is mandatory to prevent the reactivity sometimes misattributed to under-socialized working lines."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, wet, rugged four-season European and northern climates—its thick fold-free skin and dense weatherproof double coat thrive in harsh weather and icy water",
        "Rural or suburban houses with tall, dig-proof, securely fenced yards and daily access to woods, trails, or hunting grounds",
        "Not recommended for city apartments; though adaptable in emergencies with intense daily workouts, its vocal drive and relentless working needs belong in active countryside settings"
      ],

      aloneTimeTolerance:
        "Low to moderate; an under-exercised Jagdterrier left idle and alone quickly channels excess drive into loud barking, digging, or destructive household projects."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced active-working small-breed dog food matched to age and daily hunting or sporting workload.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age to sustain rapid working-terrier growth.",
      adult:
        "Two measured meals daily on a consistent schedule, adjusting upward during heavy autumn-winter hunting seasons.",
      senior:
        "Two portion-controlled meals daily calibrated for lower activity and lean joint health."
    },

    guidelines:
      "Measure every meal accurately to keep this muscular 7.5-to-10-kg working terrier lean, agile, and hard-conditioned—less active companions can gain excess weight if overfed or given too many training treats. Active hunting dogs working cold water and dense cover require substantially higher caloric and protein density than off-season dogs. Provide cool fresh drinking water continuously, and seek immediate veterinary evaluation if exercise triggers stiffness, muscle pain, weakness, or dark-brownish urine (key clinical signs of ACADVL metabolic myopathy).",

    considerations: [
      "Keep adults strictly lean to preserve earthdog agility and reduce joint wear.",
      "Avoid vigorous hunting immediately after a large meal; divide adult rations into two portions and adjust calories seasonally.",
      "In any Jagdterrier diagnosed with Exercise-Induced Metabolic Myopathy (ACADVL deficiency), veterinary follow-up studies show dietary L-carnitine/CoQ10/low-long-chain-fat diets do not resolve episodes—strict exercise restriction and specialist veterinary guidance are essential.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Caloric needs differ dramatically between active autumn-winter hunting terriers and off-season adults. Consult a veterinarian to establish exact daily gram portions."
  },

  health: {
    overview:
      "The Jagdterrier is widely regarded as a tough, hardy, rustic working terrier with a typical life expectancy of 10 to 12 years and relatively few systemic illnesses, though two scientifically well-characterized autosomal-recessive hereditary diseases dominate modern breeding hygiene and DNA screening across Germany and Scandinavia. First, Exercise-Induced Metabolic Myopathy (EIMM / VLCAD deficiency)—mapped in a landmark 2018 study to a breed-specific nonsense mutation in the ACADVL gene (c.1728C>A; p.Tyr576*) impairing mitochondrial very-long-chain fatty-acid oxidation, causing post-exercise severe muscle pain, stiffness, tetraparesis, rhabdomyolysis, and dark-brown urine (myoglobinuria), with a 26.4% carrier rate (29 of 110 controls) in the initial German cohort; a 2019 follow-up study confirmed that dietary and supplement therapy did not resolve clinical signs, making pre-breeding DNA screening essential. Second, Primary Lens Luxation (PLL)—a painful, potentially blinding inherited dislocation of the eye lens caused by the ADAMTS17 c.1473+1G>A splice mutation (detected in 13.6%, or 3 of 22 tested German Hunting Terriers, in a 2016 multiplex study; heterozygous carriers also carry a low elevated clinical risk). Both national German breeding regulations (updated April 2026) and Nordic health guidelines enforce formal DNA control plans for PLL and Myopathy—ensuring affected puppies are never produced—alongside strict fieldwork injury vigilance and routine eye, dentition, and parasite care.",

    commonConditions: [
      "Exercise-Induced Metabolic Myopathy (EIMM / VLCAD deficiency; ACADVL:c.1728C>A, p.Tyr576*) — an autosomal-recessive lipid-storage mitochondrial β-oxidation defect discovered in German Hunting Terriers in 2018 (29/110 control dogs = 26.4% heterozygous carriers in the discovery study); triggers post-exercise muscle pain, stiff tetraparetic gait, rhabdomyolysis, and dark-brown urine (myoglobinuria), with a 2019 follow-up showing poor response to L-carnitine/CoQ10/dietary therapy—completely preventable via pre-breeding DNA screening",
      "Primary Lens Luxation (PLL; ADAMTS17:c.1473+1G>A) — a painful, acute inherited dislocation of the ocular lens that can cause secondary glaucoma and blindness; detected in 13.6% (3/22) of tested German Hunting Terriers in a 2016 panel study (with heterozygous carriers also carrying a small elevated risk); controlled via formal pre-breeding DNA testing plans so two carriers are never mated together",
      "Hunting and fieldwork trauma — lacerations, puncture wounds, fractured teeth, eye scratches, and earth-collapse or wild-boar injuries inherent to bold underground and big-game hunting work",
      "Woodland parasite and vector-borne disease exposure — heightened exposure to ticks, fleas, intestinal worms, and rural hunting pathogens (such as leptospirosis or Aujeszky's disease / pseudorabies in regions with wild boar)",
      "Eyelid conformation faults (entropion and ectropion), dental wear/trauma, ear-canal debris from earthwork, and overweight in under-exercised companions"
    ],

    preventiveCare: [
      "Insist on documented pre-breeding DNA clearances for both parents covering Exercise-Induced Metabolic Myopathy (ACADVL:c.1728C>A — ideally both parents DNA-clear, and never carrier-to-carrier) and Primary Lens Luxation (ADAMTS17:c.1473+1G>A — if one parent is a carrier, the mate must be DNA-clear).",
      "Inspect eyes, ears, skin, paws, and teeth carefully after every hunting or woodland outing, seeking prompt emergency ophthalmic care if sudden squinting, cloudiness, or eye redness develops (potential lens luxation).",
      "Maintain core vaccinations (including rabies and leptospirosis for hunting terriers), diligent deworming two to three times yearly, and year-round tick, flea, and heartworm prevention—strictly avoiding raw wild-boar meat in pseudorabies-endemic regions.",
      "Keep adults lean on measured rations, trim fast-growing nails regularly, brush teeth several times weekly, and schedule annual veterinary wellness checks."
    ],

    recommendedScreenings: [
      "DNA test for Primary Lens Luxation (PLL; ADAMTS17:c.1473+1G>A) prior to breeding (formal breeding control plan in Germany and Scandinavia—at least one parent must be DNA-clear)",
      "DNA test for Exercise-Induced Metabolic Myopathy (EIMM / VLCAD deficiency; ACADVL:c.1728C>A) prior to breeding (formal breeding control plan in Germany and Scandinavia—ideally both parents DNA-clear)",
      "Veterinary ophthalmic examination (checking for eyelid faults, entropion/ectropion, and lens stability) and complete 42-tooth dentition/bite evaluation prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and inspect regularly for field-related tooth wear or fractures to preserve the strong 42-tooth scissor bite.",

    earCare:
      "Inspect the high-set V-shaped semi-drop ears weekly—and after every earth or woodland run—to clear soil, burrs, wax buildup, and moisture before outer ear infections develop.",

    skinCare:
      "Brush weekly (hand-stripping denser rough wire coats periodically) and inspect the thick, tight fold-free skin thoroughly after outdoor work for ticks, briar cuts, or puncture wounds."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active, licensed hunters needing a fearless, compact 7.5-to-10-kg all-purpose specialist for underground earthwork, wild boar, deer driving, blood-tracking, and water retrieving",
      "Highly experienced working-dog or terrier handlers living in rural or spacious fenced homes able to commit 90 to 120 minutes or more daily to vigorous field sports, tracking, or earthdog training",
      "Consistent, energetic, firm-yet-fair leaders who appreciate an intensely devoted, rustic, low-fuss working partner"
    ],

    notIdealFor: [
      "Purely companion pet buyers, first-time dog owners, or sedentary households—national hunting and canine welfare authorities explicitly warn against keeping a Jagdterrier solely as a casual house pet",
      "City apartments, close noise-sensitive neighbours, or owners unable to supply demanding daily physical and scent-working outlets",
      "Homes with cats, rabbits, poultry, or small pets, or casual dog-park goers expecting easygoing sociability with strange dogs",
      "Families with rough or unsupervised young children"
    ]
  },

  funFacts: [
    "Born in Germany after World War I when dedicated hunters split from the show Fox Terrier movement, the Jagdterrier traces its foundation to four black-and-tan terriers gifted by zoo director Lutz Heck to co-founder Walter Zangenberg.",
    "In German, 'Jagd' literally means 'to hunt' (pronounced 'Yahk Terrier'), and its working devotion remains uncompromising: German breeding regulations still restrict breeder registration strictly to licensed hunters, and roughly 99% of French Jagdterriers work actively in the hunting field.",
    "To ensure a Jagdterrier can squeeze down tight fox and badger burrows without losing lung power, its ribcage must follow exact working proportions—chest depth 55 to 60% of shoulder height and chest circumference 10 to 12 cm greater than its height.",
    "In 2018, Swiss and German geneticists solved a puzzling post-exercise muscle-pain syndrome in Jagdterriers by discovering the first known canine ACADVL gene mutation (c.1728C>A)—creating a DNA test that prevents affected puppies and providing a medical model for human VLCAD fatty-acid deficiency.",
    "France has become the largest breeding hub for the Jagdterrier in Europe since the first dogs arrived from Germany in 1965, registering roughly 1,100 puppies across 200 litters every year."
  ],

  faq: [
    {
      question: "What is a Jagdterrier?",
      answer:
        "The Jagdterrier (Deutscher Jagdterrier or German Hunting Terrier) is a compact, fearless, dark-coated all-purpose working hunting terrier developed in Germany after World War I for underground earthwork on fox and badger, wild boar, flushing, blood-tracking, and water retrieving."
    },
    {
      question: "How tall and heavy is a Jagdterrier?",
      answer:
        "Both adult males and females stand strictly 33 to 40 cm at the withers, with working males typically weighing 9 to 10 kg and females weighing 7.5 to 8.5 kg."
    },
    {
      question: "How long does a Jagdterrier live?",
      answer:
        "A tough, hardy working terrier, the Jagdterrier has a typical life expectancy of 10 to 12 years with preventive veterinary care, genetic screening, and careful fieldwork safety."
    },
    {
      question: "Is a Jagdterrier a good family pet or apartment dog for first-time owners?",
      answer:
        "No. While deeply loyal and affectionate with its own handler, its extraordinary hunting drive, high energy (90 to 120 minutes or more daily), vocal alertness, and strong-willed intensity make it unsuitable as a purely companion pet, apartment dog, or choice for first-time owners."
    },
    {
      question: "How much grooming and shedding should I expect from a Jagdterrier?",
      answer:
        "Coat upkeep is straightforward: both the dense hard rough (wire) and coarse smooth varieties shed moderately and need weekly brushing, occasional baths when muddy, regular nail trims, weekly ear checks after woodland runs, and periodic hand-stripping for denser rough coats."
    },
    {
      question: "Are Jagdterriers good with other dogs, cats, and strangers?",
      answer:
        "Generally they require vigilant management: bred for extreme prey and game drive, they are unsafe with cats, rabbits, rodents, or poultry, naturally cautious with unfamiliar strangers, and can be intense with strange dogs—requiring firm, calm, thorough early puppy socialization."
    },
    {
      question: "What coat types and colours do Jagdterriers come in?",
      answer:
        "Two dense weatherproof coat textures exist—hard rough (wire) and coarse smooth—in black, dark brown, or greyish-black with crisp yellow-red (tan) markings on the eyebrows, muzzle, chest, legs, and tail base (with small white markings on the chest and toes tolerated)."
    },
    {
      question: "What are the main health concerns for a Jagdterrier?",
      answer:
        "Overall a remarkably rustic, hardy breed, its two primary DNA-testable hereditary conditions are Exercise-Induced Metabolic Myopathy (ACADVL:c.1728C>A, causing post-exercise muscle pain, weakness, and dark-brown urine) and Primary Lens Luxation (ADAMTS17:c.1473+1G>A, a painful eye-lens dislocation)—both controlled via formal pre-breeding DNA screening—alongside hunting trauma and woodland parasite vigilance."
    }
  ],

  references: [
    "fci-jagdterrier-official-standard",
    "fci-jagdterrier-nomenclature",
    "djt-club-zuchtordnung-2026",
    "skk-tysk-jaktterrier-profile",
    "scc-terrier-de-chasse-allemand-profile",
    "akc-jagdterrier-breed-profile",
    "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
    "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
    "danish-swedish-farmdog-pll-adamts17-study-2011",
    "pubmed-gould-2011-adamts17-lens-luxation",
    "wikimedia-deutscher-jagdterrier-maxi-arand",
    "wikimedia-jagdterrier-223-pleple2000"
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
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Official multilingual names: DEUTSCHER JAGDTERRIER (DE), GERMAN HUNTING TERRIER (EN), TERRIER DE CHASSE ALLEMAND (FR), TERRIER CAZADOR ALEMÁN (ES)"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Also known as German Hunt Terrier."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Tysk jaktterrier."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Uses official German club abbreviation 'DJT'."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified across FCI Nomenclature No. 103, AKC, SKK, and DJT-Club."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "FCI CLASSIFICATION: Group 3 Terriers; Section 1 Large and medium sized Terriers; With working trial."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "AKC Foundation Stock Service (assigned Terrier Group designation)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany."
        },
        {
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: GERMANY."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country of origin (Germany) verified directly from FCI Standard No. 103 and FCI Nomenclature No. 103."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "Neither FCI Standard No. 103, DJT-Club, SKK, nor SCC restricts origin to a single German federal state or sub-region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY (post-WWI split from Fox-Terrier Club; Rudolf Frieß, Walter Zangenberg, Carl-Erich Grünewald, Dr. Herbert Lackner; Lutz Heck's 4 black-and-tan terriers; Old English Wirehaired & Welsh Terrier crosses; 1926 club founding), UTILIZATION, GENERAL APPEARANCE, IMPORTANT PROPORTIONS"
        },
        {
          id: "fci-jagdterrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-12-02"
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Requires German kennel-registered breeders to hold a valid German hunting licence (Jahresjagdschein) and pass hunting breeding trials."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "99% hunting utilization in France; 1965 first imports; ~1,100 LOF births / 200 litters per year since 1994; notes Dachshund and Pinscher historical influence."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Pronunciation 'Yahk Terrier'; AKC FSS since June 2014; Earthdog eligibility January 1, 2016."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesized in original prose from FCI Standard No. 103 (2015), FCI Nomenclature No. 103, DJT-Club Zuchtordnung (2026), SCC, SKK, and AKC."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (chest circumference 10-12 cm > height; body insignificantly longer than height; chest depth 55-60% of height), HEAD (elongated slightly wedge-shaped, flat skull broad between ears, slightly marked stop, strong jaw/chin, tight pigmented lips, black nose or brown in brown dogs, big teeth in complete 42-tooth scissor bite; missing teeth except M3 disqualified), EYES (dark small oval deep tight lids; entropion/ectropion/heterochromia/blue/spotted disqualified), EARS (high-set V-shaped semi-drop), TAIL (docked ~1/3 where legal or natural horizontal/slightly sabre, never over back), SKIN (thick tight fold-free), COAT (plain dense; hard rough or coarse smooth), COLOUR (black, dark-brown, or greyish-black with yellow-red markings; light/dark mask; minor chest/toe white tolerated; departures disqualified)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All anatomical proportions, ribcage metrics, complete 42-tooth dentition, coat textures, colours, and disqualifications follow FCI Standard No. 103 (2015)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at the withers: Males: 33 to 40 cm. Females: 33 to 40 cm. (Over- and undersized disqualified.)"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Mankhöjd är ca 33–40 cm."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Taille: 33 à 40 cm."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 13-16 inches."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of centimetres (33 to 40 cm for both sexes) from country-of-origin FCI Standard No. 103 (2015)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Storlek och utseende: Vikt är för hanar 9–10 kg och tikar 7,5–8,5 kg."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "SCC description notes 7 to 10 kg overall."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "FCI Standard No. 103 (2015) states weight should be according to build, neither too light nor too heavy, omitting numeric bounds."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "AKC FSS profile separately lists 17-22 pounds."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of kilograms (males 9 to 10 kg, females 7.5 to 8.5 kg) from the official Swedish Kennel Club (SKK) profile, noting FCI Standard No. 103 (2015) omits numeric weight."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 10-12 years."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified directly from AKC breed profile."
    },

    "physical.sheddingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Plain, dense; hard rough hair or coarse smooth hair."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Some rough-coated dogs require regular trimming/hand-stripping."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from dense double-coated rough and smooth terrier jackets."
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Lips: Tight and well pigmented."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Tight, well-pigmented lips keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Courageous and hard, takes pleasure in work, enduring, vital, full of temperament, reliable, sociable and trainable, neither shy nor aggressive."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Very high hunting drive and game sharpness ('viltskärpa'); tough, lively, willing to work, demanding; unsuitable solely as a companion pet; difficult if under-stimulated or untrained."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Strong-willed, wary with strangers, good guardian, devoted to owner, energetic and firm handler needed from puppyhood; lack of early socialization fuels aggressive reputation."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Very high hunting drive, high activity, demanding working terrier"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Strong-willed, wary of strangers, devoted to handler, good guardian, overflow of energy"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting extreme working energy, intense prey/dog drive, stranger watchfulness, handler loyalty, and high trainability in experienced hands."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Weekly grooming, occasional bath, regular nail trims, regular ear checks and toothbrushing, high-energy play/swimming/hiking/agility/obedience/rally"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Regular trimming/hand-stripping for some rough coats, consistent experienced upbringing, intense hunting/activity needs"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Firm energetic leadership and early socialization from day one"
        }
      ],
      verifiedOn: null,
      note:
        "General working-terrier care emphasizing intense daily fieldwork/sport outlets, firm early socialization, and straightforward coat and post-field hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Hög (high); needs extensive activity and legitimate outlets for hunting instincts to thrive."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Possesses an overflow of energy that must be channelled through demanding daily exercise."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "High-drive working hunting terrier requiring extensive daily physical and mental work"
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
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Vivre en ville: Notes cities are not its preferred terrain and it remains an all-game hunting dog above all."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Explicitly states the breed is unsuitable as a purely companion pet ('inte lämplig som enbart sällskapshund')."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Recommends fenced backyard play alongside vigorous daily outings."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural or suburban house with tall, dig-proof fencing suits this high-drive hunting terrier."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Alimentation & Santé: Rustic dog unaffected by harsh climatic conditions."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Thick tight skin and plain dense hard rough or coarse smooth double coat."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Under-stimulated Jagdterriers become difficult for their surroundings."
        }
      ],
      verifiedOn: null,
      note: "Editorial assessment based on intense working energy and boredom-driven restlessness."
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Nutrition: Quality age-appropriate food; some dogs are prone to getting overweight so monitor calories and treats; fresh water always available."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Alimentation: Adjust rations to age and seasonal hunting activity level."
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Demonstrates that oral L-carnitine, CoQ10, and low-long-chain-fatty-acid / high-carbohydrate diets did not improve clinical signs in ACADVL-affected dogs."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Grounded in AKC, SCC seasonal working-ration guidance, and the 2019 EIMM clinical follow-up study."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard small working-breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "G3 2018 (PMC5940147, PMID 29491033): Identifies autosomal-recessive ACADVL:c.1728C>A (p.Tyr576*) nonsense variant causing Exercise-Induced Metabolic Myopathy (EIMM / VLCAD deficiency) in German Hunting Terriers (10/10 affected A/A; 29/110 controls = 26.4% C/A carriers)."
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Tierarztl Prax 2019 (PMID 31814088): 1-year follow-up of 9 affected Jagdterriers confirming persistent post-exercise stiffness/myalgia/myoglobinuria despite L-carnitine/CoQ10/diet therapy."
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "PLoS ONE 2016 (PMC4985128): Detects ADAMTS17 c.1473+1G>A Primary Lens Luxation mutation in 3/22 (13.6%) tested German Hunting Terriers."
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "Vet Ophthalmol 2011 (PMID 22050825): Characterizes widespread terrier ADAMTS17 PLL splice mutation and notes low elevated PLL risk even in heterozygous carriers."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "DJT-Club Zuchtordnung (2026-04-25): Anlage 3 (Zuchtplan Primäre Linsenluxation / PLL) and Anlage 11 (Zuchtplan Myopathie-PCR)."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Hälsa: Highlights DNA-testable Primary Lens Luxation (carrier only mated to clear) and Myopathy (club recommends both parents DNA-clear)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes peer-reviewed ACADVL EIMM and ADAMTS17 PLL genetics publications alongside DJT-Club (2026) and SKK breeding-hygiene plans without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "ACADVL:c.1728C>A Exercise-Induced Metabolic Myopathy (26.4% carrier rate in 110 German controls)"
        },
        {
          id: "pubmed-muhlhause-2019-jagdterrier-eimm-followup",
          role: "verified",
          locator: "Persistent clinical myopathy/myoglobinuria in affected dogs"
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "ADAMTS17 Primary Lens Luxation (3/22 = 13.6% in tested German Hunting Terriers)"
        },
        {
          id: "pubmed-gould-2011-adamts17-lens-luxation",
          role: "verified",
          locator: "ADAMTS17 PLL clinical risk and low heterozygote risk"
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Entropion and ectropion listed as disqualifying ocular faults"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Rustic hardiness with routine deworming (2-3x/year) and hunting vaccination vigilance"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies the two DNA-tested hereditary disorders (ACADVL EIMM and ADAMTS17 PLL) alongside hunting trauma, woodland pathogens, and ocular/weight precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Check parental DNA status for PLL and Myopathy before purchasing a puppy"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "Deworm 2-3 times per year and maintain veterinary vaccinations"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trims, toothbrushing, and weight monitoring"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to working Jagdterriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "Formal DJT-Club breeding plans: Anlage 3 (Primary Lens Luxation / PLL DNA control plan) and Anlage 11 (Myopathy PCR control plan)."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "DNA screening for PLL (carrier only mated to DNA-clear) and Myopathy (club recommends both parents DNA-clear)."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Complete 42-tooth scissor bite and eyelid soundness (no entropion/ectropion) checked for breeding."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Summarizes German DJT-Club (2026) and Swedish SKK pre-breeding DNA screening protocols without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed regularly."
        },
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Big teeth in a complete 42-tooth scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-jagdterrier-breed-profile",
          role: "cited",
          locator: "Check ears regularly to prevent wax buildup, debris, and infection."
        }
      ],
      verifiedOn: null,
      note: "Routine semi-drop ear inspection guidance, especially after earthwork."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "cited",
          locator: "Thick, tight, fold-free skin under dense rough or smooth coat."
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Periodic trimming/hand-stripping for some rough-coated dogs."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and fieldwork wound-inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "cited",
          locator: "Not suitable solely as a companion pet; needs high activity, hunting outlets, and consistent experienced owner"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "cited",
          locator: "99% hunting use; not suited to city life; requires energetic firm owner from puppyhood"
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "cited",
          locator: "German kennel breeding restricted to licensed hunters"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting intense working-hunter specialization and clear unsuitability for novice owners, apartments, or purely sedentary pet homes."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Post-WWI origin, Lutz Heck's 4 black-and-tan foundation terriers gifted to Walter Zangenberg, and exact earthdog ribcage metrics (55-60% chest depth; circumference 10-12 cm > height)."
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "German 'Jagd' = to hunt; pronounced 'Yahk Terrier'."
        },
        {
          id: "djt-club-zuchtordnung-2026",
          role: "verified",
          locator: "German kennel breeding restricted to holders of a valid German annual hunting licence."
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "99% hunting use in France; ~1,100 annual LOF births across ~200 litters since 1994 (largest in Europe)."
        },
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "2018 discovery of the first known canine ACADVL mutation (c.1728C>A) providing a DNA test and comparative human VLCAD model."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified historical, etymological, anatomical, demographic, and molecular-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-jagdterrier-official-standard",
          role: "verified",
          locator: "Origin (Germany), height (33-40 cm), two coat textures (hard rough / coarse smooth), black/dark-brown/greyish-black with yellow-red markings"
        },
        {
          id: "skk-tysk-jaktterrier-profile",
          role: "verified",
          locator: "Weight (9-10 kg males / 7.5-8.5 kg females), unsuitability solely as companion pet, PLL and myopathy DNA testing"
        },
        {
          id: "akc-jagdterrier-breed-profile",
          role: "verified",
          locator: "Lifespan (10-12 years), weekly brushing, nail/ear/dental upkeep"
        },
        {
          id: "pmc-lepori-2018-jagdterrier-acadvl-myopathy",
          role: "verified",
          locator: "ACADVL:c.1728C>A Exercise-Induced Metabolic Myopathy"
        },
        {
          id: "danish-swedish-farmdog-pll-adamts17-study-2011",
          role: "verified",
          locator: "ADAMTS17 Primary Lens Luxation"
        },
        {
          id: "scc-terrier-de-chasse-allemand-profile",
          role: "verified",
          locator: "Firm early socialization, stranger wariness, and working hunting focus"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize FCI Standard No. 103, DJT-Club (2026), SKK, SCC, AKC, and peer-reviewed ACADVL/ADAMTS17 studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
