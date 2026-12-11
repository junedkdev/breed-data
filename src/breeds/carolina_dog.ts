import type { Breed } from "../schema/breed.types";

export const carolina_dog: Breed = {
  slug: "carolina-dog",
  name: "Carolina Dog",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "American Dingo",
    "Dixie Dingo",
    "North American Native Dog"
  ],

  group: "Sighthounds and Pariah Dogs (also grouped with Hounds)",

  origin: {
    country: "United States",
    region: "Southeastern United States (South Carolina and Georgia)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/DixieDingo_0019.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:DixieDingo_0019.jpg",
      title: "DixieDingo 0019.jpg",
      description:
        "A mature ginger Carolina Dog standing outdoors, showing its sharp fox-like head, tall pointed upright ears, slanted dark brown almond eyes rimmed in black, and sleek short coat.",
      creator: "Apishion",
      uploader: "MU",
      capturedOn: "2007-06-17",
      uploadedOn: "2009-02-09",
      width: 2304,
      height: 3072,
      licenseId: "public-domain",
      attribution:
        "Photo by Apishion, Wikimedia Commons, Public Domain. Source: https://commons.wikimedia.org/wiki/File:DixieDingo_0019.jpg.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Carolina_dog_3-13-13.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Carolina_dog_3-13-13.jpg",
      title: "Carolina dog 3-13-13.jpg",
      description:
        "A pale-ginger Carolina Dog named Hunter in North Carolina, illustrating its lean pariah frame, straight athletic legs, mobile upright ears, and curved fishhook tail.",
      creator: "Calabash13",
      uploader: "Calabash13",
      capturedOn: "2007-06-10",
      uploadedOn: "2013-05-05",
      width: 1776,
      height: 1198,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Calabash13, Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Carolina_dog_3-13-13.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-11"
    }
  ],

  overview: {
    summary:
      "An agile, slender, and fiercely pack-loyal medium American primitive dog rediscovered roaming wild in the pine woods and cypress swamps of South Carolina and Georgia, noted for its dingo-like silhouette, sharp survival instincts, and deep devotion to its household.",

    description:
      "Often called the American Dingo or Dixie Dingo, the Carolina Dog is a nimble, athletic, medium-sized primitive breed blending the lean proportions of a sighthound with the watchful grace of free-roaming pariah dogs. Moving lightly on straight, moderately boned limbs with tight arched paws and powerful hindquarters, it keeps a streamlined build that is never stocky or heavy. Its broad, solid skull narrows cleanly into a muzzle of equal length, finished with a black nose, tight mostly black lips, a solid pink tongue, dark brown slanted almond eyes edged in black, and notably large, slightly rounded upright ears that swivel independently toward distant sounds. Its coat shifts with the weather—short and close on the face, ears, and front legs, with coarser, longer guard hairs along the neck, shoulders, and back that stand up when excited, plus a thicker winter undercoat in cold months. Deep red ginger with pale buff shading on the shoulders and muzzle is the signature color, accented by a tapered tail that often curls into a fishhook. Reserved and cautious around unfamiliar people, the Carolina Dog relaxes completely once someone earns a place in its family pack, proving remarkably clean, bright, and devoted in experienced hands.",

    history:
      "Once a free-roaming landrace thriving in remote longleaf pine woodlands and cypress swamps of the Southeastern United States—especially South Carolina and Georgia—the Carolina Dog came to scientific notice in the late 1970s through ecologist Dr. I. Lehr Brisbin Jr. at the University of Georgia's Savannah River Ecology Laboratory. Surveying the restricted Savannah River Site, sealed from public traffic since 1950, Brisbin documented wild ginger dogs displaying striking primitive anatomy and wild-canid habits such as digging neat 'snout pits' in sandy soil. Comparisons with skeletal remains from ancient Native American burial sites sparked long-running study into their origins. In 2013, a peer-reviewed mitochondrial DNA analysis offered the first genetic evidence connecting Carolina Dogs to ancient East Asian and pre-Columbian maternal lines—including a unique haplotype (A184) carried by 37% of tested dogs—while broader genomic studies point to mixed ancient East Asian/pariah and European dog ancestry. The breed received formal American recognition in the mid-1990s and entered wider national breed-development tracking in 2017. Still uncommon in both wild habitats and private homes, it is kept today by dedicated rural owners and canine-sports enthusiasts.",

    originalPurpose:
      "Living self-sufficiently as a free-ranging primitive pariah dog and historic hunter of small game across the pine forests and swamps of the Southeastern United States.",

    currentRoles: [
      "Loyal, closely bonded companion for experienced households",
      "Watchful, discerning home alert dog",
      "Dog-sports partner in rally, obedience, agility, sprint coursing, and lure coursing",
      "Small-game hunting and outdoor trail companion"
    ]
  },

  physical: {
    sizeCategory: "Medium",

    height: {
      unit: "in",
      male: {
        min: 17,
        max: 24
      },
      female: {
        min: 17,
        max: 24
      }
    },

    weight: {
      unit: "lb",
      male: {
        min: 30,
        max: 55
      },
      female: {
        min: 30,
        max: 55
      }
    },

    lifespanYears: {
      min: 12,
      max: 15
    },

    coatType:
      "Seasonally responsive double coat that thickens with a dense undercoat in cool weather and thins out during warm months. Hair across the head, ears, and front legs stays short and smooth, while coarser, longer guard hairs run down the neck, shoulders, and back—rising upright when aroused—over supple, close-fitting skin. Long, wavy, curly, or broken coats are undesirable.",

    coatLength: "Short",

    coatColors: [
      "Deep red ginger with pale buff shading across the shoulders and muzzle (preferred shade)",
      "Light ginger, buff, wheaten, and warm tan tones (hair behind the shoulder blades often appears lighter; dogs under two years old commonly wear a black muzzle mask that fades with age)",
      "Black and tan",
      "Piebald spotting and black blanket back markings (accepted)"
    ],

    sheddingLevel:
      "Moderate; sheds lightly through warm months and blows its thicker winter undercoat more heavily during seasonal changes",

    droolingLevel:
      "Low; snug, mostly black lips along clean, dry jaws keep drooling minimal",

    distinctiveFeatures: [
      "Slender, well-muscled, sighthound-like pariah frame that never looks heavy or stocky, with wide size overlap between males and females",
      "Typical adult height of 17 to 24 inches at the shoulder, with females usually lighter in frame than males",
      "Adult weight roughly 30 to 55 pounds depending on individual size and build",
      "Broad, strong, gently rounded skull with a clear furrow between the eyes, defined occiput, mild stop, and a muzzle matching skull length",
      "Black nose with open nostrils, snug predominantly black lips, solid pink tongue (dark tongue spots are excluded), and complete white teeth meeting in a scissor or level bite",
      "Slanted dark brown almond eyes rimmed in unbroken black ('eyeliner'), giving a soft, alert, watchful look (orange or blue flecks may appear)",
      "Large, thin-textured upright ears with slightly rounded tips and remarkable independent movement",
      "Firm, level back rising slightly over the loin, muscular driving hindquarters tucked cleanly beneath the body, and tight arched paws with tough pads",
      "Tapered, expressive tail often carried up in a signature fishhook curve when alert",
      "Longer, coarser guard hairs along the neck, withers, and back that bristle upright when excited"
    ]
  },

  temperament: {
    traits: [
      "Naturally reserved, cautious, and watchful around unfamiliar people—never overly fearful or outwardly aggressive when well socialized",
      "Fiercely loyal, affectionate, and deeply pack-bonded once someone is welcomed into its trusted family circle",
      "Alert to approaching strangers at the door, yet switches smoothly to warm excitement when greeting its own household",
      "Sharp, observant, and willing to work with a trusted handler, while independent enough to fixate on outdoor motion",
      "Unusually tidy and self-cleaning indoors, frequently likened to a cat in personal grooming",
      "Possesses a strong, instinctive prey drive toward wild rodents, rabbits, and other small animals outside",
      "Best supervised with young children and introduced patiently and gradually to unfamiliar dogs"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 3,
      withStrangers: 2,
      protectiveness: 4,
      independence: 4,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "Moderate to high; an athletic, outdoor-minded primitive dog that stays fairly calm inside yet requires brisk daily walks, outdoor exploration, and mental engagement to stay content",

      minutesPerDay: {
        min: 45,
        max: 90
      },

      activities: [
        "Brisk daily walks, forest hikes, or trail outings on a reliable leash",
        "Interactive fetch with balls or flying discs and safe supervised swimming",
        "Structured canine sports such as rally, obedience, agility, and lure coursing",
        "Supervised free play inside a tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Very low-maintenance coat—many Carolina Dogs keep themselves almost as spotless as cats. Weekly brushing with a bristle brush or rubber mitt lifts loose hair, with slightly more frequent sessions when the winter undercoat sheds out.",

      bathing:
        "Bathe only on occasion when noticeably muddy or smelly, using a mild canine shampoo.",

      notes: [
        "Inspect the tall upright ears weekly for wax, dirt, or redness, wiping gently with a veterinarian-approved ear wash when needed.",
        "Check coat, paws, and skin after hikes or yard runs for ticks, thorns, or burrs.",
        "Trim nails about once a month or whenever they tap on hard flooring.",
        "Brush teeth several times a week with canine enzymatic toothpaste."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright, attentive, and cooperative once strong trust is earned, yet easily drawn to outdoor distractions and guarded in unfamiliar settings—requiring patient confidence-building",

      tips: [
        "Begin gentle, reward-based foundation training early to build mutual trust and engagement; harsh corrections quickly erode confidence in a cautious primitive dog.",
        "Test different rewards—many Carolina Dogs respond enthusiastically to praise, play, or toys rather than treats alone.",
        "Work gradually on focus and calm confidence in novel places so the dog stays tuned in around outdoor sights and sounds.",
        "Rely on a secure leash or tall, sturdy fencing outdoors, since strong prey drive and agility can send an off-leash dog chasing wildlife."
      ],

      socialization:
        "Early, unhurried, positive introductions to varied people, polite dogs, new places, and calm handling help natural pariah wariness settle into composed judgment rather than timidity."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Warm, humid subtropical climates matching its native Southeastern pine forests and cypress swamps",
        "Four-season temperate climates—its double coat naturally thickens with a dense undercoat during cool months",
        "Freezing winter weather still calls for warm, dry indoor shelter when resting"
      ],

      aloneTimeTolerance:
        "Low to moderate; driven by strong pack instincts, a Carolina Dog does best closely integrated into an active household or with compatible dog companions and dislikes long stretches cooped up alone indoors."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality dog food made for medium-sized, active adult breeds.",

    feedingFrequency: {
      puppy:
        "Three measured small meals a day until about six months old to support steady, lean skeletal growth.",
      adult:
        "Two measured meals a day (morning and evening) to maintain even energy and comfortable digestion.",
      senior:
        "Two portion-controlled meals daily tailored for lower activity and joint support."
    },

    guidelines:
      "Measure every meal accurately to keep the breed's lean, athletic, tucked-up outline—a Carolina Dog should never carry excess weight or look stocky. Scale portions up or down with daily exercise and seasonal activity, and keep fresh drinking water available at all times.",

    considerations: [
      "Include training treats in the daily calorie allowance to prevent unwanted weight gain.",
      "Watch outdoor time closely, since strong hunting instincts may lead the dog to catch and eat wild rodents or small yard prey, raising intestinal parasite risk.",
      "Change diets gradually over five to seven days to prevent stomach upset."
    ],

    note:
      "Daily calorie needs vary across the 30 to 55 pound adult weight range and activity level. Ask your veterinarian to set exact portions."
  },

  health: {
    overview:
      "Shaped by generations of natural selection in the American Southeast, the Carolina Dog is widely considered a hardy, long-lived primitive breed with a typical lifespan of 12 to 15 years and no mandatory national breed-wide screening panel currently established. One clinically important genetic precaution stands out in peer-reviewed veterinary pharmacology research: the ABCB1-1Δ (MDR1 / P-glycoprotein deficiency) multidrug-sensitivity variant was identified in 4 of 13 tested Carolina Dogs—a small sample that should not be taken as universal breed prevalence, yet clearly justifies a simple DNA check before giving sensitive drugs such as high-dose ivermectin. Beyond MDR1 testing, routine care focuses on year-round heartworm and tick prevention, elective joint evaluations for breeding dogs, and regular wellness exams.",

    commonConditions: [
      "MDR1 / ABCB1-1Δ multidrug sensitivity (P-glycoprotein deficiency) — an inherited drug-transport defect that lets certain medications (such as high-dose ivermectin, loperamide, and specific anesthetic or chemotherapy drugs) enter the brain and trigger neurotoxicity (tremors, poor coordination, seizures); veterinary pharmacology data found the variant in 4 of 13 tested Carolina Dogs, making DNA screening strongly advisable",
      "Developmental joint precautions (hip dysplasia and elbow dysplasia) — general medium-sized athletic-breed considerations worth checking with elective X-rays in breeding dogs, though breed-wide rates are not established",
      "Parasite exposure (heartworm, ticks, and intestinal worms) — regional and lifestyle risks heightened in warm southeastern habitats and in dogs that catch wild prey outdoors"
    ],

    preventiveCare: [
      "Run a simple ABCB1 (MDR1) DNA test through a veterinary lab before using MDR1-sensitive drugs, and keep the result on file with your clinic.",
      "Choose responsible breeders who share documented lineage, transparent domestic or field-caught background records, and any elective hip, elbow, or genetic test results.",
      "Keep up strict year-round heartworm, flea, tick, and intestinal parasite prevention—especially important in warm climates and for dogs that hunt small yard prey.",
      "Maintain a lean working weight, check erect ears and skin for ticks after outdoor outings, and schedule yearly veterinary wellness visits."
    ],

    recommendedScreenings: [
      "ABCB1-1Δ (MDR1) multidrug-sensitivity DNA test (supported by veterinary pharmacology findings detecting the variant in 4 of 13 tested Carolina Dogs)",
      "Elective hip dysplasia and elbow dysplasia X-rays for breeding stock (no mandatory national screening panel is currently required)"
    ],

    dentalCare:
      "Brush teeth several times weekly with canine enzymatic toothpaste and book regular veterinary dental checks to keep the white, even scissor or level bite and gums healthy.",

    earCare:
      "Check the large, thin-textured upright ears every week for dirt, wax buildup, odor, or redness, cleaning gently with a veterinarian-approved solution as needed.",

    skinCare:
      "Inspect the supple skin and seasonally dense double coat carefully after trail or yard play for ticks, burrs, thorns, or minor scrapes."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, patient owners who value the keen mind, self-reliance, and intense pack devotion of a true primitive pariah breed",
      "Active rural or suburban homes with a tall, securely fenced yard and time for daily walks, hiking, or canine sports (rally, agility, lure coursing)",
      "Families with older, respectful children who supervise interactions and commit to calm early socialization",
      "People wanting a remarkably clean, cat-like self-grooming dog with easy coat upkeep"
    ],

    notIdealFor: [
      "First-time or passive owners unprepared to earn trust and guide a watchful, independent primitive dog",
      "Apartment households or sedentary routines that keep a dog indoors most of the day",
      "Homes with free-roaming cats, rabbits, rodents, or small pets due to strong hunting instincts",
      "Owners hoping for a gregarious dog that eagerly greets every stranger on sight"
    ]
  },

  funFacts: [
    "Rediscovered in the late 1970s by ecologist Dr. I. Lehr Brisbin Jr. near South Carolina's restricted Savannah River Site—closed to public traffic since 1950—the Carolina Dog persisted quietly in remote longleaf pine woods and cypress swamps.",
    "A 2013 mitochondrial DNA study found that Carolina Dogs retain ancient East Asian and pre-Columbian maternal ancestry, including a unique haplotype (A184) absent from other modern dog breeds.",
    "Both free-ranging and household Carolina Dogs display rare primitive habits seldom seen in modern domestic breeds, such as digging neat 'snout pits' with their noses in sandy soil and grooming themselves fastidiously like cats.",
    "When alert or excited, the coarse longer guard hairs along a Carolina Dog's neck, shoulders, and back stand straight up while its tapered tail lifts into a trademark 'fishhook' curve.",
    "In 2022, a rescued Carolina Dog named Coco won wide attention on screen playing Sarii, the loyal hunting companion of Comanche warrior Naru in the film 'Prey.'"
  ],

  faq: [
    {
      question: "What is a Carolina Dog?",
      answer:
        "The Carolina Dog (also known as the American Dingo or Dixie Dingo) is an agile, medium-sized primitive pariah dog rediscovered in the late 1970s living wild in the pine woods and swamps of South Carolina and Georgia, recognized for its dingo-like build, upright ears, fishhook tail, and deep pack loyalty."
    },
    {
      question: "How tall and heavy is a Carolina Dog?",
      answer:
        "Adults typically stand 17 to 24 inches tall at the shoulder and weigh roughly 30 to 55 pounds. Females are generally lighter in frame than males, though both sexes overlap widely in size."
    },
    {
      question: "How long does a Carolina Dog live?",
      answer:
        "As a notably hardy primitive breed, the Carolina Dog typically lives 12 to 15 years with proper nutrition and regular veterinary care."
    },
    {
      question: "Can a Carolina Dog live in an apartment?",
      answer:
        "Generally no. Although calm enough indoors once exercised, Carolina Dogs are outdoor-minded primitive pack dogs that need daily outdoor exploration and a securely fenced yard rather than spending most of the day inside an apartment."
    },
    {
      question: "Are Carolina Dogs good family dogs and safe around cats or other pets?",
      answer:
        "Once someone joins their trusted family pack, Carolina Dogs are intensely loyal and warm, and they can do well with older, respectful children under supervision. Because of their strong prey drive, however, they are risky around cats, rabbits, or small pets, and meetings with unfamiliar dogs should always be supervised."
    },
    {
      question: "How much grooming and shedding should I expect from a Carolina Dog?",
      answer:
        "Upkeep is minimal—many keep themselves nearly as tidy as cats. Weekly brushing handles moderate shedding and helps clear the heavier winter undercoat during seasonal shifts, alongside occasional baths, nail trims, and ear checks."
    },
    {
      question: "Are Carolina Dogs easy to train?",
      answer:
        "They are bright and capable in rally, obedience, and agility once solid trust is built, but their natural caution around strangers and sharp focus on outdoor motion make them best for patient, experienced handlers using gentle positive methods."
    },
    {
      question: "What are the main health concerns for a Carolina Dog?",
      answer:
        "The Carolina Dog is generally a very healthy breed with few documented inherited conditions. Its most notable documented precaution is MDR1 (ABCB1-1Δ) multidrug sensitivity—identified in 4 of 13 tested dogs in veterinary pharmacology research—so a simple DNA test is wise before using drugs like ivermectin, alongside routine parasite prevention and elective joint checks."
    }
  ],

  references: [
    "ukc-carolina-dog-official-standard",
    "akc-carolina-dog-breed-profile",
    "cdfa-carolina-dog-breed-standard",
    "pubmed-brisbin-risch-1997-primitive-dogs",
    "pmc-van-asch-2013-precolumbian-dogs",
    "pmc-mealey-2023-pglycoprotein-abcb1",
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "wikimedia-dixiedingo-0019-apishion",
    "wikimedia-carolina-dog-hunter-calabash13"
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
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-brisbin-risch-1997-primitive-dogs",
          role: "verified",
          locator: "Documents 'American Dingo' terminology in Savannah River Ecology Laboratory research on Carolina Dogs"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: American Dingo, Dixie Dingo, North American Native Dog"
        },
        {
          id: "wikimedia-dixiedingo-0019-apishion",
          role: "cited",
          locator: "Common regional name 'Dixie Dingo'"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "American Dingo verified via peer-reviewed literature; Dixie Dingo and North American Native Dog corroborated by The Dog API and regional usage."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "UKC Sighthound & Pariah Group official breed standard (recognized 1995/1996)"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "AKC Foundation Stock Service (Hound Group eligibility, admitted 2017)"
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
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "United States origin in the Southeastern pine woods and cypress swamps"
        },
        {
          id: "pmc-van-asch-2013-precolumbian-dogs",
          role: "verified",
          locator: "Proc Biol Sci 2013 (PMC3730590): Free-ranging Carolina dog population in remote areas of southeastern USA (South Carolina and Georgia)"
        },
        {
          id: "pubmed-brisbin-risch-1997-primitive-dogs",
          role: "verified",
          locator: "Savannah River Ecology Laboratory, Aiken, South Carolina"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Country (United States) and region (Southeastern United States: South Carolina and Georgia) verified from UKC, peer-reviewed genetics, and ecological literature."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "GENERAL APPEARANCE, CHARACTERISTICS, HEAD, COAT & SKIN, COLOR, TAIL"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Sighthound of medium build resembling a jackal or wolf; shy/suspicious with strangers until accepted into the pack; 2017 FSS admission"
        },
        {
          id: "pubmed-brisbin-risch-1997-primitive-dogs",
          role: "verified",
          locator: "1970s Savannah River Ecology Laboratory ecological and behavioural study by I. Lehr Brisbin Jr."
        },
        {
          id: "pmc-van-asch-2013-precolumbian-dogs",
          role: "verified",
          locator: "First DNA-based evidence of ancient East Asian / pre-Columbian mtDNA ancestry including unique haplotype A184 (37%, 7/19 dogs)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesized in original prose from UKC Official Standard, AKC profile, Brisbin & Risch (1997), and van Asch et al. (2013)."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "HEAD & SKULL, TEETH (scissor or level bite), EYES (oblique dark brown almond, unbroken black rims, blue/orange flecks permitted), NOSE, EARS (versatile upright carriage), TONGUE (solid pink; dark spots disqualifying), NECK, FOREQUARTERS, BODY (slight rise over loin), HINDQUARTERS, FEET, TAIL, COAT & SKIN (seasonal winter undercoat; coarse longer guard hairs over neck/withers/back standing erect when aroused), COLOR (preferred deep red ginger with pale buff shoulder/muzzle markings; piebald and black blanket permitted; black juvenile muzzle under age 2), HEIGHT & WEIGHT"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Confirms seasonal coat density, pronounced winter undercoat, short smooth head/ears/front-leg hair, and coarse long guard hairs on neck/withers/back"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "All anatomical proportions, solid-pink-tongue rule, seasonal double coat, and colour allowances follow the UKC Official Breed Standard (also referenced directly by AKC FSS). The Dog API's generic 17-colour species list was excluded."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "HEIGHT & WEIGHT: The average height, measured at the withers, generally ranges from 17 to 24 inches, but can vary according to build. Bitches are generally lighter in build than dogs, but the sexes overlap broadly in both size and weight."
        },
        {
          id: "cdfa-carolina-dog-breed-standard",
          role: "cited",
          locator: "HEIGHT AND WEIGHT: Average height measured at the withers generally ranges from 18 to 24 inches."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "AKC summary box lists narrower 17.75-19.5 inches range."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.height.metric: 46–51 cm (male), 43–48 cm (female)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of inches (17 to 24 in for both sexes, noting broad sexual overlap) from the UKC Official Breed Standard (which AKC FSS references). CDFA separately lists 18 to 24 inches, AKC's web summary lists 17.75 to 19.5 inches, and The Dog API lists metric 46 to 51 cm (males) and 43 to 48 cm (females)."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "HEIGHT & WEIGHT: Weight is dependent on the overall size and build of the individual, and varies from approximately 30 to 55 pounds. Bitches are generally lighter in build than dogs, but the sexes overlap broadly in both size and weight."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Weight: 30-55 pounds."
        },
        {
          id: "cdfa-carolina-dog-breed-standard",
          role: "cited",
          locator: "Weight usually varies from approximately 35 to 50 pounds."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.weight.metric: 14–25 kg (both sexes)"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Preserved verbatim in published unit of pounds (30 to 55 lb for both sexes) from both the UKC Official Breed Standard and the AKC breed profile. CDFA lists 35 to 50 pounds and The Dog API lists 14 to 25 kg."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 12-15 years."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 12–15 years."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified from both AKC breed profile and The Dog API."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Shedding: Moderate; coat density affected seasonally with pronounced winter undercoat."
        },
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "COAT & SKIN: Winter coat distinctly heavier than summer coat with wealth of undercoat in cooler months."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "HEAD & SKULL: The tight-fitting lips are predominantly black; NECK: throaty neck is a serious fault."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Drooling Level: Less Likely to Drool."
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Tight-fitting lips and dry neck prevent drooling."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "CHARACTERISTICS: Generally shy and suspicious nature may be characteristic, but excessive fear or resistance to examination is undesirable; outward aggression is a very serious fault."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Independent, loyal, reserved with strangers; extreme pack mentality; sounds the alarm for unfamiliar door visitors then greets family ecstatically; supervision advised with young children and other dogs; cat-like cleanliness."
        },
        {
          id: "the-dog-api",
          role: "cited",
          locator: "breed.temperament: Alert, intelligent, independent, loyal, adaptable, gentle"
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Breed Traits: Independent, Loyal, Reserved with Strangers, Occasional Barking, Agreeable Trainability, Supervision with Children/Other Dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented pack loyalty, stranger reserve, strong watchdog alertness, and athletic hunting drive."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Minimal grooming (cat-like cleanliness, brushing, nail trimming, occasional baths), fenced yard / daily walks / dog sports, and positive trust-based training"
        }
      ],
      verifiedOn: null,
      note:
        "General primitive-dog care combining daily outdoor activity and confidence-building positive training with low-maintenance grooming."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Exercise: Not hyperactive indoors yet requires daily exercise—walks, fenced yard play, swimming, hiking, retrieving, or agility/obedience/rally."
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
        "Editorial daily activity range (45 to 90 minutes) reflecting an athletic, outdoor-oriented primitive medium breed."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Fenced backyard and outdoor exploration recommended for primitive pack instincts"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial assessment that strong outdoor roaming, prey drive, and primitive pack instincts make houses with securely fenced yards far better suited than apartments."
    },

    "care.livingEnvironment.houseWithYardSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Exercise: Play time in a securely fenced backyard paired with daily walks."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "COAT & SKIN: Appearance affected by the seasons; winter coat distinctly heavier with a wealth of undercoat in cooler months and lighter in warmer months; native to Southeastern USA."
        }
      ],
      verifiedOn: "2026-12-11",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Extreme pack mentality shaped by survival in the wild"
        }
      ],
      verifiedOn: null,
      note: null
    },

    nutrition: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Nutrition: Measure treats to avoid obesity, verify safe foods, and provide fresh water continuously."
        }
      ],
      verifiedOn: null,
      note:
        "General medium-breed veterinary nutrition guidance emphasizing lean athletic body condition."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard medium-breed canine life-stage feeding schedule."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "J Vet Pharmacol Ther 2023;46(1):1-16 (PMID 36326478, PMC10092536): Documents ABCB1-1Δ (MDR1) P-glycoprotein deficiency variant detected in 4 of 13 tested Carolina Dogs."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Health: Generally healthy breed (12-15 year lifespan) with no mandatory national parent-club recommended health tests currently published."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Synthesizes peer-reviewed ABCB1/MDR1 pharmacology data (explicitly noting the small tested sample of 13 dogs) and AKC health status without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "ABCB1-1Δ (MDR1) multidrug sensitivity detected in 4/13 tested Carolina Dogs."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Confirms overall healthy profile with no mandatory national breed-club disease screening list."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Explicitly distinguishes peer-reviewed MDR1 (ABCB1-1Δ) findings (4/13 tested dogs) from general medium-breed orthopaedic and warm-climate parasite precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "cited",
          locator: "MDR1 (ABCB1-1Δ) DNA testing prior to administering P-glycoprotein substrate drugs such as ivermectin"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Responsible breeder screening and general veterinary wellness"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Carolina Dogs."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "Supports ABCB1-1Δ (MDR1) DNA screening based on variant detection in 4 of 13 tested Carolina Dogs."
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Confirms no mandatory national parent-club health-testing list is currently published."
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "Highlights peer-reviewed MDR1 DNA testing alongside transparent disclosure that no mandatory national screening panel currently exists."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "cited",
          locator: "TEETH: Full complement of white, well-developed, even teeth meeting in a scissors or level bite."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental care guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "cited",
          locator: "EARS: Distinctive, expressive, fine in texture, slightly rounded at the tip, carried upright."
        }
      ],
      verifiedOn: null,
      note: "Routine erect-ear inspection and cleaning guidance."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "cited",
          locator: "SKIN: Pliant, not flabby or loose; seasonally dense double coat."
        }
      ],
      verifiedOn: null,
      note: "General skin and tick inspection guidance after outdoor outings."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "akc-carolina-dog-breed-profile",
          role: "cited",
          locator: "Best suited to experienced owners; independent, reserved with strangers, strong pack loyalty, minimal grooming, supervision with young children and other dogs"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing loyalty, intelligence, and low grooming against primitive caution, strong prey drive, and trust-based training needs."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pubmed-brisbin-risch-1997-primitive-dogs",
          role: "verified",
          locator: "Savannah River Ecology Laboratory research on Carolina Dog rediscovery and primitive digging/behavioural traits"
        },
        {
          id: "pmc-van-asch-2013-precolumbian-dogs",
          role: "verified",
          locator: "2013 mtDNA confirmation of ancient East Asian / pre-Columbian maternal ancestry and unique haplotype A184"
        },
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "Erect coarse guard hairs on neck/withers/back when aroused and expressive fishhook tail"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Cat-like self-grooming cleanliness"
        }
      ],
      verifiedOn: "2026-12-11",
      note: "Verified ecological, molecular-genetics, behavioural, and anatomical facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "ukc-carolina-dog-official-standard",
          role: "verified",
          locator: "Height (17-24 in), weight (30-55 lb), seasonal coat, shy/suspicious stranger nature"
        },
        {
          id: "akc-carolina-dog-breed-profile",
          role: "verified",
          locator: "Lifespan (12-15 years), minimal cat-like grooming, pack loyalty, sports versatility, fenced yard guidance"
        },
        {
          id: "pmc-mealey-2023-pglycoprotein-abcb1",
          role: "verified",
          locator: "ABCB1-1Δ (MDR1) multidrug sensitivity in 4 of 13 tested Carolina Dogs"
        }
      ],
      verifiedOn: "2026-12-11",
      note:
        "FAQ answers synthesize UKC Official Standard, AKC profile, and peer-reviewed pharmacology research without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-11"
};
