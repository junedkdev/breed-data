import type { Breed } from "../schema/breed.types";

export const border_terrier: Breed = {
  slug: "border-terrier",
  name: "Border Terrier",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Reedwater Terrier",
    "Coquetdale Terrier",
    "Borderterrier",
    "BT"
  ],

  group:
    "Terriers; Section 1 — Large and medium-sized Terriers (without working trial; subject to a working trial in some countries; also classified in the Terrier group)",

  origin: {
    country: "Great Britain",
    region: "The Borders (Northumberland and Scotland; Coquetdale and Redesdale)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Border_Terrier_Image_001.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Border_Terrier_Image_001.jpg",
      title: "Border Terrier Image 001.jpg",
      description:
        "An adult grizzle-and-tan Border Terrier outdoors, clearly showing its distinctive otter-like head, moderately broad flat skull, dark keen eyes, small V-shaped ears dropping close to the cheeks, dark muzzle, and harsh close-fitting wire coat.",
      creator: "Neil Blanshard",
      uploader: "Ltshears",
      capturedOn: "2006-11-18",
      uploadedOn: "2007-02-12",
      width: 3504,
      height: 2336,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Neil Blanshard, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Border_Terrier_Image_001.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Buster_the_red_grizzle_border_terrier_(2006).jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Buster_the_red_grizzle_border_terrier_(2006).jpg",
      title: "Buster the red grizzle border terrier (2006).jpg",
      description:
        "A groomed adult red-grizzle Border Terrier showing its narrow, deep, spannable working body, longer straight legs, racy hindquarters, harsh weather-resistant double coat, and alert, cheerful expression.",
      creator: "Chadwest",
      uploader: "Prskavka~commonswiki",
      capturedOn: "2006-10-21",
      uploadedOn: "2008-01-04",
      width: 3872,
      height: 2592,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Chadwest, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Buster_the_red_grizzle_border_terrier_(2006).jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-02"
    }
  ],

  overview: {
    summary:
      "An unspoiled, narrow-chested, and remarkably good-natured British working earthdog from the Anglo-Scottish border hills, instantly recognizable by its 'otter' head, longer agile legs built to keep pace with horses, thick loose pelt under a harsh wire jacket, and cheerful, affectionate family spirit.",

    description:
      "The Border Terrier is a hardy, no-frills small working terrier whose unexaggerated athleticism reflects centuries of chasing hill foxes across rocky moorland and bolting them from tight underground dens. Longer in leg than most short-legged earthdogs so it can follow mounted huntsmen across open country, it pairs straight medium-boned forelegs, racy muscular hindquarters, and small thick-padded feet with a deep, narrow, fairly long body—engineered so a person's two hands can span cleanly around the ribcage behind the shoulders. Its unmistakable hallmark is a head shaped like that of an otter: moderately broad and flat across the skull with a short, strong, well-filled dark muzzle, large teeth meeting in a scissor or level bite, dark hazel eyes brimming with keen intelligence, and small V-shaped ears dropping forward neatly against the cheeks. Protected by a remarkably thick, loose-fitting pelt beneath a harsh, dense, close-fitting wiry double coat in red, wheaten, grizzle-and-tan, or blue-and-tan, the Border Terrier is 'hard as nails' on a trail yet notably affectionate, outgoing, dog-sociable, and eager to please inside the family home.",

    history:
      "Developed along the rugged Cheviot Hills straddling Northumberland in England and the Scottish Borders, the Border Terrier ranks among Great Britain's oldest unspoiled working terrier types, with local pedigrees traced back to the eighteenth century and close historical kinship to the Dandie Dinmont Terrier and Bedlington Terrier. Known regionally as the Coquetdale Terrier and the Reedwater Terrier before adopting the name Border Terrier around 1880 from its service running alongside the Border Foxhounds, it was bred strictly for practical hill-farming work: long-legged enough to follow horses over steep heather, narrow-chested enough to squeeze into fox earths, thick-skinned enough to shrug off bites and weather, and good-tempered enough to run peaceably amid packs of hounds. British recognition arrived in 1920–1921, American recognition followed in 1930, and definitive international recognition was granted in June 1963. Remarkably, working and show lines remain closer in type than in most terrier breeds, and the Border Terrier today thrives equally as a cheerful town-or-country family dog, agility and earthdog athlete, and active working terrier.",

    originalPurpose:
      "Running alongside foxhound packs and mounted hunters across the Anglo-Scottish Borders, squeezing into narrow underground dens to bolt foxes, and clearing farms of badgers, rabbits, and rats.",

    currentRoles: [
      "Affectionate, adaptable family companion in both town and country homes",
      "Versatile canine-sports competitor (agility, obedience, rally, earthdog, barn hunt, flyball, and scent tracking)",
      "Working earthdog and flushing/small-game hunting terrier in Britain and Scandinavia"
    ]
  },

  physical: {
    sizeCategory: "Small",

    height: {
      unit: "in",
      male: {
        min: 12,
        max: 15
      },
      female: {
        min: 12,
        max: 15
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 5.9,
        max: 7.1
      },
      female: {
        min: 5.1,
        max: 6.4
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Weatherproof, intensely wiry double coat consisting of a harsh, dense, somewhat broken close-lying outer jacket (never curling or waving) over a short, close, dense undercoat—covering a notably thick, loose-fitting protective hide. Naturally low-fuss and traditionally hand-stripped (plucked) at least twice a year rather than clipped soft.",

    coatLength: "Short",

    coatColors: [
      "Red (including warm coppery shades, typically with a characteristic dark muzzle)",
      "Wheaten",
      "Grizzle and tan (spanning light grizzle, red grizzle, and dark grizzle with tan points)",
      "Blue and tan (a small amount of white on the chest is tolerated, whereas solid black or any colour outside these four bases is unacceptable)"
    ],

    sheddingLevel:
      "Low to moderate; the harsh close-lying wire double coat sheds minimally when dead outer hairs are hand-stripped regularly at least twice a year",

    droolingLevel:
      "Low; a short, strong, clean-fitting otter-like muzzle without loose flews keeps drooling minimal",

    distinctiveFeatures: [
      "Essential working terrier built with longer straight legs than many small terriers so it possesses the soundness and stride to follow a horse",
      "Height at the withers typically 12 to 15 inches (slightly taller at the withers than distance from withers to tail)",
      "Hardworking adult weight of 5.9 to 7.1 kg for males and 5.1 to 6.4 kg for females",
      "Deep, narrow, fairly long, laterally supple body with ribs carried well back but never oversprung—capable of being spanned cleanly by two hands behind the shoulders",
      "Signature 'otter' head: moderately broad flat skull, slight broad stop, short strong well-filled dark muzzle with a few natural short whiskers, black nose preferred (liver or flesh nose tolerated), and large teeth in a scissor or level bite (undershot or overshot bite is a major fault)",
      "Dark, keen, intelligent eyes of moderate size—neither prominent nor small and beady",
      "Small, V-shaped ears of moderate thickness (dark preferred) set slightly on the side and dropping forward close to the cheeks without breaking above skull level",
      "Moderately short, carrot-like tail fairly thick at the base and tapering cleanly, set high and carried gaily without curling over the back",
      "Straight medium-boned forelegs, racy muscular hindquarters, and small compact arched feet with thick pads",
      "Notably thick, loose-fitting protective skin under a harsh, dense, close-fitting wiry double coat in red, wheaten, grizzle-and-tan, or blue-and-tan"
    ]
  },

  temperament: {
    traits: [
      "Affectionate, cheerful, good-tempered, and plucky—balancing 'hard as nails' field gameness with warm, lap-loving gentleness indoors",
      "Noticeably more dog-sociable and less quarrelsome with other dogs than many terrier breeds, reflecting centuries of running alongside foxhound packs",
      "Intelligent, alert, responsive, and eager to please—widely considered one of the easiest terrier breeds to train with upbeat positive consistency",
      "Lively, adventurous, and deeply engaged with its family—an excellent playmate for respectful children, though unsuited to living purely outdoors or isolated for long hours",
      "Retains a strong, hardwired prey drive and natural instinct to dig and bolt after squirrels, cats, rabbits, or rodents unless securely fenced and carefully managed",
      "Working-bred lines tend to be leaner, more independent, and higher in prey drive than calmer show-bred family lines, though both preserve vigorous working stamina"
    ],

    scores: {
      affection: 5,
      withChildren: 5,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an active, agile working terrier needing at least an hour of daily vigorous walks, interactive play, and mental enrichment to prevent boredom digging or chewing",

      minutesPerDay: {
        min: 60,
        max: 90
      },

      activities: [
        "Brisk daily town or country walks on a secure leash (or thoroughly proofed recall in safe areas)",
        "High-energy canine sports including agility, obedience, rally, earthdog, barn hunt, flyball, and scent tracking",
        "Interactive backyard games and scent searches inside a tightly secured, dig-proof fenced yard",
        "Countryside hikes and trail adventures suited to its horse-following endurance"
      ]
    },

    grooming: {
      level: "Moderate",

      brushing:
        "Comb and brush through the harsh wire coat once or twice a week with a stiff bristle brush and medium metal comb to keep it tidy and clear of debris, and hand-strip (pluck) the dead blown outer coat at least twice a year (roughly every 4 to 6 months) to maintain its weatherproof, harsh, dirt-repelling texture—avoid clipping, which softens the coat and dulls its rich colour.",

      bathing:
        "Bathe only occasionally when genuinely muddy or odorous using a mild canine shampoo formulated for wire coats, as dried dirt brushes easily out of a properly stripped harsh jacket.",

      notes: [
        "Brush teeth daily or several times weekly using canine enzymatic toothpaste—periodontal disease is the single most frequently diagnosed clinical issue in primary-care Border Terriers.",
        "Inspect and gently clean the small, close-folding V-shaped drop ears weekly to prevent wax buildup and outer ear infections.",
        "Trim strong nails regularly and check the small thick-padded feet after woodland runs."
      ]
    },

    training: {
      difficulty:
        "Easy to moderate; intelligent, sensitive to owner approval, and notably more biddable than many terriers, though an independent hunting streak and intense chase instinct require consistent lifelong recall work",

      tips: [
        "Begin upbeat, reward-based puppy obedience and recall training early—practising on a long line around wildlife before ever trusting off-leash freedom.",
        "Channel digging, scenting, and chasing instincts constructively through earthdog, barn hunt, agility, or nosework rather than harsh corrections.",
        "Verify secure, dig-proof perimeter fencing at home; narrow-bodied Border Terriers are agile climbers and determined burrowers.",
        "Condition athletic dogs gradually before sharp-turning agility competitions to protect knee ligaments."
      ],

      socialization:
        "Early, positive exposure to varied people, friendly dogs, children, and—if living in a multi-pet home—carefully supervised puppy introductions around household cats keeps its naturally amiable temperament reliable."
    },

    livingEnvironment: {
      apartmentSuitable: true,
      houseWithYardSuitable: true,

      climates: [
        "Cool, wet, windy, and four-season northern and temperate climates—its thick loose hide and harsh waterproof wire double coat were engineered for British border hills",
        "Adaptable to both urban flats/apartments and rural houses with small or medium securely fenced gardens when given at least an hour of daily exercise",
        "Hot summer weather calls for scheduling vigorous walks during cool morning or evening hours with shade and fresh drinking water"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply people-oriented and happiest in the heart of family life, a Border Terrier does poorly left isolated all day or kept purely as an outdoor kennel dog."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced small-breed dog food tailored to lean working condition (or a strictly gluten-free veterinary diet for individuals diagnosed with Paroxysmal Gluten-Sensitive Dyskinesia / CECS).",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age to support steady musculoskeletal development.",
      adult:
        "Two measured meals daily on a consistent schedule to protect lean working weight and metabolic health.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism, dental wellness, and biliary/liver health."
    },

    guidelines:
      "Measure every meal accurately—primary-care veterinary data shows companion Border Terriers frequently weigh substantially more than lean working weights (5.9 to 7.1 kg for males and 5.1 to 6.4 kg for females), with overweight/obesity ranked as the breed's second most common clinical diagnosis (7.01%). Keep ribs easily felt beneath the thick skin, count all training treats within the daily budget, and keep clean fresh water continuously available. In any Border Terrier experiencing episodic conscious cramping/tremor episodes (CECS / PGSD) or overlapping chronic gastrointestinal or skin flare-ups, discuss serological gluten-antibody testing and a strict gluten-free diet trial with a veterinarian.",

    considerations: [
      "Keep adults strictly lean to reduce strain on kneecaps, cruciate ligaments, and hips and lower obesity-linked metabolic risk.",
      "Do not switch randomly to unverified boutique diets without veterinary input, but if gluten-sensitive dyskinesia (CECS / PGSD) is confirmed or strongly suspected, eliminate all gluten-containing foods and treats completely.",
      "Store wild mushrooms and toxic garden plants away from inquisitive foraging terriers, and transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Caloric needs differ markedly between active working/agility Border Terriers and quieter household companions. Consult a veterinarian to establish exact gram portions."
  },

  health: {
    overview:
      "The Border Terrier is widely regarded as a hardy, relatively long-lived small working breed with a typical life expectancy of 12 to 15 years—a landmark 2017 primary-care veterinary study of 2,841 Border Terriers in England recorded a median longevity of 12.7 years (IQR 9.3–14.3), with periodontal disease (17.63%), overweight/obesity (7.01%), and otitis externa (6.71%) as the most common clinical diagnoses. Beyond everyday dental and ear care, peer-reviewed veterinary research highlights three breed-defining conditions that conscientious breeders and owners must know: Spongiform Leukoencephalomyelopathy (SLEM / 'Shaking Puppy Syndrome'—a severe autosomal-recessive neonatal white-matter tremor disorder characterized in 2012 and completely preventable via pre-breeding DNA testing available since October 2017), Paroxysmal Gluten-Sensitive Dyskinesia (PGSD, historically Canine Epileptoid Cramping Syndrome / Spike's Disease—an immune-mediated gluten intolerance linked in 2018 research to anti-transglutaminase-2 IgA and anti-gliadin IgG antibodies, causing conscious cramping episodes alongside gastrointestinal or skin signs and responding to a strict gluten-free diet), and Gallbladder Mucocele (GBM—for which a 2018 UK multicenter study established an extraordinary 85-fold higher odds in Border Terriers vs. other breeds). Pre-breeding hip, patella, cardiologist, and annual ophthalmologist screenings (monitoring juvenile cataracts, VSD, and mitral valve dysplasia), Cushing's syndrome awareness, and diligent dental hygiene complete proactive care.",

    commonConditions: [
      "Periodontal / dental disease, overweight/obesity, and otitis externa — the three most prevalent fine-level primary-care diagnoses in a 2017 study of 2,841 Border Terriers in England (periodontal disease 17.63%, overweight/obesity 7.01%, otitis externa 6.71%; grouped dental disorders 18.54%, enteropathy 11.68%, skin disorders 10.17%)",
      "Gallbladder Mucocele (GBM) — accumulation of thick, immobile bile and mucus inside the gallbladder that can cause biliary obstruction or life-threatening rupture; a 2018 UK multicenter case-control study (51 affected Border Terriers) established a robust breed predisposition with 85 times the odds of GBM compared with other hospital breeds (without a clear link to endocrinopathies in Border Terriers), warranting prompt veterinary abdominal ultrasound if vomiting, abdominal pain, inappetence, or jaundice arises",
      "Paroxysmal Gluten-Sensitive Dyskinesia (PGSD / Canine Epileptoid Cramping Syndrome / 'Spike's Disease') — an immune-mediated gluten intolerance characterized in a 2018 prospective study of 128 Border Terriers by elevated serum TG2-IgA and AGA-IgG antibodies; triggers episodic non-painful limb cramping/dyskinesia (onset 6 weeks to 7 years, lasting minutes to hours with full consciousness and no postictal phase) often overlapping with gastrointestinal signs (~50%) or skin hypersensitivity, and typically improving or resolving on a strictly gluten-free diet",
      "Spongiform Leukoencephalomyelopathy (SLEM / 'Shaking Puppy Syndrome') — a severe autosomal-recessive neonatal white-matter myelin disorder clinically described in 2012, causing uncontrollable hind-limb tremors as puppies begin to stand and walk and progressing to full-body tremors with poor prognosis; completely preventable via pre-breeding DNA screening (available since October 2017; carriers must only be bred to DNA-clear dogs)",
      "Congenital cardiac defects (ventricular septal defects / VSD and mitral valve dysplasia), juvenile cataracts (onset 2 to 4 years), and idiopathic epilepsy — actively monitored via pre-breeding cardiologist exams, annual veterinary ophthalmologist exams (until at least age 8), and careful pedigree tracking",
      "Hip dysplasia (HD), patellar luxation, cranial cruciate ligament (CCL) injury, Cushing's syndrome (hyperadrenocorticism), and pyometra in intact females — orthopaedic and endocrine/reproductive conditions monitored via pre-breeding radiographs/exams and routine senior veterinary screening"
    ],

    preventiveCare: [
      "Insist on documented public pre-breeding health clearances for both parents: DNA test for Spongiform Leukoencephalomyelopathy (SLEM) ensuring two carriers are never mated together, official radiographic hip dysplasia evaluation, clinical patellar luxation exam, board-certified veterinary cardiologist heart exam (with pediatric puppy murmur checks), and annual board-certified veterinary ophthalmologist eye examination.",
      "Brush teeth daily or several times weekly and schedule routine veterinary dental assessments to prevent periodontal disease—the breed's #1 primary-care diagnosis.",
      "Keep adults strictly lean near working weight (5.1 to 7.1 kg) on measured rations, check drop ears weekly, and condition agility dogs carefully before intense jumping or sharp turns.",
      "Seek prompt veterinary investigation—including abdominal ultrasound—for unexplained vomiting, lethargy, abdominal discomfort, or jaundice (given strong GBM predisposition), and film any unusual conscious cramping episodes to help distinguish PGSD from epilepsy."
    ],

    recommendedScreenings: [
      "DNA test for Spongiform Leukoencephalomyelopathy (SLEM / Shaking Puppy Syndrome) prior to breeding (or verified one-generation clear by parentage)",
      "Radiographic hip dysplasia (HD) evaluation prior to breeding",
      "Clinical veterinary patellar luxation evaluation prior to breeding",
      "Annual ophthalmic examination by a board-certified veterinary ophthalmologist (continuing to at least age 8 in breeding dogs to monitor for juvenile/late-onset cataracts)",
      "Cardiac examination by a board-certified veterinary cardiologist (basic or echocardiogram if any murmur is detected) prior to breeding"
    ],

    dentalCare:
      "Brush teeth daily or several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental cleanings—periodontal disease was recorded in 17.63% of primary-care Border Terriers in England.",

    earCare:
      "Inspect and gently clean the small, close-folding V-shaped drop ears weekly—and after wet woodland outings—to prevent wax buildup, burrs, and outer ear infections (recorded in 6.71% of primary-care Border Terriers).",

    skinCare:
      "Hand-strip dead outer wire hair at least twice a year (rather than clipping) and comb weekly to keep the thick, loose protective skin healthy, watching for allergic dermatitis or gluten-linked skin flare-ups."
  },

  suitability: {
    firstTimeOwners: true,
    familiesWithChildren: true,
    seniorOwners: true,
    activeOwners: true,
    apartmentLiving: true,

    idealFor: [
      "Active families with respectful children, committed first-time owners, and active seniors wanting a cheerful, affectionate, portable 5.1 to 7.1 kg terrier",
      "Town, apartment, or country dwellers able to commit 60 to 90 minutes daily to brisk leashed walks, games, and mental enrichment",
      "Multi-dog homes seeking a terrier that generally gets along far more amiably with other dogs than more scrappy earthdogs",
      "Dog-sports enthusiasts wanting a plucky, responsive partner for agility, obedience, rally, earthdog, barn hunt, or tracking"
    ],

    notIdealFor: [
      "Sedentary owners expecting a low-activity lapdog satisfied with brief toilet breaks",
      "Households leaving a deeply family-oriented terrier alone indoors all day or confined outdoors in a kennel",
      "Homes with free-roaming small pets (pet rats, hamsters, rabbits, or unintroduced cats) given its intense vermin-hunting prey drive",
      "Owners unwilling to maintain secure dig-proof fencing, lifelong recall work, or twice-yearly hand-stripping coat care"
    ]
  },

  funFacts: [
    "The Border Terrier's signature broad, flat, short-muzzled face is universally described as an 'otter head'—an unmistakable hallmark that immediately sets it apart from narrower-faced British terriers.",
    "To prove a Border Terrier is narrow enough to squeeze down rocky fox earths, judges and working huntsmen check that the hound is 'spannable'—meaning a person's two hands can reach cleanly around its ribcage behind the shoulders.",
    "Bred to run alongside packs of Border Foxhounds and follow mounted huntsmen across the Anglo-Scottish hills, Border Terriers have noticeably longer legs and a far more dog-friendly temperament than most traditional earthdogs.",
    "A remarkable veterinary neurology breakthrough revealed that 'Spike's Disease' (Canine Epileptoid Cramping Syndrome) in Border Terriers is actually an immune-mediated gluten sensitivity—meaning affected dogs often stop cramping completely on a strictly gluten-free diet.",
    "Despite its tough working-terrier grit, a 2018 UK hospital study uncovered a surprising internal vulnerability: Border Terriers showed 85 times higher odds of developing gallbladder mucoceles than other breeds, making early ultrasound vigilance vital for middle-aged and senior dogs."
  ],

  faq: [
    {
      question: "What is a Border Terrier?",
      answer:
        "The Border Terrier is a small, narrow-chested, longer-legged British working terrier from the Anglo-Scottish Borders, famed for its distinctive otter-like head, thick loose hide, harsh weatherproof wire double coat, and cheerful, affectionate, dog-sociable nature."
    },
    {
      question: "How tall and heavy is a Border Terrier?",
      answer:
        "Adult Border Terriers typically stand 12 to 15 inches at the withers, with hardworking adult weights of 5.9 to 7.1 kg for males and 5.1 to 6.4 kg for females."
    },
    {
      question: "How long does a Border Terrier live?",
      answer:
        "Border Terriers are hardy, relatively long-lived small terriers with a typical life expectancy of 12 to 15 years (a large primary-care veterinary study in England recorded a median lifespan of 12.7 years)."
    },
    {
      question: "Can a Border Terrier live in an apartment and with first-time owners?",
      answer:
        "Yes—their compact 5.1 to 7.1 kg size, cheerful affectionate disposition, and eager-to-please trainability make them great companions for apartments, active seniors, and committed first-time owners, provided they receive 60 to 90 minutes of daily brisk walks, mental games, and consistent recall training."
    },
    {
      question: "How much grooming and shedding should I expect from a Border Terrier?",
      answer:
        "When properly maintained, their harsh wire double coat sheds minimally and resists dirt: comb once or twice a week, bathe only when needed, and hand-strip (pluck) the dead outer coat at least twice a year rather than clipping it soft—paired with daily toothbrushing and weekly drop-ear checks."
    },
    {
      question: "Are Border Terriers good with children, other dogs, and cats?",
      answer:
        "They are famously loving, playful companions with respectful children and—having been bred to run alongside packs of foxhounds—generally get along well with other dogs. However, their strong earthdog prey drive means small pets (like rodents or rabbits) are unsafe and cats require careful puppy-stage introductions."
    },
    {
      question: "What coat colours do Border Terriers come in?",
      answer:
        "Four base colours are accepted: red, wheaten, grizzle and tan (light, red, or dark grizzle), and blue and tan—often featuring a characteristic dark muzzle. Solid black is not an accepted colour."
    },
    {
      question: "What are the main health concerns for a Border Terrier?",
      answer:
        "Overall a sturdy, long-lived breed, its main documented clinical and screening priorities are periodontal disease (17.63% in UK primary-care data), overweight/obesity, outer ear infections, gallbladder mucocele (GBM, 85-fold higher odds in a UK referral study), Paroxysmal Gluten-Sensitive Dyskinesia (CECS / PGSD, responsive to a gluten-free diet), DNA-testable neonatal Spongiform Leukoencephalomyelopathy (SLEM), juvenile cataracts, congenital heart defects, hip dysplasia, patellar luxation, and Cushing's syndrome."
    }
  ],

  references: [
    "fci-border-terrier-official-standard",
    "fci-border-terrier-nomenclature",
    "rkc-border-terrier-breed-standard",
    "rkc-border-terrier-breed-profile",
    "akc-border-terrier-official-standard",
    "akc-border-terrier-breed-profile",
    "btca-border-terrier-breed-health",
    "skk-borderterrier-profile",
    "pmc-oneill-2017-uk-border-terrier-epidemiology",
    "pmc-allerton-2018-border-terrier-gbm",
    "pmc-lowrie-2018-border-terrier-pgsd",
    "pubmed-martin-vaquero-2012-border-terrier-slem",
    "wikimedia-border-terrier-image-001-blanshard",
    "wikimedia-buster-red-grizzle-border-terrier-chadwest"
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
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "About this breed: Local historical names 'Reedwater Terrier' and 'Coquetdale Terrier'."
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Official Swedish Kennel Club name: Borderterrier."
        },
        {
          id: "btca-border-terrier-breed-health",
          role: "verified",
          locator: "Uses common breed abbreviation 'BT'."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified across The Royal Kennel Club, SKK, BTCA, and veterinary literature."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 3 Terriers, Section 1 Large and medium-sized terriers, Without working trial."
        },
        {
          id: "fci-border-terrier-nomenclature",
          role: "verified",
          locator: "Working trial: Subject to a working trial for some countries."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Terrier Group"
        },
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "AKC Terrier Group"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "ORIGIN: Great Britain."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "The borders of Northumberland and Scotland gave the breed its name around 1880 (local names Reedwater Terrier and Coquetdale Terrier)."
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Historik: Originated where England and Scotland meet ('The Border District')."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Country (Great Britain) and borderland regional origin verified directly from FCI Standard No. 10, RKC, and SKK."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE (essentially a working terrier capable of following a horse), HEAD (like an otter), BODY (deep, narrow, spannable behind shoulders), SKIN (thick), COAT, COLOUR"
        },
        {
          id: "fci-border-terrier-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1963-06-26"
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Border Foxhounds / 1880 naming / Northumberland and Scotland / Reedwater & Coquetdale names / close alignment between working and show lines"
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "18th-century pedigrees, close kinship with Dandie Dinmont Terrier and Bedlington Terrier, 1921 UK Kennel Club recognition"
        },
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "Recognized by AKC in 1930; town-and-country adaptability; longer legs than other small terriers"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesized in original prose from FCI Standard No. 10 (2026), FCI Nomenclature No. 10, RKC, AKC, and SKK."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "HEAD (otter-like, moderately broad skull, short strong muzzle, black nose preferred / liver or flesh tolerated, scissor or level bite; over-/undershot major fault), EYES (dark keen), EARS (small V-shaped moderate thickness dropping forward close to cheek), BODY (deep narrow fairly long, strong loins, spannable behind shoulders), TAIL (moderately short thick base tapering, high-set carried gaily not curled over back), LIMBS (straight medium-boned forelegs, racy hindquarters, small thick-padded feet), SKIN (must be thick), COAT (harsh dense with close undercoat), COLOUR (red, wheaten, grizzle and tan, or blue and tan; any other colour unacceptable)"
        },
        {
          id: "akc-border-terrier-official-standard",
          role: "verified",
          locator: "Confirms withers height slightly > withers-to-tail by 1-1.5 in, dark hazel eyes, dark muzzle desirable, loose-fitting thick hide, non-curling/non-waving broken topcoat, minor white on chest tolerated while white on feet penalized"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "All proportions, otter head, spannable narrow body, thick loose skin, harsh double coat, and four colour bases follow FCI Standard No. 10 (2026), RKC Standard (2026), and AKC Standard (1990)."
    },

    "physical.height": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "Average sizes: Height: 12-15 inches."
        },
        {
          id: "fci-border-terrier-official-standard",
          role: "cited",
          locator: "FCI Standard No. 10 and RKC Standard omit numeric height bounds, specifying weight and spannable working proportion instead."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Neither FCI Standard No. 10 nor The Royal Kennel Club Breed Standard publishes numeric height bounds; preserved verbatim in published unit of inches (12 to 15 in) from the AKC breed profile."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "WEIGHT: Males: 5,9-7,1 kg; females 5,1-6,4 kg."
        },
        {
          id: "rkc-border-terrier-breed-standard",
          role: "cited",
          locator: "RKC Standard (2026-04-01) publishes rounded metric bounds of 6-7 kg (13-15.5 lb) for dogs and 5-6.5 kg (11.5-14 lb) for bitches."
        },
        {
          id: "akc-border-terrier-official-standard",
          role: "cited",
          locator: "AKC Official Standard publishes hardworking weights of 13-15.5 pounds (dogs) and 11.5-14 pounds (bitches)."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Preserved verbatim in published unit of kilograms (males 5.9 to 7.1 kg, females 5.1 to 6.4 kg) from the current FCI Standard No. 10 (2026-10-06)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Lifespan: Over 12 years."
        },
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5702187): Median longevity 12.7 years (IQR 9.3-14.3, range 1.0-17.5)."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified from AKC breed profile and corroborated by RKC and UK primary-care longevity data."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Grooming More than once a week."
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Skötsel: Harsh outer coat must be hand-stripped (plucked) at least twice a year with regular combing between strips."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "estimate",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "cited",
          locator: "Short, strong otter-like muzzle without pendulous flews."
        }
      ],
      verifiedOn: null,
      note: "Editorial estimate inferred from clean-fitting terrier muzzle conformation."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Combining activity with gameness; aggressive or overly shy dogs disqualified."
        },
        {
          id: "akc-border-terrier-official-standard",
          role: "verified",
          locator: "Temperament: Good-tempered, affectionate, obedient, and easily trained; in the field hard as nails, game, and driving."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Less dog-aggressive than many terriers due to running with foxhounds; strong prey drive and digging instinct; eager to please and one of the easier terriers to train; working vs. show line differences; dislikes prolonged alone time."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-border-terrier-breed-profile",
          role: "cited",
          locator: "Affectionate, happy, plucky, fine childhood playmate, gets along well with other dogs, trainable"
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "cited",
          locator: "Less dog-aggressive than many terriers, strong prey drive, lively active companion"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented family affection, child friendliness, superior terrier dog-sociability, trainable willingness, and active working energy."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-borderterrier-profile",
          role: "cited",
          locator: "Hand-strip (pluck) harsh outer coat at least twice yearly and comb regularly between strips; agility/obedience/tracking enrichment"
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "cited",
          locator: "At least one hour daily exercise, early lifelong recall training, secure fencing, grooming more than once weekly"
        }
      ],
      verifiedOn: null,
      note:
        "General working-terrier care combining daily active exercise and positive recall training with twice-yearly hand-stripping, weekly ear checks, and daily toothbrushing."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Temperament & FAQ: Exercise needs are moderate to high for their size—generally at least one hour a day combining walks, play, and mental stimulation."
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Egenskaper: Aktivitet Medelhög (moderate-high); active hunting terrier enjoying laps indoors after thorough exercise."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "cited",
          locator: "At least 1 hour of daily physical and mental activity benchmark"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 90 minutes) matching an active, horse-following small working terrier."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Size of home: Flat/Apartment; Town or country: Either."
        },
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "Adapts well to city life as long as it gets plenty of daily exercise."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Size of garden: Small/medium garden; secure fencing essential due to digging and chasing instincts."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "British border-hill origin, thick protective skin, and harsh dense double coat with close undercoat."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Temperament: Thrive on being part of family life and do not do well left alone for long periods or kept purely as an outdoor dog."
        }
      ],
      verifiedOn: "2026-12-02",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Overweight/obesity is the second most prevalent disorder in primary-care Border Terriers (7.01%), with pet median bodyweights (10.9 kg males / 9.1 kg females) well above lean working standard weights."
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "verified",
          locator: "Strict gluten-free diet drives clinical and serological improvement in Border Terriers with Paroxysmal Gluten-Sensitive Dyskinesia (PGSD / CECS)."
        },
        {
          id: "btca-border-terrier-breed-health",
          role: "cited",
          locator: "Notes toxic wild mushroom awareness for foraging Border Terriers."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Feeding guidance is directly grounded in UK primary-care obesity data and peer-reviewed PGSD gluten-free dietary management."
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
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5702187): 2,841 Border Terriers in England; median longevity 12.7 yr; top fine-level diagnoses periodontal disease (17.63%), overweight/obesity (7.01%), otitis externa (6.71%); top grouped dental (18.54%), enteropathy (11.68%), skin (10.17%)."
        },
        {
          id: "pmc-allerton-2018-border-terrier-gbm",
          role: "verified",
          locator: "J Vet Intern Med 2018 (PMC6189338, PMID 30079451): 51 GBM Border Terriers across 3 UK referral centres; 85-fold higher odds of gallbladder mucocele (95% CI 56.9-126.8) vs. all other breeds, independent of endocrinopathies."
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "verified",
          locator: "J Vet Intern Med 2018 (PMC5866963, PMID 29424456): 128 Border Terriers; confirms PGSD/CECS is an immune-mediated gluten intolerance marked by elevated TG2-IgA and AGA-IgG antibodies overlapping dyskinesia, GI (~50%), and dermatological signs, responsive to a gluten-free diet."
        },
        {
          id: "pubmed-martin-vaquero-2012-border-terrier-slem",
          role: "verified",
          locator: "J Vet Intern Med 2012 (PMID 22269031): Clinical and pathological description of neonatal spongiform leukoencephalomyelopathy (SLEM) in Border Terrier puppies."
        },
        {
          id: "btca-border-terrier-breed-health",
          role: "verified",
          locator: "CHIC requirements (Hip X-rays, Patellar Luxation, yearly boarded Ophthalmologist Eyes, Cardiologist Cardiac exam, and SLEM DNA test available since Oct 2017); notes VSD, mitral valve dysplasia, juvenile cataracts (2-4 yr), GBM, CECS/PGSD, epilepsy, and CCL injury."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Good Practice pre-breeding test: DNA test for spongiform leucoencephalomyelopathy (SLEM)."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Synthesizes four peer-reviewed veterinary studies alongside BTCA/OFA CHIC and Royal Kennel Club health guidelines without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Periodontal disease (17.63%), overweight/obesity (7.01%), otitis externa (6.71%), enteropathy (11.68%), and skin disorders (10.17%)"
        },
        {
          id: "pmc-allerton-2018-border-terrier-gbm",
          role: "verified",
          locator: "Gallbladder mucocele (GBM; OR 85 in UK referral hospitals)"
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "verified",
          locator: "Paroxysmal Gluten-Sensitive Dyskinesia (PGSD / CECS / Spike's Disease)"
        },
        {
          id: "pubmed-martin-vaquero-2012-border-terrier-slem",
          role: "verified",
          locator: "Neonatal Spongiform Leukoencephalomyelopathy (SLEM / Shaking Puppy Syndrome)"
        },
        {
          id: "btca-border-terrier-breed-health",
          role: "verified",
          locator: "SLEM DNA testing (autosomal recessive), VSD, mitral valve dysplasia, juvenile cataracts (2-4 yr), hip dysplasia, patellar luxation, CCL injury, and idiopathic epilepsy"
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Notes cramps, allergic skin/ear/eye/stomach issues, and pyometra in intact females"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Explicitly stratifies primary-care population prevalences (periodontal disease, obesity, ear infections), strongly established breed predispositions (GBM, PGSD/CECS, SLEM), and CHIC-screened cardiac/ocular/orthopaedic conditions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "btca-border-terrier-breed-health",
          role: "cited",
          locator: "Pre-breeding SLEM, hip, patella, eye, and cardiologist clearances; pediatric murmur checks; conditioning before agility"
        },
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "cited",
          locator: "Daily dental hygiene, lean weight maintenance, and weekly ear checks"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Border Terriers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "btca-border-terrier-breed-health",
          role: "verified",
          locator: "CHIC requirements: Hip Dysplasia X-rays, Patellar Luxation exam, annual boarded Ophthalmologist Eye exam (to at least age 8), Cardiologist Basic or Advanced Cardiac exam, and SLEM DNA test (or one-generation clear by parentage)."
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Good Practice test: DNA test for spongiform leucoencephalomyelopathy (SLEM)."
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "Summarizes BTCA/OFA CHIC and Royal Kennel Club pre-breeding screening panels without naming clubs or registries in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Periodontal disease is the most common fine-level disorder in English primary-care Border Terriers (17.63%; grouped dental disorders 18.54%)."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Directly grounded in primary-care epidemiological prevalence of periodontal disease."
    },

    "health.earCare": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "Otitis externa is the third most common fine-level disorder in English primary-care Border Terriers (6.71%; grouped ear disorders 9.04%)."
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Directly grounded in primary-care epidemiological prevalence of otitis externa."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "skk-borderterrier-profile",
          role: "cited",
          locator: "Hand-stripping at least twice yearly and watching for allergic itching/skin issues."
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "cited",
          locator: "Dermatological hypersensitivity can overlap with gluten intolerance in Border Terriers."
        }
      ],
      verifiedOn: null,
      note: "General skin, hand-stripping, and allergy/gluten-sensitivity monitoring guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-border-terrier-breed-profile",
          role: "cited",
          locator: "Flat/apartment or country suitability, at least 1 hour daily exercise, good with children and other dogs, dislikes prolonged alone time, strong prey drive"
        },
        {
          id: "akc-border-terrier-breed-profile",
          role: "cited",
          locator: "Popular town-and-country pet, affectionate, fine childhood playmate, chases cats/squirrels"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing compact size, apartment adaptability, family warmth, and dog-sociability against strong prey drive, daily exercise needs, and twice-yearly hand-stripping."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "Otter-like head, spannable ribcage behind the shoulders, and ability to follow a horse"
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Running alongside Border Foxhounds producing notably dog-sociable terrier character"
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "verified",
          locator: "Discovery that CECS ('Spike's Disease') is an immune-mediated gluten-sensitive dyskinesia responsive to a gluten-free diet"
        },
        {
          id: "pmc-allerton-2018-border-terrier-gbm",
          role: "verified",
          locator: "85-fold higher odds of gallbladder mucocele in Border Terriers in UK referral centres"
        }
      ],
      verifiedOn: "2026-12-02",
      note: "Verified anatomical, historical, neurological, and internal-medicine facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-border-terrier-official-standard",
          role: "verified",
          locator: "Origin (Great Britain), weight (5.9-7.1 kg males / 5.1-6.4 kg females), otter head, four accepted colours"
        },
        {
          id: "akc-border-terrier-breed-profile",
          role: "verified",
          locator: "Height (12-15 in), lifespan (12-15 years), city adaptability, childhood playmate"
        },
        {
          id: "rkc-border-terrier-breed-profile",
          role: "verified",
          locator: "Apartment suitability, >=1 hour daily exercise, dog-sociable yet high prey drive, non-acceptance of solid black, SLEM DNA screening"
        },
        {
          id: "skk-borderterrier-profile",
          role: "verified",
          locator: "Hand-stripping at least twice yearly"
        },
        {
          id: "pmc-oneill-2017-uk-border-terrier-epidemiology",
          role: "verified",
          locator: "12.7-year median longevity and 17.63% periodontal disease prevalence"
        },
        {
          id: "pmc-allerton-2018-border-terrier-gbm",
          role: "verified",
          locator: "85-fold gallbladder mucocele odds"
        },
        {
          id: "pmc-lowrie-2018-border-terrier-pgsd",
          role: "verified",
          locator: "PGSD / CECS gluten-free diet response"
        }
      ],
      verifiedOn: "2026-12-02",
      note:
        "FAQ answers synthesize FCI Standard No. 10 (2026), RKC, AKC, BTCA, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-02"
};
