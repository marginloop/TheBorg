const DDC_TREE = [
  {
    code: "000",
    name: "Computer science, information & general works",
    keywords: [
      "computer",
      "software",
      "program",
      "coding",
      "code",
      "algorithm",
      "data",
      "information",
      "ai",
      "machine learning",
      "artificial intelligence",
      "technology",
      "it",
      "dev",
      "developer",
      "database",
      "search",
      "digital"
    ],
    domains: [
      "github.com",
      "gitlab.com",
      "bitbucket.org",
      "stackoverflow.com",
      "stackexchange.com",
      "developer.mozilla.org",
      "mozilla.org",
      "wikipedia.org",
      "arxiv.org"
    ],
    children: [
      {
        code: "004",
        name: "Data processing & computer science",
        keywords: [
          "computer",
          "programming",
          "coding",
          "software",
          "debug",
          "compiler",
          "framework",
          "library",
          "api",
          "sdk",
          "frontend",
          "backend",
          "database",
          "devops",
          "cloud",
          "machine learning",
          "neural"
        ],
        domains: [
          "github.com",
          "gitlab.com",
          "npmjs.com",
          "pypi.org",
          "crates.io",
          "docker.com",
          "kubernetes.io",
          "python.org",
          "nodejs.org"
        ]
      },
      {
        code: "020",
        name: "Library & information sciences",
        keywords: [
          "library",
          "catalog",
          "archiv",
          "metadata",
          "classification",
          "librarian",
          "reference",
          "bibliograph",
          "indexing",
          "collections"
        ],
        domains: [
          "worldcat.org",
          "archive.org",
          "loc.gov",
          "openlibrary.org"
        ]
      },
      {
        code: "030",
        name: "Encyclopedias & books of facts",
        keywords: [
          "encyclopedia",
          "facts",
          "almanac",
          "reference",
          "trivia",
          "knowledge"
        ],
        domains: [
          "wikipedia.org",
          "britannica.com"
        ]
      },
      {
        code: "070",
        name: "News media, journalism & publishing",
        keywords: [
          "news",
          "journalism",
          "newspaper",
          "magazine",
          "press",
          "media"
        ],
        domains: [
          "nytimes.com",
          "washingtonpost.com",
          "theguardian.com",
          "bbc.com",
          "cnn.com",
          "reuters.com"
        ]
      }
    ]
  },
  {
    code: "100",
    name: "Philosophy & psychology",
    keywords: [
      "mind",
      "philosophy",
      "ethics",
      "logic",
      "psychology",
      "cognitive",
      "behavior",
      "mental",
      "philosoph",
      "psycho"
    ],
    domains: [
      "plato.stanford.edu",
      "psychologytoday.com",
      "aeon.co",
      "bigthink.com"
    ],
    children: [
      {
        code: "150",
        name: "Psychology",
        keywords: [
          "psychology",
          "cognitive",
          "behavior",
          "mental",
          "therapy",
          "neuroscience",
          "mindfulness",
          "brain"
        ],
        domains: [
          "psychologytoday.com",
          "apa.org",
          "verywellmind.com"
        ]
      },
      {
        code: "170",
        name: "Ethics",
        keywords: [
          "ethic",
          "morals",
          "moral",
          "values",
          "virtue",
          "bioethics"
        ],
        domains: [
          "ethics.org",
          "plato.stanford.edu"
        ]
      },
      {
        code: "180",
        name: "Ancient, medieval & Eastern philosophy",
        keywords: [
          "philosophy",
          "stoic",
          "stoicism",
          "plato",
          "aristotle",
          "confucius",
          "tao",
          "zen"
        ],
        domains: [
          "plato.stanford.edu",
          "iep.utm.edu"
        ]
      }
    ]
  },
  {
    code: "200",
    name: "Religion",
    keywords: [
      "religion",
      "faith",
      "spiritual",
      "bible",
      "church",
      "theology",
      "islam",
      "judaism",
      "buddhism",
      "hindu"
    ],
    domains: [
      "biblegateway.com",
      "vatican.va",
      "quran.com",
      "torah.org",
      "buddhanet.net"
    ],
    children: [
      {
        code: "220",
        name: "Bible",
        keywords: [
          "bible",
          "scripture",
          "old testament",
          "new testament",
          "verse"
        ],
        domains: [
          "biblegateway.com",
          "biblehub.com"
        ]
      },
      {
        code: "230",
        name: "Christianity",
        keywords: [
          "christian",
          "church",
          "pastor",
          "jesus",
          "theology",
          "doctrine"
        ],
        domains: [
          "christianity.com",
          "desiringgod.org"
        ]
      },
      {
        code: "290",
        name: "Other religions",
        keywords: [
          "islam",
          "quran",
          "hindu",
          "buddh",
          "tao",
          "religion",
          "faith"
        ],
        domains: [
          "quran.com",
          "buddhanet.net",
          "hinduismtoday.com"
        ]
      }
    ]
  },
  {
    code: "300",
    name: "Social sciences",
    keywords: [
      "economics",
      "politics",
      "society",
      "social",
      "law",
      "government",
      "policy",
      "education",
      "finance",
      "business"
    ],
    domains: [
      "un.org",
      "worldbank.org",
      "imf.org",
      "oecd.org",
      "weforum.org",
      "brookings.edu"
    ],
    children: [
      {
        code: "320",
        name: "Political science",
        keywords: [
          "politics",
          "government",
          "policy",
          "election",
          "civic",
          "democracy"
        ],
        domains: [
          "whitehouse.gov",
          "senate.gov",
          "house.gov"
        ]
      },
      {
        code: "330",
        name: "Economics",
        keywords: [
          "economics",
          "finance",
          "markets",
          "economy",
          "trade",
          "macroeconomic",
          "microeconomic",
          "fiscal",
          "monetary"
        ],
        domains: [
          "economist.com",
          "ft.com",
          "bloomberg.com"
        ]
      },
      {
        code: "340",
        name: "Law",
        keywords: [
          "law",
          "legal",
          "court",
          "regulation",
          "compliance",
          "contract"
        ],
        domains: [
          "law.cornell.edu",
          "supremecourt.gov"
        ]
      },
      {
        code: "360",
        name: "Social problems & services",
        keywords: [
          "nonprofit",
          "social work",
          "health policy",
          "public health",
          "community",
          "charity"
        ],
        domains: [
          "who.int",
          "unicef.org"
        ]
      }
    ]
  },
  {
    code: "400",
    name: "Language",
    keywords: [
      "language",
      "linguistics",
      "grammar",
      "vocabulary",
      "translation",
      "language learning",
      "lingu",
      "english",
      "spanish",
      "french"
    ],
    domains: [
      "duolingo.com",
      "babbel.com",
      "merriam-webster.com",
      "dictionary.com"
    ],
    children: [
      {
        code: "420",
        name: "English & Old English",
        keywords: [
          "english",
          "grammar",
          "vocabulary",
          "writing",
          "spelling"
        ],
        domains: [
          "merriam-webster.com",
          "grammarly.com"
        ]
      },
      {
        code: "430",
        name: "German & related languages",
        keywords: [
          "german",
          "deutsch",
          "germanic",
          "austrian"
        ],
        domains: [
          "dw.com",
          "goethe.de"
        ]
      },
      {
        code: "440",
        name: "French language",
        keywords: [
          "french",
          "francais",
          "parisian"
        ],
        domains: [
          "lemonde.fr",
          "larousse.fr"
        ]
      },
      {
        code: "460",
        name: "Spanish & Portuguese languages",
        keywords: [
          "spanish",
          "espanol",
          "castilian",
          "portuguese",
          "portugues"
        ],
        domains: [
          "rae.es",
          "elpais.com",
          "elpais.com",
          "cervantes.es"
        ]
      },
      {
        code: "470",
        name: "Italic languages",
        keywords: [
          "latin",
          "italian",
          "italiano",
          "roman",
          "romance language"
        ],
        domains: [
          "treccani.it"
        ]
      },
      {
        code: "480",
        name: "Classical & modern Greek languages",
        keywords: [
          "greek",
          "hellenic",
          "greek language"
        ],
        domains: [
          "greek-language.gr"
        ]
      },
      {
        code: "490",
        name: "Other languages",
        keywords: [
          "multilingual",
          "language",
          "linguistics",
          "translation"
        ],
        domains: [
          "omniglot.com"
        ]
      }
    ]
  },
  {
    code: "500",
    name: "Science",
    keywords: [
      "science",
      "research",
      "biology",
      "chemistry",
      "physics",
      "astronomy",
      "scientific",
      "math",
      "mathematics",
      "geology"
    ],
    domains: [
      "nature.com",
      "sciencemag.org",
      "scientificamerican.com",
      "nasa.gov",
      "esa.int",
      "noaa.gov"
    ],
    children: [
      {
        code: "510",
        name: "Mathematics",
        keywords: [
          "math",
          "mathematics",
          "algebra",
          "geometry",
          "calculus",
          "statistics",
          "probability",
          "number theory"
        ],
        domains: [
          "mathworld.wolfram.com",
          "khanacademy.org",
          "brilliant.org"
        ]
      },
      {
        code: "520",
        name: "Astronomy",
        keywords: [
          "space",
          "astronomy",
          "cosmos",
          "planet",
          "star",
          "galaxy",
          "telescope"
        ],
        domains: [
          "nasa.gov",
          "space.com"
        ]
      },
      {
        code: "530",
        name: "Physics",
        keywords: [
          "physics",
          "quantum",
          "mechanics",
          "relativity",
          "particle",
          "thermodynamics"
        ],
        domains: [
          "aps.org",
          "physicsworld.com"
        ]
      },
      {
        code: "540",
        name: "Chemistry",
        keywords: [
          "chemistry",
          "chemical",
          "compound",
          "reaction",
          "molecule",
          "periodic"
        ],
        domains: [
          "acs.org",
          "chemistryworld.com"
        ]
      },
      {
        code: "550",
        name: "Earth sciences",
        keywords: [
          "geology",
          "earth",
          "climate",
          "meteorology",
          "ocean",
          "environment"
        ],
        domains: [
          "noaa.gov",
          "usgs.gov"
        ]
      },
      {
        code: "570",
        name: "Life sciences",
        keywords: [
          "biology",
          "life science",
          "genetics",
          "evolution",
          "ecology",
          "microbiology"
        ],
        domains: [
          "ncbi.nlm.nih.gov",
          "nature.com"
        ]
      },
      {
        code: "580",
        name: "Botanical sciences",
        keywords: [
          "botany",
          "plants",
          "flora",
          "botanical"
        ],
        domains: [
          "kew.org"
        ]
      },
      {
        code: "590",
        name: "Zoological sciences",
        keywords: [
          "zoology",
          "animals",
          "wildlife",
          "fauna",
          "zoo"
        ],
        domains: [
          "nationalgeographic.com",
          "wwf.org"
        ]
      }
    ]
  },
  {
    code: "600",
    name: "Technology",
    keywords: [
      "technology",
      "engineering",
      "applied",
      "design",
      "manufacturing",
      "medicine",
      "health",
      "business",
      "management"
    ],
    domains: [
      "wired.com",
      "techcrunch.com",
      "mit.edu",
      "engineering.com"
    ],
    children: [
      {
        code: "610",
        name: "Medicine & health",
        keywords: [
          "medicine",
          "medical",
          "health",
          "clinical",
          "pharma",
          "diagnosis",
          "treatment",
          "patient",
          "wellness"
        ],
        domains: [
          "nih.gov",
          "mayoclinic.org",
          "webmd.com"
        ]
      },
      {
        code: "620",
        name: "Engineering",
        keywords: [
          "engineering",
          "mechanical",
          "civil",
          "electrical",
          "design",
          "robotics",
          "automation",
          "manufacturing"
        ],
        domains: [
          "engineering.com",
          "ieee.org"
        ]
      },
      {
        code: "630",
        name: "Agriculture",
        keywords: [
          "agriculture",
          "farming",
          "crops",
          "soil",
          "agronomy",
          "horticulture"
        ],
        domains: [
          "usda.gov",
          "fao.org",
          "fao.org"
        ]
      },
      {
        code: "640",
        name: "Home & family management",
        keywords: [
          "cooking",
          "recipe",
          "home",
          "family",
          "craft",
          "sewing",
          "diy"
        ],
        domains: [
          "allrecipes.com",
          "foodnetwork.com",
          "marthastewart.com"
        ]
      },
      {
        code: "650",
        name: "Management & public relations",
        keywords: [
          "management",
          "business",
          "marketing",
          "productivity",
          "leadership",
          "entrepreneur",
          "startup"
        ],
        domains: [
          "hbr.org",
          "forbes.com",
          "entrepreneur.com"
        ]
      },
      {
        code: "660",
        name: "Chemical engineering",
        keywords: [
          "chemical",
          "process",
          "industrial chemistry",
          "pharmaceutical",
          "petroleum"
        ],
        domains: [
          "aiChE.org",
          "chemengonline.com"
        ]
      },
      {
        code: "670",
        name: "Manufacturing",
        keywords: [
          "manufacturing",
          "production",
          "supply chain",
          "industrial",
          "fabrication"
        ],
        domains: [
          "manufacturing.net"
        ]
      },
      {
        code: "680",
        name: "Manufacture for specific uses",
        keywords: [
          "precision",
          "instrument",
          "product design",
          "craftsmanship"
        ],
        domains: [
          "makezine.com"
        ]
      },
      {
        code: "690",
        name: "Construction",
        keywords: [
          "construction",
          "architecture",
          "building",
          "contractor",
          "structures"
        ],
        domains: [
          "archdaily.com",
          "constructionjunkie.com"
        ]
      }
    ]
  },
  {
    code: "700",
    name: "Arts & recreation",
    keywords: [
      "art",
      "design",
      "music",
      "film",
      "sport",
      "leisure",
      "creative",
      "photography",
      "culture",
      "game"
    ],
    domains: [
      "artforum.com",
      "behance.net",
      "dribbble.com",
      "imdb.com",
      "rollingstone.com"
    ],
    children: [
      {
        code: "720",
        name: "Architecture",
        keywords: [
          "architecture",
          "buildings",
          "urban",
          "design",
          "architect"
        ],
        domains: [
          "archdaily.com",
          "architecturaldigest.com"
        ]
      },
      {
        code: "730",
        name: "Sculpture, ceramics & metalwork",
        keywords: [
          "sculpture",
          "ceramic",
          "metalwork",
          "3d art"
        ],
        domains: [
          "ceramics.org"
        ]
      },
      {
        code: "740",
        name: "Drawing & decorative arts",
        keywords: [
          "drawing",
          "illustration",
          "design",
          "graphic",
          "typography"
        ],
        domains: [
          "dribbble.com",
          "behance.net"
        ]
      },
      {
        code: "750",
        name: "Painting",
        keywords: [
          "painting",
          "art",
          "fine art",
          "canvas",
          "watercolor",
          "acrylic"
        ],
        domains: [
          "moma.org"
        ]
      },
      {
        code: "760",
        name: "Graphic arts",
        keywords: [
          "printmaking",
          "design",
          "graphic",
          "poster",
          "screenprint"
        ],
        domains: [
          "printmag.com"
        ]
      },
      {
        code: "770",
        name: "Photography & computer art",
        keywords: [
          "photo",
          "photography",
          "camera",
          "lightroom",
          "photoshop",
          "digital art"
        ],
        domains: [
          "petapixel.com",
          "dpreview.com"
        ]
      },
      {
        code: "780",
        name: "Music",
        keywords: [
          "music",
          "song",
          "album",
          "concert",
          "composer",
          "band",
          "instrument"
        ],
        domains: [
          "pitchfork.com",
          "rollingstone.com",
          "spotify.com"
        ]
      },
      {
        code: "790",
        name: "Recreational & performing arts",
        keywords: [
          "sports",
          "games",
          "recreation",
          "travel",
          "film",
          "movie",
          "tv",
          "theater",
          "gaming"
        ],
        domains: [
          "espn.com",
          "ign.com",
          "imdb.com"
        ]
      }
    ]
  },
  {
    code: "800",
    name: "Literature",
    keywords: [
      "literature",
      "novel",
      "poetry",
      "write",
      "fiction",
      "nonfiction",
      "literary",
      "author",
      "book"
    ],
    domains: [
      "goodreads.com",
      "poetryfoundation.org",
      "projectgutenberg.org"
    ],
    children: [
      {
        code: "810",
        name: "American literature",
        keywords: [
          "american literature",
          "american novel",
          "us fiction"
        ],
        domains: [
          "newyorker.com"
        ]
      },
      {
        code: "820",
        name: "English & Old English literatures",
        keywords: [
          "english literature",
          "uk fiction",
          "british novel"
        ],
        domains: [
          "lrb.co.uk",
          "guardian.co.uk"
        ]
      },
      {
        code: "830",
        name: "Germanic literatures",
        keywords: [
          "german literature",
          "german novel",
          "german poetry"
        ],
        domains: [
          "dw.com"
        ]
      },
      {
        code: "840",
        name: "Romance literatures",
        keywords: [
          "french literature",
          "italian literature",
          "romance languages",
          "spanish literature"
        ],
        domains: [
          "lefigaro.fr",
          "elpais.com"
        ]
      },
      {
        code: "860",
        name: "Spanish & Portuguese literatures",
        keywords: [
          "spanish novel",
          "spanish poetry",
          "portuguese literature"
        ],
        domains: [
          "elcultural.com"
        ]
      },
      {
        code: "880",
        name: "Classical Greek literature",
        keywords: [
          "greek literature",
          "classical",
          "iliad",
          "odyssey"
        ],
        domains: [
          "perseus.tufts.edu"
        ]
      },
      {
        code: "890",
        name: "Other literatures",
        keywords: [
          "world literature",
          "translation",
          "international fiction"
        ],
        domains: [
          "wordswithoutborders.org"
        ]
      }
    ]
  },
  {
    code: "900",
    name: "History & geography",
    keywords: [
      "history",
      "geography",
      "travel",
      "historic",
      "ancient",
      "biography",
      "war",
      "civilization",
      "map",
      "timeline"
    ],
    domains: [
      "history.com",
      "nationalgeographic.com",
      "smithsonianmag.com",
      "lonelyplanet.com"
    ],
    children: [
      {
        code: "910",
        name: "Geography & travel",
        keywords: [
          "travel",
          "geography",
          "maps",
          "tourism",
          "geology",
          "world"
        ],
        domains: [
          "lonelyplanet.com",
          "tripadvisor.com"
        ]
      },
      {
        code: "920",
        name: "Biography & genealogy",
        keywords: [
          "biography",
          "memoir",
          "genealogy",
          "family history"
        ],
        domains: [
          "biography.com",
          "ancestry.com"
        ]
      },
      {
        code: "930",
        name: "History of ancient world",
        keywords: [
          "ancient",
          "archaeology",
          "rome",
          "greece",
          "egypt",
          "mesopotamia"
        ],
        domains: [
          "ancient.eu",
          "archaeology.org"
        ]
      },
      {
        code: "940",
        name: "History of Europe",
        keywords: [
          "european history",
          "europe",
          "ww1",
          "ww2",
          "britain",
          "germany",
          "france"
        ],
        domains: [
          "historyextra.com"
        ]
      },
      {
        code: "950",
        name: "History of Asia",
        keywords: [
          "asian history",
          "china",
          "japan",
          "korea",
          "india"
        ],
        domains: [
          "theaseanpost.com"
        ]
      },
      {
        code: "960",
        name: "History of Africa",
        keywords: [
          "african history",
          "africa",
          "colonial",
          "postcolonial"
        ],
        domains: [
          "africa.com"
        ]
      },
      {
        code: "970",
        name: "History of North America",
        keywords: [
          "american history",
          "united states",
          "canada",
          "mexico"
        ],
        domains: [
          "history.com",
          "smithsonianmag.com"
        ]
      },
      {
        code: "980",
        name: "History of South America",
        keywords: [
          "south america",
          "latin america",
          "andes",
          "inca"
        ],
        domains: [
          "bbc.com"
        ]
      },
      {
        code: "990",
        name: "History of other areas",
        keywords: [
          "world history",
          "australia",
          "antarctica",
          "oceania"
        ],
        domains: [
          "teara.govt.nz"
        ]
      }
    ]
  }
];

const DDC_DEFAULT_FOLDER = {
  code: "999",
  name: "Uncategorized"
};
