import type { Breed } from "../schema/breed.types";

export const porcelaine: Breed = {
  slug: "porcelaine",
  name: "Porcelaine",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien de Franche-Comté",
    "Briquet Franc-Comtois",
    "Porcelaine de Lunéville"
  ],

  group: "Medium-Sized Scenthounds (Hounds)",

  origin: {
    country: "France",
    region: "Franche-Comté"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Porcelaine_Hound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Porcelaine_Hound.jpg",
      title: "Porcelaine Hound.jpg",
      description:
        "Outdoor view of a mature female Porcelaine showing her glossy white coat dotted with rounded orange spots over dark-marbled skin, lean sculpted head, dark gentle eyes, and thin inward-curling orange-speckled drop ears.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2017-12-09",
      uploadedOn: "2018-01-27",
      width: 2357,
      height: 2272,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Porcelaine_Hound.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Porcelaine_2009_pl2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Porcelaine_2009_pl2.jpg",
      title: "Porcelaine 2009 pl2.jpg",
      description:
        "Side profile of a Porcelaine in Katowice, highlighting its sleek medium-sized athletic build, deep chest, well-sloped muscular shoulders, lean legs, smooth tapering tail, and glossy white-and-orange coat.",
      creator: "Pleple2000",
      uploader: "Pleple2000",
      capturedOn: "2009-03-20",
      uploadedOn: "2009-04-03",
      width: 2740,
      height: 1944,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Pleple2000, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Porcelaine_2009_pl2.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "An ancient, finely chiselled medium-sized French scenthound from Franche-Comté, named for the luminous porcelain-like gloss of its smooth white coat over dark-marbled skin and valued for fast hare-trailing stamina, a musical hunting voice, and a sweet, docile character.",

    description:
      "The Porcelaine is an elegant, lean, and remarkably agile medium-sized French scenthound whose refined looks mask real toughness across steep rocky hillsides and thick woodland cover. Measuring 55 to 58 cm at the withers in males and 53 to 56 cm in females on straight parallel limbs, long sloping galloping shoulders, and classic elongated tight-toed French hound feet, it moves with a bright, effortless, enduring gallop. Its long, lean, pear-shaped head pairs a broad flat skull and rounded occiput with a moderate stop, a finely modelled muzzle curving very slightly near the tip, a jet-black nose, neat black-rimmed non-drooping lips, dark gentle eyes tucked beneath the brow arches, and thin, finely curled-in ('papillotées') drop ears set narrowly at or below eye level that reach the tip of the nose. Wearing a thin, close-lying, shining white single coat without undercoat—marked with rounded orange spots (never a full mantle) and hallmark orange ticking on the ears over supple black-spotted skin that creates a translucent glaze effect—the Porcelaine combines relentless outdoor trailing drive with calm, loving manners inside an active home.",

    history:
      "Considered one of the oldest surviving French scenthound breeds, the Porcelaine developed in eastern France's Franche-Comté region near the Swiss border, where white-and-orange hounds were kept before the French Revolution at the abbeys of Luxeuil and Cluny and by the Choiseul family. Tracing its roots to the royal white hunting packs ('Blancs du Roy') through the historic Grands Saint-Hubert Blancs de Lorraine—and recorded in 1844 as 'Briquets Francs-Comtois' and 'de Lunéville'—the breed suffered severe declines after both the French Revolution and World War II. Dedicated French and Swiss breeders rebuilt the line using surviving Swiss stock and selective crosses with Somerset Harriers, Gascon-Saintongeois, and Billys to restore vigour while keeping its classic white hare-hound type. In the mid-1800s, the French hunting writer Marquis de Foudras gave the breed the name 'Porcelaine' to describe the luminous, glazed shine of its coat over dark-marbled skin—referring purely to porcelain's sheen, never to delicacy. Full international recognition arrived in October 1964, Sweden recorded its first Porcelaine in 2012, and early recognition in the United States followed in April 2017. Today, it remains a prized hare, roe-deer, and wild-boar hound in France and Italy while gaining fans in nosework, tracking, and active family homes.",

    originalPurpose:
      "Trailing and driving small game—especially hare—toward waiting hunters across steep, rocky ground in Franche-Comté, as well as hunting roe deer and wild boar singly, in pairs, or in packs.",

    currentRoles: [
      "Working scenthound for hare, roe deer, and wild boar (solo, in pairs, or in packs)",
      "Blood-tracking, nosework, and scent-detection partner",
      "Athletic companion for energetic rural or suburban outdoor families",
      "Candidate for therapy, medical-alert, and search-and-rescue work"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 55,
        max: 58
      },
      female: {
        min: 53,
        max: 56
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 55,
        max: 62
      },
      female: {
        min: 55,
        max: 62
      }
    },

    lifespanYears: {
      min: 12,
      max: 13
    },

    coatType:
      "Short, smooth, thin, close-lying, and brightly shining single coat without undercoat or bare spots, covering fine, supple skin marbled with dark pigment patches. Light-reflecting white hairs over dark skin spots and orange markings produce its signature porcelain-like sheen (thick or harsh coats are disqualified).",

    coatLength: "Short",

    coatColors: [
      "Very white with rounded orange spots (never spreading into an orange mantle), usually sitting over dark-pigmented skin spots",
      "Characteristic fine orange ticking or flecking across the thin drop ears",
      "An orange mantle, mahogany or overly dark orange spots, greyish spots, or spots mixed with black hairs are disqualified (very pale spots or an entirely white coat are undesirable though not disqualifying)"
    ],

    sheddingLevel:
      "Moderate; the thin, smooth, undercoat-free single coat sheds lightly to moderately throughout the year and clears loose hair readily with brushing or an occasional bath",

    droolingLevel:
      "Low; tidy black-rimmed upper lips covering the lower without thickness or drooping and a lean, taut slight dewlap keep drooling minimal",

    distinctiveFeatures: [
      "Refined, finely chiselled medium-sized French scenthound built for speed and sure-footed agility over steep, rocky country",
      "Stands 55 to 58 cm at the withers in males (with an allowance up to 60 cm for exceptional stud males) and 53 to 56 cm in females",
      "Adult working weight generally ranges from 55 to 62 pounds",
      "Distinctive long, lean, pear-shaped head with a broad flat skull between the ears, rounded occiput, moderate stop, and straight muzzle bridge curving very slightly at the end",
      "Large jet-black nose with wide nostrils, black mucous membranes, and neat non-drooping lips (pale nose, light eyes, or excessive loss of pigment are disqualified)",
      "Dark, gentle, intelligent eyes set beneath the brow arches giving the prized sweet 'Porcelaine expression'",
      "Very thin, pointed, finely inward-curling ('papillotées') drop ears set narrowly at or below eye level, reaching the nose tip and typically flecked with orange",
      "Fairly long, light neck with a slight taut lean dewlap, clear withers, straight broad back, muscular loins, slightly sloping croup, deep medium-width chest, and full slightly tucked flanks",
      "Medium-length tail sturdy at the base and tapering cleanly to the tip, carried with a gentle curve and free of coarse off-standing 'ears of grain' hairs (brushy tail hair is disqualified)",
      "Lean parallel legs, long well-sloped galloping shoulders, elongated fine tight-toed French hound feet with tough pads, and a luminous white single coat over black-marbled skin"
    ]
  },

  temperament: {
    traits: [
      "Sweet-natured, gentle, docile, and deeply loving with owners, family, friends, and children—happy to stay close and share daily home life",
      "Bold, energetic, sturdy, and determined on a scent trail outdoors, combining rapid speed with a sharp nose",
      "Notably quiet indoors or in its resting area (rarely a nuisance barker), yet possessing a rich, musical carrying bay when trailing game",
      "Friendly, responsive, and easy to manage once its strong daily exercise and scent-work needs are met, often taking smoothly to housebreaking and crate training",
      "Independent and powerfully scent-driven outdoors, making off-leash recall unreliable near wildlife or roads without secure fencing or GPS tracking",
      "Bred historically to live and hunt in cooperative packs, though pets living closely with one family can occasionally show possessiveness around other dogs unless guided early",
      "Never timid, shy, or aggressive; pronounced shyness or aggression is untypical and disqualified"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 2,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; one of the fastest and most driven medium-sized French scenthounds, needing generous daily brisk walks, fenced running, and structured nosework to stay calm and content",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Scent tracking, blood-tracking, nosework, and organized hunting tests",
        "Long daily countryside walks, trail hikes, or jogging on a secure leash",
        "Energetic free running, fetch, or disc play inside a tall, securely fenced yard",
        "Swimming, agility, rally, obedience, and indoor hide-and-seek scent games"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Simple, low-upkeep single coat—brush once a week with a soft bristle brush or rubber hound mitt to lift dead hair and keep its porcelain shine.",

      bathing:
        "Bathe occasionally when visibly dirty—or during seasonal sheds to clear loose hair quickly—with a mild canine shampoo.",

      notes: [
        "Check and gently dry the long, very thin, inward-curling drop ears weekly—and after every wet forest walk—to prevent wax buildup, burrs, grass seeds, or ear infections.",
        "Trim strong, fast-growing nails regularly with clippers or a grinder so the elongated tight-toed feet stay healthy.",
        "Use a snug insulated dog coat during cold or freezing winter walks, since the thin single coat lacks a warm undercoat.",
        "Brush teeth several times a week with enzymatic dog toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; docile, responsive, and eager to please indoors (usually housebreaking and crate-training smoothly), though its intense outdoor scenting drive requires strict leash habits and patient recall training",

      tips: [
        "Begin upbeat, reward-based training early in puppyhood to build solid obedience, polite leash walking, and calm manners around other dogs.",
        "Keep the dog on a secure leash outside fenced areas—or use a GPS tracking collar during legitimate rural hunting—because a fresh hare or deer trail quickly overrides recall.",
        "Channel its exceptional nose every day through nosework, tracking, or scent-search games to curb restlessness.",
        "Guide any early resource guarding or dog-to-dog possessiveness calmly and consistently in multi-dog homes."
      ],

      socialization:
        "Early, positive exposure to varied people, calm dogs, children, city noises, and regular ear handling preserves its naturally gentle, confident character."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Mild and temperate four-season countryside climates similar to eastern France's hills and mountain foothills",
        "Warm sunny days call for shifting vigorous runs to cool mornings or evenings with reliable shade, fresh drinking water, and sun awareness for pale skin",
        "Cold winter weather requires a well-fitted warm dog jacket outdoors and cosy indoor bedding, as its thin single coat offers little insulation against freezing temperatures"
      ],

      aloneTimeTolerance:
        "Low to moderate; sociable from its pack-hound roots and fond of human closeness, a Porcelaine does best alongside active people or friendly canine companions rather than sitting alone indoors all day."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality dog food suited to active medium-to-large sporting and hunting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals per day up to around six months of age to support steady, lean bone and joint growth.",
      adult:
        "Two measured meals per day on a regular routine to fuel galloping stamina and comfortable digestion.",
      senior:
        "Two portion-controlled meals per day matched to slower metabolism and senior joint care."
    },

    guidelines:
      "Measure every portion carefully to keep the Porcelaine lean, athletic, and finely muscled without extra body fat—staying trim protects hip joints and its light gallop. Active hunting hounds covering steep, rocky terrain burn far more energy and need higher protein and calorie density than moderately active family pets. Count training treats within the daily allowance and keep clean fresh water available at all times.",

    considerations: [
      "Watch calorie intake closely in companion homes, since less active dogs can put on weight easily if overfed.",
      "Split daily adult rations into two smaller meals and encourage calm rest before and after eating as a sensible deep-chested hound precaution against bloat (GDV).",
      "Feed growing puppies a balanced medium-to-large growth formula to support healthy hip development, and switch gradually between foods over five to seven days."
    ],

    note:
      "Daily calorie needs differ sharply between active hunting Porcelaines and moderately active household companions. Consult a veterinarian to set tailored portions."
  },

  health: {
    overview:
      "The Porcelaine is widely viewed as a sturdy, hardy, clean-limbed French scenthound with a typical lifespan of 12 to 13 years and no mandatory national pre-breeding genetic test panel currently established. Because numbers remain small outside France and Italy, large peer-reviewed breed-wide disease surveys are scarce. Available breed health guidance notes developmental hip dysplasia as a sensible orthopaedic precaution common to active medium-to-large hounds, alongside practical ear- and coat-linked care: weekly checks of its long, thin, inward-curling drop ears to prevent outer ear infections, deep-chested bloat (GDV) mealtime habits, winter coat protection, and post-hunt tick or scrape checks.",

    commonConditions: [
      "Hip dysplasia — developmental hip-joint looseness noted in breed health guidance as a prudent orthopaedic precaution for active medium-to-large hounds, checked via elective pre-breeding X-rays",
      "Outer ear infections (otitis externa) — ear-shape-linked risk tied to long, very thin, inward-curling drop ears that can trap moisture, wax, burrs, or grass seeds",
      "Cold sensitivity and pale-skin sun irritation — coat-linked considerations resulting from a thin, short, undercoat-free white single coat",
      "Gastric dilatation-volvulus (GDV / bloat) — general acute, life-threatening stomach twisting precaution relevant to athletic, deep-chested hounds",
      "Fieldwork scrapes and tick exposure — paw wear, brush scratches, and ticks picked up during active woodland and rocky-hill hunting"
    ],

    preventiveCare: [
      "Choose responsible breeders who share multi-generation pedigrees, parental veterinary health records, and any available elective hip X-ray results.",
      "Check and gently dry the thin, inward-curling drop ears every week—and after every wet outdoor walk—to prevent wax buildup and ear infections.",
      "Keep the dog lean and fit on measured rations split into two daily adult meals, use a warm jacket on freezing winter walks, and brush teeth regularly.",
      "Inspect feet, pads, and smooth skin for ticks, thorns, or scrapes after forest outings, and keep up annual veterinary wellness exams, core vaccines, and year-round parasite prevention."
    ],

    recommendedScreenings: [
      "No mandatory national pre-breeding health test panel is currently established; consider elective radiographic hip dysplasia evaluation prior to breeding as a sensible medium-to-large hound precaution",
      "Routine veterinary eye, dental, and heart wellness checks prior to breeding and each year"
    ],

    dentalCare:
      "Brush teeth several times a week with enzymatic dog toothpaste and schedule regular veterinary dental checks to keep the jaws, teeth, and dark gums healthy.",

    earCare:
      "Inspect the long, thin, inward-curling drop ears weekly—and after every wet hunting outing—for wax, moisture, burrs, grass seeds, or redness, cleaning gently with a veterinarian-approved solution when needed.",

    skinCare:
      "Run hands over the fine, supple, black-marbled skin and glossy white single coat after trail walks to spot ticks, brush scratches, or sun sensitivity early."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active hare, deer, or wild-boar hunters and nosework or tracking enthusiasts looking for a fast, musical, high-visibility white scenthound",
      "Energetic rural or suburban families with tall, securely fenced yards able to supply 60 to 120 minutes daily of brisk walks, hikes, and scent games",
      "Owners wanting a gentle, affectionate, notably quiet indoor dog with simple coat care who love vigorous outdoor activity",
      "Experienced hound owners drawn to rare heritage French breeds or therapy and search-and-rescue work"
    ],

    notIdealFor: [
      "City apartments or low-activity households unable to meet high daily exercise and scent-work demands",
      "Owners hoping for dependable off-leash walks in unfenced woods or parks around wildlife",
      "Homes with loose outdoor small animals such as rabbits or poultry, given its intense hare-hunting drive",
      "Cold outdoor-only living without winter coat protection and indoor family inclusion"
    ]
  },

  funFacts: [
    "In the mid-1800s, French hunting author Marquis de Foudras named the breed 'Porcelaine' because translucent white hairs over black-marbled skin and orange ear ticking give its glossy coat the glazed brilliance of fine French porcelain—though its athletic build is anything but fragile.",
    "Before becoming known as the Porcelaine, the breed was recorded in 1844 as the 'Briquet Franc-Comtois,' tracing its roots back to royal white hunting packs ('Blancs du Roy') and the eastern French abbeys of Luxeuil and Cluny.",
    "Its bright white coat plays a practical role in steep mountain country, helping French hunters track a fast-moving Porcelaine from afar against dark rocky ridges and thick brush.",
    "Even though it owns a rich, carrying, musical baying voice on a scent trail, the Porcelaine is prized for staying notably quiet indoors or at rest rather than barking constantly.",
    "A classic breed detail sets its tail apart from coarser hounds: the smooth tapering tail must be completely free of coarse, off-standing hairs shaped like 'ears of grain.'"
  ],

  faq: [
    {
      question: "What is a Porcelaine?",
      answer:
        "The Porcelaine (formerly Chien de Franche-Comté) is an ancient, refined medium-sized French scenthound from eastern France, celebrated for its glossy white-and-orange coat over black-marbled skin, keen nose, musical hunting voice, and gentle, loving indoor temperament."
    },
    {
      question: "How tall and heavy is a Porcelaine?",
      answer:
        "Adult males stand 55 to 58 cm at the withers (with an allowance up to 60 cm for top stud males), and adult females stand 53 to 56 cm. Adults generally weigh between 55 and 62 pounds."
    },
    {
      question: "How long does a Porcelaine live?",
      answer:
        "Generally a tough, healthy scenthound, the Porcelaine typically lives 12 to 13 years with lean feeding, plenty of exercise, and routine veterinary care."
    },
    {
      question: "Why is the breed called 'Porcelaine'?",
      answer:
        "Its smooth, thin, light-reflecting white hairs lying over black-marbled skin and orange spots—especially across its fine ears—produce a translucent, glazed shine reminiscent of fine porcelain."
    },
    {
      question: "Can a Porcelaine live in an apartment?",
      answer:
        "Usually not. Although quiet, clean, and affectionate inside the home, its high daily exercise needs (60 to 120 minutes of vigorous activity and scent work) and powerful nose-driven roaming instinct fit a house with a securely fenced yard much better than an apartment."
    },
    {
      question: "How much grooming and shedding should I expect from a Porcelaine?",
      answer:
        "Upkeep is minimal: weekly brushing and an occasional bath handle moderate shedding on its thin, smooth, undercoat-free single coat, paired with regular nail trims, frequent toothbrushing, weekly drop-ear checks, and a warm jacket for freezing winter walks."
    },
    {
      question: "Are Porcelaines good with families, children, and training?",
      answer:
        "Yes—they are sweet-tempered, docile, eager to please, affectionate with family and children, and usually easy to housebreak and crate-train indoors. Outdoors, however, their strong scent-trailing drive calls for a secure leash or tall fencing."
    },
    {
      question: "What are the main health concerns for a Porcelaine?",
      answer:
        "Widely regarded as hardy with no mandatory national genetic test panel, its main practical health considerations are hip dysplasia (a prudent medium-to-large hound screening precaution), outer ear infections in its long inward-curling drop ears, winter cold sensitivity, and deep-chested bloat precautions."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-porcelaine-official-standard",
    "fci-porcelaine-nomenclature",
    "scc-porcelaine-profile",
    "club-du-porcelaine-history",
    "akc-porcelaine-breed-profile",
    "akc-porcelaine-marketplace",
    "skk-porcelaine-profile",
    "wikimedia-porcelaine-hound-canarian",
    "wikimedia-porcelaine-2009-pl2-pleple2000"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic entry: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog scientific name verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-porcelaine-profile",
          role: "verified",
          locator: "Historique: Known in 1844 as 'Briquets Francs comtois', race de Porcelaine, dite 'de Luneville'."
        },
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "Confirms historical names 'Briquets Francs Comtois' and 'de Luneville'."
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "History: Also known as the Chien de Franche-Comté."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Historical and regional alternate names verified from SCC, Club du Porcelaine, and AKC; FCI Nomenclature No. 30 uses Porcelaine across all four official languages."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 6 Scenthounds and related breeds. Section 1.2 Medium sized hounds. With working trial."
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Assigned AKC Hound Group designation (FSS since April 2017)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Hound"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group label formulated cleanly without registry names or working-trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "ORIGIN: France."
        },
        {
          id: "scc-porcelaine-profile",
          role: "verified",
          locator: "Historique: Originaire de Franche Comté."
        },
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "Originaire de Franche Comté (Abbeys of Luxeuil and Cluny)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: France"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (France) and region (Franche-Comté) verified from FCI Standard No. 30, SCC, Club du Porcelaine, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "UTILIZATION (Scenthound), GENERAL APPEARANCE (small game driving dog, very distinguished French hound), HEAD, EARS, GAIT, SKIN, COAT, COLOUR"
        },
        {
          id: "fci-porcelaine-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1964-10-26"
        },
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "1844 'Briquets Francs Comtois' / 'de Luneville'; pre-Revolution Luxeuil and Cluny abbeys and Choiseul family; 'Blancs du Roy' / Grands St Hubert Blancs de Lorraine descent; Somerset Harrier, Gascon-Saintongeois, and Billy crosses; mid-19th-century Marquis de Foudras naming; hare, roe deer, and wild boar hunting; porcelain-sheen explanation"
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Near-extinction after French Revolution and WWII; first Swedish registration 2012; nosework and game-tracking roles"
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "FSS since April 2017; therapy, medical-alert, and search-and-rescue aptitude"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (glossy white coat, Franche-Comté St. Hubert hound roots, post-Revolution/WWII reconstruction with Swiss stock)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose from FCI Standard No. 30, FCI Nomenclature No. 30, SCC, Club du Porcelaine, SKK, AKC, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "HEAD (lean finely sculptured long, wide flat skull, rounded occiput, moderate stop, very black nose, nasal bridge straight then slightly arched, non-droopy lips, black mucous membranes), EYES (dark, intelligent sweet expression), EARS (thin, well curled inwards, pointed, reaching muzzle end, set narrow at/below eye line), NECK (fairly long, slight lean tense dewlap), BODY (deep average-width chest, broad straight back, wide muscular loins, slightly slanting croup), TAIL (medium tapering, no coarse off-standing 'ears of grain' hairs, slightly curved), LIMBS/FEET (galloping shoulders, elongated fine tight-toed French hound feet, hard pads), SKIN (fine supple marbled with numerous black spots), COAT (smooth thin close shining without bare patches; harsh/thick disqualified), COLOUR (very white with roundish orange spots never forming mantle, characteristic orange ear ticking), DISQUALIFYING FAULTS"
        },
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "Pear-shaped head ('tête en forme de poire'), 'papillotées' ears, and translucent porcelain glaze effect over black skin spots"
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Short outer coat with no undercoat ('korta täckhår och ingen underull') and translucent hairs mixed among white hairs"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All anatomical proportions, pear-shaped head, inward-curling ears, smooth single coat without undercoat, white-and-orange colour rules, and disqualifications follow FCI Standard No. 30, Club du Porcelaine, and SKK."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "Height: For dogs between 55 and 58 cm (22 to 23,5 inches). For bitches between 53 and 56 cm (21,5 to 22,5 inches). Exception up to 60 cm for top stud males."
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 55-58 cm och tikar 53-56 cm."
        },
        {
          id: "scc-porcelaine-profile",
          role: "verified",
          locator: "Taille: 53 à 58 cm."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.height.metric: 55–58 cm (male), 53–56 cm (female)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in first-stated published unit of centimetres (males 55 to 58 cm, females 53 to 56 cm; stud-male exception up to 60 cm) from FCI Standard No. 30, SKK, SCC, and The Dog API."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Breed Traits: Weight: 55-62 pounds."
        },
        {
          id: "scc-porcelaine-profile",
          role: "cited",
          locator: "SCC lists weight explicitly as unspecified (NP), mirroring FCI Standard No. 30."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 25–28 kg (unsexed)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FCI Standard No. 30 and SCC omit weight; preserved verbatim in pounds (55 to 62 lb) from the AKC Porcelaine breed traits record rather than The Dog API's metric conversion (25–28 kg)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Breed Traits: Life Expectancy: 12-13 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-13 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC Porcelaine breed traits record and The Dog API (12–13 years); FCI Standard No. 30 and SCC omit lifespan."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "COLOUR: Very white with roundish orange spots never forming a mantle, and characteristic orange ticking on the ears."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours returned a generic 17-colour species list including disallowed colours (black, blue, brindle, merle, tricolour, etc.)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official FCI coat-colour rules take precedence over The Dog API's generic species-wide colour list."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Breed Traits: Shedding: Moderate."
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Skötsel: Short thin close-lying coat with no undercoat; a bath easily clears loose hair during shedding."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "Lips: Upper lip covers the lower without being drooping or thick; NECK: little dewlap of tense and lean appearance."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Non-droopy lips and lean, tense slight dewlap keep drooling low."
    },

    "temperament.traits": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Independent, energetic, powerful; fierce hunter yet gentle and affectionate with owners, family, friends, and children; quiet indoors/kennel (not nuisance barkers) with melodious baying call; easily crate-trained and housebroken; notes potential possessiveness with other dogs in household settings alongside pack-hound roots."
        },
        {
          id: "scc-porcelaine-profile",
          role: "verified",
          locator: "Comportement: Very docile character facilitating training ('doté d'un caractère très docile'); primarily a pack/kennel hound."
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Strong hunting drive and acute nose; loves closeness, social, responsive, biddable, and good family companion when active needs are met."
        },
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "DISQUALIFYING FAULTS: Aggressive or overly shy."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: gentle, intelligent, energetic, friendly, work-focused"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-porcelaine-marketplace",
          role: "cited",
          locator: "Energetic, Good with Children, Good with Other Dogs, Eager to Please, Barking Level 2"
        },
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Loves closeness, social, high hunting energy, difficult off-leash due to hunting drive"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family affection, quiet indoor manners paired with melodious hunting bay, high field energy, and independent nose drive."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Weekly grooming, occasional baths, nail clippers/grinder, ear checks, toothbrushing, fenced yard, on-leash walks or GPS tracking collar, swimming/hiking/retrieving/agility/obedience/rally"
        },
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Thin undercoat-free coat offers poor cold protection—good winter jacket may be needed; fenced area, long leashed walks, and nosework/tracking"
        }
      ],
      verifiedOn: null,
      note:
        "General French-scenthound care combining high daily exercise, leash/fence security, and nosework with minimal grooming, ear checks, and winter coat protection."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Exercise: Very active dogs needing a lot of exercise; not recommended for apartments."
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Requires abundant exercise and mental stimulation ('kräver mycket motion, mental stimulans')."
        },
        {
          id: "scc-porcelaine-profile",
          role: "verified",
          locator: "Vivre en ville: Working dog needing space and physical exercise; inactivity does not suit it."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Very active breed needing multiple daily walks, fenced play, hiking, or dog sports"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 120 minutes) matching a fast, high-endurance medium French scenthound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Exercise: Very active dogs, Porcelaines need a lot of exercise, and so are not recommended for people who live in apartments."
        },
        {
          id: "scc-porcelaine-profile",
          role: "cited",
          locator: "Notes it is primarily a kennel/pack hound requiring dedicated space and physical exercise if kept in town."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Exercise: Because of their strong drive to follow their nose, they should have a fenced yard to run in."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Den tunna pälsen skyddar dåligt mot kyla, ett bra vintertäcke kan behövas (thin coat protects poorly against cold; a good winter coat may be needed)."
        },
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "Eastern French origin and smooth, thin, close-lying white single coat."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Loves closeness, social, and needs active engagement"
        },
        {
          id: "scc-porcelaine-profile",
          role: "cited",
          locator: "Pack-hunting heritage living with fellow hounds"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Nutrition: Age-appropriate balanced diet, calorie/weight monitoring since some dogs can become overweight, moderate treats, continuous fresh water."
        }
      ],
      verifiedOn: null,
      note:
        "General medium-to-large sporting-hound veterinary nutrition guidance emphasizing lean athletic condition and deep-chested bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-to-large deep-chested breed life-stage feeding schedule dividing adult rations into two meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Health: Remarkably free from common health conditions; as with most medium to large dogs, hip dysplasia can be of concern."
        },
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Health: Recommended Health Tests from the National Breed Club: No recommended health tests."
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Hälsa: Very few individuals in Sweden prevent statistical national breed health assessment."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Transparently reflects AKC and SKK health summaries—noting general hardiness, hip dysplasia awareness, absence of a mandatory genetic test panel, and scarcity of breed-wide clinical prevalence surveys."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Hip dysplasia as a general medium-to-large breed concern, plus regular ear checks to avoid infection"
        },
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Cold sensitivity due to thin undercoat-free coat"
        }
      ],
      verifiedOn: null,
      note:
        "Lists prudent medium-to-large drop-eared hound precautions (hip dysplasia, drop-ear otitis externa, winter cold sensitivity, deep-chested GDV, fieldwork trauma) rather than established breed-specific genetic disease prevalences."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Regular ear checks, nail trimming, toothbrushing, and responsible-breeder guidance"
        },
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Winter jacket protection in cold weather"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Porcelaines."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Confirms no mandatory national parent-club recommended health tests are currently published."
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Notes hip dysplasia as a prudent medium-to-large breed consideration."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Transparently notes the absence of a mandatory national screening panel alongside prudent elective hip radiographs and routine wellness exams."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed regularly."
        },
        {
          id: "fci-porcelaine-official-standard",
          role: "cited",
          locator: "Black mucous membranes."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Ears should be checked regularly to avoid a buildup of wax and debris which can result in infection."
        },
        {
          id: "fci-porcelaine-official-standard",
          role: "cited",
          locator: "Thin leather, well curled inwards, reaching the end of the muzzle."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "cited",
          locator: "Fine supple skin marbled with black spots beneath thin white single coat."
        }
      ],
      verifiedOn: null,
      note: "General skin, woodland-tick, and white-coat sun-sensitivity inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-porcelaine-breed-profile",
          role: "cited",
          locator: "Not recommended for apartments; needs fenced yard and leash safety; affectionate with family and children; quiet indoors"
        },
        {
          id: "skk-porcelaine-profile",
          role: "cited",
          locator: "Requires abundant daily exercise and nosework; difficult off-leash due to strong hunting drive; needs winter coat in cold climates"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing gentle indoor affection, quietness, and easy grooming against very high daily exercise needs, strong prey/scent drive, and cold sensitivity."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "Mid-19th-century Marquis de Foudras naming, porcelain-sheen explanation (not fragility), 1844 'Briquets Francs Comtois', Luxeuil/Cluny abbeys, 'Blancs du Roy' ancestry, and mountain visibility of white coat"
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Quiet indoors/kennel yet melodious baying call on trail"
        },
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "Disqualification of coarse off-standing 'ears of grain' hair on the tail"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, etymological, behavioural, and anatomical facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-porcelaine-official-standard",
          role: "verified",
          locator: "Origin (France), height (55-58 cm males / 53-56 cm females; 60 cm stud exception), smooth thin white coat with roundish orange spots over black-marbled skin"
        },
        {
          id: "akc-porcelaine-marketplace",
          role: "verified",
          locator: "Weight (55-62 lb), lifespan (12-13 years), moderate shedding, no mandatory national health tests"
        },
        {
          id: "akc-porcelaine-breed-profile",
          role: "verified",
          locator: "Not recommended for apartments, fenced yard and leash safety, affectionate with family/children, hip dysplasia awareness"
        },
        {
          id: "skk-porcelaine-profile",
          role: "verified",
          locator: "Thin undercoat-free coat requiring winter jacket in cold climates"
        },
        {
          id: "club-du-porcelaine-history",
          role: "verified",
          locator: "Origin of the 'Porcelaine' name from coat/skin/ear translucency"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 30, SCC, Club du Porcelaine, AKC, and SKK records without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
