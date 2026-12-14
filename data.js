// ═══════════════════════════════════════════════════════════════════════════════
//  BIOVERSE — INDIA'S LIVING ATLAS DATABASE
//  Complete Species, State Distribution Ratios, Regions & Ecological Metadata
// ═══════════════════════════════════════════════════════════════════════════════

const speciesData = [
  // ─── 1. BENGAL TIGER (Forest) ───
  {
    id: 1,
    name: "Bengal Tiger",
    sci: "Panthera tigris tigris",
    category: "Animal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Forest",
    region: "Central & Eastern India",
    regionKey: "central",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/bengal_tiger/",
    officialPortalName: "WWF India — Project Tiger ↗",
    image: null,
    gallery: [],
    population: "3,682 (2022 estimate; range 3,167–3,925)",
    populationSource: "NTCA / Wildlife Institute of India, All India Tiger Estimation 2022",
    populationYear: 2022,
    diet: "Carnivore (Chital, Sambar, Gaur, Wild Boar)",
    lifespan: "10–15 years (wild)",
    threats: ["Habitat fragmentation", "Poaching & illegal trade", "Human-wildlife conflict"],
    desc: "The Bengal tiger is the national animal of India and a keystone apex predator. India currently harbors over 75% of the world's wild tiger population across 54 dedicated Tiger Reserves.",
    facts: [
      "No two Bengal tigers have the same stripe pattern — each is as unique as human fingerprints.",
      "Tigers love water and are strong swimmers capable of crossing rivers up to 7 km wide.",
      "A tiger's roar can be heard from as far as 3 kilometers away."
    ],
    stateDistribution: [
      { state: "Madhya Pradesh", ratio: 21.3, count: "785 (2022 estimate)", color: "#10b981" },
      { state: "Karnataka", ratio: 15.3, count: "563 (2022 estimate)", color: "#34d399" },
      { state: "Uttarakhand", ratio: 15.2, count: "560 (2022 estimate)", color: "#6ee7b7" },
      { state: "Maharashtra", ratio: 12.1, count: "444 (2022 estimate)", color: "#a7f3d0" },
      { state: "Tamil Nadu", ratio: 8.3, count: "306 (2022 estimate)", color: "#d1fae5" },
      { state: "Assam", ratio: 6.2, count: "229 (2022 estimate)", color: "#a7f3d0" },
      { state: "Kerala", ratio: 5.8, count: "213 (2022 estimate)", color: "#6ee7b7" },
      { state: "Uttar Pradesh", ratio: 5.6, count: "205 (2022 estimate)", color: "#34d399" },
      { state: "Other tiger states", ratio: 10.2, count: "377 (2022 estimate)", color: "#d1fae5" }
    ],
    distributionSource: "State estimates from All India Tiger Estimation 2022; percentages are shares of the national estimate.",
    mapPins: [
      { name: "Kanha & Bandhavgarh", state: "Madhya Pradesh", cx: 310, cy: 340, density: "High" },
      { name: "Nagarhole & Bandipur", state: "Karnataka", cx: 200, cy: 560, density: "High" },
      { name: "Jim Corbett", state: "Uttarakhand", cx: 255, cy: 170, density: "High" },
      { name: "Sundarbans Mangroves", state: "West Bengal", cx: 440, cy: 360, density: "Medium" },
      { name: "Tadoba Reserve", state: "Maharashtra", cx: 290, cy: 410, density: "Medium" }
    ]
  },

  // ─── 2. NILGIRI TAHR (Mountain) ───
  {
    id: 2,
    name: "Nilgiri Tahr",
    sci: "Nilgiritragus hylocrius",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Mountain",
    region: "Western Ghats",
    regionKey: "western_ghats",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/nilgiri_tahr/",
    officialPortalName: "WWF India — Nilgiri Tahr Project ↗",
    image: null,
    gallery: [],
    population: "~3,122 in wild",
    diet: "Herbivore (Grasses & Forbs)",
    lifespan: "12–14 years",
    threats: ["Habitat loss due to monoculture plantations", "Invasive wattle & pine species", "Poaching"],
    desc: "The Nilgiri Tahr is an endangered ungulate endemic to the high-altitude shola grasslands and rocky crags of the Western Ghats. Known for exceptional agility on steep cliffs.",
    facts: [
      "It is the only mountain ungulate in southern India.",
      "Over 60% of the entire population resides in Eravikulam National Park in Munnar, Kerala."
    ],
    stateDistribution: [
      { state: "Kerala (Eravikulam & Periyar)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Tamil Nadu (Anamalai & Nilgiris)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" }
    ],
    mapPins: [
      { name: "Eravikulam National Park", state: "Kerala", cx: 220, cy: 620, density: "Very High" },
      { name: "Anamalai Tiger Reserve", state: "Tamil Nadu", cx: 230, cy: 635, density: "High" },
      { name: "Mukurthi Peak", state: "Tamil Nadu", cx: 215, cy: 590, density: "Medium" }
    ]
  },

  // ─── 3. LION-TAILED MACAQUE (Forest) ───
  {
    id: 3,
    name: "Lion-tailed Macaque",
    sci: "Macaca silenus",
    category: "Animal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Forest",
    region: "Western Ghats",
    regionKey: "western_ghats",
    officialUrl: "https://www.iucnredlist.org/species/12559/17951402",
    officialPortalName: "IUCN Red List — Lion-tailed Macaque ↗",
    image: null,
    gallery: [],
    population: "~4,000 in wild",
    diet: "Omnivore (Fruits, seeds, insects)",
    lifespan: "20–30 years",
    threats: ["Canopy fragmentation", "Roadkill collisions", "Hydroelectric dam projects"],
    desc: "An arboreal primate endemic to the evergreen rainforests of the Western Ghats. Characterized by its magnificent silver-white mane surrounding the face and a lion-like tufted tail tip.",
    facts: [
      "They spend over 99% of their lifetime in the upper rainforest canopy and rarely touch the ground.",
      "Their loud 'whoo-whoo' territorial calls can carry over 1 kilometer through dense rainforest."
    ],
    stateDistribution: [
      { state: "Karnataka (Sharavathi & Kudremukh)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Kerala (Silent Valley & Shendurney)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Tamil Nadu (Kalakkad Mundanthurai)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Silent Valley National Park", state: "Kerala", cx: 215, cy: 610, density: "High" },
      { name: "Kudremukh Forest Range", state: "Karnataka", cx: 195, cy: 540, density: "High" },
      { name: "Kalakkad Mundanthurai", state: "Tamil Nadu", cx: 225, cy: 660, density: "Medium" }
    ]
  },

  // ─── 4. MALABAR GIANT SQUIRREL (Forest) ───
  {
    id: 4,
    name: "Malabar Giant Squirrel",
    sci: "Ratufa indica",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Forest",
    region: "Western & Eastern Ghats",
    regionKey: "western_ghats",
    officialUrl: "https://www.iucnredlist.org/species/19365/22261504",
    officialPortalName: "IUCN Red List — Malabar Giant Squirrel ↗",
    image: null,
    gallery: [],
    population: "Stable but localized",
    diet: "Herbivore (Seeds, fruits, bark)",
    lifespan: "15–20 years",
    threats: ["Tree lopping", "Loss of continuous tree canopies", "Forest fires"],
    desc: "Known for its multi-colored coat consisting of deep maroon, burnt orange, and cream patches. It is one of the largest tree squirrels in the world, capable of making leaps of up to 6 meters between branches.",
    facts: [
      "Can measure over 1 meter long including its luxurious bushy tail.",
      "Builds multiple globe-shaped twig nests (dreys) in tall trees for resting and raising pups."
    ],
    stateDistribution: [
      { state: "Maharashtra (Bhimashankar)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Karnataka (Western Ghats)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Kerala & Tamil Nadu", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Odisha & Eastern Ghats", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Bhimashankar Sanctuary", state: "Maharashtra", cx: 180, cy: 440, density: "Very High" },
      { name: "Bandipur & Wayanad", state: "Karnataka/Kerala", cx: 210, cy: 570, density: "High" }
    ]
  },

  // ─── 5. INDIAN ELEPHANT (Forest) ───
  {
    id: 5,
    name: "Indian Elephant",
    sci: "Elephas maximus indicus",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Forest",
    region: "Southern & North-East India",
    regionKey: "deccan",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/asian_elephant/",
    officialPortalName: "WWF India — Project Elephant ↗",
    image: null,
    gallery: [],
    population: "29,964 (2017 estimate)",
    populationSource: "Government of India, national elephant assessment",
    populationYear: 2017,
    diet: "Herbivore (Consumes up to 150kg forage/day)",
    lifespan: "60–70 years",
    threats: ["Linear infrastructure (Railway tracks)", "Electric fencing", "Crop raiding conflict"],
    desc: "Regarded as flagship forest engineers. Indian elephants create paths in dense foliage, disperse keystone tree seeds, and dig water holes during droughts that sustain hundreds of other species.",
    facts: [
      "A herd is led by the oldest and wisest matriarch female.",
      "Elephants communicate across long distances through infrasound seismic rumbles inaudible to humans."
    ],
    stateDistribution: [
      { state: "Karnataka", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Assam", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Kerala", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Tamil Nadu", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" },
      { state: "Odisha, Bengal, Others", ratio: null, count: "Occurrence reported; no comparable state census", color: "#d1fae5" }
    ],
    mapPins: [
      { name: "Kaziranga & Manas", state: "Assam", cx: 540, cy: 280, density: "Very High" },
      { name: "Nilgiri Biosphere", state: "Karnataka/TN/Kerala", cx: 215, cy: 580, density: "Highest in Asia" }
    ]
  },

  // ─── 6. PURPLE SUNBIRD (Grassland) ───
  {
    id: 6,
    name: "Purple Sunbird",
    sci: "Cinnyris asiaticus",
    category: "Bird",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Grassland",
    region: "Pan India",
    regionKey: "grasslands",
    officialUrl: "https://ebird.org/species/pursun4",
    officialPortalName: "eBird / IUCN — Purple Sunbird Atlas ↗",
    image: null,
    gallery: [],
    population: "Widespread & abundant",
    diet: "Nectarivore & Insectivore",
    lifespan: "4–6 years",
    threats: ["Pesticide overuse reducing flower bloom health"],
    desc: "A tiny, active nectar-feeding bird found across open scrub, grasslands, and gardens. Breeding males sport iridescent metallic purple-black plumage with blue sheens.",
    facts: [
      "They can hover briefly in front of flowers just like hummingbirds while sipping nectar.",
      "Crucial pollinator for several native flowering trees including Flame of the Forest."
    ],
    stateDistribution: [
      { state: "Peninsular India (Deccan)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Gangetic Plains & North", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Arid & Western Zones", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Deccan Scrublands", state: "Karnataka/AP", cx: 270, cy: 490, density: "High" },
      { name: "Indo-Gangetic Basin", state: "UP/Bihar", cx: 340, cy: 260, density: "High" }
    ]
  },

  // ─── 7. INDIAN PEAFOWL (Forest) ───
  {
    id: 7,
    name: "Indian Peafowl",
    sci: "Pavo cristatus",
    category: "Bird",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Forest",
    region: "Pan India",
    regionKey: "forests",
    officialUrl: "https://www.iucnredlist.org/species/22679430/155511217",
    officialPortalName: "IUCN Red List — Indian Peafowl ↗",
    image: null,
    gallery: [],
    population: "100,000+",
    diet: "Omnivore (Grains, berries, snakes, insects)",
    lifespan: "15–20 years",
    threats: ["Agricultural pesticide contamination", "Poaching for feathers"],
    desc: "The National Bird of India celebrated for iridescent cobalt blue necks and elaborate eye-spotted tail covert feathers displayed during monsoon courtship dances.",
    facts: [
      "Known to fearlessly hunt and consume venomous juvenile cobras and vipers.",
      "Protected under Schedule I of the Indian Wildlife Protection Act."
    ],
    stateDistribution: [
      { state: "Rajasthan & Gujarat", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Madhya Pradesh & UP", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Southern States", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Ranthambore & Keoladeo", state: "Rajasthan", cx: 185, cy: 260, density: "Very High" },
      { name: "Bankapura Sanctuary", state: "Karnataka", cx: 205, cy: 530, density: "High" }
    ]
  },

  // ─── 8. SNOW LEOPARD (Mountain) ───
  {
    id: 8,
    name: "Snow Leopard",
    sci: "Panthera uncia",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Mountain",
    region: "Himalayas",
    regionKey: "himalayas",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/snow_leopard/",
    officialPortalName: "WWF India — Project Snow Leopard ↗",
    image: null,
    gallery: [],
    population: "718 (first national scientific assessment)",
    populationSource: "Government of India, first national snow leopard assessment",
    populationYear: 2023,
    diet: "Carnivore (Blue sheep, Asiatic ibex)",
    lifespan: "15–18 years",
    threats: ["Climate warming shrinking alpine snowlines", "Retaliatory killings by pastoralists"],
    desc: "Known as the 'Ghost of the Mountains,' this solitary predator rules the rocky crags of the High Himalayas between 3,000m and 5,500m elevation.",
    facts: [
      "Its massive furry tail serves as a counterweight when leaping and wraps around its face as a blanket against sub-zero winds.",
      "Paws act like natural snowshoes with fur padding on the soles."
    ],
    stateDistribution: [
      { state: "Ladakh", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Himachal Pradesh", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Uttarakhand", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Sikkim & Arunachal", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Hemis National Park", state: "Ladakh", cx: 215, cy: 75, density: "Highest on Earth" },
      { name: "Spiti Valley", state: "Himachal Pradesh", cx: 245, cy: 110, density: "High" }
    ]
  },

  // ─── 9. INDIAN RHINOCEROS (Grassland) ───
  {
    id: 9,
    name: "Indian Rhinoceros",
    sci: "Rhinoceros unicornis",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Grassland",
    region: "Assam & Bengal Floodplains",
    regionKey: "grasslands",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/greater_one_horned_rhino/",
    officialPortalName: "WWF India — Rhino Vision ↗",
    image: null,
    gallery: [],
    population: "~4,014 in wild",
    diet: "Herbivore (Tall floodplain grasses)",
    lifespan: "35–45 years",
    threats: ["Annual catastrophic Brahmaputra floods", "Horn poaching attempts"],
    desc: "The armored giant of northeast India with a single keratin horn and skin folds that resemble natural armor plates. Rebounded from under 200 in 1905 to over 4,000 today.",
    facts: [
      "Kaziranga National Park in Assam holds over 70% of the world's remaining population.",
      "Despite their 2-ton weight, they can sprint at speeds up to 55 km/h."
    ],
    stateDistribution: [
      { state: "Assam (Kaziranga, Orang, Pobitora)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "West Bengal (Jaldapara, Gorumara)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Uttar Pradesh (Dudhwa Reintroduction)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Kaziranga National Park", state: "Assam", cx: 545, cy: 280, density: "Highest in the World" },
      { name: "Jaldapara National Park", state: "West Bengal", cx: 465, cy: 265, density: "High" }
    ]
  },

  // ─── 10. GHARIAL (Wetland) ───
  {
    id: 10,
    name: "Gharial",
    sci: "Gavialis gangeticus",
    category: "Reptile",
    status: "Critically Endangered",
    statusKey: "CR",
    statusColor: "#dc2626",
    statusBg: "rgba(220, 38, 38, 0.15)",
    habitat: "Wetland",
    region: "Indo-Gangetic & Chambal Rivers",
    regionKey: "grasslands",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/gharial/",
    officialPortalName: "WWF India — Gharial Conservation Project ↗",
    image: null,
    gallery: [],
    population: "~650 adults in wild",
    diet: "Piscivore (Specialized fish hunter with interlocking teeth)",
    lifespan: "50–60 years",
    threats: ["Sand mining on river sandbars", "Gill net drowning", "Dams altering river flow"],
    desc: "The Gharial is a uniquely long-snouted, fish-eating crocodilian endemic to the clean, deep flowing rivers of the northern Indian subcontinent. Adult males grow a bulbous nasal growth known as a 'ghara' (earthen pot).",
    facts: [
      "One of the largest living crocodilians, with males reaching up to 6 meters in length.",
      "Their extremely narrow snout with over 100 razor teeth offers zero water resistance when snatching fast fish.",
      "Over 80% of the world's surviving breeding population resides along the pristine Chambal River."
    ],
    stateDistribution: [
      { state: "Madhya Pradesh (National Chambal Sanctuary)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Uttar Pradesh (Katarniaghat & Girwa River)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Rajasthan (Chambal River Border)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Bihar (Gandak River)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "National Chambal Sanctuary", state: "Madhya Pradesh/Rajasthan", cx: 250, cy: 260, density: "Highest in the World" },
      { name: "Katarniaghat Wildlife Sanctuary", state: "Uttar Pradesh", cx: 330, cy: 220, density: "High" },
      { name: "Son Gharial Sanctuary", state: "Madhya Pradesh", cx: 350, cy: 300, density: "Medium" }
    ]
  },

  // ─── 11. GANGES RIVER DOLPHIN (Wetland) ───
  {
    id: 11,
    name: "Ganges River Dolphin",
    sci: "Platanista gangetica",
    category: "Mammal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Wetland",
    region: "Ganga & Brahmaputra Basin",
    regionKey: "grasslands",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/gangetic_river_dolphin/",
    officialPortalName: "WWF India — River Dolphin Initiative ↗",
    image: null,
    gallery: [],
    population: "~3,500–4,000 in India",
    diet: "Carnivore (Riverine fish, crustaceans)",
    lifespan: "25–30 years",
    threats: ["Pollution & industrial effluent", "Dam construction blocking migration", "Fishing net entanglement"],
    desc: "The National Aquatic Animal of India, this freshwater dolphin is essentially blind having adapted to murky river waters. It navigates and hunts entirely via high-frequency ultrasonic echolocation clicks.",
    facts: [
      "Nicknamed 'Susu' because of the distinct sound it produces when surfacing to breathe air.",
      "It swims on its side along the muddy riverbed to feel for prey with its sensitive tactile flippers.",
      "Considered an apex bio-indicator: healthy dolphins signify a healthy and clean river ecosystem."
    ],
    stateDistribution: [
      { state: "Bihar (Vikramshila Sanctuary & Ganga)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Uttar Pradesh (Upper & Middle Ganga)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Assam (Brahmaputra River)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "West Bengal (Hooghly River)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Vikramshila Dolphin Sanctuary", state: "Bihar", cx: 410, cy: 280, density: "Very High" },
      { name: "Upper Ganga Ramsar Site", state: "Uttar Pradesh", cx: 245, cy: 195, density: "High" },
      { name: "Brahmaputra River Valley", state: "Assam", cx: 550, cy: 270, density: "Medium" }
    ]
  },

  // ─── 12. FISHING CAT (Wetland) ───
  {
    id: 12,
    name: "Fishing Cat",
    sci: "Prionailurus viverrinus",
    category: "Animal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Wetland",
    region: "Coastal Wetlands & Mangroves",
    regionKey: "coastal",
    officialUrl: "https://www.iucnredlist.org/species/18150/50662615",
    officialPortalName: "IUCN Red List — Fishing Cat Conservation ↗",
    image: null,
    gallery: [],
    population: "~3,000 in India",
    diet: "Carnivore (75% fish, frogs, crabs, waterbirds)",
    lifespan: "10–12 years",
    threats: ["Wetland drainage & urban real estate expansion", "Aquaculture conversion", "Hunting"],
    desc: "The official State Animal of West Bengal. Unlike domestic cats, the fishing cat is an adept swimmer that plunges into deep waters to scoop out fish with semi-webbed paws and specialized double-layered water-resistant fur.",
    facts: [
      "Equipped with semi-retractable claws and webbed front toes acting as natural flippers.",
      "It gently taps the water surface with its paws to mimic insect movement and lure unsuspecting fish."
    ],
    stateDistribution: [
      { state: "West Bengal (Sundarbans & Howrah)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Odisha (Chilika Lake & Bhitarkanika)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Andhra Pradesh (Coringa Mangroves)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Chilika Lake Ramsar Site", state: "Odisha", cx: 385, cy: 405, density: "Highest in India" },
      { name: "Sundarbans Biosphere", state: "West Bengal", cx: 445, cy: 360, density: "High" },
      { name: "Coringa Mangroves", state: "Andhra Pradesh", cx: 330, cy: 480, density: "Medium" }
    ]
  },

  // ─── 13. SARUS CRANE (Wetland) ───
  {
    id: 13,
    name: "Sarus Crane",
    sci: "Antigone antigone",
    category: "Bird",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Wetland",
    region: "Floodplains & Marshes",
    regionKey: "grasslands",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/sarus_crane/",
    officialPortalName: "WWF India — Sarus Crane Conservation ↗",
    image: null,
    gallery: [],
    population: "~15,000–20,000 in India",
    diet: "Omnivore (Aquatic tubers, seeds, snails, frogs)",
    lifespan: "20–30 years",
    threats: ["High-tension power line collisions", "Wetland encroachment", "Poisoning by agrochemicals"],
    desc: "The tallest flying bird in the world, standing up to 1.8 meters (6 feet) tall with an impressive 2.4-meter wingspan. Renowned in Indian folklore as an eternal symbol of marital fidelity because pairs mate for life.",
    facts: [
      "Performs spectacular courtship dances featuring deep bows, synchronized leaps, and trumpeting duets.",
      "Over 70% of the global Sarus Crane population breeds in the agricultural wetlands of northern India."
    ],
    stateDistribution: [
      { state: "Uttar Pradesh (State Bird)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Gujarat (Kheda & Nal Sarovar)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Rajasthan (Bharatpur & Keoladeo)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Madhya Pradesh & Haryana", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Keoladeo National Park", state: "Rajasthan", cx: 230, cy: 235, density: "Very High" },
      { name: "Nal Sarovar Bird Sanctuary", state: "Gujarat", cx: 135, cy: 335, density: "High" },
      { name: "Mainpuri Wetlands", state: "Uttar Pradesh", cx: 290, cy: 240, density: "Very High" }
    ]
  },

  // ─── 14. OLIVE RIDLEY SEA TURTLE (Wetland) ───
  {
    id: 14,
    name: "Olive Ridley Sea Turtle",
    sci: "Lepidochelys olivacea",
    category: "Reptile",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Wetland",
    region: "Coastal Waters & Estuaries",
    regionKey: "coastal",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/olive_ridley_turtle/",
    officialPortalName: "WWF India — Marine Turtle Programme ↗",
    image: null,
    gallery: [],
    population: "Mass nesting (>500,000 arribada nesters)",
    diet: "Carnivore (Jellyfish, crabs, mollusks, shrimp)",
    lifespan: "50+ years",
    threats: ["Trawler mechanised fishing nets without TEDs", "Beach plastic pollution", "Light pollution confusing hatchlings"],
    desc: "Famous for their synchronized mass nesting phenomenon called 'Arribada', where hundreds of thousands of female turtles converge on the beaches of Odisha over a few moonlit nights to lay millions of eggs.",
    facts: [
      "The Odisha coastline hosts the largest arribada nesting rookery for Olive Ridleys on Earth.",
      "Hatchlings remember the geomagnetic signature of their birth beach and return 20 years later to nest."
    ],
    stateDistribution: [
      { state: "Odisha (Gahirmatha & Rushikulya)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Andhra Pradesh & Tamil Nadu coast", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Maharashtra & Goa coast", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Gahirmatha Marine Sanctuary", state: "Odisha", cx: 420, cy: 380, density: "World's Largest Rookery" },
      { name: "Rushikulya Rookery", state: "Odisha", cx: 375, cy: 420, density: "Mass Arribada" },
      { name: "Velas Beach Sanctuary", state: "Maharashtra", cx: 160, cy: 460, density: "Community Protected" }
    ]
  },

  // ─── 15. MUGGER CROCODILE (Wetland) ───
  {
    id: 15,
    name: "Mugger Crocodile",
    sci: "Crocodylus palustris",
    category: "Reptile",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Wetland",
    region: "Freshwater Lakes & Rivers",
    regionKey: "deccan",
    officialUrl: "https://www.iucnredlist.org/species/5667/3046723",
    officialPortalName: "IUCN Red List — Mugger Crocodile ↗",
    image: null,
    gallery: [],
    population: "~5,000–8,000 in India",
    diet: "Carnivore (Fish, water birds, deer, small mammals)",
    lifespan: "40–50 years",
    threats: ["River channel siltation", "Drowning in fishing monofilament nets", "Human-crocodile territorial conflict"],
    desc: "The broad-snouted freshwater marsh crocodile of India. Highly adaptable, it inhabits freshwater marshes, lakes, irrigation canals, and rivers across the Indian subcontinent.",
    facts: [
      "One of the few crocodilians known to use tools: balances twigs on its snout to lure nesting birds looking for twigs.",
      "Can walk long distances across dry land between waterholes during peak summer droughts."
    ],
    stateDistribution: [
      { state: "Gujarat (Vishwamitri & Narmada)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Karnataka (Kabini & Cauvery)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Madhya Pradesh & Rajasthan", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Tamil Nadu & Kerala", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Ranganathittu Bird Sanctuary", state: "Karnataka", cx: 215, cy: 565, density: "High" },
      { name: "Vishwamitri River (Vadodara)", state: "Gujarat", cx: 140, cy: 350, density: "High" },
      { name: "Kabini Reservoir", state: "Karnataka", cx: 205, cy: 590, density: "Medium" }
    ]
  },

  // ─── 16. HIMALAYAN RED PANDA (Mountain) ───
  {
    id: 16,
    name: "Himalayan Red Panda",
    sci: "Ailurus fulgens",
    category: "Mammal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Mountain",
    region: "Eastern Himalayas",
    regionKey: "himalayas",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/red_panda/",
    officialPortalName: "WWF India — Red Panda Conservation ↗",
    image: null,
    gallery: [],
    population: "~5,000–6,000 in wild",
    diet: "Herbivore (85% tender bamboo shoots, berries, acorns)",
    lifespan: "10–14 years",
    threats: ["Deforestation of bamboo understory", "Free-roaming feral dogs", "Fragmentation of temperate forests"],
    desc: "The charming arboreal mascot of the Eastern Himalayas. With rust-red fur, a ringed bushy tail, and white tear-tracks on its face, it spends daytime dozing high in oak and rhododendron canopies.",
    facts: [
      "Has a specialized modified wrist bone functioning as a 'false thumb' to grasp slender bamboo stalks.",
      "Over 50% of its wild habitat in India lies across Sikkim, Darjeeling hills, and Arunachal Pradesh."
    ],
    stateDistribution: [
      { state: "Arunachal Pradesh (Namdapha & Dibang)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Sikkim (Khangchendzonga)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "West Bengal (Singalila & Neora)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Singalila National Park", state: "West Bengal", cx: 440, cy: 250, density: "Very High" },
      { name: "Khangchendzonga Biosphere", state: "Sikkim", cx: 445, cy: 235, density: "High" },
      { name: "Namdapha National Park", state: "Arunachal Pradesh", cx: 600, cy: 240, density: "Medium" }
    ]
  },

  // ─── 17. HIMALAYAN MUSK DEER (Mountain) ───
  {
    id: 17,
    name: "Himalayan Musk Deer",
    sci: "Moschus leucogaster",
    category: "Mammal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Mountain",
    region: "Western Himalayas",
    regionKey: "himalayas",
    officialUrl: "https://www.iucnredlist.org/species/13895/61977111",
    officialPortalName: "IUCN Red List — Himalayan Musk Deer ↗",
    image: null,
    gallery: [],
    population: "Declining, rare in high altitude",
    diet: "Herbivore (Lichens, mosses, forbs, alpine leaves)",
    lifespan: "12–15 years",
    threats: ["Poaching for musk pod glands (used in high-end perfume)", "Alpine forest clearance"],
    desc: "A primitive, hornless mountain ungulate with curved sabre-like upper canine tusks that project downwards from the mouth. It inhabits high-altitude birch and rhododendron scrub between 2,500m and 4,500m.",
    facts: [
      "Unlike true deer, musk deer lack antlers; adult males instead wield sharp 7cm tusks for ritual battles.",
      "The musk gland produces a secretion more valuable by weight than gold on illicit markets, leading to severe poaching."
    ],
    stateDistribution: [
      { state: "Uttarakhand (Kedarnath & Askot)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Himachal Pradesh (Great Himalayan NP)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Sikkim & Jammu & Kashmir", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Kedarnath Wildlife Sanctuary", state: "Uttarakhand", cx: 250, cy: 160, density: "High" },
      { name: "Great Himalayan National Park", state: "Himachal Pradesh", cx: 235, cy: 135, density: "High" },
      { name: "Askot Musk Deer Sanctuary", state: "Uttarakhand", cx: 270, cy: 165, density: "Medium" }
    ]
  },

  // ─── 18. HIMALAYAN MONAL (Mountain) ───
  {
    id: 18,
    name: "Himalayan Monal",
    sci: "Lophophorus impejanus",
    category: "Bird",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Mountain",
    region: "High Alpine Himalayas",
    regionKey: "himalayas",
    officialUrl: "https://www.iucnredlist.org/species/22679178/92806123",
    officialPortalName: "IUCN Red List — Himalayan Monal ↗",
    image: null,
    gallery: [],
    population: "Stable in alpine valleys",
    diet: "Omnivore (Roots, tubers, seeds, alpine insects)",
    lifespan: "10–12 years",
    threats: ["Historical hunting for crest feathers", "Overgrazing of alpine meadows"],
    desc: "The official State Bird of Uttarakhand. Dubbed the 'Nine-Colored Bird of the Himalayas', the male monal sports stunning iridescent plumage shimmering in metallic emerald, purple, copper, and cobalt tones with a whimsical spoon-tipped crest.",
    facts: [
      "Uses its stout curved bill like a pickaxe to excavate alpine soil looking for roots and grubs.",
      "When alarmed on mountain ledges, it plunges down steep valleys in breathtaking high-speed glides."
    ],
    stateDistribution: [
      { state: "Uttarakhand (State Bird)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Himachal Pradesh (Kullu & Shimla)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Sikkim & Arunachal Pradesh", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Chopta & Tungnath Meadows", state: "Uttarakhand", cx: 255, cy: 155, density: "Highest" },
      { name: "Valley of Flowers", state: "Uttarakhand", cx: 265, cy: 150, density: "High" },
      { name: "Pin Valley High Alpine", state: "Himachal Pradesh", cx: 240, cy: 115, density: "Medium" }
    ]
  },

  // ─── 19. HIMALAYAN BROWN BEAR (Mountain) ───
  {
    id: 19,
    name: "Himalayan Brown Bear",
    sci: "Ursus arctos isabellinus",
    category: "Mammal",
    status: "Critically Endangered",
    statusKey: "CR",
    statusColor: "#dc2626",
    statusBg: "rgba(220, 38, 38, 0.15)",
    habitat: "Mountain",
    region: "Trans-Himalayas",
    regionKey: "himalayas",
    officialUrl: "https://www.wti.org.in/projects/himalayan-brown-bear-conservation/",
    officialPortalName: "Wildlife Trust of India — Brown Bear Project ↗",
    image: null,
    gallery: [],
    population: "<500 remaining in India",
    diet: "Omnivore (Grasses, roots, marmots, livestock carrion)",
    lifespan: "20–30 years",
    threats: ["Retaliatory killing for livestock conflict", "Garbage dumps attracting bears near towns", "Military border roads"],
    desc: "The largest mammal in the Himalayas. Sporting a thick sandy-brown coat and a prominent shoulder hump, this majestic bear hibernates in deep subterranean caves from November until April.",
    facts: [
      "Thought by cryptozoologists and folklore historians to be the primary basis for the mythical Himalayan Yeti.",
      "It can dig through rocky frozen scree at incredible speeds to catch hibernating Himalayan marmots."
    ],
    stateDistribution: [
      { state: "Jammu & Kashmir (Dras & Zanskar)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Himachal Pradesh (Pangi & Spiti)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Uttarakhand (Nanda Devi)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Dras Wildlife Sanctuary", state: "Ladakh", cx: 200, cy: 80, density: "High" },
      { name: "Sechu Tuan Nalla Sanctuary", state: "Himachal Pradesh", cx: 225, cy: 120, density: "Medium" },
      { name: "Nanda Devi Biosphere", state: "Uttarakhand", cx: 270, cy: 150, density: "Protected" }
    ]
  },

  // ─── 20. ASIATIC LION (Forest) ───
  {
    id: 20,
    name: "Asiatic Lion",
    sci: "Panthera leo persica",
    category: "Mammal",
    status: "Endangered",
    statusKey: "EN",
    statusColor: "#ef4444",
    statusBg: "rgba(239, 68, 68, 0.15)",
    habitat: "Forest",
    region: "Gir & Saurashtra",
    regionKey: "forests",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/asiatic_lion/",
    officialPortalName: "WWF India — Asiatic Lion Conservation ↗",
    image: null,
    gallery: [],
    population: "891 (2025 Gujarat lion population estimation)",
    populationSource: "Government of Gujarat / Government of India, 2025 lion estimation",
    populationYear: 2025,
    diet: "Carnivore (Chital deer, sambar, nilgai, wild boar)",
    lifespan: "16–18 years",
    threats: ["Single isolated population risk (Disease epidemic)", "Open agricultural well drownings", "Railway track collisions"],
    desc: "The last surviving wild lions in Asia! Once roaming across Persia and northern India, the Asiatic Lion now lives solely in Gujarat's Gir National Park and surrounding Saurashtra scrub forests.",
    facts: [
      "India is the only country on Earth that is home to both wild Lions and wild Tigers.",
      "Local Maldhari pastoralists have peacefully coexisted with Gir lions inside the forest for centuries."
    ],
    stateDistribution: [
      { state: "Gujarat (Gir National Park & Pania)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Gujarat (Coastal Bhavnagar & Amreli)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" }
    ],
    mapPins: [
      { name: "Gir National Park & Sanctuary", state: "Gujarat", cx: 105, cy: 375, density: "Only Wild Population" },
      { name: "Mitiyala Sanctuary", state: "Gujarat", cx: 125, cy: 370, density: "High" }
    ]
  },

  // ─── 21. GREAT HORNBILL (Forest) ───
  {
    id: 21,
    name: "Great Hornbill",
    sci: "Buceros bicornis",
    category: "Bird",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Forest",
    region: "Western Ghats & Northeast Rainforests",
    regionKey: "western_ghats",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/great_hornbill/",
    officialPortalName: "WWF India — Hornbill Conservation ↗",
    image: null,
    gallery: [],
    population: "Declining, fragmented",
    diet: "Frugivore (Figs constitute up to 70% of diet)",
    lifespan: "35–50 years",
    threats: ["Logging of large nesting trees", "Hunting for casque ornament", "Forest fragmentation"],
    desc: "One of the largest members of the hornbill family, distinguished by a massive yellow and black keratin casque sitting atop its beak. Revered as the State Bird of Kerala and Arunachal Pradesh.",
    facts: [
      "Known as the 'Farmer of the Forest' because it disperses seeds of over 80 species of primary rainforest trees.",
      "During nesting, the female seals herself inside a tree hollow with mud, leaving only a tiny slit where the male feeds her for 4 months."
    ],
    stateDistribution: [
      { state: "Western Ghats (Kerala & Karnataka)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Arunachal Pradesh & Assam", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Mizoram, Nagaland & Others", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Pakke Tiger Reserve", state: "Arunachal Pradesh", cx: 560, cy: 235, density: "Hornbill Capital" },
      { name: "Vazhachal Forest Division", state: "Kerala", cx: 215, cy: 625, density: "High" }
    ]
  },

  // ─── 22. GREAT INDIAN BUSTARD (Grassland) ───
  {
    id: 22,
    name: "Great Indian Bustard",
    sci: "Ardeotis nigriceps",
    category: "Bird",
    status: "Critically Endangered",
    statusKey: "CR",
    statusColor: "#dc2626",
    statusBg: "rgba(220, 38, 38, 0.15)",
    habitat: "Grassland",
    region: "Thar Desert & Deccan Semi-arid",
    regionKey: "grasslands",
    officialUrl: "https://www.wwfindia.org/about_wwf/priority_species/great_indian_bustard/",
    officialPortalName: "WWF India — Save the GIB Project ↗",
    image: null,
    gallery: [],
    population: "<140 individuals left on Earth",
    diet: "Omnivore (Grass seeds, grasshoppers, beetles, lizards)",
    lifespan: "12–15 years",
    threats: ["Overhead power transmission lines collisions", "Loss of dry grassland to solar parks & agriculture"],
    desc: "One of the heaviest flying birds in the world, weighing up to 15 kg. With an ostrich-like gait and black crown on its head, this critically endangered avian icon is fighting for its very survival in the Thar Desert.",
    facts: [
      "Has virtually no frontal binocular vision, making high-voltage power transmission lines in Rajasthan fatal obstacles.",
      "The Supreme Court of India ordered underground cabling in GIB priority habitats to prevent collisions."
    ],
    stateDistribution: [
      { state: "Rajasthan (Desert National Park, Jaisalmer)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Gujarat (Kutch Grasslands)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Maharashtra & Karnataka", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" }
    ],
    mapPins: [
      { name: "Desert National Park (Jaisalmer)", state: "Rajasthan", cx: 130, cy: 260, density: "Last Bastion" },
      { name: "Kutch Bustard Sanctuary", state: "Gujarat", cx: 95, cy: 330, density: "Critical" }
    ]
  },

  // ─── 23. BLACKBUCK (Grassland) ───
  {
    id: 23,
    name: "Blackbuck",
    sci: "Antilope cervicapra",
    category: "Mammal",
    status: "Least Concern",
    statusKey: "LC",
    statusColor: "#10b981",
    statusBg: "rgba(16, 185, 129, 0.15)",
    habitat: "Grassland",
    region: "Open Grasslands & Plains",
    regionKey: "grasslands",
    officialUrl: "https://www.iucnredlist.org/species/1670/5018151",
    officialPortalName: "IUCN Red List — Indian Blackbuck ↗",
    image: null,
    gallery: [],
    population: "~50,000+ in India",
    diet: "Herbivore (Short grasses, acacia pods)",
    lifespan: "10–15 years",
    threats: ["Stray dog attacks", "Habitat fragmentation", "Crop protection conflicts"],
    desc: "The Indian Antelope celebrated for the spectacular spiraled corkscrew horns of mature males and striking black-and-white coats. Capable of bounding at speeds of up to 80 km/h across open savannas.",
    facts: [
      "Protected with religious devotion by the Bishnoi community of Rajasthan, who treat blackbucks as family members.",
      "One of the fastest land animals in the world, relying on sustained high-speed sprints to outrun predators."
    ],
    stateDistribution: [
      { state: "Gujarat (Velavadar Blackbuck NP)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Rajasthan (Tal Chhapar & Bishnoi lands)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Andhra Pradesh & Karnataka", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Punjab (Abohar Sanctuary)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Velavadar Blackbuck National Park", state: "Gujarat", cx: 130, cy: 350, density: "Highest in India" },
      { name: "Tal Chhapar Sanctuary", state: "Rajasthan", cx: 175, cy: 225, density: "High" },
      { name: "Ranibennur Blackbuck Sanctuary", state: "Karnataka", cx: 200, cy: 520, density: "Medium" }
    ]
  },

  // ─── 24. INDIAN GREY WOLF (Grassland) ───
  {
    id: 24,
    name: "Indian Grey Wolf",
    sci: "Canis lupus pallipes",
    category: "Mammal",
    status: "Vulnerable",
    statusKey: "VU",
    statusColor: "#f59e0b",
    statusBg: "rgba(245, 158, 11, 0.15)",
    habitat: "Grassland",
    region: "Deccan Grasslands & Scrub",
    regionKey: "deccan",
    officialUrl: "https://www.wti.org.in/projects/indian-wolf-conservation/",
    officialPortalName: "Wildlife Trust of India — Wolf Project ↗",
    image: null,
    gallery: [],
    population: "~2,000–3,000 in India",
    diet: "Carnivore (Blackbuck, chinkara, hares, rodents)",
    lifespan: "8–10 years",
    threats: ["Conversion of grasslands to agriculture", "Persecution by pastoralists", "Hybridization with feral dogs"],
    desc: "An ancient, slender desert and grassland wolf adapted to the arid plains of the Deccan and Rajasthan. Genetically distinct from northern wolves, having split off more than 400,000 years ago.",
    facts: [
      "The real-life inspiration for Akela and the Seeonee wolf pack in Rudyard Kipling's famous 'The Jungle Book'.",
      "Apex predator of the open Indian scrubland, playing an irreplaceable role in regulating herbivore populations."
    ],
    stateDistribution: [
      { state: "Maharashtra (Nannaj & Ahmednagar)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#10b981" },
      { state: "Gujarat (Kutch & Saurashtra)", ratio: null, count: "Occurrence reported; no comparable state census", color: "#34d399" },
      { state: "Karnataka & Andhra Pradesh", ratio: null, count: "Occurrence reported; no comparable state census", color: "#6ee7b7" },
      { state: "Rajasthan & Madhya Pradesh", ratio: null, count: "Occurrence reported; no comparable state census", color: "#a7f3d0" }
    ],
    mapPins: [
      { name: "Nannaj Grassland Sanctuary", state: "Maharashtra", cx: 220, cy: 450, density: "High" },
      { name: "Rollapadu Wildlife Sanctuary", state: "Andhra Pradesh", cx: 260, cy: 500, density: "High" }
    ]
  }
];

// Region definitions for the interactive map
const regionsData = [
  {
    key: "western_ghats",
    name: "Western Ghats",
    tagline: "Rich in endemic species & UNESCO World Heritage Hotspot",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=400&q=80",
    speciesCount: 740,
    dominantHabitat: "Tropical Rainforest & Shola Grasslands",
    statesCovered: ["Maharashtra", "Goa", "Karnataka", "Kerala", "Tamil Nadu"],
    hotspotRank: "#1 in India"
  },
  {
    key: "coastal",
    name: "Coastal Region",
    tagline: "Mangroves, Marine Sanctuaries & Turtle Nesting Beaches",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=400&q=80",
    speciesCount: 420,
    dominantHabitat: "Mangroves & Coral Reefs",
    statesCovered: ["Gujarat", "Goa", "Odisha", "West Bengal", "Andaman & Nicobar"],
    hotspotRank: "#4 in India"
  },
  {
    key: "deccan",
    name: "Deccan Plateau",
    tagline: "Dry Deciduous, Scrub Forests & Elephant Corridors",
    image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=400&q=80",
    speciesCount: 380,
    dominantHabitat: "Dry Deciduous & Scrublands",
    statesCovered: ["Karnataka", "Telangana", "Andhra Pradesh", "Maharashtra"],
    hotspotRank: "#3 in India"
  },
  {
    key: "forests",
    name: "Central Forest Region",
    tagline: "Heartland of the Bengal Tiger & Sal Forests",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=400&q=80",
    speciesCount: 560,
    dominantHabitat: "Moist & Dry Sal Broadleaf Forests",
    statesCovered: ["Madhya Pradesh", "Chhattisgarh", "Jharkhand", "Odisha"],
    hotspotRank: "#2 in India"
  },
  {
    key: "grasslands",
    name: "Grasslands & Floodplains",
    tagline: "Savannas, Thar Desert & Brahmaputra Wetlands",
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=400&q=80",
    speciesCount: 310,
    dominantHabitat: "Alluvial Grassland & Semi-Arid Steppe",
    statesCovered: ["Rajasthan", "Gujarat", "Assam", "Uttar Pradesh"],
    hotspotRank: "#5 in India"
  }
];

// Preset sample recognition images for the AI identifier demo
const aiRecognitionDemos = {
  peafowl: {
    name: "Indian Peafowl",
    sci: "Pavo cristatus",
    status: "Least Concern",
    statusKey: "LC",
    confidence: "98.4%",
    image: "https://images.unsplash.com/photo-1536514498073-50e69d39c6cf?auto=format&fit=crop&w=600&q=80",
    habitat: "Forest & Grassland",
    diet: "Omnivore",
    speciesId: 7
  },
  tiger: {
    name: "Bengal Tiger",
    sci: "Panthera tigris tigris",
    status: "Endangered",
    statusKey: "EN",
    confidence: "99.1%",
    image: "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?auto=format&fit=crop&w=600&q=80",
    habitat: "Forest",
    diet: "Carnivore",
    speciesId: 1
  },
  elephant: {
    name: "Indian Elephant",
    sci: "Elephas maximus indicus",
    status: "Vulnerable",
    statusKey: "VU",
    confidence: "96.7%",
    image: "https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=600&q=80",
    habitat: "Forest",
    diet: "Herbivore",
    speciesId: 5
  }
};
