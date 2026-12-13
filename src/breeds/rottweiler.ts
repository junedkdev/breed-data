import type { Breed } from "../schema/breed.types";

export const rottweiler: Breed = {
  slug: "rottweiler",
  name: "Rottweiler",
  scientificName: "Canis lupus familiaris",

  alternateNames: [
    "Rottie",
    "Rottweiler Metzgerhund",
    "Rottweil Metzgerhund",
    "Rottweil Butcher's Dog"
  ],

  group: "Molossoid & Mastiff-Type Working Dogs",

  origin: {
    country: "Germany",
    region: "Rottweil (Baden-Württemberg)"
  },

  images: [
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rottweiler.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Rottweiler.jpg",
      title: "Rottweiler.jpg",
      description:
        "Adult male Rottweiler standing outdoors with a full natural tail, showing its compact muscular build, glossy black coat with crisp rich tan markings, deep wide chest, and calm, alert posture.",
      creator: "Dr. Manfred Herrmann (Allgemeiner Deutscher Rottweiler-Klub e.V.)",
      uploader: "Caronna",
      capturedOn: null,
      uploadedOn: "2005-06-20",
      width: 1000,
      height: 760,
      licenseId: "cc-by-sa-3.0",
      attribution:
        "Photo by Dr. Manfred Herrmann (Allgemeiner Deutscher Rottweiler-Klub e.V.), Wikimedia Commons, CC BY-SA 3.0. Source: https://commons.wikimedia.org/wiki/File:Rottweiler.jpg. License: https://creativecommons.org/licenses/by-sa/3.0/. Changes, if any, must be indicated; adaptations must comply with the applicable share-alike terms.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    },
    {
      url: "https://commons.wikimedia.org/wiki/Special:FilePath/Rottweiler_portrait.jpg",
      sourcePage:
        "https://commons.wikimedia.org/wiki/File:Rottweiler_portrait.jpg",
      title: "Rottweiler portrait.jpg",
      description:
        "Close outdoor portrait of a Rottweiler in Portugal, emphasizing its wide gently arched skull, dark brown almond-shaped eyes, high-set triangular drop ears, black nose, and clean tan markings on the cheeks and above the eyes.",
      creator: "Pedro Simões",
      uploader: "Flickr upload bot",
      capturedOn: "2006-04-08",
      uploadedOn: "2007-06-08",
      width: 3216,
      height: 2136,
      licenseId: "cc-by-2.0",
      attribution:
        "Photo by Pedro Simões, Wikimedia Commons, CC BY 2.0. Source: https://commons.wikimedia.org/wiki/File:Rottweiler_portrait.jpg. License: https://creativecommons.org/licenses/by/2.0/. Changes, if any, must be indicated.",
      restrictions: null,
      metadataCheckedOn: "2026-12-13"
    }
  ],

  overview: {
    summary:
      "A sturdy, powerfully muscled, and self-assured large German working Molossoid with roots in Roman drover dogs around Rottweil, prized for its sleek black-and-tan double coat, steady trotting stamina, calm protective loyalty, and broad service capability.",

    description:
      "Widely known by the nickname 'Rottie,' the Rottweiler is a compact, robust, medium-to-large working dog built for strength, agility, and endurance without looking heavy or leggy. Slightly longer than tall—with body length extending past height at the withers by no more than 15 percent—it carries a wide, deep chest reaching about half its shoulder height, a straight strong back, and muscular hindquarters that drive a smooth, powerful trot. Its medium-length head features a wide, gently arched skull, a clear stop, and a broad straight muzzle tapering toward the nose in a 1:1.5 muzzle-to-skull ratio, finished with a wide black nose, snug black lips that hide the mouth corners, strong jaws holding a complete 42-tooth scissor bite, dark brown almond eyes, and medium triangular drop ears lying close to the cheeks. Wearing a dense, coarse, flat-lying black double coat accented with crisp rich tan points over the eyes, cheeks, muzzle, throat, chest, legs, and underside of the tail base, the Rottweiler blends affectionate, often playful warmth at home with steady, watchful reserve around strangers—calling for experienced, consistent guidance and ample daily exercise.",

    history:
      "One of Europe's oldest working dog breeds, the Rottweiler descends from sturdy mastiff-type drover dogs that travelled across the Alps with Roman armies to move live cattle supplies and guard military camps. Around the southwestern German market city of Rottweil in modern Baden-Württemberg, those droving dogs blended with local herding dogs. Over generations, cattle traders and butchers selected them strictly for practical skill—guiding stubborn herds to market, hauling heavy meat carts, and safeguarding owners and earnings along the road—giving rise to the traditional name 'Rottweiler Metzgerhund' ('Rottweil butcher's dog'). When railways replaced long cattle drives during the 1800s, numbers dropped sharply until early 1900s German police and military assessments showcased the breed's courage, tracking skill, and trainability, earning official police-dog status in 1910. A joint breed club formed in Germany in 1901, official recognition followed in the United States in 1931, the breed appeared in Britain by 1936, and full international recognition arrived in January 1955. Today, Rottweilers work around the world in police, military, rescue, service, and drafting roles while serving as devoted home guardians for capable owners.",

    originalPurpose:
      "Driving and guarding cattle herds, hauling butcher and supply carts, and protecting owners and goods in and around the German market city of Rottweil.",

    currentRoles: [
      "Police, military, security, and search-and-rescue service dog",
      "All-round dog-sports competitor in IGP/IPO, obedience, rally, tracking, herding, and carting or drafting",
      "Loyal family companion and watchful home guardian for experienced, active households"
    ]
  },

  physical: {
    sizeCategory: "Large",

    height: {
      unit: "cm",
      male: {
        min: 61,
        max: 68
      },
      female: {
        min: 56,
        max: 63
      }
    },

    weight: {
      unit: "kg",
      male: {
        min: 50,
        max: 50
      },
      female: {
        min: 42,
        max: 42
      }
    },

    lifespanYears: {
      min: 9,
      max: 10
    },

    coatType:
      "Weather-protective double coat pairing a medium-length, coarse, dense, flat-lying topcoat with a soft undercoat (especially important on the neck and thighs) that stays hidden beneath the outer hair. Hair is slightly longer along the backs of the legs; long or wavy coats are disqualified.",

    coatLength: "Short",

    coatColors: [
      "Black with sharply defined rich tan (rust or mahogany) markings on the cheeks, muzzle, throat, chest, and legs, plus clear spots over both eyes and under the base of the tail",
      "White patches or any coat lacking classic black-and-tan markings are disqualified"
    ],

    sheddingLevel:
      "Moderate; sheds at a moderate pace across most of the year and drops its undercoat more heavily twice annually in spring and autumn",

    droolingLevel:
      "Low to moderate; snug black lips covering the corners of the mouth and a clean throat without excessive dewlap keep everyday drooling modest compared with looser-lipped mastiffs, though drinking water or excitement can cause light drool",

    distinctiveFeatures: [
      "Compact, sturdy, powerfully muscled medium-to-large trotting Molossoid whose body length exceeds height at the withers by no more than 15 percent",
      "Stands 61 to 68 cm at the withers in males (65 to 66 cm ideal) and 56 to 63 cm in females (60 to 61 cm ideal)",
      "Adult working weight around 50 kg for males and around 42 kg for females",
      "Deep, roomy, wide chest reaching roughly 50 percent of shoulder height, paired with a well-filled forechest, rounded ribs, straight solid back, short deep loin, and full flanks without tuck-up",
      "Medium-length head wide between the ears with gently arched forehead, tight skin that wrinkles lightly only when alert, strong cheek arches, clear stop, and straight broad tapering muzzle in a 1:1.5 muzzle-to-skull ratio (muzzles shorter than 40 percent of head length are faulted)",
      "Broad black nose, tight black lips with dark gums, and powerful jaws holding a complete 42-tooth scissor bite (missing any tooth, overbite, underbite, or wry jaw are disqualifications)",
      "Medium-sized, dark brown, almond-shaped eyes with snug eyelids conveying calm, steady confidence (inward- or outward-turning eyelids, yellow eyes, or mismatched eye colours are disqualified)",
      "Medium-sized, triangular drop ears placed high and wide, lying close against the cheeks so the skull looks even broader",
      "Strong natural tail extending levelly from the backline to around the hocks or slightly beyond, hanging relaxed at rest and curving gently upward in motion or excitement (kinked, curled-ring, sharply crooked, or naturally stumpy tails are disqualified)",
      "Straight, parallel, heavily boned limbs (with a 45-degree shoulder blade slope), tight round arched feet with tough pads and short black nails, and a coarse flat black-and-tan double coat"
    ]
  },

  temperament: {
    traits: [
      "Good-natured, calm at its core, steady-nerved, self-confident, and brave—never fearful, shy, vicious, or gun-shy",
      "Deeply devoted, warm, and often playful within its own household, frequently leaning against its people for close physical contact",
      "Smart, responsive, willing to work, and capable of high-level tasks alongside a fair, confident handler",
      "Naturally vigilant, protective, and discerning—assessing unfamiliar people with composed aloofness while staying ready to defend home and family",
      "Possesses strong working drive, courage, personal resolve, and an occasional stubborn streak that call for early structure and calm, consistent leadership",
      "Strongly people-focused and unhappy when left isolated; does best living inside the home with daily mental and physical engagement",
      "Considerable physical power and guarding instincts require early socialization, clear rules, and attentive supervision around unfamiliar dogs and young children"
    ],

    scores: {
      affection: 4,
      withChildren: 3,
      withDogs: 2,
      withStrangers: 2,
      protectiveness: 5,
      independence: 3,
      trainability: 4,
      barking: 3,
      energy: 4
    }
  },

  care: {
    exercise: {
      level:
        "High; a muscular, athletic working trotter needing steady daily brisk walks, swimming, trotting, and purposeful mental work (often two hours a day for fit adults) to keep lean fitness and calm indoor behaviour",

      minutesPerDay: {
        min: 90,
        max: 120
      },

      activities: [
        "Brisk daily leash walks, steady trotting, and countryside trail hikes",
        "Swimming, which provides low-impact conditioning for heavy muscular adults",
        "Structured working and sporting activities such as obedience, tracking, rally, carting or drafting, herding, and IGP/IPO",
        "Scent games, puzzle work, and supervised training inside a spacious, tall, securely fenced yard"
      ]
    },

    grooming: {
      level: "Low",

      brushing:
        "Low-maintenance coat—brush once a week with a rubber curry or stiff bristle brush to keep the coarse flat double coat glossy and clean, brushing more frequently during spring and autumn undercoat sheds.",

      bathing:
        "Bathe periodically as needed with a gentle canine shampoo, drying the coat thoroughly afterward—especially on the neck and thighs—to discourage damp skin irritation.",

      notes: [
        "Trim thick black nails every week; a rotary nail grinder works well on heavy claws.",
        "Check the high-set triangular drop ears weekly—and after every swim—for wax, trapped moisture, or redness, since outer ear infections are a common veterinary concern.",
        "Brush teeth several times weekly with enzymatic dog toothpaste to keep the 42-tooth scissor bite and gums healthy."
      ]
    },

    training: {
      difficulty:
        "Moderate; bright, willing to cooperate, and capable of demanding working skills, yet strong, protective, and occasionally stubborn—requiring early, lifelong, fair, steady leadership starting in puppyhood",

      tips: [
        "Start puppy socialization and structured obedience classes from eight weeks of age and maintain consistent practice throughout life.",
        "Rely on calm, clear, reward-based guidance without harsh physical punishment; skip roughhousing games that can weaken bite inhibition or invite pushiness.",
        "Give this working mind regular jobs—such as obedience routines, tracking, or carting—so it stays fulfilled.",
        "Safeguard growing large-breed joints by avoiding repetitive high jumping or long runs on hard pavement until skeletal growth finishes around 18 months."
      ],

      socialization:
        "Thorough, positive, ongoing socialization from early puppyhood with varied people, calm dogs, children, and busy places is vital to shape strong guarding instincts into composed, trustworthy confidence."
    },

    livingEnvironment: {
      apartmentSuitable: false,
      houseWithYardSuitable: true,

      climates: [
        "Cool and temperate four-season climates, where its dense black-and-tan double coat handles brisk autumn and winter outings comfortably",
        "Spacious homes with sturdy, securely fenced yards where strong working power and territorial awareness can be managed safely",
        "Hot, humid summer weather calls for shifting hard exercise to cool mornings or evenings with reliable shade, fresh drinking water or swimming, and air-conditioned indoor rest, since the black coat absorbs heat rapidly"
      ],

      aloneTimeTolerance:
        "Low; a true people-focused companion that fares poorly isolated in outdoor runs or left alone all day, thriving best living indoors as part of everyday family life."
    }
  },

  nutrition: {
    dietType:
      "Complete, balanced, high-quality large-breed dog food, starting with a controlled-calcium, moderate-calorie large-breed puppy formula during slow skeletal growth.",

    feedingFrequency: {
      puppy:
        "Three to four measured small meals daily up to about six months of age on a controlled large-breed growth diet to support healthy hip and elbow development.",
      adult:
        "Two measured meals daily to sustain lean muscle and avoid oversized single meals.",
      senior:
        "Two portion-controlled meals daily adjusted for slower metabolism and joint comfort."
    },

    guidelines:
      "Measure every portion carefully and keep the Rottweiler lean—UK primary-care data recorded overweight or obesity in more than 7% of Rottweilers, and extra weight sharply increases stress on hips, elbows, and cruciate ligaments. Split daily adult rations into two meals, provide quiet rest before and after eating, count all training treats within the daily calorie budget, and keep fresh water available at all times.",

    considerations: [
      "Feed growing puppies a balanced large-breed puppy diet with controlled calcium and calories—never add extra unprescribed calcium supplements.",
      "Because large, deep-chested Rottweilers face risk of gastric dilatation-volvulus (GDV / bloat), divide adult food into two smaller meals, avoid strenuous exercise around mealtimes, and know emergency bloat warning signs.",
      "Switch gradually between foods over five to seven days to avoid digestive upset."
    ],

    note:
      "Daily calorie needs vary widely between active working or sporting Rottweilers and quieter household adults. Work with a veterinarian to set exact portions."
  },

  health: {
    overview:
      "The Rottweiler is a relatively shorter-lived large breed with a typical lifespan of 9 to 10 years; a 2017 UK primary-care veterinary study of 5,321 Rottweilers recorded an overall median longevity of 9.0 years (9.5 years in females vs. 8.7 years in males), with cancer (33.0%, notably bone cancer / osteosarcoma, lymphoma, and histiocytic sarcoma) and inability to stand (16.0%) as the leading causes of death, and overweight or obesity (7.06%), outer ear infections (6.14%), and degenerative joint disease (4.69%) among the most frequent clinical diagnoses. Responsible breeding programmes prioritize radiographic hip and elbow dysplasia clearances, veterinary cardiologist heart exams (screening for congenital subvalvular aortic stenosis / SAS and dilated cardiomyopathy), specialist veterinary ophthalmologist eye exams (screening for cataracts and eyelid structural faults), and DNA testing for two severe autosomal-recessive neurological disorders mapped in peer-reviewed studies: Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / NVSD, caused by RAB3GAP1:c.743delC) and Leukoencephalomyelopathy (LEMP, caused by NAPEPLD:c.345_346insC). Cruciate ligament tears, puppy parvovirus protection, and deep-chested bloat precautions complete sound preventive care.",

    commonConditions: [
      "Cancer / neoplasia (especially osteosarcoma, lymphoma, and histiocytic sarcoma) — the leading cause of death in UK primary-care Rottweiler data (33.0% of recorded deaths, plus 7.1% mass-associated disorders); bone cancer (osteosarcoma) often shows up as sudden limb lameness or swelling and warrants prompt veterinary X-rays",
      "Hip dysplasia (HD), elbow dysplasia (ED), degenerative joint disease, and cranial cruciate ligament rupture (CCLR) — musculoskeletal issues formed the largest clinical disorder group (12.01% overall, with degenerative joint disease at 4.69% in UK primary-care data); pre-breeding hip and elbow radiographs are core breeding requirements across Europe and North America",
      "Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / Neuronal Vacuolation & Spinocerebellar Degeneration, RAB3GAP1-related) — an established fatal autosomal-recessive neurodegenerative disease appearing around 3 to 4 months of age with noisy breathing, progressive hind-leg weakness and unsteadiness, and eye defects; mapped in 2016 to RAB3GAP1:c.743delC (with 23 carriers among 128 clinically normal Rottweilers in the discovery study) and preventable through pre-breeding DNA screening",
      "Leukoencephalomyelopathy (LEMP, NAPEPLD-related) — an established autosomal-recessive progressive white-matter demyelinating disorder (typically appearing between 1 and 4 years of age) causing progressive hind-leg weakness and loss of coordination; mapped in 2018 to a Rottweiler frameshift variant in NAPEPLD (c.345_346insC; p.Glu116ArgfsTer186, 3.7% allele frequency in 229 unaffected Rottweilers) and preventable via pre-breeding DNA screening",
      "Congenital Subvalvular Aortic Stenosis (SAS) and Dilated Cardiomyopathy (DCM) — fibrous narrowing just below the aortic valve (a congenital heart defect for which Rottweilers are a well-documented high-risk breed) and adult heart-muscle weakness, screened via pre-breeding veterinary cardiologist exams and echocardiography",
      "Inherited eye conditions and eyelid structural faults (entropion, ectropion, cataracts, and PRA) — ocular issues screened through specialist veterinary ophthalmologist exams (inward- or outward-turning eyelids are explicit disqualifying faults)",
      "Overweight and obesity (7.06%), outer ear infections (otitis externa, 6.14%), moist skin hot spots (pyotraumatic dermatitis, higher in males at 4.05% vs. 1.76% in females), puppy vulnerability to parvovirus, and gastric dilatation-volvulus (GDV / bloat)"
    ],

    preventiveCare: [
      "Ask breeders for verified pre-breeding health clearances on both parents: radiographic hip and elbow evaluations (at 24 months or older in North America; required HD/ED certification in Germany and Britain), a heart exam by a board-certified veterinary cardiologist (echocardiogram strongly preferred), a board-certified veterinary ophthalmologist eye exam, and DNA tests for Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1) and Leukoencephalomyelopathy (LEMP / NAPEPLD).",
      "Follow a strict veterinarian-guided puppy vaccination plan—young Rottweilers are especially vulnerable to severe canine parvovirus—and discuss optimal spay/neuter timing with your veterinarian in light of research on hormones and longevity.",
      "Keep puppies and adults lean on measured portions to lower hip, elbow, cruciate-ligament, and arthritis stress, and split adult meals into two portions with calm post-meal rest as a bloat (GDV) precaution.",
      "Check drop ears weekly, dry the double coat thoroughly after swimming or rain to deter hot spots, brush teeth regularly, and seek prompt veterinary care for sudden limb lameness, swelling, exercise intolerance, or noisy breathing."
    ],

    recommendedScreenings: [
      "Pre-breeding radiographic hip dysplasia (HD) evaluation",
      "Pre-breeding radiographic elbow dysplasia (ED) evaluation",
      "Heart exam by a board-certified veterinary cardiologist (echocardiogram strongly recommended to check for subvalvular aortic stenosis)",
      "Pre-breeding eye exam by a board-certified veterinary ophthalmologist",
      "DNA test for Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1:c.743delC) and DNA test for Leukoencephalomyelopathy (LEMP / NAPEPLD:c.345_346insC)"
    ],

    dentalCare:
      "Brush teeth weekly or several times a week with enzymatic dog toothpaste and schedule regular veterinary dental exams to keep the 42-tooth scissor bite and dark gums healthy.",

    earCare:
      "Check the high-set triangular drop ears every week—and after every swim—for wax, trapped moisture, odour, or redness, cleaning gently with a veterinarian-approved ear cleanser when needed.",

    skinCare:
      "Brush the dense double coat weekly (more often during spring and autumn sheds), dry the coat well after swimming or wet weather, and watch for moist hot spots (pyotraumatic dermatitis), especially in males."
  },

  suitability: {
    firstTimeOwners: false,
    familiesWithChildren: true,
    seniorOwners: false,
    activeOwners: true,
    apartmentLiving: false,

    idealFor: [
      "Experienced, confident, responsible owners ready to commit to early socialization, lifelong structured training, and steady physical handling",
      "Active households in spacious homes with sturdy, securely fenced yards who can provide 90 to 120 minutes daily of brisk walks, swimming, and obedience or sport work",
      "Working-dog and dog-sport handlers pursuing IGP/IPO, obedience, tracking, rally, herding, or carting and drafting",
      "Dog-savvy families with older, respectful children wanting a deeply affectionate, steady, fiercely loyal home guardian"
    ],

    notIdealFor: [
      "First-time dog owners, passive handlers, or people unable to invest consistently in puppy classes, socialization, and lifelong obedience",
      "Apartments, tight living quarters, or households facing local housing or insurance breed restrictions",
      "Owners wanting a hands-off outdoor yard guard dog left isolated from family life",
      "Low-activity households or homes expecting automatic, unsupervised friendliness toward unfamiliar dogs and unannounced visitors"
    ]
  },

  funFacts: [
    "The Rottweiler's traditional German name, 'Rottweiler Metzgerhund' ('Rottweil butcher's dog'), recalls centuries when cattle dealers around Rottweil relied on these rugged dogs to drive herds, haul meat carts, and guard cash pouches tied around their necks on market day.",
    "Its ancestry reaches back nearly two thousand years to sturdy Roman drover dogs that marched over the Alps with Roman legions to herd live cattle behind the troops.",
    "In 1910, after field assessments highlighted its calm steadiness, courage, and tracking ability, the Rottweiler became one of Germany's earliest officially recognized police dogs.",
    "Despite a commanding 42 to 50 kg guardian presence that keeps outsiders cautious, Rottweilers are famously goofy and affectionate with their own families—often leaning heavily against their owners' legs or trying to climb into laps.",
    "In 2016 and 2018, veterinary geneticists identified the exact recessive mutations behind two devastating hereditary neurological diseases in Rottweilers—JLPP (RAB3GAP1) and LEMP (NAPEPLD)—giving breeders DNA tests to prevent affected litters."
  ],

  faq: [
    {
      question: "What is a Rottweiler?",
      answer:
        "The Rottweiler ('Rottie') is a sturdy, powerfully muscled large German working Molossoid descended from Roman drover dogs around Rottweil. It is recognized worldwide for its glossy black-and-tan double coat, calm protective devotion, and versatility in police, rescue, carting, and family guardian roles."
    },
    {
      question: "How tall and heavy is a Rottweiler?",
      answer:
        "Adult males stand 61 to 68 cm at the withers (ideally 65 to 66 cm) and weigh around 50 kg, while adult females stand 56 to 63 cm (ideally 60 to 61 cm) and weigh around 42 kg."
    },
    {
      question: "How long does a Rottweiler live?",
      answer:
        "Rottweilers typically live 9 to 10 years, with a large 2017 UK veterinary study recording an overall median lifespan of 9.0 years (slightly longer in females at 9.5 years than in males at 8.7 years)."
    },
    {
      question: "Can a Rottweiler live in an apartment or with first-time owners?",
      answer:
        "Usually not. Its powerful 42 to 50 kg build, high daily exercise needs (90 to 120 minutes), protective instincts, and need for confident lifelong training suit experienced owners in a spacious home with a securely fenced yard much better than apartments or beginners."
    },
    {
      question: "Are Rottweilers good family dogs and naturally aggressive?",
      answer:
        "A well-bred, thoroughly socialized, and properly trained Rottweiler is calm, steady-nerved, affectionate, and playful with its family (best with older, respectful children) while staying politely aloof and watchful around strangers. Because of its guarding drive and power, poor socialization, isolation, or harsh handling can lead to serious behaviour problems."
    },
    {
      question: "Do Rottweilers shed, and how much grooming do they need?",
      answer:
        "They shed moderately for most of the year and more heavily twice a year in spring and autumn. Coat care is simple: weekly brushing, occasional baths, weekly nail trims (grinders work well on thick black claws), regular toothbrushing, and weekly ear checks."
    },
    {
      question: "Are Rottweilers easy to train?",
      answer:
        "Yes, with a capable, steady handler—they are smart, willing, and eager to work in obedience, tracking, carting, and protection sports. Training should begin at eight weeks with puppy socialization and stay calm, fair, and positive without harshness or roughhousing."
    },
    {
      question: "What are the main health concerns for a Rottweiler?",
      answer:
        "Key documented health priorities include cancer (especially osteosarcoma, lymphoma, and histiocytic sarcoma), hip and elbow dysplasia, cruciate ligament tears, congenital subvalvular aortic stenosis (SAS), eye conditions (including entropion and ectropion), obesity, ear infections, bloat (GDV), and two DNA-testable recessive neurological disorders: Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / RAB3GAP1) and Leukoencephalomyelopathy (LEMP / NAPEPLD)."
    }
  ],

  references: [
    "natureserve-canis-lupus-familiaris",
    "the-dog-api",
    "fci-rottweiler-official-standard",
    "fci-rottweiler-nomenclature",
    "adrk-rottweiler-zuchtordnung-2026",
    "rkc-rottweiler-breed-standard",
    "rkc-rottweiler-breed-profile",
    "akc-rottweiler-breed-profile",
    "arc-rottweiler-mandatory-practices",
    "skk-rottweiler-profile",
    "pmc-oneill-2017-uk-rottweiler-epidemiology",
    "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
    "pmc-minor-2018-leonberger-napepld-lemp",
    "pmc-canine-sas-genetics-2021",
    "wikimedia-rottweiler-adrk-herrmann",
    "wikimedia-rottweiler-portrait-pedro-simoes"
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
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "BRIEF HISTORICAL SUMMARY: Known historically as the 'Rottweil butcher's dog' ('Rottweiler Metzgerhund')."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Historik: Traditional German name 'Rottweiler Metzgerhund'."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Uses common nickname 'Rottie'."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.alt_names: Rottweil Metzgerhund, Rottie"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified across FCI Standard No. 147, SKK, AKC, and The Dog API."
    },

    group: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "FCI-CLASSIFICATION: Group 2 Pinscher and Schnauzer type, Molossian type, Swiss Mountain- and Cattle Dogs. Section 2.1 Molossian type, Mastiff type. With working trial."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "AKC Working Group"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Royal Kennel Club Working Group"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.breed_group: Working"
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
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "ORIGIN: Germany; BRIEF HISTORICAL SUMMARY: Region and old free city of Rottweil."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Background: Town in southwest Germany called Rottweil."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.origin: Rottweil, Germany"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Country (Germany) and regional origin (Rottweil, Baden-Württemberg) verified directly from FCI Standard No. 147, VetCompass literature, and The Dog API."
    },

    overview: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "UTILIZATION (Companion, service and working dog), BRIEF HISTORICAL SUMMARY (Roman legion drover dogs crossing Alps, Rottweil butcher's dog driving cattle and pulling carts, 1910 official police dog recognition), GENERAL APPEARANCE, IMPORTANT PROPORTIONS (body length <= height + 15%)"
        },
        {
          id: "fci-rottweiler-nomenclature",
          role: "verified",
          locator: "Date of acceptance on a definitive basis by the FCI: 1955-01-01"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "1901 combined Rottweiler and Leonberger club, 1931 AKC recognition, gentle family protector / aloof with outsiders"
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "1936 UK exhibition at Crufts; police and armed-forces service"
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.description and breed.history (Roman drover ancestry, Rottweil butcher's dog, early 20th-century revival for police/protection work)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Written in original prose from FCI Standard No. 147 (2018), FCI Nomenclature No. 147, AKC, veterinary literature, and The Dog API."
    },

    physical: {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "IMPORTANT PROPORTIONS (body length <= height + 15%; chest depth ~50% height; muzzle:skull 1:1.5), HEAD (broad skull, tight head skin wrinkling slightly when alert, black nose, tight black lips hiding mouth corners, dark gums, complete 42-tooth scissor bite), EYES (almond dark brown, close lids), EARS (medium triangular high/wide pendant), NECK (clean, no excessive dewlap), TAIL (natural level to hocks, upward slight curve in excitement; kink/ring/deviated/bobtail disqualified), LIMBS (45° shoulder blade slope, round tight front feet, short black nails), COAT (medium coarse dense flat top coat + hidden undercoat; long/wavy disqualified), COLOUR (black with clearly defined rich tan markings; white markings disqualified), DISQUALIFYING FAULTS (missing any tooth, entropion/ectropion, yellow/mismatched eyes)"
        },
        {
          id: "rkc-rottweiler-breed-standard",
          role: "verified",
          locator: "Corroborates 50% brisket depth, undercoat essential on neck and thighs, slightly longer hair on foreleg backs and breeches, and dark brown almond eyes"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "All proportions, head ratios, 42-tooth scissor bite, natural tail carriage, coarse double coat, black-and-tan markings, and disqualifications follow FCI Standard No. 147 (2018) and RKC Standard (2025)."
    },

    "physical.height": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Height at withers: For males is 61 - 68 cm (65 - 66 cm is large - correct height). For bitches is 56 - 63 cm (60 - 61 cm is large - correct height)."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Hanhundar har en mankhöjd på mellan 61–68 cm och tikars mankhöjd är 56–63 cm."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "AKC separately publishes 24-27 inches (male) and 22-25 inches (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.height.metric: 61–69 cm (male), 56–64 cm (female)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in centimetres (males 61 to 68 cm, ideal 65–66 cm; females 56 to 63 cm, ideal 60–61 cm) from country-of-origin FCI Standard No. 147 and SKK; The Dog API gives 61–69 cm males / 56–64 cm females."
    },

    "physical.weight": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "SIZE AND WEIGHT: Males Weight: 50 kg. Bitches Weight: Approximately 42 kg."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "UK primary-care adult median weight: 48.5 kg (IQR 43.0-54.0) for males and 41.5 kg (IQR 37.0-46.4) for females."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "AKC separately publishes 95-135 pounds (male) and 80-100 pounds (female)."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "breed.weight.metric: 43–61 kg (male), 36–45 kg (female)"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Preserved verbatim in kilograms (males 50 kg; females approximately 42 kg) from country-of-origin FCI Standard No. 147, closely aligning with UK primary-care medians (48.5 kg males, 41.5 kg females); The Dog API lists wider ranges (43–61 kg males, 36–45 kg females)."
    },

    "physical.lifespanYears": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Life Expectancy: 9-10 years."
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5698930): Overall median longevity 9.0 years (IQR 7.2-10.5); females 9.5 years vs. males 8.7 years (P=0.002)."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.life_span: 9-10 years"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified from AKC breed profile and The Dog API (9–10 years) and corroborated by large UK veterinary primary-care mortality data (9.0-year median)."
    },

    "physical.coatColors": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "COLOUR: Black with clearly defined markings of a rich tan on cheeks, muzzle, throat, chest and legs, as well as over both eyes and under the base of the tail; white markings disqualified."
        },
        {
          id: "the-dog-api",
          role: "conflicting",
          locator: "GET /breeds/{id}/colours returned a generic 18-colour species list including disallowed colours (blue, brindle, cream, merle, pied, white, etc.)."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Official FCI coat-colour rules take precedence over The Dog API's generic species-wide colour list."
    },

    "physical.sheddingLevel": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Grooming: Sheds only very moderately for most of the year, shedding more profusely twice a year in spring and fall."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Sheds Yes; Coat length Short; Grooming Once a week."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "physical.droolingLevel": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Lips: Black, close fitting, corner of the mouth not visible; NECK: clean, free from throatiness, without excessive dewlap."
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Close-fitting lips and absence of excessive dewlap keep everyday drooling modest."
    },

    "temperament.traits": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "BEHAVIOUR / TEMPERAMENT: Good-natured, placid in basic disposition, very devoted, obedient, biddable, eager to work, self-assured, steady, fearless, alert and even-tempered; anxious/shy/cowardly/vicious/excessively suspicious disqualified."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Loyal, loving, confident guardian; gentle playful and silly with family, self-assured aloofness toward outsiders; people dogs that do poorly isolated."
        },
        {
          id: "skk-rottweiler-profile",
          role: "verified",
          locator: "Egenskaper och mentalitet: Friendly basic nature, courageous, stable, strong drive/integrity/some dominance requiring early boundaries and activation."
        },
        {
          id: "the-dog-api",
          role: "verified",
          locator: "breed.temperament: confident, loyal, courageous, calm, protective, affectionate"
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "temperament.scores": {
      reliability: "estimate",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Loyal/loving with family, aloof with strangers, vigilant guardian, intelligent/trainable yet occasionally stubborn"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Strong drive, integrity, dominance requiring early boundaries and socialization"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial 1–5 estimates reflecting documented protective vigilance, family loyalty, stranger aloofness, strong working drive, and need for supervised dog interactions."
    },

    care: {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Weekly brushing, regular baths, weekly toothbrushing and nail trims (grinder effective), swimming/walking/trotting/carting/herding/tracking, early training without roughhousing, indoor family living"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Start training and handling from 8 weeks and attend puppy and basic obedience classes"
        }
      ],
      verifiedOn: null,
      note:
        "General large working-guardian care combining vigorous daily exercise and lifelong positive training with simple weekly grooming."
    },

    "care.exercise.level": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Breed characteristics: Exercise: More than 2 hours per day."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Muscular athletic breed needing daily exercise; loves swimming, walking, trotting, carting, herding, tracking, and obedience."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.exercise.minutesPerDay": {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "More than 2 hours per day benchmark for fit adult Rottweilers"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial daily activity range (90 to 120 minutes) for mature healthy adults; growing puppies require lower-impact exercise."
    },

    "care.livingEnvironment.apartmentSuitable": {
      reliability: "reliable_source",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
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
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Size of home: Large house."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.climates": {
      reliability: "official_standard",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "German alpine/continental origin and dense black flat double coat with soft undercoat."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    "care.livingEnvironment.aloneTimeTolerance": {
      reliability: "reliable_source",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Training: Rottweilers are 'people dogs' who do not do well isolated from humans and life experiences; living in the owner's home is key."
        }
      ],
      verifiedOn: "2026-12-13",
      note: null
    },

    nutrition: {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Overweight/obesity recorded as the second most common specific disorder in UK primary-care Rottweilers (7.06%)."
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Nutrition: Prone to getting overweight; watch calorie consumption, weight level, and training treats carefully."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Strict weight management is directly grounded in UK veterinary primary-care obesity prevalence and AKC nutrition guidance."
    },

    "nutrition.feedingFrequency": {
      reliability: "general_guidance",
      sources: [],
      verifiedOn: null,
      note: "Standard large deep-chested breed life-stage feeding schedule dividing adult rations into two smaller meals."
    },

    "health.overview": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Canine Genet Epidemiol 2017 (PMC5698930): 5,321 UK Rottweilers; median longevity 9.0 yr (9.5 yr females, 8.7 yr males); top deaths neoplasia (33.0%), inability to stand (16.0%), mass-associated disorder (7.1%); top diagnoses aggression (7.46%), overweight/obesity (7.06%), otitis externa (6.14%), degenerative joint disease (4.69%); male pyotraumatic dermatitis 4.05% vs. 1.76% female; mentions CCLR, osteosarcoma, lymphoma, histiocytic sarcoma, parvovirus, and DCM."
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "J Vet Intern Med 2016 (PMC4913561): Maps homozygous RAB3GAP1:c.743delC mutation in 8/8 Rottweilers with JLPP/NVSD (onset 3-4 months; 23 carriers among 128 normal Rottweilers)."
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "Sci Rep 2018 (PMC5895582): Identifies Rottweiler autosomal-recessive NAPEPLD frameshift variant (c.345_346insC; p.Glu116ArgfsTer186, 3.7% allele frequency in 229 unaffected Rottweilers) causing leukoencephalomyelopathy (LEMP)."
        },
        {
          id: "pmc-canine-sas-genetics-2021",
          role: "verified",
          locator: "PMC8103588 (2021): Reviews canine subvalvular aortic stenosis (SAS) predisposition in Rottweilers."
        },
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "verified",
          locator: "ARC/OFA CHIC mandatory breeding clearances: Hips (>=24 mo), Elbows (>=24 mo), Cardiac Normal (>=24 mo, cardiologist echocardiogram strongly recommended), Ophthalmologist Eyes, and JLPP DNA."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "RKC Good Practice (JLPP DNA, Elbows, Hips) and Best Practice (LEMP-2 DNA, Eye Scheme); Breed Watch Category 2."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Synthesizes UK primary-care epidemiology, German ADRK, UK RKC, US ARC/OFA CHIC screening protocols, and peer-reviewed molecular genetics papers without naming clubs or registries in user-facing text."
    },

    "health.commonConditions": {
      reliability: "reliable_source",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "Neoplasia (33.0% of deaths; osteosarcoma, lymphoma, histiocytic sarcoma), musculoskeletal disorders (12.01%; DJD 4.69%, CCLR), overweight/obesity (7.06%), otitis externa (6.14%), pyotraumatic dermatitis (4.05% males vs. 1.76% females), parvovirus, and DCM"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "RAB3GAP1:c.743delC Juvenile Laryngeal Paralysis & Polyneuropathy (JLPP / NVSD)"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "NAPEPLD:c.345_346insC Leukoencephalomyelopathy (LEMP)"
        },
        {
          id: "pmc-canine-sas-genetics-2021",
          role: "verified",
          locator: "Congenital Subvalvular Aortic Stenosis (SAS) predisposition"
        },
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Entropion and ectropion disqualifying structural faults"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Explicitly stratifies primary-care mortality and prevalence statistics, molecularly mapped recessive disorders (RAB3GAP1 JLPP, NAPEPLD LEMP), congenital cardiac disease (SAS), orthopaedic/ocular screenings, and deep-chested GDV precautions."
    },

    "health.preventiveCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "cited",
          locator: "Pre-breeding hip, elbow, cardiologist cardiac/echocardiogram, ophthalmologist eye, and JLPP clearances"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "JLPP, LEMP-2, hips, elbows, and eye screenings"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Careful vaccination regimen and veterinary oncology discussion regarding spay/neuter timing and longevity"
        }
      ],
      verifiedOn: null,
      note: "General preventive veterinary care protocol tailored to Rottweilers."
    },

    "health.recommendedScreenings": {
      reliability: "reliable_source",
      sources: [
        {
          id: "arc-rottweiler-mandatory-practices",
          role: "verified",
          locator: "CHIC/ARC mandatory tests: Hips (>=24 mo), Elbows (>=24 mo), Cardiac Normal (>=24 mo; cardiologist echocardiogram strongly recommended), Ophthalmologist Eyes, and JLPP DNA."
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Good Practice (JLPP DNA, Elbows, Hips) and Best Practice (LEMP-2 DNA, Eye Scheme)."
        },
        {
          id: "adrk-rottweiler-zuchtordnung-2026",
          role: "verified",
          locator: "Mandatory German ADRK HD and ED radiographs (ED required simultaneously with HD since 1996) plus BH and ZTP breeding suitability evaluations."
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "Summarizes ADRK, Royal Kennel Club, and ARC/OFA CHIC pre-breeding screening panels without naming registries or clubs in user-facing prose."
    },

    "health.dentalCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "Teeth should be brushed weekly."
        },
        {
          id: "fci-rottweiler-official-standard",
          role: "cited",
          locator: "Strong complete 42-tooth scissor bite with dark gums."
        }
      ],
      verifiedOn: null,
      note: "Standard home and veterinary dental hygiene guidelines."
    },

    "health.earCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "Otitis externa recorded in 6.14% of UK primary-care Rottweilers."
        }
      ],
      verifiedOn: null,
      note: "Routine drop-ear inspection and drying protocol."
    },

    "health.skinCare": {
      reliability: "general_guidance",
      sources: [
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "cited",
          locator: "Dermatological disorders recorded in 10.96% of UK Rottweilers, with pyotraumatic dermatitis higher in males (4.05% vs. 1.76% females)."
        }
      ],
      verifiedOn: null,
      note: "General skin, coat-drying, and hot-spot prevention guidelines."
    },

    suitability: {
      reliability: "estimate",
      sources: [
        {
          id: "rkc-rottweiler-breed-profile",
          role: "cited",
          locator: "Large house, more than 2 hours daily exercise, needs responsible intelligent owners"
        },
        {
          id: "skk-rottweiler-profile",
          role: "cited",
          locator: "Powerful working dog needing early boundaries from 8 weeks, puppy and obedience classes, and regular mental stimulation"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "cited",
          locator: "People dog unsuited to isolation; loving with family, aloof with outsiders"
        }
      ],
      verifiedOn: null,
      note:
        "Editorial suitability evaluations balancing steadfast family loyalty and simple coat care against commanding physical power, guarding instincts, high exercise needs, and necessity of experienced lifelong training."
    },

    funFacts: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Roman legion drover-dog ancestry, 'Rottweil butcher's dog' ('Rottweiler Metzgerhund') cattle-driving and carting heritage, and 1910 police-dog recognition"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Playful family silliness and lap-cuddling affection contrasting with imposing guardian presence"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "2016 mapping of RAB3GAP1:c.743delC JLPP mutation"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "2018 mapping of NAPEPLD:c.345_346insC LEMP mutation"
        }
      ],
      verifiedOn: "2026-12-13",
      note: "Verified historical, behavioural, and veterinary-genetics facts."
    },

    faq: {
      reliability: "reliable_source",
      sources: [
        {
          id: "fci-rottweiler-official-standard",
          role: "verified",
          locator: "Origin (Germany / Rottweil), height (61-68 cm males / 56-63 cm females), weight (50 kg males / ~42 kg females), black-and-tan double coat, steady fearless temperament"
        },
        {
          id: "akc-rottweiler-breed-profile",
          role: "verified",
          locator: "Lifespan (9-10 years), shedding/grooming (weekly brushing and nail grinding), training without roughhousing"
        },
        {
          id: "rkc-rottweiler-breed-profile",
          role: "verified",
          locator: "Large house, >2 hours daily exercise, JLPP/LEMP-2/HD/ED/Eye screenings"
        },
        {
          id: "pmc-oneill-2017-uk-rottweiler-epidemiology",
          role: "verified",
          locator: "9.0-year UK median longevity (9.5 yr female / 8.7 yr male), neoplasia, DJD, obesity, otitis externa"
        },
        {
          id: "pmc-mhlanga-2016-rottweiler-rab3gap1-jlpp",
          role: "verified",
          locator: "RAB3GAP1 JLPP DNA screening"
        },
        {
          id: "pmc-minor-2018-leonberger-napepld-lemp",
          role: "verified",
          locator: "NAPEPLD LEMP DNA screening"
        }
      ],
      verifiedOn: "2026-12-13",
      note:
        "FAQ answers synthesize FCI Standard No. 147, ADRK, RKC, AKC, ARC, SKK, and peer-reviewed veterinary studies without naming clubs or registries in user-facing prose."
    }
  },

  updatedOn: "2026-12-13"
};
