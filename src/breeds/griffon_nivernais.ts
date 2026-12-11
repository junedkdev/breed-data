import type { Breed } from "../schema/breed.types";

export const griffon_nivernais: Breed = {
  slug: "griffon-nivernais",
  name: "Griffon Nivernais",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Chien de pays",
    "Grifón del Nivernais",
    "Niverne Griffon"
  ],

  group: "Scenthounds and Related Breeds — Medium-sized Hounds",

  origin: {
    country: "France",
    region: "Nivernais (Nièvre, Burgundy)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Griffon_nivernais.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Griffon_nivernais.jpg",
      title: "Griffon nivernais.jpg",
      description:
        "A mature Griffon Nivernais standing outdoors, highlighting its tousled black-tipped grey-fawn coat, distinct brow tufts, chin beard, and soft hairy pendant ears.",
      creator: "Alephalpha",
      uploader: "Alephalpha",
      capturedOn: "2004-03-27",
      uploadedOn: "2008-10-22",
      width: 1200,
      height: 800,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Alephalpha, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Griffon_nivernais.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Chien_griffon_nivernais.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Chien_griffon_nivernais.jpg",
      title: "Chien griffon nivernais.jpg",
      description:
        "A Griffon Nivernais photographed at a Paris agricultural exhibition in March 2023, illustrating its rough shaggy coat, lean sinewy legs, keen dark eyes, and thoughtful look.",
      creator: "Thomon",
      uploader: "Thomon",
      capturedOn: "2023-03-04",
      uploadedOn: "2023-03-04",
      width: 1280,
      height: 858,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Thomon, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Chien_griffon_nivernais.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "A hardy, rough-coated medium French scenthound from historic Nivernais, prized for its stamina, keen nose, and bold determination when tracking wild boar through dense woodland and wet brush.",

    description:
      "Built for all-day staying power rather than pure sprinting pace, the Griffon Nivernais is a lean, wiry, medium-sized French scenthound with a slightly rectangular outline and dry, sinewy legs. Its thoughtful yet fearless face is framed by dark, sharp eyes under pronounced eyebrows that never block its sight, dark-rimmed moustaches, a modest chin beard, and supple, hairy drop ears that curl gently inward at the ends. The hallmark long, coarse, weather-resistant coat—traditionally called 'Barbouillaud' in French—sheds burrs easily and always carries dark-tipped hairs across wolf-grey, wild-boar-grey, blue-grey, or hare-fawn tones. Working alone or in small packs, this specialist locates and holds wild boar with fearless initiative and a deep, carrying bay. Around people and in the kennel it is calm, friendly, and non-aggressive, yet its strong independence and intense hunting drive require rural space and steady guidance from a young age.",

    history:
      "The Griffon Nivernais traces its distant roots to ancient Gallic hunting hounds (Canis Segusius) and to the celebrated grey hounds ('Chiens Gris de Saint Louis') brought back to France from the East by King Louis IX in the mid-13th century. Favored in royal wolf and wild-boar hunts for roughly two hundred years through the reign of Louis XI, the grey type lost royal preference under Francis I but was kept alive by rural nobles in the central French province of Nivernais, today's Nièvre. The French Revolution of 1789 nearly wiped out the population. About a century later, local hunters rebuilt these hardy country hounds—known simply as 'chiens de pays'—from surviving regional stock with careful infusions of Vendéen, Foxhound, and Otterhound ancestry to restore their rough coat, size, and scenting grit. A dedicated French breed association formed in 1925 under the Vicomte d'Anchald; after World War II again depleted numbers, the club was revived in 1969 following full international recognition in December 1959. Today the breed remains rare outside hunting circles, yet it is highly respected across France and parts of Scandinavia for wild-boar work.",

    originalPurpose:
      "Trailing, flushing, and holding wild boar—and historically wolves—for hunters on foot, working solo or in small packs across thorny woodland and wet, broken ground.",

    currentRoles: [
      "Dedicated wild-boar scenthound working in small packs or individually",
      "Cold-trailing and forest scent-tracking specialist",
      "Rural working companion for active hunting households"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 55,
        max: 62
      },
      female: {
        min: 53,
        max: 60
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 22,
        max: 25
      },
      female: {
        min: 20,
        max: 23
      }
    },

    lifespanYears: {
      min: 10,
      max: 14
    },

    coatType:
      "Long, bushy, coarse, and shaggy outer coat ('Barbouillaud') that is never curly or woolly and resists thorns, mud, and burrs. Hair covers the belly and inner thighs thoroughly, with clear eyebrows that leave the eyes unobstructed, dark-toned moustaches over the lips, and a modest beard on the chin.",

    coatLength: "Long",

    coatColors: [
      "Always black-overlaid (fawn hairs with darker tips than bases, never bright orange), ranging from lighter to darker shades depending on dark-tip and white-hair density",
      "Wolf grey (black-overlaid sandy fawn) and wild-boar grey (dark smoky grizzle)",
      "Blue grey (black-overlaid fawn showing a cool bluish sheen on the body)",
      "Hare coat (lightly black-overlaid fawn)",
      "A small white chest patch is permitted; solid black, bright orange or golden wheaten, vivid tricolour markings, and white feet are excluded"
    ],

    sheddingLevel:
      "Low to moderate; the coarse shaggy coat sheds lightly and retains loose hair until combed out seasonally",

    droolingLevel:
      "Low; snug, dark-rimmed lips that just cover the lower jaw and a clean, dewlap-free neck keep slobbering to a minimum",

    distinctiveFeatures: [
      "Tough, tousled medium scenthound slightly longer than tall, built with lean limbs and sinewy muscle for endurance over sprinting speed",
      "Adult shoulder height of 55 to 62 cm for males and 53 to 60 cm for females, with typical working weights of 22 to 25 kg for males and 20 to 23 kg for females",
      "Lean, light, cleanly balanced head with equal skull and muzzle lengths, parallel head planes, a nearly flat skull, and a gentle stop",
      "Prominent black nose, gently tapering non-snipey muzzle with a small chin beard, tight dark lips under full moustaches, and strong jaws meeting in a scissor bite (pincer bite occasionally present)",
      "Dark, keen, expressive eyes with dark rims and no exposed inner lid, set beneath distinct eyebrows that never block vision",
      "Thin, supple, hairy drop ears of medium width (about 3 cm at the base) set level with the upper eye line, reaching the nose base and curling gently inward at the tips",
      "Long, deep chest reaching the elbow—narrower in front and broadening across rounder rear ribs—with a level topline, firm narrow back, slightly arched loin, and modest tuck-up",
      "Medium-length, fairly high-set tail thickest in the middle, hanging slightly below level at rest and rising in a sabre curve (sometimes tipping toward the back) when moving",
      "Straight, lean forelegs, a slightly tucked-under standing posture with moderately closed hocks, and oval hare-like feet with tight toes and dark pads and nails",
      "Thick, supple, close-fitting skin free of dewlap, marked with dark body spots beneath its shaggy black-overlaid coat"
    ]
  },

  temperament: {
    traits: [
      "Brave, persistent, and resolute when confronting wild boar—courageous without being reckless",
      "Sharp-nosed, determined, and resourceful with strong independent initiative in dense undergrowth",
      "Steady, calm, friendly, and never aggressive toward people in the home or kennel",
      "Strongly pack-minded with a clear sense of canine hierarchy and easygoing sociability with other dogs",
      "Self-willed, independent, and sometimes stubborn on a fresh trail, needing calm, firm training started early",
      "Resonant and vocal during pursuit, driving game with a loud, carrying howling bay",
      "Warm, affectionate family companion when its deep hunting and tracking drive is regularly satisfied"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 5,
      withStrangers: 4,
      protectiveness: 2,
      independence: 5,
      trainability: 3,
      barking: 4,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an enduring woodland wild-boar hound that needs substantial daily outdoor activity paired with hunting or structured scent work",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Wild-boar hunting and cold-trailing fieldwork solo or in small packs",
        "Structured mantrailing, blood tracking, and organized scent-tracking field work",
        "Long, brisk daily forest hikes and countryside walks on a strong leash or tracking line",
        "Unrestricted outdoor movement inside a large, securely fenced rural yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Very easy to maintain despite its shaggy appearance: the harsh hair naturally repels burrs and mud, so a thorough brushing and combing three to four times a year (or weekly during seasonal shedding) clears dead coat effectively.",

      bathing:
        "Bathe only when noticeably muddy or odorous after woodland work, using a gentle dog shampoo.",

      notes: [
        "Inspect the long, hairy, inward-curving drop ears every week; clean with a veterinarian-approved ear wash and gently trim or pluck excess inner-ear hair when your vet advises it.",
        "Check the oval hare-like feet, tight toes, pads, and hairy belly after brush runs for thorns, cuts, or ticks.",
        "Trim dark nails regularly whenever rough terrain does not keep them short naturally.",
        "Brush teeth several times each week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate to challenging; quick to learn wild-boar work, yet dominant, self-directed, and stubborn around tempting scents—requiring calm, consistent leadership from puppyhood",

      tips: [
        "Start recall, basic manners, and steady leadership early with gentle firmness; harsh methods and lax boundaries both backfire with a dominant scenthound.",
        "Direct its strong hunting drive into structured wild-boar work, mantrailing, or organized tracking work rather than expecting casual city-pet obedience.",
        "Keep the dog on a leash or long line near unfenced roads and wildlife-rich woods unless rock-solid game steadiness and recall have been proven.",
        "Support its natural pack sociability through calm introductions to other dogs while closely supervising around small non-canine pets."
      ],

      socialization:
        "Early, positive exposure to varied people, friendly dogs, woodland terrain, and routine ear checks helps this bold hound grow into a composed, reliable working partner."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cold, damp, and rainy forest climates—remarkably resilient outdoors in winter weather and wet cover thanks to its coarse, protective coat",
        "Temperate four-season rural regions with nearby woodland trails",
        "Hot summers are harder for shaggy griffons than for smooth-coated hounds; schedule hard activity at cool dawn or dusk hours and provide shade and cool water"
      ],

      aloneTimeTolerance:
        "Low to moderate; used to living and working in packs, a Griffon Nivernais relaxes well in a rural home or kennel with other dogs after exercise but fares poorly in solitary urban confinement."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality dog food tailored for medium-sized, high-energy working and hunting breeds.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until about six months of age to support steady, lean bone and muscle development.",
      adult:
        "Two measured meals a day (favored by veterinarians over a single large evening meal to help lower bloat risk).",
      senior:
        "Two measured daily meals adjusted for reduced workload and joint support."
    },

    guidelines:
      "Weigh or measure portions carefully based on age and seasonal hunting effort so the dog stays lean, dry, and fit for endurance work. Although traditional French hunting kennels often feed one evening meal after the hunt, splitting the daily ration into two smaller meals and requiring quiet rest after every meal is strongly recommended to reduce the risk of gastric dilatation-volvulus (bloat). Keep fresh, cool water available at all times.",

    considerations: [
      "Enforce calm rest after every meal—and consider splitting adult food into two daily portions—to help protect against gastric dilatation-volvulus (bloat).",
      "Increase calories during demanding autumn and winter wild-boar hunting periods and trim portions back during lighter off-season months.",
      "Keep growing puppies lean on a balanced medium-breed growth diet.",
      "Switch foods gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Energy needs differ sharply between active hunting hounds and off-season adults. Work with a veterinarian to set exact daily portions."
  },

  health: {
    overview:
      "The Griffon Nivernais is a notably hardy, rustic working hound with a typical lifespan of 10 to 14 years and no formally established breed-specific congenital or hereditary disease predispositions. Small populations outside France limit broad statistical health studies, though Nordic monitoring records healthy radiographic hip results among small screened groups alongside isolated cases of missing teeth. Everyday veterinary care centers on mealtime habits that lower gastric dilatation-volvulus (bloat) risk, steady drop-ear hygiene, warm-weather heat precautions, and protection from wild-boar hunting injuries and woodland parasites.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — acute, life-threatening stomach expansion and twisting noted in French breed-care advice for deep-chested hunting hounds, reduced by splitting meals and resting after eating",
      "Otitis externa (outer ear infections) — ear-shape risk linked to long, hairy, inward-turning drop ears that can trap moisture, wax, or woodland debris without regular care",
      "Wild-boar and fieldwork injuries — tusk cuts, thorn punctures, paw scrapes, and tick-borne infections encountered in dense brush and big-game hunting",
      "Warm-weather heat sensitivity — rough, shaggy-coated griffons handle heat less comfortably than smooth-coated hounds during heavy summer exercise",
      "Isolated missing teeth — occasional tooth-loss cases noted in Nordic breeding records, making dental completeness worth checking in breeding dogs"
    ],

    preventiveCare: [
      "Split daily adult rations into two smaller meals, enforce calm rest after eating, and know emergency signs of bloat (unproductive retching, tight swollen belly, restlessness).",
      "Check and clean the hairy drop ears weekly, and gently maintain inner-ear hair as advised by your veterinarian to prevent ear infections.",
      "Skip strenuous midday exercise during warm weather and offer cool water and shade promptly.",
      "Stay current on deworming, core and regional vaccinations, and year-round tick, flea, and heartworm prevention—especially for woodland hunters.",
      "Examine skin, paws, and teeth after every outing and ask breeders for parental veterinary records and full dentition checks."
    ],

    recommendedScreenings: [
      "No mandatory national genetic or radiographic screening panel is currently required (elective hip X-rays and full-dentition checks can be discussed with a veterinarian for breeding dogs)",
      "Routine veterinary wellness, ear, and dental checkups"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary oral exams to maintain healthy jaws, bite alignment, and dentition.",

    earCare:
      "Check the long, supple, hairy drop ears weekly for moisture, wax, grass awns, odor, or redness, cleaning gently with a veterinarian-recommended ear cleanser.",

    skinCare:
      "Part the rough shaggy coat and inspect the thick, dark-spotted skin after every forest trip for ticks, burrs, thorn pokes, or boar scratches."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: false,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Wild-boar hunters and rural outdoorspeople wanting a bold, enduring, cold-trailing scenthound suited to small-pack or solo work",
      "Experienced scenthound handlers in the countryside with access to woods, trails, and organized tracking work",
      "Multi-dog rural homes seeking a pack-friendly, non-aggressive working hound that settles calmly in a kennel or home after work",
      "Active country owners who value a weatherproof rough coat with minimal brushing needs"
    ],

    notIdealFor: [
      "City or apartment residents—this active countryside pack hound is unsuited to urban or apartment life",
      "Families wanting a low-key house pet without hunting or intensive scent-tracking outlets",
      "First-time or hands-off owners unprepared for a dominant, independent, stubborn hunting streak",
      "Households with loose small pets or hot-climate routines without cool exercise windows"
    ]
  },

  funFacts: [
    "The breed descends from the famed 'Chiens Gris de Saint Louis' (Grey Dogs of Saint Louis), brought to France from the East by King Louis IX in the 13th century and prized in royal hunts for two centuries.",
    "French hunting tradition affectionately calls its rough, tousled coat 'Barbouillaud,' and the hair is coarse enough that forest burrs and brambles rarely cling to it.",
    "Every Griffon Nivernais wears a dark-tipped ('black-overlaid') coat described with vivid French countryside names: 'wolf grey,' 'wild-boar grey,' 'blue grey,' and 'hare coat.'",
    "Nearly lost during the French Revolution of 1789, the lineage survived through hardy regional hounds called simply 'chiens de pays' ('country dogs') before careful 19th-century rebuilding.",
    "Although its shaggy brows and beard give it a slightly pensive look, the Griffon Nivernais is renowned across France and Scandinavia as one of Europe's bravest wild-boar hunters."
  ],

  faq: [
    {
      question: "What is a Griffon Nivernais?",
      answer:
        "The Griffon Nivernais is a historic, rough-coated medium French scenthound from the Nivernais region, descended from medieval grey royal hounds and specialized in tracking and baying wild boar through dense forests."
    },
    {
      question: "How tall and heavy is a Griffon Nivernais?",
      answer:
        "Adult males measure 55 to 62 cm at the shoulder and adult females measure 53 to 60 cm. Typical adult weight runs about 22 to 25 kg for males and 20 to 23 kg for females, reflecting a lean, muscular working frame built for stamina."
    },
    {
      question: "How long does a Griffon Nivernais live?",
      answer:
        "A Griffon Nivernais typically lives about 10 to 14 years, matching its reputation as a tough, hardy medium-sized working hound."
    },
    {
      question: "Can a Griffon Nivernais live in a city or apartment?",
      answer:
        "No. As an energetic, pack-minded rural hunting hound with an intense tracking instinct and a loud, carrying bay, it is poorly suited to city living and especially unsuited to apartments."
    },
    {
      question: "Are Griffon Nivernais good family dogs?",
      answer:
        "They are calm, friendly, sociable, and never aggressive toward people, making warm companions in countryside hunting homes—provided they get real hunting or demanding scent-tracking work rather than living solely as inactive house pets."
    },
    {
      question: "How much grooming does a Griffon Nivernais need?",
      answer:
        "Coat care is very simple despite its shaggy look: brushing and combing three to four times a year (or weekly during shedding) removes dead hair cleanly, with baths only when dirty. Its long, hairy drop ears, however, need weekly checks and cleaning."
    },
    {
      question: "Are Griffon Nivernais easy to train?",
      answer:
        "They take eagerly to wild-boar work and respond well to calm, consistent, gentle firmness started in puppyhood, though their dominant, independent scenthound nature makes them stubborn once locked onto a scent."
    },
    {
      question: "What are the main health concerns for a Griffon Nivernais?",
      answer:
        "No breed-specific hereditary diseases are formally established, though small numbers outside France limit broad statistics. Key care priorities are lowering bloat (gastric dilatation-volvulus) risk with split meals and post-meal rest, regular ear hygiene, summer heat care, and hunting-field safety."
    }
  ],

  references: [
    "fci-griffon-nivernais-official-standard",
    "fci-griffon-nivernais-nomenclature",
    "scc-griffon-nivernais-profile",
    "scc-club-du-griffon-nivernais",
    "skk-griffon-nivernais-profile",
    "sgnk-griffon-nivernais-ras-2016",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-griffon-nivernais-alephalpha",
    "wikimedia-chien-griffon-nivernais-thomon"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic classification (Canis lupus familiaris / Canis familiaris)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Verified standard domestic-dog scientific name via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-nomenclature",
          role: "verified",
          locator: "Official multilingual names: GRIFFON NIVERNAIS (EN/FR/DE), GRIFÓN DEL NIVERNAIS (ES)"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Historique: Historically called 'chien de pays'"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified across FCI Nomenclature No. 17 and SCC; Niverne Griffon is an occasional English rendering."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "FCI Classification: Group 6 Scent hounds and related breeds; Section 1.2 Medium-sized hounds; With working trial"
        },
        {
          id: "fci-griffon-nivernais-nomenclature",
          role: "verified",
          locator: "Group 6, Section Scent hounds, Subsection Medium-sized Hounds"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "User-facing group classification formulated without prohibited registry or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "ORIGIN: France; BRIEF HISTORICAL SUMMARY: conserved by noblemen of the Nivernais region"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Historique: Nivernais region (modern Nièvre, Burgundy)"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (France) and historic Nivernais province verified from FCI Standard No. 17 and SCC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "UTILIZATION (wild boar to the gun, pack or solo), BRIEF HISTORICAL SUMMARY (Gallic Canis Segusius, Grey Saint Louis dogs, Louis XI, Francis I, 1789 Revolution, 1925 club founding), GENERAL APPEARANCE (Barbouillaud, dry limbs, stamina over speed)"
        },
        {
          id: "fci-griffon-nivernais-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1959-12-15"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Historique (chien de pays, Vendéen/Foxhound/Otterhound reconstruction, 1925 Vicomte d'Anchald club, 1969 club revival), Comportement"
        },
        {
          id: "scc-club-du-griffon-nivernais",
          role: "cited",
          locator: "French parent breed club directory listing (Club du Griffon Nivernais)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from FCI Standard No. 17, FCI Nomenclature No. 17, SCC profile, and Club du Griffon Nivernais listing."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, HEAD (parallel skull/muzzle, equal lengths, small chin beard, well-pigmented moustaches, scissor or pincer bite), EYES, EARS (~3 cm wide, turning inward, reaching base of nose), NECK (without dewlap), BODY, TAIL (sickle), LIMBS (slightly under-set stance, elongated hare-like oval feet), SKIN (black spots, no dewlap), COAT (long shaggy bushy rough, never woolly/curly), COLOUR (always black-overlaid, never orange, wolf/boar/blue/hare shades, small white chest spot tolerated), SIZE"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All proportions, shaggy Barbouillaud coat, black-overlaid colour spectrum, hare-like feet, and exclusions follow FCI Standard No. 17 (2004). Generic species-wide colour list from The Dog API was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Male: from 55 to 62 cm. Female: from 53 to 60 cm."
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Le mâle mesure de 55 cm à 62 cm, la femelle de 53 cm à 60 cm."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 55–62 cm och för tikar 53–60 cm."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 55–61 cm (male), 52–60 cm (female)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Official FCI Standard No. 17, SCC, and SKK height figures (55 to 62 cm males, 53 to 60 cm females) take precedence over The Dog API's slightly narrower range (55 to 61 cm males, 52 to 60 cm females)."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.weight.metric: 22–25 kg (male), 20–23 kg (female)"
        },
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "cited",
          locator: "SIZE section specifies height at withers only and omits weight"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Caractéristiques: Poids: NP (non précisé)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 17, SCC, and SKK do not publish an official weight range; typical working weight range (22 to 25 kg males, 20 to 23 kg females) is sourced from The Dog API."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10–14 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FCI Standard No. 17, SCC, SKK, and the Swedish RAS do not publish an official lifespan range; 10 to 14 years is sourced from The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Simple brushing and combing three to four times a year suffices to remove dead hair."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Skötsel: Long, coarse, easy-care coat brushed as needed."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "Lips: Tight, just covering the lower jaw and no more; NECK: Dry and without dewlap."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight lips and dewlap-free neck keep drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Fine nose, tenacious, loves rough ground and brush, courageous without being foolhardy, bold initiative for wild boar in small packs, sometimes stubborn and independent."
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Comportement: Balanced, neither shy nor fearful, never aggressive toward humans, calm and obedient in kennel, dominant with strong pack hierarchy sense, needs gentle firmness from a young age."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Very brave, enduring, independent, loud howling hunting bay; functions well as a friendly social family dog when allowed to hunt."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Independent, courageous, energetic, alert, work-focused"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Non-aggressive toward humans, strong pack hierarchy, stubborn independent hunter, dominant requiring early training"
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "cited",
          locator: "High hunting drive, audible howling voice, high exercise needs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented high pack sociability, intense independence and hunting energy, loud howling bay, and calm friendliness with people."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Brushing/combing 3–4 times per year, careful ear plucking/cleaning, post-meal rest for bloat prevention, unsuitability for city life"
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "cited",
          locator: "Burr-resistant easy-care coat, regular ear cleaning, abundant exercise"
        }
      ],
      verifiedOn: null,
      note:
        "General working-scenthound care combining very high daily outdoor activity with low-maintenance shaggy-coat brushing, drop-ear hygiene, and bloat-safe meal routines."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Den behöver mycket motion (requires abundant exercise); high hunting drive in demanding terrain."
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Active pack hound built to expend vigorous outdoor energy."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) reflecting the stamina of a wild-boar hunting scenthound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Vivre en ville: Le Griffon Nivernais n'est pas adapté à la vie en ville, encore moins en appartement."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Allmänt: Pronounced hunting dog not suitable solely as a companion dog."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Accustomed to outdoor rural life and active pack movement"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a rural home with a large, securely fenced yard and forest access suits this hunting breed."
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Description générale: Resists cold and damp climates very well; like all griffons, more sensitive to heat than smooth-coated hounds."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Pack-living hound accustomed to canine company and active outdoor life"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Alimentation & Santé: Meal ration adjusted to age and activity; meal must be followed by a rest period to avoid gastric dilatation-volvulus (bloat), and veterinarians may advise splitting into two daily meals."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Feeding structure and bloat-prevention rest guidance verified directly from SCC."
    },

    "nutrition.feedingFrequency": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Alimentation & Santé: Notes traditional single evening kennel meal alongside veterinary recommendation to feed twice daily to reduce stomach-torsion risk."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Adult twice-daily veterinary recommendation verified from SCC; puppy and senior schedules follow standard life-stage guidance."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Santé et entretien: Rustic dog with no particular known breed pathology provided it is regularly dewormed and vaccinated; highlights bloat-prevention mealtime rest and drop-ear hygiene."
        },
        {
          id: "sgnk-griffon-nivernais-ras-2016",
          role: "verified",
          locator: "Hälsa: Cites French veterinary work (Mondon 2001) noting no specific congenital or hereditary disease; 6/6 radiographed Swedish dogs were HD-free A (voluntary HD X-rays only); notes isolated cases of missing teeth."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Hälsa: Very small numbers in Sweden preclude definitive breed-wide health assessment."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 10–14 years"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes SCC, SKK, Swedish RAS health documentation, and The Dog API lifespan figure without inventing unsupported hereditary diseases or naming clubs/registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Highlights bloat (GDV) prevention, drop-ear hygiene, and heat sensitivity relative to smooth-coated hounds"
        },
        {
          id: "sgnk-griffon-nivernais-ras-2016",
          role: "cited",
          locator: "Documents isolated cases of missing teeth while confirming no established breed-wide hereditary disease"
        }
      ],
      verifiedOn: null,
      note:
        "Reflects practical deep-chested, rough-coated, drop-eared wild-boar hound precautions and isolated dental notes rather than confirmed breed-specific genetic disease prevalences."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Regular deworming, vaccination, post-meal rest / divided meals for GDV, and ear hygiene"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Griffon Nivernais."
    },

    "health.recommendedScreenings": {
      reliability: "general_guidance",
      sources: [
        {
          id: "sgnk-griffon-nivernais-ras-2016",
          role: "cited",
          locator: "Confirms HD X-raying is voluntary (6/6 tested free A) and recommends monitoring complete dentition in breeding stock"
        }
      ],
      verifiedOn: null,
      note:
        "Transparently notes that no mandatory national genetic or radiographic screening panel exists, while mentioning elective hip and dental checks for breeding stock."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "cited",
          locator: "Robust normally developed jaws meeting in a scissor (or occasionally pincer) bite."
        },
        {
          id: "sgnk-griffon-nivernais-ras-2016",
          role: "cited",
          locator: "Notes isolated cases of missing teeth and recommends monitoring dentition."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Advises diligent ear hygiene (plucking and applying ear cleanser) for long-coated drop ears."
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "cited",
          locator: "Notes the long ears need regular cleaning."
        }
      ],
      verifiedOn: null,
      note: "Routine hairy drop-ear cleaning and ventilation protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "cited",
          locator: "SKIN: Supple, rather tight and thick, pigmented with black body spots."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and hunting-scratch inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "scc-griffon-nivernais-profile",
          role: "cited",
          locator: "Unsuitable for city or apartment living; active pack hunter needing early firm yet gentle guidance"
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "cited",
          locator: "Wild-boar specialist unsuitable solely as a companion dog; friendly social family dog when actively hunted"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations reflecting wild-boar hunting specialization, high exercise demands, and unsuitability for urban/apartment living."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "Chiens Gris de Saint Louis descent, Barbouillaud coat term, wolf/boar/blue/hare black-overlaid colour vocabulary, 1789 Revolution near-extinction"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "'Chien de pays' name during 19th-century reconstruction"
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Coat texture that prevents debris from sticking and premier wild-boar reputation"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified historical, linguistic, coat, and hunting-tradition facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-griffon-nivernais-official-standard",
          role: "verified",
          locator: "Origin (Nivernais, France), height (55-62 cm males / 53-60 cm females), wild-boar specialization"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "Typical weight (22-25 kg males / 20-23 kg females) and lifespan (10-14 years)"
        },
        {
          id: "scc-griffon-nivernais-profile",
          role: "verified",
          locator: "Unsuitability for city/apartment living, brushing 3-4 times/year, ear cleaning, bloat prevention, non-aggressive temperament"
        },
        {
          id: "skk-griffon-nivernais-profile",
          role: "verified",
          locator: "Friendly family dog when allowed to hunt; limited health data outside France"
        },
        {
          id: "sgnk-griffon-nivernais-ras-2016",
          role: "verified",
          locator: "Absence of established breed-specific hereditary diseases"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize FCI Standard No. 17, SCC, SKK, Swedish RAS, and The Dog API records without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
