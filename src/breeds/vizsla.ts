import type { Breed } from "../schema/breed.types";

export const vizsla: Breed = {
  slug: "vizsla",
  name: "Vizsla",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Hungarian Short-Haired Pointer",
    "Hungarian Vizsla",
    "Hungarian Pointer",
    "Magyar Vizsla",
    "Rövidszőrű Magyar Vizsla",
    "Braque Hongrois à Poil Court",
    "Kurzhaariger Ungarischer Vorstehhund",
    "Braco Húngaro de Pelo Corto"
  ],

  group: "Continental Pointing Dogs and Sporting Gundogs",

  origin: {
    country: "Hungary",
    region: "Carpathian Basin and central plains of Hungary"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Vizsla_Dorl.JPG",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Vizsla_Dorl.JPG",
      title: "Vizsla Dorl.JPG",
      description:
        "Outdoor portrait of an adult russet-gold Vizsla displaying its sleek, lean sporting build, short smooth undercoat-free jacket, matching brown nose and eyes, and thin rounded-V hanging ears.",
      creator: "Steffen Heinz (Caronna)",
      uploader: "Caronna",
      capturedOn: "2013-01-12",
      uploadedOn: "2013-01-13",
      width: 3216,
      height: 2366,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Steffen Heinz (Caronna), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Vizsla_Dorl.JPG. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Magyar_Vizsla.jpg",
      sourcePage: "https://commons.wikimedia.org/wiki/File:Magyar_Vizsla.jpg",
      title: "Magyar Vizsla.jpg",
      description:
        "Portrait of a young adult Magyar Vizsla showing its gleaming golden-rust single coat, clean muscular head with a moderate stop, tight lips, bright brown eyes, and alert athletic stance.",
      creator: "Bocfoldi fiu",
      uploader: "Bocfoldi fiu",
      capturedOn: "2024-06-02",
      uploadedOn: "2024-06-06",
      width: 1356,
      height: 1078,
      licenseId: "cc-by-sa-4.0",
      attribution:
        "Photo by Bocfoldi fiu, Wikimedia Commons, CC BY-SA 4.0. Source: https://commons.wikimedia.org/wiki/File:Magyar_Vizsla.jpg. License: https://creativecommons.org/licenses/by-sa/4.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-14"
    }
  ],

  overview: {
    summary:
      "A lean, graceful, russet-gold pointing and retrieving sporting dog from Hungary, prized for its sleek single coat, light-footed endurance, close teamwork with its handler in the field, and famously affectionate 'velcro' loyalty at home.",

    description:
      "Called the Rövidszőrű Magyar Vizsla or Hungarian Short-Haired Pointer in its homeland, the Vizsla is a medium-sized, dryly muscled continental pointer balancing speed, stamina, and refinement. Slightly longer in body than tall at the shoulder with chest depth just under half its height, it features a firm level back, short strong loin, deep chest reaching the elbows, straight parallel legs, tight oval cat-like paws with brown nails and slate-grey pads, and a low-set tapered tail held level while moving (either full-length to the hock or traditionally shortened by a quarter to a third where permitted by law). Its clean, balanced head combines a moderately wide lightly domed skull with a central furrow, moderate stop, blunt straight muzzle just shorter than half the head length, tight lips, full 42-tooth scissor bite, warm slightly oval brown eyes matching the coat, thin silky rounded-V ears resting close to the cheeks, and a wide self-coloured brown nose. Dressed in a short, smooth, dense russet-gold single coat with matching brown pigment across nose, eye rims, lips, and nails, this clever, gentle, sensitive hunter thrives as an all-terrain outdoor partner for energetic families.",

    history:
      "Early forebears of the Vizsla accompanied nomadic Magyar tribes into the Carpathian Basin, and written records and artwork depicting golden hunting dogs working alongside Hungarian falconers and riders date back to the fourteenth century (in Hungarian, 'vizsla' means pointer or bird dog). Their hunting reputation expanded across Hungary's central plains from the eighteenth century onward, and late nineteenth-century pointing contests showcased their versatility—likely refined during that era with limited crosses to other pointers. Both World Wars pushed the breed to the edge of disappearance, but organized modern breeding started in 1920 and Hungarian refugees who brought dogs westward helped rebuild it worldwide. International recognition arrived in 1936 (with definitive acceptance recorded in August 1954), U.S. imports began in the 1950s, and full American sporting recognition followed in 1960. Today, the Vizsla is widely loved as a versatile hunter, running partner, and devoted family companion.",

    originalPurpose:
      "Versatile Hungarian pointing and retrieving gun dog working upland birds, rabbits, woodland cover, and water in close contact with hunters on foot or alongside falconers.",

    currentRoles: [
      "All-purpose hunt-point-retrieve (HPR) sporting dog across open fields, woods, and water",
      "Endurance running, trail-hiking, canicross, and cycling partner for highly active owners",
      "Multi-sport canine athlete in hunt tests, agility, obedience, rally, dock diving, lure coursing, scent work, barn hunt, and tracking",
      "Affectionate, deeply bonded indoor family companion"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "cm",
      male: {
        min: 58,
        max: 64
      },
      female: {
        min: 54,
        max: 60
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 20,
        max: 30
      },
      female: {
        min: 20,
        max: 30
      }
    },

    lifespanYears: {
      min: 12,
      max: 14
    },

    coatType:
      "Short, smooth, dense, close-fitting single coat feeling slightly coarse or faintly greasy to the touch, finer and silkier on the head and ears, lighter along the belly, and completely free of a woolly undercoat. Recessive long coats appear rarely in certain lines and are not accepted.",

    coatLength: "Short",

    coatColors: [
      "Shades of russet gold, golden rust, and dark sandy gold ('semmelgelb'), often with slightly darker ears and lighter neck or shoulder shading",
      "Small white patches restricted to the chest or throat (no wider than 5 cm) and toes are tolerated; dark mahogany, pale yellow, white feet, large white body markings, or parti-colour patterns are not accepted"
    ],

    sheddingLevel:
      "Moderate; the short, sleek, undercoat-free coat sheds steadily year-round with seasonal increases and stays tidy with weekly rubber-brush grooming",

    droolingLevel:
      "Low; tight, clean lips without loose flews and a dry neck keep everyday drooling minimal",

    distinctiveFeatures: [
      "Medium-sized, lean, dryly muscled continental pointer slightly longer than tall with chest depth just under half its shoulder height",
      "Shoulder height of 58 to 64 cm for males and 54 to 60 cm for females, favouring balanced medium size",
      "Trim athletic adult weight of 20 to 30 kg",
      "Harmonious self-coloured russet-gold pigment throughout: brown nose, lips, eye rims, warm brown eyes, and brown nails matching the coat (black or spotted noses and yellow eyes are not accepted)",
      "Clean, dry head with moderately wide lightly domed skull, central forehead groove, moderate stop, blunt straight muzzle just under half the head length, tight lips, and full 42-tooth scissor bite",
      "Medium, slightly oval brown eyes with tight lids showing lively intelligence",
      "Thin, silky, rounded-V hanging ears set medium-high slightly back and lying close to the cheeks (about three-quarters of head length)",
      "Slightly arched muscular neck without dewlap, firm straight back, broad gently sloping croup, deep chest to the elbows, and tight oval cat-like feet with brown nails and slate-grey pads",
      "Slightly low-set tapering tail carried horizontally in motion (reaching the hock when natural, or traditionally shortened by one-quarter to one-third where lawful)",
      "Light-footed, ground-covering trot (single-tracking at speed) and tireless gallop beneath a short, sleek single coat with no undercoat"
    ]
  },

  temperament: {
    traits: [
      "Lively, gentle, openly affectionate, and deeply people-focused—earning its 'velcro dog' nickname by staying close to its family and disliking long stretches alone",
      "Clever, alert, fast to learn, and naturally inclined to stay in close touch with its handler outdoors, though sharp enough to test weak household rules",
      "Emotionally very sensitive; reacts poorly to shouting, rough handling, or harsh corrections and remembers unpleasant experiences vividly",
      "Bold, energetic, and persistent in field, forest, and water—balancing steady pointing with keen retrieving",
      "Typically warm, playful, and steady with family children and compatible dogs while keeping an alert watchdog eye on the home",
      "Stays bouncy and puppy-like well into adulthood, becoming restless or mischievous if under-exercised or bored"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 2,
      trainability: 5,
      barking: 3,
      energy: 5
    }
  },

  care: {
    exercise: {
      level:
        "Very high; an endurance-bred sporting athlete needing substantial daily vigorous running and mental work (typically 90 to 120 minutes or more for mature adults, while avoiding forced long-distance road running until 18 to 24 months)",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Frequent vigorous off-leash running inside securely fenced spaces or safe rural fields with reliable recall",
        "Distance trail running, jogging, canicross, or cycling alongside an active owner (once skeletal growth finishes at 18 to 24 months)",
        "Hunt tests, upland and waterfowl retrieving, scent work, and tracking",
        "Fast-paced dog sports such as agility, dock diving, lure coursing, barn hunt, obedience, and rally"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Quick and easy upkeep—wipe and brush weekly with a rubber grooming brush or hound mitt to clear loose short hairs and keep the russet-gold coat glossy.",

      bathing:
        "Bathe only occasionally when muddy or dusty using lukewarm water and a mild dog shampoo, rinsing well.",

      notes: [
        "Check the long, thin hanging ears regularly—and dry well after every swim—using a gentle vet-approved ear cleanser to prevent wax buildup, burrs, or ear infections.",
        "Trim or grind strong brown nails routinely so the tight cat-like paws stay well-arched during hard running.",
        "Use a warm dog coat during freezing winter walks or stationary pauses outdoors—without an undercoat, Vizslas lose body heat fast when not actively running in cold wind or water.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; smart, people-pleasing, and fast to learn cues, needing calm, consistent, upbeat reward-based training from early puppyhood without harshness",

      tips: [
        "Rely strictly on calm, patient, positive reinforcement—scolding or rough corrections quickly erode confidence in this sensitive pointer.",
        "Teach impulse control, polite greetings, loose-leash walking, and strong recall early, since untrained adult Vizslas are boisterous and hard to manage.",
        "Combine daily running with mental tasks (scent games, retrieving, trick chains, or agility) so boredom does not spark creative mischief.",
        "Build calm alone-time habits slowly from puppyhood to lower the chance of separation anxiety."
      ],

      socialization:
        "Early, ongoing gentle socialization with varied people, friendly dogs, children, noises, and places builds confident adult poise and prevents sensitivity-related shyness."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, dry, and temperate four-season climates where its fine, undercoat-free single coat excels",
        "Spacious suburban or rural houses with a large, securely fenced yard and daily access to open trails or running areas (even though calm indoors once exercised, intense daily running needs make small apartments challenging for most owners)",
        "Cold winters require warm indoor living and an insulated coat during walks or stationary waits, since the lack of undercoat causes rapid chilling"
      ],

      aloneTimeTolerance:
        "Low; as a deeply people-bonded 'velcro' breed, being left alone for full workdays often triggers separation anxiety, vocal stress, or destructive restlessness."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced active-sporting medium-to-large breed dog food matched to life stage and athletic workload, using a controlled large-breed growth formula for puppies.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled growth diet to support healthy hip and elbow development.",
      adult:
        "Two measured meals daily on a consistent schedule to fuel high activity and help reduce bloat risk.",
      senior:
        "Two portion-controlled meals daily adjusted for lower activity and lean joint health."
    },

    guidelines:
      "Daily calorie needs shift dramatically with age and workload—a hard-running young adult may need more than twice the food of a calmer or senior dog. Measure portions carefully so this lean 20-to-30-kg athlete stays fit with a trim underline rather than gaining extra weight, count treats within daily calories, allow quiet rest before and after meals, and keep clean water available at all times.",

    considerations: [
      "As a deep-chested 20-to-30-kg pointer with general sporting-breed risk for gastric dilatation-volvulus (GDV / bloat), split adult food into two daily meals and avoid hard running right before or after eating.",
      "Avoid overfeeding puppies or forced road running before skeletal maturity (18 to 24 months) to protect growing hips and elbows.",
      "Switch diets gradually over five to seven days to avoid digestive upset."
    ],

    note:
      "Calorie requirements differ greatly between active running or hunting Vizslas and quieter seniors. Confirm exact daily portions with a veterinarian."
  },

  health: {
    overview:
      "Generally a lean, healthy sporting dog with a typical lifespan of 12 to 14 years (often reaching 15 years), the Vizsla has several well-studied immune, neurological, cancer, and orthopaedic priorities documented in peer-reviewed veterinary research alongside formal pre-breeding screening. Most notably, Vizsla idiopathic inflammatory polymyopathy (VIP)—analyzed across 77 affected dogs in a 2015 multicenter study (mean onset 2.4 years)—presents with swallowing difficulty (90%), heavy drooling (87%), jaw-muscle wasting (84%), regurgitation (79%), high creatine kinase, and a guarded outlook (mean survival 3.9 years); a 2013 immunogenetics study of 212 Vizslas linked it to the MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 (4.08-fold higher odds vs. controls without family history) and elevated inbreeding (mean COI 16.3%). Other peer-reviewed findings include sebaceous adenitis (an immune-mediated scaling and hair-loss skin disorder for which Vizslas are a known predisposed short-coated breed), familial idiopathic epilepsy (a 2003 study of 29 affected Vizslas found partial-onset seizures in 79%, pointing to autosomal-recessive or polygenic inheritance), and cancer and behavioural associations with early neutering (a 2014 cohort study of 2,505 Vizslas reported higher odds and earlier onset of mast cell tumours, lymphoma, hemangiosarcoma, and storm fear in neutered dogs—especially when neutered at 6 months or younger—making individualized veterinary discussion on neuter timing worthwhile). Core pre-breeding screenings include hip X-rays (and elbows in British and optional North American protocols), annual specialist eye exams (with gonioscopy for pectinate ligament abnormality in Great Britain), and biennial autoimmune thyroiditis panels, plus optional cardiologist exams and DNA tests for long coat, skeletal dysplasia (SD3), and hyperuricosuria.",

    commonConditions: [
      "Vizsla idiopathic inflammatory polymyopathy / polymyositis (VIP; DLA Class II-associated) — breed-specific immune-mediated inflammatory muscle disease primarily affecting throat, oesophageal, and jaw muscles (mean onset 2.4 years across 77 cases in a 2015 study); causes difficulty swallowing (90%), drooling (87%), jaw-muscle wasting (84%), and regurgitation (79%) with aspiration pneumonia risk; linked to MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 (odds ratio 4.08 in a 2013 study) and elevated inbreeding",
      "Cancers (mast cell tumour, lymphoma, and hemangiosarcoma) and neuter-timing associations — cancer is a leading late-life concern; a 2014 retrospective study of 2,505 Vizslas reported higher odds and earlier diagnosis of mast cell cancer, lymphoma, hemangiosarcoma, all cancers combined, and storm fear/behavioural disorders in neutered dogs (especially at 6 months or younger) versus intact dogs",
      "Sebaceous adenitis (SA) — uncommon inherited immune-mediated inflammation destroying skin oil glands; Vizslas are a recognized predisposed short-coated breed showing circular scaling, patchy hair loss, and follicular casts (often beginning on the head or ears), diagnosed by skin biopsy and managed lifelong",
      "Familial idiopathic epilepsy — a 2003 study of 29 epileptic Vizslas found familial partial-onset seizures in 79% of cases (limb tremors, staring, dilated pupils, or drooling without losing consciousness), consistent with autosomal-recessive or polygenic inheritance",
      "Hip dysplasia, elbow dysplasia, and autoimmune thyroiditis / hypothyroidism — core pre-breeding screening targets (hips and biennial thyroid testing in North America; hips and elbows in Great Britain), alongside optional skeletal dysplasia (SD3) dwarfism DNA testing",
      "Inherited eye conditions (entropion, ectropion, distichiasis, melanosis, cataracts, PRA, and pectinate ligament abnormality / glaucoma risk) — checked through annual board-certified veterinary ophthalmologist exams (plus gonioscopy in British protocols)",
      "Seasonal allergies, outer ear infections (otitis externa), optional DNA-screenable hyperuricosuria (SLC2A9), heart concerns, and deep-chested bloat (GDV) precautions"
    ],

    preventiveCare: [
      "Request documented pre-breeding health clearances for both parents: hip X-rays (at 24 months or older) and elbow X-rays, an annual board-certified veterinary ophthalmologist exam (with gonioscopy where used), a biennial autoimmune thyroiditis panel, optional cardiologist exam and SD3/long-coat/HUU DNA tests, plus pedigree checks for low inbreeding and freedom from polymyositis, epilepsy, and sebaceous adenitis.",
      "Review spay/neuter timing individually with a veterinarian, weighing the 2014 Vizsla cohort findings on early neutering (6 months or younger) alongside lifestyle and reproductive health.",
      "Skip forced long-distance road running until skeletal maturity (18 to 24 months), feed two measured meals daily with quiet rest around meals for bloat safety, and inspect hanging ears often.",
      "Arrange prompt veterinary evaluation for sudden swallowing trouble, heavy drooling, jaw-muscle wasting, regurgitation, persistent circular scaling or hair loss, or staring/tremor seizure episodes."
    ],

    recommendedScreenings: [
      "Hip dysplasia X-ray evaluation at 24 months or older before breeding (core North American and British requirement)",
      "Annual eye exam by a board-certified veterinary ophthalmologist (plus gonioscopy for pectinate ligament abnormality in British protocols) before breeding",
      "Autoimmune thyroiditis blood panel every two years before breeding (core North American screening)",
      "Elbow dysplasia X-ray evaluation at 24 months or older (core British recommendation and recommended optional North American test)",
      "Optional or line-relevant checks: board-certified veterinary cardiologist exam (12 months or older), DNA tests for longhaired coat, skeletal dysplasia (SD3) dwarfism, and hyperuricosuria (SLC2A9), plus pedigree inbreeding and DLA diversity review"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and schedule regular veterinary dental exams to keep the full 42-tooth scissor bite and gums healthy.",

    earCare:
      "Check the long, thin hanging ears often—and dry carefully after every swim—using a mild vet-approved ear cleanser to prevent wax buildup, burrs, and ear infections.",

    skinCare:
      "Brush the short, undercoat-free coat weekly with a rubber grooming brush and inspect skin promptly for seasonal allergy irritation or circular scaling and hair loss (checking for sebaceous adenitis if persistent)."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Energetic runners, hikers, cyclists, and upland or waterfowl hunters ready to provide 90 to 120 minutes or more of daily vigorous off-leash exercise, sports, and mental training",
      "Active families in a house with a large, securely fenced yard where someone is around regularly to meet its close 'velcro' companionship needs",
      "Calm, patient, positive trainers excited to work with a bright, sensitive, versatile athlete in agility, scent work, hunt tests, or dock diving",
      "Owners seeking a sleek, easy-grooming, deeply affectionate indoor partner once well exercised"
    ],

    notIdealFor: [
      "Busy households leaving a people-dependent dog alone indoors for eight-to-ten-hour workdays",
      "Low-activity owners, small apartment dwellers without daily open running space, or anyone expecting a dog content with brief leash walks",
      "First-time owners unprepared for bouncy, clever adolescent energy or impatient trainers who use shouting or harsh corrections",
      "Outdoor-only housing or freezing climates without warm indoor living and winter coats"
    ]
  },

  funFacts: [
    "The Hungarian word 'vizsla' translates to pointer or bird dog, and written accounts and artwork of golden hunting dogs accompanying Hungarian falconers go back to the fourteenth century.",
    "Nearly wiped out twice by World War I and World War II, the modern breed survived thanks to organized Hungarian breeding launched in 1920 and refugees who carried prized dogs westward after World War II.",
    "Fans call the Vizsla a 'velcro dog' because centuries of close teamwork with hunters on foot shaped a companion that loves staying physically right beside its favourite people.",
    "Its signature 'self-coloured' look blends every pigment point—coat, brown nose, eye rims, lips, eyes, and toenails—into warm russet-gold tones, and even a partially black nose is not permitted in North America.",
    "A widely discussed 2014 veterinary study of 2,505 Vizslas helped reshape conversations around spay/neuter timing after linking early neutering (especially at 6 months or younger) to higher cancer and storm-fear rates."
  ],

  faq: [
    {
      question: "What is a Vizsla?",
      answer:
        "Also known as the Rövidszőrű Magyar Vizsla or Hungarian Short-Haired Pointer, it is a lean, russet-gold versatile hunting dog from Hungary bred to point and retrieve across fields, woods, and water, prized today for its endurance and deeply affectionate 'velcro' devotion."
    },
    {
      question: "How tall and heavy is a Vizsla?",
      answer:
        "Adult males stand 58 to 64 cm at the shoulder and adult females stand 54 to 60 cm, with lean adult weights typically ranging from 20 to 30 kg."
    },
    {
      question: "How long does a Vizsla live?",
      answer:
        "This athletic sporting breed typically lives 12 to 14 years, and many dogs reach 15 years with trim weight control, daily exercise, and preventive veterinary care."
    },
    {
      question: "Can a Vizsla live in an apartment or be left alone all day?",
      answer:
        "Usually not. Even though calm indoors once thoroughly exercised, its high daily running needs (90 to 120 minutes or more) and strong 'velcro' dislike of long isolation fit a house with a large fenced yard and frequent human company much better."
    },
    {
      question: "How much grooming and shedding should I expect?",
      answer:
        "Coat maintenance is minimal: its short, sleek, undercoat-free single coat sheds moderately and stays clean with weekly rubber-brush grooming and occasional lukewarm baths. Focus instead on frequent hanging-ear checks, short nails, regular toothbrushing, and a warm winter jacket in freezing weather."
    },
    {
      question: "Are Vizslas good with children and easy to train?",
      answer:
        "Yes—they are gentle, playful, affectionate family dogs and quick, eager learners when trained early with strictly calm, positive rewards (never harshness) and given plenty of daily physical and mental outlets."
    },
    {
      question: "How is a Vizsla different from a Wirehaired Vizsla?",
      answer:
        "They are two distinct Hungarian breeds: the smooth Vizsla has a short, sleek, undercoat-free coat and a slightly lighter frame, while the Wirehaired Vizsla—developed in the 1930s by crossing Vizslas with German Wirehaired Pointers—has slightly heavier bone and a dense, harsh wiry coat with undercoat and facial furnishings for colder climates."
    },
    {
      question: "What are the main health concerns for a Vizsla?",
      answer:
        "Overall a sturdy sporting breed, its main documented clinical and screening priorities include Vizsla idiopathic inflammatory polymyopathy (an immune-mediated swallowing and jaw-muscle myopathy linked to a DLA Class II haplotype), cancers (mast cell tumour, lymphoma, and hemangiosarcoma—with neuter timing linked to risk in a 2014 study), sebaceous adenitis, familial partial-onset idiopathic epilepsy, hip and elbow dysplasia, autoimmune thyroiditis, inherited eye disorders, and ear infections."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "fci-vizsla-official-standard",
    "fci-vizsla-nomenclature",
    "rkc-hungarian-vizsla-breed-standard",
    "rkc-hungarian-vizsla-breed-profile",
    "akc-vizsla-official-standard",
    "akc-vizsla-breed-profile",
    "vca-vizsla-health-statement-2024",
    "skk-ungersk-vizsla-kortharig-profile",
    "pmc-tauro-2015-vizsla-polymyopathy",
    "pmc-massey-2013-vizsla-polymyositis-dla",
    "pubmed-zink-2014-vizsla-gonadectomy",
    "pubmed-patterson-2003-vizsla-epilepsy",
    "pmc-canine-sebaceous-adenitis-7877684",
    "canine-hyperuricosuria-slc2a9-study",
    "wikimedia-vizsla-dorl-caronna",
    "wikimedia-magyar-vizsla-bocfoldi-fiu",
    "the-dog-api"
  ],

  evidence: {
    scientificName: {
      reliability: "reliable_source",
      sources: [
        {
          id: "natureserve-canis-lupus-familiaris",
          role: "verified",
          locator: "Domestic Dog taxonomic classification: Canis lupus familiaris"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified domestic dog scientific name from NatureServe Explorer taxonomic record."
    },

    alternateNames: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Official multilingual names: RÖVIDSZÖRÜ MAGYAR VIZSLA (HU), HUNGARIAN SHORT-HAIRED POINTER (VIZSLA) (EN), BRAQUE HONGROIS A POIL COURT (FR), KURZHAARIGER UNGARISCHER VORSTEHHUND (DE), BRACO HÚNGARO DE PELO CORTO (ES)"
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Official Royal Kennel Club name: Hungarian Vizsla."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Also called Hungarian Pointer."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Hungarian Pointer, Hungarian Vizsla, Magyar Vizsla"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified across FCI Nomenclature No. 57, Royal Kennel Club, AKC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Group n°7 - Pointing Dogs; Section Continental Pointing Dogs; Subsection 'Braque' Type; Subject to a working trial."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "With working trial (Field and Water Trial)."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "AKC Sporting Group."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Gundog Group."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Sporting"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "User-facing group classification formulated without prohibited registry, section, or trial terms per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "ORIGIN: Hungary; BRIEF HISTORICAL SUMMARY: Ancestors came into the Carpathian Basin with nomadic Hungarian tribes."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "About this breed: Used in falconry as far back as the 14th century on the central plains of Hungary."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Hungary"
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Country (Hungary) and region (Carpathian Basin and central plains of Hungary) verified directly from FCI Standard No. 57, The Royal Kennel Club, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "UTILISATION (versatile field/forest/water gun dog), BRIEF HISTORICAL SUMMARY (Carpathian Basin nomadic Hungarian tribes, 14th-century written/graphic documents, 18th-century hunting rise, late 19th-century competitions, 1920 modern breeding, 1936 FCI recognition), GENERAL APPEARANCE, IMPORTANT PROPORTIONS"
        },
        {
          id: "fci-vizsla-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1954-08-12"
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "14th-century falconry on Hungarian central plains; World Wars devastation and resurrection via Hungarian refugees."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "US imports began in 1950s; AKC recognized 1960; multi-purpose upland/rabbit/waterfowl versatility; sports (field trials, hunt tests, agility, obedience, rally, dock diving, barn hunt, lure coursing, scent work, tracking)."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Hungarian word 'vizsla' means bird dog / pointer."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.description and breed.history corroborate Hungarian Magyar heritage, versatile pointer-retriever role, and post-WWII preservation"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Rewritten in original prose from FCI Standard No. 57 (2000), FCI Nomenclature No. 57, RKC, AKC, SKK, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (body slightly > height; brisket slightly < half height; muzzle slightly < half head), HEAD (moderately wide slightly domed skull, median groove, moderate stop, broad harmonizing dark nose, blunt straight muscular muzzle, tightly fitting lips without pendulous flews, complete 42-tooth scissor bite; missing teeth beyond M3/<=2 PM1 disqualified), EYES (slightly oval medium brown matching coat; light yellow/entropion/ectropion/distichiasis disqualified), EARS (medium-high slightly rearward thin rounded-V ~3/4 head length), BODY (dewlap-free neck, taut straight back, broad slightly sloping croup, deep chest to elbows, oval tight feet with brown nails and slate-grey pads), TAIL (slightly low-set tapering, docked 1/4 where legal or natural to hock, carried horizontally moving), COAT (short dense coarse hard without undercoat; thinner/silkier on head/ears), COLOUR (russet gold / dark sandy gold 'semmelgelb'; chest white <=5 cm and toe white tolerated; dark brown, pale yellow, white feet, or spotted nose disqualified)"
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Confirms self-coloured golden rust pigment (partially or completely black nose and distinctly long coat disqualified), single-tracking fast trot, and cat-like feet."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "All anatomical proportions, self-coloured pigment rules, undercoat-free single coat, tail carriage, and disqualifications follow FCI Standard No. 57 (2000), RKC Standard (2025), and AKC Standard (2009)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "COLOUR: Various shades of russet gold and dark sandy gold ('semmelgelb'); minor chest white <=5 cm and toe white tolerated; other colours disqualified."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours lists a generic 18-colour species-wide array (including Black, Blue, Brindle, Merle, Pied, White, etc.) that conflicts with FCI Standard No. 57."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Official FCI Standard No. 57 coat colours take precedence; The Dog API's generic species-wide colour list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "SIZE/WEIGHT: Height at withers: Dogs: 58 - 64 cm; Bitches: 54 - 60 cm (deviation > 2 cm disqualified)."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Mankhöjd för hanar är 58–64 cm och tikar 54–60 cm."
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "cited",
          locator: "RKC Standard lists slightly broader lower bound (dogs 57-64 cm, bitches 53-60 cm)."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "cited",
          locator: "AKC Official Standard separately lists ideal 22-24 inches (male) and 21-23 inches (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric lists 56-61 cm (males) and 53-58 cm (females), reflecting US/AKC conversion rather than FCI Standard No. 57 (58-64 cm / 54-60 cm)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Preserved verbatim in published unit of centimetres (males 58 to 64 cm, females 54 to 60 cm) from country-of-origin FCI Standard No. 57 (2000) and SKK; FCI takes precedence over The Dog API's 56-61 / 53-58 cm range."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Size: Weight: 20-30 kgs (44-66 lbs)."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "FCI Standard No. 57 omits numeric weight bounds."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "AKC Breed Profile separately lists 55-60 pounds (male) and 44-55 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric lists 25-27 kg (male) and 20-25 kg (female), falling within RKC's 20-30 kg overall range."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FCI Standard No. 57 omits weight; preserved verbatim in first-stated published unit of kilograms (20 to 30 kg unsexed) from The Royal Kennel Club Breed Standard (2025)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Vital statistics: Life Expectancy: 12-14 years (Health prose notes typical lifespan about 12 to 15 years)."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12-14 years"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Verified from AKC breed profile and The Dog API (12–14 years; 12–15 years in AKC health prose) and corroborated by The Royal Kennel Club."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Grooming: Short sleek coat with no undercoat; does shed, managed easily with occasional rubber grooming brush."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming Once a week."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Lips: Tightly fitting, no pendulous flews; DISQUALIFYING FAULTS: Pendulous or dribbling flews; pronounced dewlap."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Tightly fitting non-pendulous lips and dewlap-free neck keep everyday drooling minimal."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "BEHAVIOUR/TEMPERAMENT: Lively, friendly, evenly tempered, easily trained; outstanding willingness to keep contact with master; cannot bear rough treatment; neither aggressive nor shy."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Temperament: Lively, gentle-mannered, demonstrably affectionate, sensitive yet fearless with well-developed protective instinct."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Forms tight owner bond and hates being left alone; highly intelligent, curious, and sometimes manipulative; untrained Vizslas are hard to live with."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Forms strong mental impressions rapidly, requiring calm positive learning; strong owner bond and slight guarding instinct."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: Energetic, affectionate, gentle, intelligent, athletic"
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Energetic, affectionate, gentle, eager to please, hates being alone, high activity/mental stimulation needs"
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "More than 2 hours daily exercise, affectionate all-round family gundog"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented extreme affection, very high sporting energy, strong trainability, and low tolerance for solitude."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Rubber grooming brush, occasional lukewarm bath, short nails, frequent ear checks, canine toothbrushing, regular off-leash running plus mental work, avoid long-distance running until 18-24 months, consistent positive puppy training"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "cited",
          locator: "Short single coat lacks warm undercoat so chills when sitting still in cold wind or winter water; requires calm positive training and substantial daily work"
        }
      ],
      verifiedOn: null,
      note:
        "General pointing-dog care combining extensive daily running/scent work and calm positive training with effortless short-coat care, winter-cold protection, and frequent ear checks."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Exercise: Active hunting dog needing daily physical running (including regular off-leash running) plus mental training; avoid forced long-distance running before 18-24 months."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Energetic versatile hunting dog requiring extensive exercise and nosework; unsuitable solely as a casual companion pet."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day UK benchmark"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Minimum 30 minutes active exercise daily with many needing substantially more hard running"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes baseline for mature adults; field-working Vizslas readily exceed 120 minutes)."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "Lists Size of home: Large house, Size of garden: Large garden, Exercise: More than 2 hours per day."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "Notes easygoing adaptability allows indoor house/apartment keeping only when high exercise needs are met."
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that despite calm indoor manners when tired, extreme daily running demands make a large house with yard far more practical than a typical apartment."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Size of home: Large house; Size of garden: Large garden."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Fine, slightly greasy coat equips it for working in the high temperatures of Hungary's central plains."
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Explicitly notes lack of warming undercoat causes rapid chilling when sitting still in cold wind or winter water."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "About the Breed: Vizslas form a tight bond with their owners and hate to be left alone."
        }
      ],
      verifiedOn: "2026-12-14",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Nutrition: Quality age-appropriate diet; wide caloric variation between active young adults and quieter/older dogs; monitor calories and treats to prevent overweight; fresh water always available."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Grounded in AKC nutrition guidance plus standard deep-chested sporting-breed bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-to-large deep-chested breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "BMC Vet Res 2015 (PMC4414416, PMID 25896796): 77 Hungarian Vizslas with idiopathic inflammatory polymyopathy (VIP); mean onset 2.4 yr, dysphagia (90%), sialorrhea (87%), masticatory atrophy (84%), regurgitation (79%), mean survival 3.9 yr, average COI 16.3%."
        },
        {
          id: "pmc-massey-2013-vizsla-polymyositis-dla",
          role: "verified",
          locator: "PLoS One 2013 (PMC3572995, PMID 23457575): 212 pedigree Vizslas; MHC Class II haplotype DLA-DRB1*02001/DQA1*00401/DQB1*01303 associated with polymyositis (OR 4.08 vs. controls without family history, p = 0.00011)."
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "JAVMA 2014 (PMID 24432963): 2,505 Vizslas; gonadectomized dogs (especially <=6 mo) showed higher odds and earlier onset of mast cell tumour, lymphoma, hemangiosarcoma, all cancers, and storm fear/behavioural disorders vs. intact dogs."
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "JVIM 2003 (PMID 12774973): 29 epileptic Vizslas; familial partial-onset seizures in 79% of cases, consistent with autosomal-recessive or polygenic inheritance."
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Can Vet J 2021 (PMC7877684, PMID 33692587): Lists Vizslas among recognized predisposed breeds for immune-mediated sebaceous adenitis (annular scaling, alopecia, follicular casts)."
        },
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "VCA Official Health Statement (Nov 20, 2024): CHIC required (Hip Dysplasia >=24 mo, Autoimmune Thyroiditis every other year, annual ACVO Ophthalmologist Eyes); recommended optional (Elbow Dysplasia >=24 mo, ACVIM Cardiologist Cardiac >=12 mo, Longhaired DNA, SD3 Dwarfism DNA) plus HUU/PRA/vWD awareness."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Good Practice schemes: BVA/KC Hip Dysplasia Scheme, BVA/KC Elbow Dysplasia Scheme, and BVA/KC/ISDS Eye Scheme (with gonioscopy for PLA)."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Synthesizes five peer-reviewed veterinary genetics/epidemiology studies alongside VCA (2024) and Royal Kennel Club health guidelines without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "Vizsla Idiopathic Inflammatory Polymyopathy (77 cases; dysphagia, sialorrhea, masticatory atrophy, regurgitation)"
        },
        {
          id: "pmc-massey-2013-vizsla-polymyositis-dla",
          role: "verified",
          locator: "DLA Class II haplotype association with Vizsla polymyositis (OR 4.08)"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "Mast cell cancer, lymphoma, hemangiosarcoma, and gonadectomy-timing associations in 2,505 Vizslas"
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Sebaceous adenitis predisposition in short-coated Vizslas"
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "Familial partial-onset idiopathic epilepsy (79% partial-onset)"
        },
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "Hip dysplasia, elbow dysplasia, autoimmune thyroiditis, hereditary eye disorders, cardiac, SD3 dwarfism, HUU"
        },
        {
          id: "canine-hyperuricosuria-slc2a9-study",
          role: "cited",
          locator: "SLC2A9 molecular basis of canine hyperuricosuria"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Seasonal allergies, melanosis, entropion, ear infections"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Explicitly stratifies peer-reviewed breed-defining conditions (VIP polymyositis, cancers/gonadectomy timing, sebaceous adenitis, familial partial-onset epilepsy) alongside CHIC/RKC-screened orthopaedic, thyroid, and ocular disorders."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "vca-vizsla-health-statement-2024",
          role: "cited",
          locator: "Pre-breeding hip, eye, thyroid, elbow, cardiac, and DNA clearances"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "cited",
          locator: "Individualized veterinary discussion of spay/neuter timing"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Avoid forced long-distance running until 18-24 months; frequent ear checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Vizslas."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "vca-vizsla-health-statement-2024",
          role: "verified",
          locator: "VCA Official Health Statement (Nov 20, 2024): CHIC required (Hip Dysplasia >=24 mo, Autoimmune Thyroiditis every other year, annual ACVO Ophthalmologist Eye exam) and recommended optional (Elbow Dysplasia >=24 mo, ACVIM Cardiologist Cardiac >=12 mo, Longhaired DNA, SD3 Dwarfism DNA) plus HUU/PRA/vWD tests."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "Good Practice: BVA/KC Hip Dysplasia Scheme, BVA/KC Elbow Dysplasia Scheme, and BVA/KC/ISDS Eye Scheme (and gonioscopy for PLA)."
        },
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "cited",
          locator: "Supports inbreeding/DLA diversity vigilance against Vizsla polymyopathy."
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "Summarizes VCA (2024) CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Regular dental cleaning using canine toothpaste."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "cited",
          locator: "Complete 42-tooth scissor bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Grooming & Health: Check ears frequently for dirt, wax buildup, or signs of irritation and use a mild ear cleanser regularly."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Thin, rounded-V pendant ears hanging close to the cheeks (~3/4 head length)."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Directly grounded in AKC frequent ear-check guidance and pendant-ear anatomy."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Weekly rubber-brush care and seasonal allergy awareness."
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "cited",
          locator: "Monitoring short-coated Vizslas for circular scaling/alopecia patches suggestive of sebaceous adenitis."
        }
      ],
      verifiedOn: null,
      note: "General short-coat skin, allergy, and sebaceous-adenitis monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "cited",
          locator: "Large house, large garden, more than 2 hours daily exercise, weekly grooming"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "cited",
          locator: "Hates being left alone, high physical and mental needs, sensitive positive training, versatile dog sports"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "cited",
          locator: "Unsuited solely as a casual companion pet; needs substantial work and nose engagement"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing extreme family devotion, easy grooming, and high trainability against intense daily running demands, sensitivity, and low alone-time tolerance."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Hungarian 'vizsla' means bird dog / pointer."
        },
        {
          id: "rkc-hungarian-vizsla-breed-profile",
          role: "verified",
          locator: "14th-century Hungarian falconry heritage and survival via Hungarian refugees after the World Wars."
        },
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "1920 modern breeding restart and close handler-contact heritage."
        },
        {
          id: "akc-vizsla-official-standard",
          role: "verified",
          locator: "Self-coloured golden-rust pigment where even a partially black nose is disqualifying."
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "2014 study of 2,505 Vizslas on gonadectomy timing, cancer, and storm fear."
        }
      ],
      verifiedOn: "2026-12-14",
      note: "Verified etymological, historical, pigment, behavioural, and veterinary-research facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-vizsla-official-standard",
          role: "verified",
          locator: "Origin (Hungary), height (58-64 cm males / 54-60 cm females), short undercoat-free russet-gold coat"
        },
        {
          id: "rkc-hungarian-vizsla-breed-standard",
          role: "verified",
          locator: "Weight (20-30 kg)"
        },
        {
          id: "akc-vizsla-breed-profile",
          role: "verified",
          locator: "Lifespan (12-14 yr; 12-15 yr health prose), hates being alone, weekly rubber-brush grooming, frequent ear checks, positive sensitive training"
        },
        {
          id: "skk-ungersk-vizsla-kortharig-profile",
          role: "verified",
          locator: "Warm winter jacket needed when stationary in cold weather due to lack of undercoat"
        },
        {
          id: "pmc-tauro-2015-vizsla-polymyopathy",
          role: "verified",
          locator: "Vizsla idiopathic inflammatory polymyopathy"
        },
        {
          id: "pubmed-zink-2014-vizsla-gonadectomy",
          role: "verified",
          locator: "Cancer and gonadectomy-timing findings"
        },
        {
          id: "pmc-canine-sebaceous-adenitis-7877684",
          role: "verified",
          locator: "Sebaceous adenitis predisposition"
        },
        {
          id: "pubmed-patterson-2003-vizsla-epilepsy",
          role: "verified",
          locator: "Familial partial-onset idiopathic epilepsy"
        }
      ],
      verifiedOn: "2026-12-14",
      note:
        "FAQ answers synthesize FCI Standard No. 57, RKC, AKC, VCA, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-14"
};
