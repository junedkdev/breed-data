import type { Breed } from "../schema/breed.types";

export const irish_setter: Breed = {
  slug: "irish-setter",
  name: "Irish Setter",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Irish Red Setter",
    "Red Setter",
    "Setter irlandais rouge",
    "Irischer Roter Setter",
    "Setter irlandés rojo",
    "Irländsk röd setter"
  ],

  group: "Pointing Dogs (Setters, Sporting and Gundogs)",

  origin: {
    country: "Ireland",
    region: null
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Irish_Red_Setter_at_show.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Irish_Red_Setter_at_show.jpg",
      title: "Irish Red Setter at show.jpg",
      description:
        "Side-profile outdoor photograph of a mature female Irish Setter showing her lithe, balanced silhouette, glossy solid chestnut coat, silky feathering along the legs and underside, slender sculpted head, and low-hung folded ears.",
      creator: "Canarian",
      uploader: "Canarian",
      capturedOn: "2020-08-23",
      uploadedOn: "2020-08-24",
      width: 2022,
      height: 1499,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Canarian, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Irish_Red_Setter_at_show.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Irish_setter_-_%C4%B0rlanda_setteri,_Adana_2016-10-30_01-2.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Irish_setter_-_%C4%B0rlanda_setteri,_Adana_2016-10-30_01-2.jpg",
      title: "Irish setter - İrlanda setteri, Adana 2016-10-30 01-2.jpg",
      description:
        "Outdoor action photograph of an Irish Setter swimming with a plastic bottle held in its jaws, highlighting its athletic drive, dark attentive eyes, and deep reddish-brown coat.",
      creator: "Zeynel Cebeci",
      uploader: "Zcebeci",
      capturedOn: "2016-10-30",
      uploadedOn: "2016-10-30",
      width: 4050,
      height: 2731,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Zeynel Cebeci, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Irish_setter_-_%C4%B0rlanda_setteri,_Adana_2016-10-30_01-2.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A swift, graceful, large Irish bird dog admired for its gleaming solid chestnut-red feathered coat, boundless field stamina, and warm, playful, people-loving nature.",

    description:
      "Also widely known as the Irish Red Setter, this large sporting dog pairs refined, athletic proportions with impressive endurance across open country. Long, sinewy limbs, well-angled shoulders, a deep chest that stays narrow in front while widening into well-rounded ribs for lung capacity, and strong hindquarters power a sweeping, effortless trot with the head held high. Its slender, cleanly sculpted head features an oval crown with a clear rear peak, raised brows, a distinct stop, and a square-ended muzzle matching the skull in length and parallel plane, finished with tight lips, a dark mahogany, walnut, or black nose, and a complete scissor bite. Soft, dark hazel or brown almond-shaped eyes lend a gentle expression, framed by fine ears set low and folding neatly against the cheeks. Draped in straight, glossy chestnut or mahogany-red hair with silky feathering along the ears, chest, belly, legs, and tapering tail—and no trace of black—the breed brings tireless enthusiasm outdoors and affectionate, cheerful companionship at home.",

    history:
      "Bred in Ireland to quarter wide stretches of moorland and meadow, locate upland gamebirds by airborne scent, and crouch low ('set') to mark the covey—originally for net hunters and later for gunners—the solid red setter emerged as a recognizable type during the 1700s. It descended from the older Irish Red and White Setter crossed with an undocumented solid red dog, drawing on early Irish setting and bird-dog stock. Solid red dogs remained relatively uncommon in the early 1800s, yet their striking colour and brisk pace won rapid favour across Ireland, Britain, and North America over the course of the nineteenth century, eventually surpassing the red-and-white type in numbers. Formal recognition in the United States came in 1878, an Irish breed society formed in 1882 and published its first written breed description in 1886, an American national club followed in 1891, and full international recognition was granted in December 1954. Modern Irish Setters continue to work as upland bird hunters while also excelling as energetic family pets, dog-sport athletes, and gentle therapy dogs.",

    originalPurpose:
      "Covering broad Irish fields and moors at speed to locate upland gamebirds such as grouse, partridge, and pheasant by wind-borne scent and hold them steady for hunters.",

    currentRoles: [
      "Working upland pointing and setting bird dog",
      "Lively, affectionate companion for active outdoor families",
      "Participant in canine sports including hunt tests, agility, obedience, rally, tracking, dock diving, and flyball",
      "Warm, approachable therapy and assistance dog"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "in",
      male: {
        min: 23,
        max: 26.5
      },
      female: {
        min: 21.5,
        max: 24.5
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 70,
        max: 70
      },
      female: {
        min: 60,
        max: 60
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Smooth, fine, straight sporting coat that lies flat with minimal wave or curl. Hair stays short and close on the head, ear tips, and front surfaces of the legs, reaches medium length across the body, and grows into long, silky feathering along the upper ears, backs of all four legs, belly, chest, throat, toes, and a tapering tail fringe.",

    coatLength: "Medium",

    coatColors: [
      "Rich chestnut or mahogany red with no black hairs anywhere in the coat",
      "Small white accents on the chest, throat, chin, or toes, or a small white forehead star or narrow facial streak are allowed"
    ],

    sheddingLevel:
      "Moderate; the fine feathered coat sheds steadily throughout the year with heavier seasonal turnover, kept tidy through twice-weekly brushing",

    droolingLevel:
      "Low; tight, clean-fitting lips and a dry, muscular neck keep slobbering to a minimum",

    distinctiveFeatures: [
      "Lithe, athletic, large Irish sporting build balancing elegance with durable field stamina",
      "Shoulder height of 23 to 26.5 inches in males and 21.5 to 24.5 inches in females",
      "Typical adult weight of about 70 pounds for males and 60 pounds for females",
      "Long, lean, cleanly sculpted head at least twice as long as it is wide between the ears, with parallel skull and muzzle planes of equal length, a clear stop, raised brows, and a pronounced occiput",
      "Dark mahogany, dark walnut, or black nose with open nostrils, square-ended muzzle without loose lips, and strong jaws closing in a full scissor bite",
      "Medium-sized, dark hazel to dark brown almond eyes set level beneath the brows with a warm, attentive expression",
      "Fine, moderately sized drop ears set low and well back, folding neatly close to the cheeks",
      "Muscular, moderately long neck free of loose throat skin, gently sloping backline, deep narrow-fronted chest with roomy ribs, slightly arched loins, and broad muscular hindquarters",
      "Moderately long, low-set tail thick at the base and tapering to a fine tip with diminishing silky fringe, carried level with or slightly below the back",
      "Compact, arched, tight-toed paws feathered between the toes and a gleaming flat chestnut-red coat completely free of black"
    ]
  },

  temperament: {
    traits: [
      "Cheerful, outgoing, sweet-tempered, and openly affectionate toward family members, children, and welcoming guests, with shyness or aggression out of character",
      "Alert, clever, and spirited outdoors with high energy in open spaces, settling calmly indoors once properly exercised",
      "Slow to mature emotionally, often keeping a playful, puppy-like streak well into adulthood",
      "Emotionally sensitive and eager to work with its people, thriving on upbeat encouragement while retreating from harsh or heavy-handed discipline",
      "Typically friendly and sociable with other dogs after steady early socialization",
      "Strong bird-scenting instincts and wide-ranging speed make tall, secure fencing or reliable recall essential outdoors",
      "Deeply companion-oriented and happiest included in family routines rather than left idle on its own"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 5,
      protectiveness: 2,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an athletic, fast-moving large bird dog that needs more than two hours of vigorous daily outdoor activity and mental engagement to stay settled at home",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Upland bird hunting and organized hunt tests",
        "Brisk daily walks, trail hikes, and jogging once adult bone growth is complete",
        "High-energy fetch, swimming, and off-leash running inside a large, securely fenced space",
        "Canine sports such as agility, obedience, rally, tracking, dock diving, and flyball"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Brush thoroughly at least twice weekly with a pin or bristle brush, then work a long-toothed metal comb through the silky feathering on the ears, throat, chest, belly, legs, and tail so knots never build up.",

      bathing:
        "Bathe only as needed with a mild canine shampoo and conditioner, gently combing through damp feathering while drying to keep hair flat and tangle-free.",

      notes: [
        "Lightly tidy excess hair around the ears, neck, and paw pads to prevent burrs and mats while keeping a natural outline.",
        "Check and dry the low-set folded ears every week—and after swimming or wet outings—to reduce trapped moisture and ear infections.",
        "Clip nails about once a month and inspect the feathered feet for thorns, burrs, or ticks after field walks.",
        "Brush teeth several times each week with dog-safe enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright, sensitive, and willing to cooperate, though easily tempted by intriguing scents and prolonged youthful playfulness—best guided with upbeat, varied, reward-based sessions",

      tips: [
        "Keep lessons lively, positive, and short enough to hold attention, using enthusiastic praise and food or toy rewards.",
        "Avoid harsh corrections or shouting, which quickly dampen confidence in this sensitive sporting dog.",
        "Start polite leash walking, socialization, and dependable recall early—practising on a long line around birds and open terrain.",
        "Hold off on repetitive jumping or long runs on hard pavement until skeletal growth plates finish closing."
      ],

      socialization:
        "Positive early introductions to diverse people, calm dogs, children, and outdoor distractions help shape its exuberant friendliness into steady manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool, damp, and temperate four-season rural or suburban settings similar to Ireland's open countryside",
        "Spacious homes paired with tall, securely fenced yards roomy enough for brisk daily running",
        "Warm, humid summers call for early-morning or evening exercise with shade, fresh water, and swimming; freezing rest periods call for warm indoor shelter"
      ],

      aloneTimeTolerance:
        "Low; strongly people-oriented, an under-exercised Irish Setter left alone for long stretches can easily grow restless, noisy, or destructive."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced large-breed dog food matched to life stage and athletic workload, or a strictly gluten-free veterinary diet for dogs diagnosed with gluten-sensitive enteropathy.",

    feedingFrequency: {
      puppy:
        "Three to four measured meals a day until around six months old on a controlled large-breed growth formula supporting steady hip and bone development.",
      adult:
        "Two to three smaller measured meals per day to fuel active stamina while helping avoid sudden stomach overfilling.",
      senior:
        "Two to three portion-controlled meals daily adjusted for lower calorie burn, joint comfort, and thyroid support."
    },

    guidelines:
      "Serve daily rations in multiple smaller meals and keep activity calm before and after feeding, because the breed's deep, narrow chest raises the risk of life-threatening bloat (gastric dilatation-volvulus). Maintain a lean, athletic waist to protect hip joints, include training treats in the daily calorie count, and keep fresh water available at all times. If an Irish Setter develops persistent intermittent diarrhea or unexplained weight loss, consult a veterinarian about the breed's documented hereditary gluten-sensitive enteropathy, which is managed with a strictly gluten-free diet excluding wheat, barley, rye, and oats.",

    considerations: [
      "Split adult daily food into two or three smaller meals, slow down fast eaters, follow veterinary guidance on bowl height, and avoid hard running right before or after meals to help lower bloat risk.",
      "Use a controlled-calcium large-breed puppy formula during growth to protect developing hips and elbows.",
      "Have a veterinarian investigate chronic digestive upset or poor weight gain for gluten-sensitive enteropathy and other gastrointestinal causes rather than making random diet changes.",
      "Switch food brands or formulas gradually over five to seven days."
    ],

    note:
      "Daily calorie needs vary widely between hard-working field dogs and calmer home companions. Work with a veterinarian to set exact portion sizes."
  },

  health: {
    overview:
      "Generally an active, sturdy large sporting dog with an expected lifespan of 12 to 15 years, the Irish Setter benefits from longstanding DNA and orthopaedic screening programs. Its most urgent emergency risk is gastric dilatation-volvulus (GDV, or bloat), linked to its deep, narrow chest. Genetic research has identified three well-established autosomal-recessive disorders that breeders now prevent with DNA testing: Rod-Cone Dysplasia 1 (rcd1, caused by a PDE6B codon-807 nonsense mutation—the first canine retinal degeneration mutation ever discovered, in 1993), Late-Onset Rod-Cone Degeneration 4 (rcd4, caused by a C2orf71 frameshift mutation with an estimated 0.26 allele frequency in the breed when reported), and Canine Leukocyte Adhesion Deficiency (CLAD, caused by an ITGB2/CD18 missense mutation that impairs white blood cells and causes severe early bacterial infections—now sharply reduced through testing, though still screened for imported and international lines). Peer-reviewed studies also confirm an autosomal-recessive gluten-sensitive enteropathy resembling human celiac disease that responds to a strictly gluten-free diet. Other documented concerns include hip and elbow dysplasia, autoimmune thyroiditis, senior cancers (osteosarcoma, hemangiosarcoma, lymphoma, and gastric carcinoma), and occasional reports of idiopathic epilepsy, megaesophagus, immune-mediated hemolytic anemia, and outer-ear infections.",

    commonConditions: [
      "Gastric dilatation-volvulus (GDV / bloat) — a sudden, life-threatening twisting of a gas-filled stomach demanding immediate emergency surgery; a major clinical risk in deep-chested Irish Setters",
      "Progressive Retinal Atrophy: Rod-Cone Dysplasia 1 (rcd1, PDE6B) and Late-Onset Rod-Cone Degeneration 4 (rcd4, C2orf71) — two scientifically established autosomal-recessive blinding eye diseases (early-onset rcd1 and late-onset rcd4, the latter carrying an estimated 0.26 breed allele frequency at discovery) that are preventable through pre-breeding DNA testing and regular eye exams",
      "Canine Leukocyte Adhesion Deficiency (CLAD, ITGB2/CD18) — an established autosomal-recessive immune disorder caused by a missense mutation in ITGB2 that prevents white blood cells from fighting bacterial infections, leading to severe gum, skin, and bone infections and early mortality; worldwide DNA testing has drastically lowered carrier rates, though screening remains important for imported or overseas lines",
      "Hip dysplasia (HD) and elbow dysplasia (ED) — developmental joint disorders tracked through pre-breeding radiographic screening",
      "Autoimmune thyroiditis / hypothyroidism — immune-mediated underactive thyroid function monitored through pre-breeding laboratory thyroid panels",
      "Gluten-sensitive enteropathy — a scientifically established autosomal-recessive intolerance to gluten from wheat, barley, rye, and oats causing small-intestinal villous damage, chronic intermittent diarrhea, and weight loss, managed effectively on a strictly gluten-free diet",
      "Reported additional concerns including senior cancers (osteosarcoma, hemangiosarcoma, lymphoma, and gastric carcinoma), idiopathic epilepsy, megaesophagus, autoimmune hemolytic anemia (AIHA), and outer-ear infections in closely folded drop ears"
    ],

    preventiveCare: [
      "Request documented pre-breeding health clearances for both parents: official hip (and recommended elbow) X-ray evaluations, an adult autoimmune thyroiditis blood panel, DNA testing for PRA-rcd1 (PDE6B), PRA-rcd4 (C2orf71), and CLAD (ITGB2, particularly for international or imported lines), and periodic veterinary ophthalmologist eye exams.",
      "Recognize emergency bloat (GDV) warning signs—unproductive retching, a tight swollen abdomen, pacing, and pale gums—feed smaller meals, and enforce calm rest around feeding times.",
      "Check and dry the folded drop ears weekly and after wet play, brush teeth regularly, and keep growing puppies slim on a large-breed growth diet.",
      "Book annual veterinary checkups (and twice-yearly visits in senior years to watch for lumps or thyroid shifts), keeping core vaccinations and parasite prevention up to date."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia evaluation (plus recommended elbow dysplasia evaluation)",
      "Pre-breeding laboratory autoimmune thyroiditis panel",
      "Pre-breeding DNA tests for Progressive Retinal Atrophy — both PRA-rcd1 (PDE6B) and PRA-rcd4 (C2orf71)",
      "Pre-breeding DNA test for Canine Leukocyte Adhesion Deficiency (CLAD / ITGB2), especially for imported or overseas breeding stock",
      "Periodic eye examination by a veterinary ophthalmologist prior to breeding"
    ],

    dentalCare:
      "Brush teeth several times a week with canine enzymatic toothpaste and schedule regular veterinary oral exams to keep gums and the scissor bite in good shape.",

    earCare:
      "Inspect and dry the low-set folded ears once a week—and after every swim or damp outing—to catch wax, burrs, and trapped moisture before infections start.",

    skinCare:
      "Brush the flat glossy coat and comb out long feathering twice a week to prevent tangles, check for ticks or grass seeds after outdoor runs, and feel for any new lumps or skin irritation."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Energetic families with children who want a joyful, gentle, outgoing dog and can provide 90 to 120 minutes or more of vigorous daily outdoor exercise",
      "Upland bird hunters, hikers, runners, and dog-sport enthusiasts keen on hunt tests, agility, rally, obedience, tracking, dock diving, or flyball",
      "Owners living in spacious homes with tall, securely fenced yards who enjoy twice-weekly brushing and positive, upbeat training",
      "Handlers looking for a warm, sensitive companion suited to therapy or assistance work once mature"
    ],

    notIdealFor: [
      "Apartment residents, small homes without yard space, or low-activity households unable to meet daily high-energy running needs",
      "Impatient or strict trainers who rely on harsh corrections, which quickly discourage this sensitive breed",
      "Households where a deeply social dog would be left alone for long workdays",
      "Anyone wanting an aloof guard dog or a zero-grooming short-coated pet"
    ]
  },

  funFacts: [
    "Before shotguns came into common use, early setters earned their name by crouching flat—or 'setting'—on scent so hunters could throw a large net cleanly over both dog and gamebirds.",
    "The earliest Irish setting dogs of the 1700s were red and white; selective breeding with a solid red dog created today's gleaming chestnut coat, in which any black hair is unacceptable.",
    "In 1993, geneticists studying rod-cone dysplasia 1 (rcd1) in Irish Setters pinpointed a mutation in the PDE6B gene—the first hereditary retinal blindness mutation ever identified in dogs.",
    "The Irish Setter is one of very few dog breeds with a well-documented hereditary gluten-sensitive enteropathy closely paralleling human celiac disease, which resolves completely on a strictly gluten-free diet.",
    "Although English, Gordon, and Irish Setters share upland hunting roots, each is a separate breed, with the Irish Setter prized for its swift stride and famously playful, long-lasting puppy spirit."
  ],

  faq: [
    {
      question: "What is an Irish Setter?",
      answer:
        "The Irish Setter (Irish Red Setter) is a swift, athletic, large bird dog from Ireland known for its glossy solid chestnut-red feathered coat, lean head, and outgoing, sweet-tempered, high-energy personality."
    },
    {
      question: "How tall and heavy is an Irish Setter?",
      answer:
        "Adult males measure 23 to 26.5 inches at the shoulder and typically weigh about 70 pounds, while adult females measure 21.5 to 24.5 inches and typically weigh about 60 pounds."
    },
    {
      question: "How long does an Irish Setter live?",
      answer:
        "Irish Setters typically live 12 to 15 years when supported with lean nutrition, daily exercise, bloat precautions, and regular veterinary care."
    },
    {
      question: "Can an Irish Setter live in an apartment?",
      answer:
        "Usually no. Because of its large size, wide-ranging field stamina, and need for 90 to 120 minutes or more of active daily exercise, it is far better suited to a large home with a securely fenced yard."
    },
    {
      question: "How much grooming and shedding does an Irish Setter need?",
      answer:
        "Expect moderate shedding and moderate grooming: brush thoroughly at least twice a week and comb out the long silky feathering on the ears, chest, belly, legs, and tail, along with occasional baths, monthly nail trims, regular toothbrushing, and weekly ear checks."
    },
    {
      question: "Are Irish Setters good family dogs and easy to train?",
      answer:
        "Yes—they are famously warm, playful, and gentle with families and children. Because they are emotionally sensitive and slow to outgrow puppy exuberance, they respond best to consistent, upbeat, reward-based training rather than harsh corrections."
    },
    {
      question: "How is an Irish Setter different from an Irish Red and White Setter?",
      answer:
        "Although the older Irish Red and White Setter helped give rise to the solid red breed, they are two distinct breeds: the Irish Setter is slightly taller and more streamlined with a gleaming solid chestnut-red coat (allowing only small white markings), whereas the Irish Red and White Setter is slightly shorter and sturdier with a mostly white coat marked by solid red patches."
    },
    {
      question: "What are the main health concerns for an Irish Setter?",
      answer:
        "Key concerns include deep-chested bloat (gastric dilatation-volvulus), hip and elbow dysplasia, autoimmune thyroiditis, senior cancers, hereditary gluten-sensitive enteropathy, drop-ear infections, and three DNA-testable recessive diseases: Progressive Retinal Atrophy (PRA-rcd1 / PDE6B and PRA-rcd4 / C2orf71) and Canine Leukocyte Adhesion Deficiency (CLAD / ITGB2)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-irish-red-setter-official-standard",
    "fci-irish-red-setter-nomenclature",
    "rkc-irish-setter-breed-standard",
    "rkc-irish-setter-breed-profile",
    "akc-irish-setter-official-standard",
    "akc-irish-setter-breed-profile",
    "isca-irish-setter-common-concerns",
    "isca-irish-setter-breeder-references",
    "skk-irlandsk-rod-setter-profile",
    "pubmed-suber-1993-irish-setter-pde6b-rcd1",
    "pubmed-downs-2013-setter-c2orf71-rcd4",
    "pubmed-kijas-2000-irish-setter-itgb2-clad",
    "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
    "wikimedia-irish-red-setter-at-show-canarian",
    "wikimedia-irish-setter-swimming-zeynel-cebeci"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Canis lupus familiaris (Domestic Dog) species taxonomy"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Domestic dog subspecies taxonomy verified via NatureServe Explorer."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-nomenclature",
          role: "verified",
          locator: "Official multilingual names: IRISH RED SETTER (EN), SETTER IRLANDAIS ROUGE (FR), IRISCHER ROTER SETTER (DE), SETTER IRLANDÉS ROJO (ES)"
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Irländsk röd setter"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Red Setter"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official multilingual names verified from FCI Nomenclature No. 120 and SKK; Red Setter confirmed via The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-nomenclature",
          role: "verified",
          locator: "Group n°7 - Pointing Dogs; Section British and Irish Pointers and Setters; Subsection Setter; Subject to a working trial"
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group"
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "User-facing group classification formulated cleanly without prohibited registry or trial terminology."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "COUNTRY OF ORIGIN: Ireland."
        },
        {
          id: "fci-irish-red-setter-nomenclature",
          role: "verified",
          locator: "Country of origin of the breed: IRELAND."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Ireland"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country of origin (Ireland) verified directly from FCI Standard No. 120, FCI Nomenclature No. 120, and The Dog API."
    },

    "origin.region": {
      reliability: "unavailable",
      sources: [],
      verifiedOn: null,
      note:
        "FCI Standard No. 120, The Royal Kennel Club, AKC, SKK, and The Dog API designate Ireland as a whole without restricting official breed origin to a single Irish county or sub-region."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "UTILIZATION (Gun dog and family dog), BRIEF HISTORICAL SUMMARY (developed in Ireland from Irish Red and White Setter and unknown solid red dog; identifiable 18th-century type; 1882 Irish Red Setter Club, 1886 Breed Standard, 1998 working style), GENERAL APPEARANCE, HEAD, COAT, COLOUR"
        },
        {
          id: "fci-irish-red-setter-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-12-22"
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "AKC recognition 1878, ISCA parent club founded 1891, setting gamebirds before firearms, therapy/assistance and canine-sport roles"
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Mid-19th-century show success overtaking the Irish Red and White Setter in popularity"
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history (confirms 18th-century Irish gundog development and 19th-century solid mahogany distinction)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose grounded in FCI Standard No. 120, FCI Nomenclature No. 120, RKC, AKC, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "HEAD (long lean, equal parallel muzzle and skull, oval skull with defined occiput, raised brows, well-defined stop, dark mahogany/walnut/black nose, square-ended moderately deep muzzle, non-pendulous flews, scissors bite), EYES (dark hazel or dark brown, not too large), EARS (moderate fine low well-back neat fold), NECK (moderately long muscular, no throatiness), BODY (deep rather narrow front chest, well-sprung ribs, muscular slightly arched loins), TAIL (moderate low-set tapering, carried level with or below back), LIMBS/FEET (sloping shoulders, straight sinewy forelegs, wide powerful hindquarters, small very firm arched close-toed feet), COAT (short fine on head/front legs/ear tips; moderate flat straight elsewhere with silky ear, leg, belly, chest, interdigital, and tapering tail feathering), COLOUR (rich chestnut with no trace of black; minor white chest/throat/toes/star/streak permitted)"
        },
        {
          id: "akc-irish-setter-official-standard",
          role: "verified",
          locator: "Confirms head length at least double width between ears, delicate chiseling, mahogany or rich chestnut red with no black, and subtle trimming preserving natural appearance"
        },
        {
          id: "rkc-irish-setter-breed-standard",
          role: "verified",
          locator: "Confirms unshelled-almond level-set eyes, complete regular scissor bite, gently sloping straight topline, and rich chestnut with no trace of black"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, head chiseling, ear set, feathering, chestnut/mahogany colour rules, and zero-black requirement follow FCI Standard No. 120, RKC Standard (2025), and AKC Standard (1990)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "COLOUR: Rich chestnut with no trace of black; white on chest, throat, and toes; or small star on forehead or narrow streak or blaze on nose or face not to disqualify."
        },
        {
          id: "akc-irish-setter-official-standard",
          role: "verified",
          locator: "Color: Mahogany or rich chestnut red, with no trace whatever of black; small amount of white on chest, throat, or toes, or a small star on the forehead or narrow streak or blaze on nose or face not to disqualify."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours (returns generic 17-colour species list including Black, Blue, Brindle, Merle, etc., which are excluded in favour of official breed colours)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Official FCI, RKC, and AKC standards strictly require rich chestnut or mahogany red with no trace of black; The Dog API's generic species-wide colour list is excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "SIZE: Height at withers: Males 23 ins (58 cm) to 26.5 ins (67 cm). Female 21.5 ins (55 cm) to 24.5 ins (62 cm)."
        },
        {
          id: "akc-irish-setter-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately lists ideal US heights of 27 inches (males) and 25 inches (females)."
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "cited",
          locator: "SKK publishes the corresponding metric figures of 58-67 cm (males) and 55-62 cm (females)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: males 66-74 cm, females 61-69 cm (taller range in centimetres than FCI Standard No. 120)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in the first-stated published unit of inches (males 23 to 26.5 in, females 21.5 to 24.5 in) from country-of-origin FCI Standard No. 120; The Dog API's taller metric range is recorded as conflicting."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-irish-setter-official-standard",
          role: "verified",
          locator: "Size: Ideal weights of 70 pounds for males and 60 pounds for females."
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Weight: 70 pounds (male), 60 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: males 27-34 kg, females 24-29 kg (metric range rather than AKC Official Standard ideal pounds)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Neither FCI Standard No. 120 nor The Royal Kennel Club Breed Standard publishes weight; preserved verbatim in published unit of pounds (males 70 lb, females 60 lb) from the AKC Official Standard and breed profile, with The Dog API's metric range noted as conflicting."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-15 years."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified directly from AKC breed profile and corroborated by The Dog API; FCI Standard No. 120 and RKC omit lifespan."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Medium; Grooming More than once a week."
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Grooming: Moderate grooming, brush at least twice weekly with pin/bristle brush and metal comb."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "Muzzle: Flews not pendulous; NECK: no tendency to throatiness."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Non-pendulous flews and a throatiness-free neck keep drooling low."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Keen, intelligent, energetic, affectionate, and loyal; aggressive or overly shy dogs disqualified."
        },
        {
          id: "akc-irish-setter-official-standard",
          role: "verified",
          locator: "Temperament: Rollicking personality; shyness, hostility, or timidity uncharacteristic; outgoing stable temperament is the essence of the breed."
        },
        {
          id: "rkc-irish-setter-breed-standard",
          role: "verified",
          locator: "Temperament: Demonstrably affectionate; tremendously active with untiring readiness to range and hunt."
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "verified",
          locator: "Calm and pleasant indoors while transforming into an intense bundle of energy outdoors; affectionate family dog when high energy and hunting drive are satisfied."
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Big kids at heart; sensitive nature responding poorly to harsh corrections; eager to please."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Friendly, outgoing, energetic, intelligent, playful, affectionate"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Active, sweet-natured, outgoing, affectionate with family, good with children and other dogs, eager to please, high energy"
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "cited",
          locator: "Very high energy and hunting drive outdoors; pleasant affectionate companion indoors"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented maximum affection, friendliness with children and strangers, sensitive trainability, and very high outdoor sporting energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Brush at least twice weekly with pin/bristle brush and metal comb, trim nails monthly, occasional gentle bath, check ears, brush teeth, long daily walks and sports, fun positive training without harshness"
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "cited",
          locator: "Gently tidy unruly ear, neck, and paw feathering without excessive clipping; abundant daily physical and mental activity"
        }
      ],
      verifiedOn: null,
      note:
        "General large sporting-setter care combining high daily vigorous exercise and upbeat positive training with twice-weekly feathering care and weekly ear checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "verified",
          locator: "Fundamentally a hunting dog requiring substantial daily mental and physical training ('dagligen kräver mycket träning såväl mentalt som fysiskt')."
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Needs plenty of daily exercise via long walks, play sessions, and canine sports."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for fit adult Irish Setters"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline; active field dogs readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Large house; Exercise: More than 2 hours per day."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "general_guidance",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "cited",
          locator: "Irish moorland origin and fine flat single-style feathered coat"
        }
      ],
      verifiedOn: null,
      note: "General climate guidance inferred from Irish sporting heritage and moderate feathered coat."
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Loves to be with its people and appreciates having an active job to avoid boredom"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Nutrition: Deep-chested bloat (GDV) vulnerability; recommends multiple small meals and preventing vigorous exercise around mealtimes."
        },
        {
          id: "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
          role: "verified",
          locator: "Minerva Gastroenterol Dietol 2020 (PMID 31820885): Autosomal-recessive gluten-sensitive enteropathy in Irish Setters (intolerance to wheat, barley, rye, and oats gluten); gluten-free diet is indispensable for both diagnosis and therapy."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Feeding guidance is directly grounded in deep-chested bloat management and peer-reviewed Irish Setter gluten-sensitive enteropathy literature."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Recommends multiple small meals daily to help reduce bloat risk."
        }
      ],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two to three smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "isca-irish-setter-common-concerns",
          role: "verified",
          locator: "Documents bloat/GDV, cancer (gastric carcinoma, hemangiosarcoma, lymphoma, osteosarcoma, sarcoma), CLAD (CD18, ~12% historical European carrier rate lowered via testing), PRA (rcd1 and rcd4), CHIC tests (Hips, Autoimmune Thyroiditis, PRA DNA)."
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Good Practice (PRA-rcd4 DNA) and Best Practice (CLAD DNA and PRA-rcd1 DNA—mandatory for overseas/imported breeding stock, Elbow Dysplasia, Eye Scheme, Hip Dysplasia)."
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "verified",
          locator: "Notes HD, CLAD, epilepsy, PRA, cryptorchidism, gastric torsion, megaesophagus, and AIHA."
        },
        {
          id: "pubmed-suber-1993-irish-setter-pde6b-rcd1",
          role: "verified",
          locator: "PNAS 1993 (PMID 8387203): Identifies PDE6B codon-807 nonsense mutation causing early-onset rcd1 in Irish Setters."
        },
        {
          id: "pubmed-downs-2013-setter-c2orf71-rcd4",
          role: "verified",
          locator: "Anim Genet 2013 (PMID 22686255): Identifies C2orf71 frameshift mutation causing late-onset rcd4 in Gordon and Irish Setters (estimated 0.26 allele frequency in Irish Setters)."
        },
        {
          id: "pubmed-kijas-2000-irish-setter-itgb2-clad",
          role: "verified",
          locator: "Anim Genet 2000 (PMID 11105214): ITGB2 (CD18) missense mutation causing CLAD detected in carriers across 10 tested countries."
        },
        {
          id: "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
          role: "verified",
          locator: "Minerva Gastroenterol Dietol 2020 (PMID 31820885): Autosomal-recessive gluten-sensitive enteropathy in Irish Setters."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes ISCA/OFA CHIC, Royal Kennel Club, SKK, and four peer-reviewed molecular genetics and gastroenterology studies without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "isca-irish-setter-common-concerns",
          role: "verified",
          locator: "Bloat/GDV, CLAD, PRA (rcd1/rcd4), hip dysplasia, autoimmune thyroiditis, and cancers (gastric carcinoma, hemangiosarcoma, lymphoma, osteosarcoma)"
        },
        {
          id: "pubmed-suber-1993-irish-setter-pde6b-rcd1",
          role: "verified",
          locator: "PDE6B Rod-Cone Dysplasia 1 (rcd1)"
        },
        {
          id: "pubmed-downs-2013-setter-c2orf71-rcd4",
          role: "verified",
          locator: "C2orf71 Late-Onset Rod-Cone Degeneration 4 (rcd4; 0.26 estimated allele frequency)"
        },
        {
          id: "pubmed-kijas-2000-irish-setter-itgb2-clad",
          role: "verified",
          locator: "ITGB2 / CD18 Canine Leukocyte Adhesion Deficiency (CLAD)"
        },
        {
          id: "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
          role: "verified",
          locator: "Autosomal-recessive gluten-sensitive enteropathy"
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "verified",
          locator: "Epilepsy, megaesophagus, AIHA, and GDV"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly distinguishes emergency deep-chested GDV risk, molecularly characterized autosomal-recessive genetic disorders (PDE6B rcd1, C2orf71 rcd4, ITGB2 CLAD, gluten-sensitive enteropathy), orthopaedic/endocrine CHIC screenings, and reported senior/immune conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "isca-irish-setter-breeder-references",
          role: "cited",
          locator: "Pre-breeding hip, autoimmune thyroiditis, and PRA DNA clearances"
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "cited",
          locator: "PRA-rcd4, CLAD, PRA-rcd1, elbow, eye, and hip screenings"
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Bloat awareness, regular ear checks, and frequent toothbrushing"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Irish Setters."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "isca-irish-setter-breeder-references",
          role: "verified",
          locator: "CHIC requirements: Hip Dysplasia (OFA or PennHIP), Autoimmune Thyroiditis (OFA approved lab), and Progressive Retinal Atrophy DNA test (Paw Print Genetics, Wisdom Health, or ISGR)."
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Good Practice (PRA-rcd4 DNA) and Best Practice (CLAD DNA and PRA-rcd1 DNA—mandatory for imported/overseas sires, BVA/KC Elbow Dysplasia, Eye Scheme, and Hip Dysplasia)."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes ISCA/OFA CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed often using canine toothpaste."
        },
        {
          id: "rkc-irish-setter-breed-standard",
          role: "cited",
          locator: "Strong jaws with a perfect, regular, complete scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Ears should be checked regularly for signs of infection."
        },
        {
          id: "fci-irish-red-setter-official-standard",
          role: "cited",
          locator: "Low-set, well-back fine drop ears hanging in a neat fold close to the head."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Grooming sessions are a good time to check all over for new lumps or skin problems."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, mat-prevention, and lump-monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-irish-setter-breed-profile",
          role: "cited",
          locator: "Large house, more than 2 hours daily exercise, grooming more than once a week"
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "cited",
          locator: "Sweet-tempered family dog and playmate for children; sensitive to harsh corrections; high daily exercise needs"
        },
        {
          id: "skk-irlandsk-rod-setter-profile",
          role: "cited",
          locator: "High energy and strong hunting drive requiring daily mental and physical training"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing family warmth against very high daily exercise needs, prolonged youthful exuberance, sensitive training needs, and moderate coat upkeep."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "'Setting' low on belly before firearms, red-and-white ancestors, taboo on black coat hair, and three distinct setter breeds (English, Gordon, Irish)"
        },
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "Derivation from Irish Red and White Setter and unknown solid red dog; rich chestnut coat with no trace of black"
        },
        {
          id: "pubmed-suber-1993-irish-setter-pde6b-rcd1",
          role: "verified",
          locator: "1993 discovery of PDE6B rcd1—the first canine retinal degeneration mutation identified"
        },
        {
          id: "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
          role: "verified",
          locator: "Hereditary gluten-sensitive enteropathy resembling human celiac disease"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, genetic, and gastroenterological facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-irish-red-setter-official-standard",
          role: "verified",
          locator: "Origin (Ireland), height (23-26.5 in males / 21.5-24.5 in females), rich chestnut feathered coat with no black"
        },
        {
          id: "akc-irish-setter-official-standard",
          role: "verified",
          locator: "Ideal working weights (70 lb males / 60 lb females)"
        },
        {
          id: "akc-irish-setter-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), twice-weekly brushing, sweet-tempered family character, positive training"
        },
        {
          id: "rkc-irish-setter-breed-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, PRA-rcd4 / CLAD / PRA-rcd1 / hip / elbow / eye screenings"
        },
        {
          id: "isca-irish-setter-common-concerns",
          role: "verified",
          locator: "Bloat/GDV, thyroid, PRA, CLAD, and cancer concerns"
        },
        {
          id: "pubmed-biagi-2020-irish-setter-gluten-enteropathy",
          role: "verified",
          locator: "Hereditary gluten-sensitive enteropathy"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 120, RKC, AKC, ISCA, SKK, and peer-reviewed studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
