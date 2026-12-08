import type { Breed } from "../schema/breed.types";

export const redbone_coonhound: Breed = {
  slug: "redbone-coonhound",
  name: "Redbone Coonhound",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Redbone",
    "Redbone Hound"
  ],

  group: "Hound (American treeing scenthound)",

  origin: {
    country: "United States",
    region: "Southeastern United States (especially Georgia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/My_Redbone_Coonhound,_Daisy_(4004720379).jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:My_Redbone_Coonhound,_Daisy_(4004720379).jpg",
      title: "My Redbone Coonhound, Daisy (4004720379).jpg",
      description:
        "An adult female Redbone Coonhound showcasing her rich solid mahogany-red short smooth coat, classically sculpted hound head with pleading dark eyes, black nose, and long fine-textured pendulous ears.",
      creator: "Brent Hoard",
      uploader: "Ser Amantio di Nicolao",
      capturedOn: "2009-10-02",
      uploadedOn: "2018-07-18",
      width: 3456,
      height: 2304,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Brent Hoard, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:My_Redbone_Coonhound,_Daisy_(4004720379).jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Lena_the_Redbone_Coonhound.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Lena_the_Redbone_Coonhound.jpg",
      title: "Lena the Redbone Coonhound.jpg",
      description:
        "An adult Redbone Coonhound outdoors, highlighting the breed's sleek muscular build, glossy rich red coat, deep chest, strong straight limbs, and alert, gentle expression.",
      creator: "Dmdir84",
      uploader: "Dmdir84~commonswiki",
      capturedOn: "2007-07-10",
      uploadedOn: "2008-04-09",
      width: 2560,
      height: 1706,
      licenseId: "public-domain",
      attribution:
        "Photo by Dmdir84, Wikimedia Commons, released into the public domain by the copyright holder. Source: https://commons.wikimedia.org/wiki/File:Lena_the_Redbone_Coonhound.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-08"
    }
  ],

  overview: {
    summary:
      "A streamlined, surefooted, and richly mahogany-red American coonhound crafted for tireless trailing from lowlands to rocky mountains, uniting a sweet ringing voice and relentless treeing drive outdoors with a mellow, affectionate, eager-to-please heart indoors.",

    description:
      "The Redbone Coonhound is a medium-to-large, powerfully muscled American scenthound whose sleek, glossy red coat and clean athletic contours look almost sculpted from polished mahogany. Balanced and square in proportion—with shoulder-to-ground height matching sternum-to-buttock length and withers rising slightly above the hips—it combines a deep broad chest, well-sprung ribs, strong slightly arched loins, straight well-boned limbs angled near 90 degrees at the shoulders, compact cat-paw feet, and a medium-length saber-like tail carrying a very slight brush. Its classic hound head features a moderately broad flat skull, a well-balanced square muzzle ending in a large open black nose, a scissors or even bite, round dark brown to hazel eyes projecting a famously 'pleading' expression without drooping eyelids, and moderately low-set, fine-textured pendulous ears stretching nearly to the nose tip. Draped in a short, smooth, protective solid-red coat (allowing a dark muzzle and minor white on the toes or brisket), the Redbone shifts effortlessly from a calm, kindly, lounging family companion indoors to a swift, fearless, cold-nosed hunter and enthusiastic swimmer in the woods.",

    history:
      "One of six distinct American coonhound breeds forged by early settlers expanding south and west, the Redbone Coonhound traces its roots to red foxhounds brought from Scotland in the late 1700s, later enriched with Red Irish Foxhound and Bloodhound lines. In the 1840s, Georgia planter George F. L. (L.F.W.) Birdsong—seeking a faster, keener hound capable of running wily red foxes and treeing raccoons—acquired the renowned hunting pack of Dr. Thomas Y. Henry (a grandson of Patrick Henry) and began systematic selection; the breed's enduring name likely honours an influential early breeder, Peter Redbone. Early hounds often carried black saddles over red coats ('saddlebacks'), until dedicated breeders bred out the dark saddle to fix today's uniform, flashy solid-red coat alongside swift treeing certainty and an exceptional cold nose. Becoming the second coonhound breed granted formal American registry status in 1902, the Redbone rose to world championship prominence after World War II—winning the inaugural 1948 World Championship—and captured the public imagination through Wilson Rawls's beloved 1961 classic *Where the Red Fern Grows*. Full major-registry sporting recognition in the United States followed in 2009–2010, and today the Redbone thrives not only in coonhound field trials and big-game treeing but also as a tenacious search-and-rescue, trailing, and family dog.",

    originalPurpose:
      "Trailing and treeing raccoons—as well as hunting larger quarry such as bear and cougar—across terrain ranging from southern swamplands to steep rocky mountains.",

    currentRoles: [
      "Working raccoon-treeing and multi-terrain big-game scenthound",
      "Organised coonhound field-trial, night-hunt, and water-race competitor",
      "Search-and-rescue, land/water cadaver detection, and wilderness trailing partner",
      "Mellow, devoted, athletic companion for active outdoor families"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "in",
      male: {
        min: 22,
        max: 27
      },
      female: {
        min: 21,
        max: 26
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 45,
        max: 70
      },
      female: {
        min: 45,
        max: 70
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Short, smooth, glossy single coat that is coarse enough to shield the skin from briars, thorny brush, and cold water while lying sleekly over lean muscle.",

    coatLength: "Short",

    coatColors: [
      "Solid rich red (preferred—ranging from deep crimson to polished mahogany)",
      "Solid red with a dark muzzle and/or a small amount of white limited to the toes or an area on the brisket no larger than an open hand (white extending past the toes, excessive chest white, or white leg stockings are faulted)"
    ],

    sheddingLevel:
      "Moderate; the short, smooth single coat sheds lightly to moderately throughout the year and stays gleaming with weekly hound-mitt brushing",

    droolingLevel:
      "Low to moderate; cleaner in throat and lip than heavier mastiff-type hounds (allowing only a slight fold of skin below the jaw angle), though drinking or heavy trail excitement can produce mild drool",

    distinctiveFeatures: [
      "Powerfully built, streamlined, square-proportioned American coonhound whose shoulder height matches its sternum-to-buttock body length, standing slightly taller at the withers than at the hips",
      "Height at the withers of 22 to 27 inches for males and 21 to 26 inches for females (mid-range preferred)",
      "Adult working weight typically 45 to 70 pounds, proportionate to height and bone structure",
      "Clean, proud medium-length slightly arched neck (permitting only a slight throat fold below the jaw angle), deep broad chest with well-sprung ribs, strong back, and slightly arched loin",
      "Classic hound head with a moderately broad flat skull, square balanced muzzle (never dished or upturned), large open always-black nose, and scissors bite preferred (even bite acceptable; overshot or undershot faulted)",
      "Round, wide-set dark brown to hazel eyes (dark preferred) free of drooping eyelids, producing the breed's hallmark gentle 'pleading' expression",
      "Moderately low-set, fine-textured pendulous ears firmly attached to the head and stretching nearly to the tip of the nose",
      "Medium-length saber-like tail with a very slight brush (strong at the root; heavy plume or curled tail faulted)",
      "Matched ~90-degree front and rear angulation, straight well-boned forelegs placed directly under the withers, and compact well-padded cat-paw feet with stout arched toes (hind dewclaws faulted)",
      "Flashy, short, smooth, protective solid-red coat with minimal white tolerated only on the toes or brisket"
    ]
  },

  temperament: {
    traits: [
      "Even-tempered, mellow, kindly, and deeply loving indoors—enjoying long peaceful naps beside its family after vigorous outdoor exercise",
      "Amiable, sociable, and eager to please, making it noticeably more amenable to formal training than more aloof scenthounds",
      "Bold, swift, tenacious, and all-business on a scent trail, possessing an extraordinary cold nose and strong natural treeing instinct",
      "Famously vocal on a trail or when excited, equipped with a sweet, resonant carrying bay and chop voice",
      "Playful, exuberant, and enthusiastic about swimming and outdoor adventures—especially boisterous during puppyhood and adolescence",
      "Generally friendly with other dogs and family children when properly socialized, though an intense nose-driven prey instinct requires strict leash control outdoors and careful guidance around small household pets"
    ],

    scores: {
      affection: 5,
      withChildren: 4,
      withDogs: 4,
      withStrangers: 4,
      protectiveness: 3,
      independence: 4,
      trainability: 4,
      barking: 5,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; an athletic, high-stamina working scenthound built for punishing hills and cold rivers that thrives on vigorous daily running, swimming, or hiking between long indoor rest periods",

      minutesPerDay: {
        min: 60,
        max: 120
      },

      activities: [
        "Brisk daily countryside hikes, jogging, or biking alongside an active owner on a sturdy leash",
        "Swimming and water retrieving (a natural favourite for agile Redbones)",
        "Coonhound field trials, scent tracking, search-and-rescue work, nosework, agility, and obedience",
        "Supervised vigorous fetch and scent-search games inside a tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Minimal, effortless coat upkeep—brush at least once a week with a rubber grooming mitt or gentle shedding blade to lift loose short hairs and distribute natural oils for a deep mahogany sheen.",

      bathing:
        "Bathe every four to six weeks—or sooner after muddy woodland or river outings—using a mild canine shampoo.",

      notes: [
        "Inspect, clean, and gently dry the long, fine-textured pendulous ears weekly—and thoroughly after every swim—to prevent trapped moisture, wax buildup, and ear infections.",
        "Trim stout nails roughly once a month so the compact cat-paw feet maintain proper arch and traction.",
        "Provide a snug insulated coat during freezing winter walks, as the short smooth single coat lacks a dense woolly undercoat.",
        "Brush teeth several times weekly using canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; intelligent, devoted, and noticeably more responsive to formal obedience than many hounds, yet endowed with an independent, laser-focused nose that requires patient, consistent, reward-based leadership",

      tips: [
        "Start upbeat, reward-based puppy socialization, impulse control, and loose-leash manners early before adolescent strength peaks.",
        "Never allow a Redbone Coonhound off leash in unfenced or uncontrolled areas—a fresh raccoon, squirrel, or deer scent can instantly override recall.",
        "Channel its natural treeing tenacity and scenting brilliance into nosework, tracking, agility, or hunting trials so boredom never fuels howling or household mischief.",
        "Use calm, consistent patience paired with high-value food rewards rather than harsh corrections."
      ],

      socialization:
        "Broad, positive early puppy exposure to varied people, friendly dogs, children, indoor household rules, and gentle ear handling builds steady, mellow indoor manners."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Temperate and warm four-season climates across suburban or rural houses with tall, securely fenced yards",
        "Hot summer workouts should be scheduled for cool morning or evening hours with shade, water, and swimming breaks",
        "Cold freezing winters require warm indoor bedding and a well-fitted dog coat during long walks, since the sleek short coat has minimal undercoat insulation"
      ],

      aloneTimeTolerance:
        "Low to moderate; deeply bonded to its household and happiest resting near its people after exercise, an under-exercised Redbone left alone for long hours can turn vocal, bored, or mischievous."
    }
  },

  nutrition: {
    dietType:
      "High-quality complete and balanced large-breed dog food tailored to age and athletic output, using a controlled-calcium large-breed puppy formula during growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily until roughly six months of age on a controlled large-breed growth formula to support healthy hip and skeletal development.",
      adult:
        "Two measured meals daily to sustain trailing endurance and help reduce acute stomach distension.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint comfort."
    },

    guidelines:
      "Measure every meal accurately to keep this muscular 45-to-70-pound hound lean, trim, and agile—some house companions gain excess weight readily if overfed or given too many training treats, which accelerates hip and joint wear. Hard-working hunting dogs running steep trails burn markedly more calories than quieter pets. Divide daily adult rations into two smaller meals, allow calm rest before and after eating, and provide cool fresh water continuously.",

    considerations: [
      "Because this deep-chested, broad-ribbed hound carries general large-breed susceptibility to gastric dilatation-volvulus (GDV / bloat), divide daily adult food into two portions and avoid strenuous running right before or after meals.",
      "Keep growing puppies lean on a balanced large-breed growth diet to help protect developing hip joints.",
      "Keep kitchen counters and rubbish bins secure—curious, food-loving hounds follow enticing kitchen scents readily.",
      "Transition gradually between diet formulas over five to seven days."
    ],

    note:
      "Caloric requirements differ widely between active night-hunting or endurance running Redbones and moderately active family pets. Consult a veterinarian to establish exact daily portions."
  },

  health: {
    overview:
      "The Redbone Coonhound is widely regarded as a hardy, long-lived American working hound with a typical life expectancy of 12 to 15 years and no mandatory national pre-breeding genetic test panel currently established (breeders are encouraged to pursue elective testing voluntarily). Peer-reviewed genetics and veterinary literature highlights two notable breed-relevant considerations alongside standard large drop-eared hound care: Factor VII Deficiency—a typically mild autosomal-recessive coagulation disorder caused by the F7 exon-5 missense variant (c.407G>A; p.Gly136Glu), detected in 33.3% (3 of 9) of tested Redbone Coonhounds in a 2018 multiplex screening study and catalogued across 24 breeds in 2022 research, which can occasionally cause prolonged surgical or traumatic bleeding—and Coonhound Paralysis (acute canine polyradiculoneuritis), a classic immune-mediated peripheral nerve disorder resembling Guillain-Barré syndrome triggered most often 7 to 14 days after a raccoon bite in hunting dogs, usually resolving with supportive veterinary nursing over several weeks. Prudent elective hip dysplasia radiographs, periodic eye exams (monitoring progressive retinal atrophy and eyelid conformation), deep-chested bloat precautions, and weekly drop-ear hygiene complete proactive lifelong care.",

    commonConditions: [
      "Factor VII Deficiency (F7-related, panel-detected risk variant) — an autosomal-recessive clotting factor deficiency caused by F7 c.407G>A (p.Gly136Glu) that is often mild or subclinical yet can cause prolonged surgical or post-trauma bleeding; a 2018 peer-reviewed multiplex DNA survey detected this variant in 3 of 9 tested Redbone Coonhounds (33.3% — a small cohort warranting elective DNA or pre-surgical coagulation screening awareness rather than implying uniform clinical severity)",
      "Coonhound Paralysis (Acute Canine Polyradiculoneuritis) — an acute immune-mediated peripheral nerve root and nerve inflammation resembling human Guillain-Barré syndrome, historically described in raccoon-hunting coonhounds 7 to 14 days after a raccoon bite (and occasionally without raccoon exposure), causing ascending hind-to-front limb weakness and paralysis from which most dogs recover over several weeks with dedicated supportive nursing care",
      "Otitis externa (outer ear infections) — conformation-linked risk from long, fine-textured pendulous drop ears reaching nearly to the nose tip, particularly in dogs that swim frequently",
      "Hip dysplasia (HD) — developmental hip-joint laxity noted as a prudent orthopaedic precaution for active 45- to 70-pound hounds, monitored via elective pre-breeding radiographs and lean weight control",
      "Hereditary eye concerns (including progressive retinal atrophy / PRA and eyelid droop/entropion) — occasional ocular risks monitored through routine veterinary ophthalmic examinations",
      "Gastric dilatation-volvulus (GDV / bloat) and obesity — general large deep-chested hound risks mitigated through measured meals divided into two daily portions and calm post-meal rest"
    ],

    preventiveCare: [
      "Work with conscientious breeders who share multi-generation health histories and discuss elective pre-breeding hip radiographs, ophthalmic exams, and optional Factor VII deficiency (F7 c.407G>A) DNA screening.",
      "Inspect, clean, and thoroughly dry the long pendulous drop ears weekly—and after every swim—to prevent trapped moisture, wax buildup, and ear infections.",
      "Keep adults strictly lean on measured rations divided into two daily meals with calm post-meal rest as a bloat (GDV) precaution, and brush teeth several times weekly.",
      "Maintain core vaccinations (including rabies and leptospirosis for rural/hunting hounds), year-round tick, flea, and heartworm prevention, and annual veterinary wellness exams."
    ],

    recommendedScreenings: [
      "No mandatory national pre-breeding health test panel is currently established; elective radiographic hip dysplasia (HD) evaluation prior to breeding is a prudent large-hound precaution",
      "Optional DNA screening for Factor VII Deficiency (F7 c.407G>A) prior to breeding or elective surgery",
      "Routine veterinary ophthalmic (checking eye health and tight eyelids), dental, and cardiac wellness examinations"
    ],

    dentalCare:
      "Brush teeth several times weekly using canine enzymatic toothpaste and schedule regular veterinary dental checks to keep the scissors or even bite and gums clean and healthy.",

    earCare:
      "Inspect the long, moderately low-set pendulous ears weekly—and dry them thoroughly after every swim or damp trail outing—cleaning gently with a veterinarian-approved solution to prevent wax buildup and ear infections.",

    skinCare:
      "Brush the short, smooth glossy red coat weekly with a rubber grooming mitt to distribute protective skin oils and check thoroughly for woodland ticks, briar scratches, or dry patches."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Active runners, hikers, swimmers, and outdoor families living in houses with tall, securely fenced yards able to supply 60 to 120 minutes of vigorous daily exercise",
      "Coonhunters, field-trial competitors, and search-and-rescue or nosework handlers wanting a bold, surefooted, cold-nosed treeing specialist",
      "Dog-loving families wanting a mellow, affectionate, low-grooming, handsome red companion that relaxes peacefully indoors after a strong workout",
      "Multi-dog rural or suburban households prepared to embrace a resonant, musical hound voice"
    ],

    notIdealFor: [
      "Urban apartments, noise-sensitive close neighbours, or small homes unable to handle a carrying hound bay and high daily athletic needs",
      "Sedentary owners expecting a quiet, low-exercise couch companion without daily running or scenting outlets",
      "Owners expecting reliable off-leash walks in unfenced woods or parks around wildlife",
      "Households with free-roaming small pets (such as rabbits or rodents) given its strong, generational hunting instinct"
    ]
  },

  funFacts: [
    "Wilson Rawls's beloved 1961 classic novel *Where the Red Fern Grows*—starring two devoted Redbone Coonhounds named Old Dan and Little Ann—introduced millions of readers worldwide to the breed's legendary loyalty and hunting grit.",
    "The breed's earliest nineteenth-century ancestors in Georgia were often called 'saddlebacks' because they wore black saddle patches over red coats; selective breeding gradually removed the black saddle to create today's unmistakable mahogany-red coat.",
    "In 1902, the Redbone became only the second coonhound breed to gain formal American registry status, and in 1948 a Mississippi Redbone named Dan won the very first organized Coonhound World Championship.",
    "Redbone Coonhounds are prized for having a remarkably 'cold nose'—meaning they can detect and faithfully follow faint scent trails that are hours or even days old across both rocky hills and water.",
    "Thanks to their tireless tenacity and acute scent discrimination, modern Redbone Coonhounds have expanded well beyond raccoon hunting into certified wilderness search-and-rescue and both land and water cadaver detection."
  ],

  faq: [
    {
      question: "What is a Redbone Coonhound?",
      answer:
        "The Redbone Coonhound is a sleek, muscular, solid mahogany-red American treeing scenthound developed in the southeastern United States (notably Georgia) to trail and tree raccoons and larger game across swamps and mountains, famed for its pleading dark eyes, sweet carrying voice, and mellow, loving home temperament."
    },
    {
      question: "How tall and heavy is a Redbone Coonhound?",
      answer:
        "Adult males stand 22 to 27 inches at the withers and adult females stand 21 to 26 inches, with adults typically weighing between 45 and 70 pounds."
    },
    {
      question: "How long does a Redbone Coonhound live?",
      answer:
        "Generally a hardy, healthy American hound, the Redbone Coonhound has a typical life expectancy of 12 to 15 years with lean nutrition, vigorous exercise, and routine veterinary care."
    },
    {
      question: "Can a Redbone Coonhound live in an apartment?",
      answer:
        "Generally no. Although mellow and calm indoors once exercised, its 45- to 70-pound athletic frame, need for 60 to 120 minutes of vigorous daily exercise, strong nose-driven roaming instinct, and loud musical hound voice suit a house with a securely fenced yard far better than an apartment."
    },
    {
      question: "How much grooming and shedding should I expect from a Redbone Coonhound?",
      answer:
        "Coat care is minimal: weekly brushing with a rubber hound mitt manages moderate shedding and keeps its short, smooth red coat gleaming, paired with a bath every four to six weeks, monthly nail trims, regular toothbrushing, and diligent weekly ear cleaning and drying."
    },
    {
      question: "Are Redbone Coonhounds good with families, children, and training?",
      answer:
        "Yes—they are even-tempered, loving, patient family companions that generally get along well with children and other dogs, and are noticeably more eager to please in training than many scenthounds. However, their powerful hunting nose means they must stay on a leash or inside secure fencing outdoors and be supervised around small pets."
    },
    {
      question: "Do Redbone Coonhounds bark or howl a lot?",
      answer:
        "Yes—like all coonhounds, they were bred to announce trails and treed game with a loud, resonant, melodious baying voice, so they can be quite vocal if excited, bored, or catching an outdoor scent."
    },
    {
      question: "What are the main health concerns for a Redbone Coonhound?",
      answer:
        "Overall an extremely hardy breed with no mandatory national genetic test panel, its main documented health considerations are a panel-detected Factor VII coagulation deficiency variant (F7 c.407G>A), Coonhound Paralysis (immune-mediated nerve inflammation after raccoon bites in hunting hounds), drop-ear infections, elective hip dysplasia and eye screening, obesity prevention, and deep-chested bloat precautions."
    }
  ],

  references: [
    "akc-redbone-coonhound-official-standard",
    "akc-redbone-coonhound-breed-profile",
    "akc-redbone-coonhound-history-2021",
    "nrcc-redbone-coonhound-about-and-health",
    "donner-2018-canine-genetic-variants-study",
    "pmc-clark-2022-canine-f7-bleeding",
    "pubmed-cummings-1982-coonhound-paralysis",
    "wikimedia-redbone-coonhound-daisy-hoard",
    "wikimedia-lena-redbone-coonhound-dmdir84"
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
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Uses established short name 'Redbone' throughout the Official Standard of the Redbone Coonhound."
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "Refers to the breed commonly as 'Redbone'."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified from AKC Official Standard and National Redbone Coonhound Club; Redbone Hound is an established colloquial English form."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Official Standard of the Redbone Coonhound (AKC Hound Group; treeing scenthound)."
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "AKC Hound Group; one of six American coonhounds."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "User-facing group classification formulated without prohibited registry names per Rule 5."
    },

    origin: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-history-2021",
          role: "verified",
          locator: "Developed in the United States, notably by Georgia planter L.F.W. Birdsong from Dr. Thomas Y. Henry's hunting pack before the Civil War."
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "HISTORY OF THE REDBONE: Foundation stock came from George F. L. Birdsong of Georgia in the 1840s."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Country (United States) and regional origin (Southeastern United States, especially Georgia) verified from AKC history records and NRCC."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "General Appearance (swamplands to mountains, surefooted, swift, flashy red coat, cold nose), Proportion (square, slightly taller at shoulder than hips), Head, Coat, Color, Temperament"
        },
        {
          id: "akc-redbone-coonhound-history-2021",
          role: "verified",
          locator: "Birdsong and Dr. Thomas Y. Henry pack, Peter Redbone naming, 1902 UKC recognition (2nd coonhound), 1948 World Championship winner Dan, 1961 Wilson Rawls 'Where the Red Fern Grows', 2010 AKC eligibility, search-and-rescue / land & water cadaver detection roles"
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "1840s Georgia Birdsong foundation, foxhound/Bloodhound/Irish hound ancestry, early 'saddlebacks' bred into solid red, 1902 UKC / 2010 AKC competition eligibility, sweet voice, water-dog aptitude"
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "AKC recognition 2009; Scottish late-1700s red foxhounds and pre-Civil War Red Irish Foxhounds; swimming and hunting rhythm"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesized in original prose from AKC Official Standard (2009), AKC Breed Profile, AKC History (2021), and National Redbone Coonhound Club."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Proportion (equal height from shoulder blade to ground and length from sternum to buttocks; slightly taller at withers than hips), Head (pleading expression, round dark brown to hazel eyes without drooping eyelids, moderately low fine ears reaching near nose tip, moderately broad flat skull, square muzzle, large open black nose never pink, scissors bite preferred / even acceptable), Neck (medium strong slightly arched erect, slight throat fold permissible), Body (deep broad chest, well-sprung ribs, strong back, slightly arched loin, medium saber-like tail with very slight brush), Forequarters/Hindquarters (~90° shoulder angulation matching rear, straight well-boned legs under withers, compact cat-paw feet with stout arched toes; hind dewclaws faulted), Coat (short smooth coarse enough to protect), Color (solid red preferred; dark muzzle and small white on toes/brisket permissible)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "All proportions, head details, ear set, 90-degree angulation, cat-paw feet, short protective coat, and solid-red colour rules follow the Official AKC Standard of the Redbone Coonhound (2009)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Size, Proportion, Substance: Size – Males - 22 to 27 inches. Females - 21 to 26 inches. Mid-range dog preferred."
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Height: 22-27 inches (male), 21-26 inches (female)."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of inches (males 22 to 27 in, females 21 to 26 in) from the Official AKC Standard and AKC Breed Profile."
    },

    "physical.weight": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Average sizes: Weight: 45-70 pounds."
        },
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "cited",
          locator: "States weight should be in proportion with height and bone structure (working dogs not penalized for being slightly underweight) without specifying numeric pounds."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Preserved verbatim in published unit of pounds (45 to 70 lb, published unsexed) from the official AKC Breed Profile."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified directly from AKC Breed Profile."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Grooming: Short, smooth protective coat; using a shedding tool or grooming mitt at least weekly keeps shedding to a minimum."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Throat: Slight fold of skin below the angle of jaw, clean throat is permissible."
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Cleaner throat and lip profile than heavier mastiff/bloodhound types keeps everyday drooling low to moderate."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Temperament: Even-tempered at home but an aggressive hunter. Amenable to formal training. A good family dog that likes to please."
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Eager to please, even-tempered, amiable, mellow and kindly at home, tiger on the trail, strong prey/scent drive, loves swimming."
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "Distinguished by a 'sweet' voice, adaptability across terrains, and water-dog aptitude."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Eager to please, even-tempered, amiable, loving family dog, strong hunting/scent drive, vocal baying, energetic"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented indoor mellowness and affection, high vocal baying, strong nose-driven independence outdoors, and trainable willingness."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Weekly shedding tool/mitt brushing, bath every 4-6 weeks, monthly nail trims, weekly ear checks/cleaning, frequent toothbrushing, high physical activity, strict leash/fenced control, early socialization and puppy classes"
        }
      ],
      verifiedOn: null,
      note:
        "General American-coonhound care combining vigorous daily leashed exercise and scent enrichment with minimal coat upkeep and diligent weekly drop-ear hygiene."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Exercise: Friendly, energetic canine athlete needing a lot of physical activity (running, biking, hiking, swimming); never off leash in uncontrolled areas."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "High physical activity needs for an athletic running, hiking, and hunting coonhound"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (60 to 120 minutes) appropriate for an energetic adult Redbone Coonhound."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "45-70 lb athletic hunting hound needing abundant daily exercise, secure containment, and carrying a resonant hound voice"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that vocal coonhound baying, high exercise needs, and large size make apartments generally unsuitable."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Active scent-driven hound benefiting from secure fenced space alongside daily leashed workouts"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that a house with a tall, securely fenced yard suits this breed well."
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Hunted from swamplands to mountains; short, smooth protective coat."
        }
      ],
      verifiedOn: "2026-12-08",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Devoted, loving family companion needing daily mental and physical engagement"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Nutrition: High-quality age-appropriate diet; some dogs are prone to getting overweight, so monitor calorie consumption and treats carefully; clean fresh water always available."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Grounded in AKC nutrition guidance plus standard deep-chested large-hound bloat precautions."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two measured meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "NRCC Health Testing Policy: Regarded as an extremely healthy breed; no mandatory genetic testing requirement, though voluntary health testing is encouraged."
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Health: Generally healthy; no mandatory national breed club recommended tests; regular ear checks, toothbrushing, and veterinary wellness exams."
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "PLoS Genet 2018 (PMC5945203, PMID 29708978): Multiplex DNA panel screening detected the autosomal-recessive Factor VII deficiency variant (F7 c.407G>A) in 33.3% (3/9) of tested Redbone Coonhounds."
        },
        {
          id: "pmc-clark-2022-canine-f7-bleeding",
          role: "verified",
          locator: "J Vet Diagn Invest 2022 (PMC9446296, PMID 35949113): Catalogues Redbone Coonhound among 24 breeds carrying the F7 c.407G>A (p.Gly136Glu) Factor VII deficiency variant (range from subclinical/mild to prolonged bleeding)."
        },
        {
          id: "pubmed-cummings-1982-coonhound-paralysis",
          role: "verified",
          locator: "Acta Neuropathol 1982 (PMID 7072488): Characterizes Coonhound Paralysis (acute canine polyradiculoneuritis resembling Guillain-Barré syndrome) in raccoon-hunting dogs."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Synthesizes NRCC health policy, AKC overview, and three peer-reviewed veterinary genetics and neurology studies without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "Factor VII deficiency variant detected in 3/9 (33.3%) tested Redbone Coonhounds"
        },
        {
          id: "pmc-clark-2022-canine-f7-bleeding",
          role: "verified",
          locator: "Autosomal-recessive F7 c.407G>A (p.Gly136Glu) molecular and clinical profile"
        },
        {
          id: "pubmed-cummings-1982-coonhound-paralysis",
          role: "verified",
          locator: "Coonhound Paralysis (acute polyradiculoneuritis) in raccoon-hunting hounds"
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Drop-ear infection checks and overweight prevention"
        },
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "cited",
          locator: "Drooping eyelids listed as a conformation fault"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Explicitly stratifies small-cohort panel-detected F7 coagulopathy, hunting-associated Coonhound Paralysis, drop-ear otitis externa, and prudent large deep-chested hound hip/eye/GDV/obesity precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Regular ear checks, frequent toothbrushing, weight monitoring, and routine veterinary checkups/parasite control"
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "cited",
          locator: "Voluntary elective health testing for breeding programmes"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Redbone Coonhounds."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Confirms no mandatory national parent-club recommended health tests are currently listed."
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "NRCC encourages voluntary health testing where helpful to breeding programmes."
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "cited",
          locator: "Supports optional Factor VII deficiency (F7 c.407G>A) DNA awareness."
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "Transparently notes the absence of a mandatory national screening panel alongside prudent elective hip radiographs, optional F7 DNA testing, and routine ophthalmic/cardiac exams."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed often using canine toothpaste."
        },
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "cited",
          locator: "Scissors bite preferred; even bite acceptable."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Ears should be checked weekly and cleaned of excess wax and debris to prevent infection."
        },
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "cited",
          locator: "Moderately low-set fine-textured pendulous ears reaching near the end of the nose."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear cleaning and post-swim drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Weekly grooming mitt brushing distributes skin oils for shine; bath every 4-6 weeks keeps coat and skin healthy."
        }
      ],
      verifiedOn: null,
      note: "General skin, tick, and brush-scrape inspection guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "cited",
          locator: "Great loving family dog, mellow indoors, energetic runner/hiker/swimmer outdoors, never off leash in uncontrolled areas, minimal coat care"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing mellow indoor affection and minimal coat grooming against loud vocal baying, strong prey/scent drive, and high daily exercise demands."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-history-2021",
          role: "verified",
          locator: "Wilson Rawls's 1961 'Where the Red Fern Grows' (Old Dan & Little Ann), 1902 UKC recognition (2nd coonhound), 1948 World Championship winner Dan, cold nose capability, and modern SAR/cadaver-detection roles"
        },
        {
          id: "nrcc-redbone-coonhound-about-and-health",
          role: "verified",
          locator: "Early 'saddlebacks' with black saddle markings selectively bred into solid red"
        }
      ],
      verifiedOn: "2026-12-08",
      note: "Verified literary, historical, scenting, and working-role facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-redbone-coonhound-official-standard",
          role: "verified",
          locator: "Height (22-27 in males / 21-26 in females), solid red coat, pleading eyes, even-tempered at home / aggressive hunter"
        },
        {
          id: "akc-redbone-coonhound-breed-profile",
          role: "verified",
          locator: "Weight (45-70 lb), lifespan (12-15 years), weekly mitt brushing, bath every 4-6 weeks, weekly ear checks, no mandatory national health tests, strict leash safety"
        },
        {
          id: "akc-redbone-coonhound-history-2021",
          role: "verified",
          locator: "Southeastern US / Georgia origin and melodious hound voice"
        },
        {
          id: "donner-2018-canine-genetic-variants-study",
          role: "verified",
          locator: "Panel-detected Factor VII deficiency variant (F7 c.407G>A)"
        },
        {
          id: "pubmed-cummings-1982-coonhound-paralysis",
          role: "verified",
          locator: "Coonhound Paralysis (acute polyradiculoneuritis)"
        }
      ],
      verifiedOn: "2026-12-08",
      note:
        "FAQ answers synthesize AKC Official Standard, AKC Breed Profile, AKC History (2021), NRCC, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-08"
};
