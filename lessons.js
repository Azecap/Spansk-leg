// ============================================================================
// SPANSK LEG - Lektionsdata (lessons.js)
// ============================================================================
// 8 temaer med 3 lektioner i hvert tema (6 ord pr. lektion = 144 ord i alt).
// Hvert tema får desuden automatisk en 4. lektion ("Tema-træning"), som blander
// tilfældige opgaver fra temaets gennemførte lektioner.
//
// Alle lektioner på alle niveauer bruger samme enkle opgavetype, så hvert nyt
// niveau udvider ordforrådet uden at gøre opgaverne sværere.
//
// Du kan nemt tilføje flere ord, lektioner eller temaer direkte på GitHub!
// ============================================================================

window.SPANSK_CURRICULUM = [
  {
    "id": "unit-1-dyr",
    "number": 1,
    "title": "Dyr",
    "subtitle": "Kæledyr, gård og vilde dyr",
    "icon": "🐶",
    "color": "#58CC02",
    "shadow": "#46A302",
    "lessons": [
      {
        "id": "unit-1-dyr-l1",
        "number": 1,
        "title": "Dyr 1",
        "words": [
          {
            "id": "perro",
            "es": "perro",
            "da": "hund",
            "emoji": "🐶",
            "bg": "#FFF3D6"
          },
          {
            "id": "gato",
            "es": "gato",
            "da": "kat",
            "emoji": "🐱",
            "bg": "#FFE6D5"
          },
          {
            "id": "pez",
            "es": "pez",
            "da": "fisk",
            "emoji": "🐟",
            "bg": "#DFF4FF"
          },
          {
            "id": "pajaro",
            "es": "pájaro",
            "da": "fugl",
            "emoji": "🐦",
            "bg": "#E3F7E8"
          },
          {
            "id": "leon",
            "es": "león",
            "da": "løve",
            "emoji": "🦁",
            "bg": "#FFF0C2"
          },
          {
            "id": "vaca",
            "es": "vaca",
            "da": "ko",
            "emoji": "🐄",
            "bg": "#EFE8FF"
          }
        ]
      },
      {
        "id": "unit-1-dyr-l2",
        "number": 2,
        "title": "Dyr 2",
        "words": [
          {
            "id": "cerdo",
            "es": "cerdo",
            "da": "gris",
            "emoji": "🐷",
            "bg": "#FFE4EE"
          },
          {
            "id": "caballo",
            "es": "caballo",
            "da": "hest",
            "emoji": "🐴",
            "bg": "#F5E6D3"
          },
          {
            "id": "oveja",
            "es": "oveja",
            "da": "får",
            "emoji": "🐑",
            "bg": "#EEF3F8"
          },
          {
            "id": "pato",
            "es": "pato",
            "da": "and",
            "emoji": "🦆",
            "bg": "#E0F7EE"
          },
          {
            "id": "conejo",
            "es": "conejo",
            "da": "kanin",
            "emoji": "🐰",
            "bg": "#F4EAFF"
          },
          {
            "id": "raton",
            "es": "ratón",
            "da": "mus",
            "emoji": "🐭",
            "bg": "#EFEFEF"
          }
        ]
      },
      {
        "id": "unit-1-dyr-l3",
        "number": 3,
        "title": "Dyr 3",
        "words": [
          {
            "id": "elefante",
            "es": "elefante",
            "da": "elefant",
            "emoji": "🐘",
            "bg": "#E6EEF8"
          },
          {
            "id": "mono",
            "es": "mono",
            "da": "abe",
            "emoji": "🐵",
            "bg": "#FAEAD6"
          },
          {
            "id": "oso",
            "es": "oso",
            "da": "bjørn",
            "emoji": "🐻",
            "bg": "#F4E2D2"
          },
          {
            "id": "rana",
            "es": "rana",
            "da": "frø",
            "emoji": "🐸",
            "bg": "#DFF8E0"
          },
          {
            "id": "tortuga",
            "es": "tortuga",
            "da": "skildpadde",
            "emoji": "🐢",
            "bg": "#E1F6EA"
          },
          {
            "id": "tigre",
            "es": "tigre",
            "da": "tiger",
            "emoji": "🐯",
            "bg": "#FFECD1"
          }
        ]
      }
    ]
  },
  {
    "id": "unit-2-mad",
    "number": 2,
    "title": "Mad & Drikke",
    "subtitle": "Frugt, grønt og livretter",
    "icon": "🍎",
    "color": "#FF9600",
    "shadow": "#D97C00",
    "lessons": [
      {
        "id": "unit-2-mad-l1",
        "number": 1,
        "title": "Mad 1",
        "words": [
          {
            "id": "manzana",
            "es": "manzana",
            "da": "æble",
            "emoji": "🍎",
            "bg": "#FFE3E3"
          },
          {
            "id": "platano",
            "es": "plátano",
            "da": "banan",
            "emoji": "🍌",
            "bg": "#FFF7CC"
          },
          {
            "id": "agua",
            "es": "agua",
            "da": "vand",
            "emoji": "💧",
            "bg": "#DCF2FF"
          },
          {
            "id": "leche",
            "es": "leche",
            "da": "mælk",
            "emoji": "🥛",
            "bg": "#EEF3F8"
          },
          {
            "id": "pan",
            "es": "pan",
            "da": "brød",
            "emoji": "🍞",
            "bg": "#FAE8D0"
          },
          {
            "id": "helado",
            "es": "helado",
            "da": "is",
            "emoji": "🍦",
            "bg": "#FFE6F2"
          }
        ]
      },
      {
        "id": "unit-2-mad-l2",
        "number": 2,
        "title": "Frugt & grønt",
        "words": [
          {
            "id": "fresa",
            "es": "fresa",
            "da": "jordbær",
            "emoji": "🍓",
            "bg": "#FFE1E6"
          },
          {
            "id": "uva",
            "es": "uva",
            "da": "drue",
            "emoji": "🍇",
            "bg": "#EFE3FF"
          },
          {
            "id": "pera",
            "es": "pera",
            "da": "pære",
            "emoji": "🍐",
            "bg": "#E7F7D8"
          },
          {
            "id": "zanahoria",
            "es": "zanahoria",
            "da": "gulerod",
            "emoji": "🥕",
            "bg": "#FFEBDC"
          },
          {
            "id": "tomate",
            "es": "tomate",
            "da": "tomat",
            "emoji": "🍅",
            "bg": "#FFE3DF"
          },
          {
            "id": "maiz",
            "es": "maíz",
            "da": "majs",
            "emoji": "🌽",
            "bg": "#FFF6CC"
          }
        ]
      },
      {
        "id": "unit-2-mad-l3",
        "number": 3,
        "title": "Lækker mad",
        "words": [
          {
            "id": "queso",
            "es": "queso",
            "da": "ost",
            "emoji": "🧀",
            "bg": "#FFF4C7"
          },
          {
            "id": "huevo",
            "es": "huevo",
            "da": "æg",
            "emoji": "🥚",
            "bg": "#F7F4EC"
          },
          {
            "id": "pastel",
            "es": "pastel",
            "da": "kage",
            "emoji": "🎂",
            "bg": "#FFE6F2",
            "accept": [
              "tarta"
            ]
          },
          {
            "id": "pizza",
            "es": "pizza",
            "da": "pizza",
            "emoji": "🍕",
            "bg": "#FFE9D6"
          },
          {
            "id": "sopa",
            "es": "sopa",
            "da": "suppe",
            "emoji": "🍲",
            "bg": "#FFECE0"
          },
          {
            "id": "zumo",
            "es": "zumo",
            "da": "juice",
            "emoji": "🧃",
            "bg": "#FFF3D1",
            "accept": [
              "jugo"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "unit-3-farver-tal",
    "number": 3,
    "title": "Farver & Tal",
    "subtitle": "Alle farver og tal 1–10",
    "icon": "🎨",
    "color": "#1CB0F6",
    "shadow": "#148EC8",
    "lessons": [
      {
        "id": "unit-3-farver-tal-l1",
        "number": 1,
        "title": "Farver & tal 1",
        "words": [
          {
            "id": "rojo",
            "es": "rojo",
            "da": "rød",
            "emoji": "🔴",
            "bg": "#FFE3E3"
          },
          {
            "id": "azul",
            "es": "azul",
            "da": "blå",
            "emoji": "🔵",
            "bg": "#DCEEFF"
          },
          {
            "id": "verde",
            "es": "verde",
            "da": "grøn",
            "emoji": "🟢",
            "bg": "#E0F8E0"
          },
          {
            "id": "amarillo",
            "es": "amarillo",
            "da": "gul",
            "emoji": "🟡",
            "bg": "#FFF8CC"
          },
          {
            "id": "uno",
            "es": "uno",
            "da": "et",
            "emoji": "1️⃣",
            "bg": "#EFE8FF",
            "accept": [
              "1",
              "un"
            ]
          },
          {
            "id": "dos",
            "es": "dos",
            "da": "to",
            "emoji": "2️⃣",
            "bg": "#FFE8D6",
            "accept": [
              "2"
            ]
          }
        ]
      },
      {
        "id": "unit-3-farver-tal-l2",
        "number": 2,
        "title": "Tal 3–8",
        "words": [
          {
            "id": "tres",
            "es": "tres",
            "da": "tre",
            "emoji": "3️⃣",
            "bg": "#E3F6FF",
            "accept": [
              "3"
            ]
          },
          {
            "id": "cuatro",
            "es": "cuatro",
            "da": "fire",
            "emoji": "4️⃣",
            "bg": "#E7F9E5",
            "accept": [
              "4"
            ]
          },
          {
            "id": "cinco",
            "es": "cinco",
            "da": "fem",
            "emoji": "5️⃣",
            "bg": "#FFF5CF",
            "accept": [
              "5"
            ]
          },
          {
            "id": "seis",
            "es": "seis",
            "da": "seks",
            "emoji": "6️⃣",
            "bg": "#FFE8E4",
            "accept": [
              "6"
            ]
          },
          {
            "id": "siete",
            "es": "siete",
            "da": "syv",
            "emoji": "7️⃣",
            "bg": "#F1E8FF",
            "accept": [
              "7"
            ]
          },
          {
            "id": "ocho",
            "es": "ocho",
            "da": "otte",
            "emoji": "8️⃣",
            "bg": "#E2F4F8",
            "accept": [
              "8"
            ]
          }
        ]
      },
      {
        "id": "unit-3-farver-tal-l3",
        "number": 3,
        "title": "Flere farver & tal",
        "words": [
          {
            "id": "nueve",
            "es": "nueve",
            "da": "ni",
            "emoji": "9️⃣",
            "bg": "#FFEAD6",
            "accept": [
              "9"
            ]
          },
          {
            "id": "diez",
            "es": "diez",
            "da": "ti",
            "emoji": "🔟",
            "bg": "#E4F0FF",
            "accept": [
              "10"
            ]
          },
          {
            "id": "negro",
            "es": "negro",
            "da": "sort",
            "emoji": "⚫",
            "bg": "#E7E9EC"
          },
          {
            "id": "blanco",
            "es": "blanco",
            "da": "hvid",
            "emoji": "⚪",
            "bg": "#F2F4F7"
          },
          {
            "id": "naranja",
            "es": "naranja",
            "da": "orange",
            "emoji": "🟠",
            "bg": "#FFECD9"
          },
          {
            "id": "morado",
            "es": "morado",
            "da": "lilla",
            "emoji": "🟣",
            "bg": "#F1E3FF",
            "accept": [
              "violeta"
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "unit-4-natur",
    "number": 4,
    "title": "Natur & Verden",
    "subtitle": "Sol, vejr, hav og skov",
    "icon": "☀️",
    "color": "#CE82FF",
    "shadow": "#A55EEA",
    "lessons": [
      {
        "id": "unit-4-natur-l1",
        "number": 1,
        "title": "Natur 1",
        "words": [
          {
            "id": "sol",
            "es": "sol",
            "da": "sol",
            "emoji": "☀️",
            "bg": "#FFF5C2"
          },
          {
            "id": "luna",
            "es": "luna",
            "da": "måne",
            "emoji": "🌙",
            "bg": "#EAE8FF"
          },
          {
            "id": "casa",
            "es": "casa",
            "da": "hus",
            "emoji": "🏠",
            "bg": "#FFE8D6"
          },
          {
            "id": "arbol",
            "es": "árbol",
            "da": "træ",
            "emoji": "🌳",
            "bg": "#DFF7E3"
          },
          {
            "id": "flor",
            "es": "flor",
            "da": "blomst",
            "emoji": "🌸",
            "bg": "#FFE4F0"
          },
          {
            "id": "estrella",
            "es": "estrella",
            "da": "stjerne",
            "emoji": "⭐",
            "bg": "#FFF8CC"
          }
        ]
      },
      {
        "id": "unit-4-natur-l2",
        "number": 2,
        "title": "Vejr & himmel",
        "words": [
          {
            "id": "nube",
            "es": "nube",
            "da": "sky",
            "emoji": "☁️",
            "bg": "#EBF4FC"
          },
          {
            "id": "lluvia",
            "es": "lluvia",
            "da": "regn",
            "emoji": "🌧️",
            "bg": "#DFEFFC"
          },
          {
            "id": "nieve",
            "es": "nieve",
            "da": "sne",
            "emoji": "❄️",
            "bg": "#E6F7FF"
          },
          {
            "id": "viento",
            "es": "viento",
            "da": "vind",
            "emoji": "💨",
            "bg": "#EEF5F8"
          },
          {
            "id": "fuego",
            "es": "fuego",
            "da": "ild",
            "emoji": "🔥",
            "bg": "#FFE7D6"
          },
          {
            "id": "arcoiris",
            "es": "arcoíris",
            "da": "regnbue",
            "emoji": "🌈",
            "bg": "#FFF2F8"
          }
        ]
      },
      {
        "id": "unit-4-natur-l3",
        "number": 3,
        "title": "Land & vand",
        "words": [
          {
            "id": "mar",
            "es": "mar",
            "da": "hav",
            "emoji": "🌊",
            "bg": "#DDF3FF"
          },
          {
            "id": "montana",
            "es": "montaña",
            "da": "bjerg",
            "emoji": "⛰️",
            "bg": "#E8EEF2"
          },
          {
            "id": "bosque",
            "es": "bosque",
            "da": "skov",
            "emoji": "🌲",
            "bg": "#DFF5E4"
          },
          {
            "id": "playa",
            "es": "playa",
            "da": "strand",
            "emoji": "🏖️",
            "bg": "#FFF5D6"
          },
          {
            "id": "isla",
            "es": "isla",
            "da": "ø",
            "emoji": "🏝️",
            "bg": "#E3F8F0"
          },
          {
            "id": "hoja",
            "es": "hoja",
            "da": "blad",
            "emoji": "🍃",
            "bg": "#E3F7DF"
          }
        ]
      }
    ]
  },
  {
    "id": "unit-5-ting",
    "number": 5,
    "title": "Biler & Ting",
    "subtitle": "Køretøjer, legetøj og ting",
    "icon": "🚗",
    "color": "#FF6B6B",
    "shadow": "#D94B4B",
    "lessons": [
      {
        "id": "unit-5-ting-l1",
        "number": 1,
        "title": "Ting 1",
        "words": [
          {
            "id": "coche",
            "es": "coche",
            "da": "bil",
            "emoji": "🚗",
            "bg": "#FFE3E3"
          },
          {
            "id": "tren",
            "es": "tren",
            "da": "tog",
            "emoji": "🚂",
            "bg": "#E3F2FF"
          },
          {
            "id": "barco",
            "es": "barco",
            "da": "skib",
            "emoji": "⛵",
            "bg": "#DCF6FF"
          },
          {
            "id": "avion",
            "es": "avión",
            "da": "fly",
            "emoji": "✈️",
            "bg": "#ECEBFF"
          },
          {
            "id": "pelota",
            "es": "pelota",
            "da": "bold",
            "emoji": "⚽",
            "bg": "#E6F8E6"
          },
          {
            "id": "libro",
            "es": "libro",
            "da": "bog",
            "emoji": "📖",
            "bg": "#FFF2D6"
          }
        ]
      },
      {
        "id": "unit-5-ting-l2",
        "number": 2,
        "title": "På farten",
        "words": [
          {
            "id": "bici",
            "es": "bici",
            "da": "cykel",
            "emoji": "🚲",
            "bg": "#E5F5FF",
            "accept": [
              "bicicleta"
            ]
          },
          {
            "id": "bus",
            "es": "bus",
            "da": "bus",
            "emoji": "🚌",
            "bg": "#FFF4D1",
            "accept": [
              "autobús",
              "autobus"
            ]
          },
          {
            "id": "taxi",
            "es": "taxi",
            "da": "taxa",
            "emoji": "🚕",
            "bg": "#FFF7C7"
          },
          {
            "id": "camion",
            "es": "camión",
            "da": "lastbil",
            "emoji": "🚚",
            "bg": "#FFE9DC"
          },
          {
            "id": "moto",
            "es": "moto",
            "da": "motorcykel",
            "emoji": "🏍️",
            "bg": "#F0EAFF"
          },
          {
            "id": "cohete",
            "es": "cohete",
            "da": "raket",
            "emoji": "🚀",
            "bg": "#E6EEFF"
          }
        ]
      },
      {
        "id": "unit-5-ting-l3",
        "number": 3,
        "title": "Legetøj & ting",
        "words": [
          {
            "id": "globo",
            "es": "globo",
            "da": "ballon",
            "emoji": "🎈",
            "bg": "#FFE4E8"
          },
          {
            "id": "regalo",
            "es": "regalo",
            "da": "gave",
            "emoji": "🎁",
            "bg": "#FFF0DB"
          },
          {
            "id": "tambor",
            "es": "tambor",
            "da": "tromme",
            "emoji": "🥁",
            "bg": "#FFE8DF"
          },
          {
            "id": "corona",
            "es": "corona",
            "da": "krone",
            "emoji": "👑",
            "bg": "#FFF6CC"
          },
          {
            "id": "llave",
            "es": "llave",
            "da": "nøgle",
            "emoji": "🔑",
            "bg": "#FAF1D6"
          },
          {
            "id": "reloj",
            "es": "reloj",
            "da": "ur",
            "emoji": "⏰",
            "bg": "#FFE4E4"
          }
        ]
      }
    ]
  },
  {
    "id": "unit-6-kroppen",
    "number": 6,
    "title": "Kroppen",
    "subtitle": "Ansigt, hænder og krop",
    "icon": "🖐️",
    "color": "#00B894",
    "shadow": "#008F72",
    "lessons": [
      {
        "id": "unit-6-kroppen-l1",
        "number": 1,
        "title": "Ansigtet",
        "words": [
          {
            "id": "ojo",
            "es": "ojo",
            "da": "øje",
            "emoji": "👁️",
            "bg": "#E4F3FF"
          },
          {
            "id": "nariz",
            "es": "nariz",
            "da": "næse",
            "emoji": "👃",
            "bg": "#FFF0DE"
          },
          {
            "id": "boca",
            "es": "boca",
            "da": "mund",
            "emoji": "👄",
            "bg": "#FFE3EA"
          },
          {
            "id": "oreja",
            "es": "oreja",
            "da": "øre",
            "emoji": "👂",
            "bg": "#FFF2DC"
          },
          {
            "id": "diente",
            "es": "diente",
            "da": "tand",
            "emoji": "🦷",
            "bg": "#EEF5FA"
          },
          {
            "id": "lengua",
            "es": "lengua",
            "da": "tunge",
            "emoji": "👅",
            "bg": "#FFE5EC"
          }
        ]
      },
      {
        "id": "unit-6-kroppen-l2",
        "number": 2,
        "title": "Hænder & fødder",
        "words": [
          {
            "id": "mano",
            "es": "mano",
            "da": "hånd",
            "emoji": "🖐️",
            "bg": "#FFF1D6"
          },
          {
            "id": "pie",
            "es": "pie",
            "da": "fod",
            "emoji": "🦶",
            "bg": "#FFEEDB"
          },
          {
            "id": "brazo",
            "es": "brazo",
            "da": "arm",
            "emoji": "💪",
            "bg": "#FFF3D6"
          },
          {
            "id": "pierna",
            "es": "pierna",
            "da": "ben",
            "emoji": "🦵",
            "bg": "#FFE9D6"
          },
          {
            "id": "dedo",
            "es": "dedo",
            "da": "finger",
            "emoji": "☝️",
            "bg": "#FFF4DC"
          },
          {
            "id": "una",
            "es": "uña",
            "da": "negl",
            "emoji": "💅",
            "bg": "#FFE6F2"
          }
        ]
      },
      {
        "id": "unit-6-kroppen-l3",
        "number": 3,
        "title": "Mere om kroppen",
        "words": [
          {
            "id": "corazon",
            "es": "corazón",
            "da": "hjerte",
            "emoji": "❤️",
            "bg": "#FFE2E2"
          },
          {
            "id": "hueso",
            "es": "hueso",
            "da": "knogle",
            "emoji": "🦴",
            "bg": "#F2F4F7"
          },
          {
            "id": "cerebro",
            "es": "cerebro",
            "da": "hjerne",
            "emoji": "🧠",
            "bg": "#FFE8F0"
          },
          {
            "id": "cara",
            "es": "cara",
            "da": "ansigt",
            "emoji": "🙂",
            "bg": "#FFF6CC"
          },
          {
            "id": "puno",
            "es": "puño",
            "da": "næve",
            "emoji": "✊",
            "bg": "#FFF0D6"
          },
          {
            "id": "barba",
            "es": "barba",
            "da": "skæg",
            "emoji": "🧔",
            "bg": "#F2E9DF"
          }
        ]
      }
    ]
  },
  {
    "id": "unit-7-toej",
    "number": 7,
    "title": "Tøj",
    "subtitle": "Trøje, sko, hat og taske",
    "icon": "👕",
    "color": "#6C5CE7",
    "shadow": "#5241C7",
    "lessons": [
      {
        "id": "unit-7-toej-l1",
        "number": 1,
        "title": "Hverdagstøj",
        "words": [
          {
            "id": "camisa",
            "es": "camisa",
            "da": "trøje",
            "emoji": "👕",
            "bg": "#E1F2FF"
          },
          {
            "id": "pantalon",
            "es": "pantalón",
            "da": "bukser",
            "emoji": "👖",
            "bg": "#E4ECFF"
          },
          {
            "id": "zapato",
            "es": "zapato",
            "da": "sko",
            "emoji": "👞",
            "bg": "#F4E8DC"
          },
          {
            "id": "gorra",
            "es": "gorra",
            "da": "kasket",
            "emoji": "🧢",
            "bg": "#E1F0FF"
          },
          {
            "id": "vestido",
            "es": "vestido",
            "da": "kjole",
            "emoji": "👗",
            "bg": "#E3F6FA"
          },
          {
            "id": "abrigo",
            "es": "abrigo",
            "da": "jakke",
            "emoji": "🧥",
            "bg": "#F6E9DC"
          }
        ]
      },
      {
        "id": "unit-7-toej-l2",
        "number": 2,
        "title": "Varmt & ude",
        "words": [
          {
            "id": "bota",
            "es": "bota",
            "da": "støvle",
            "emoji": "👢",
            "bg": "#F5E5D6"
          },
          {
            "id": "bufanda",
            "es": "bufanda",
            "da": "halstørklæde",
            "emoji": "🧣",
            "bg": "#FFE5E5"
          },
          {
            "id": "guante",
            "es": "guante",
            "da": "handske",
            "emoji": "🧤",
            "bg": "#E2F7EE"
          },
          {
            "id": "calcetin",
            "es": "calcetín",
            "da": "sok",
            "emoji": "🧦",
            "bg": "#FFF1DC"
          },
          {
            "id": "gafas",
            "es": "gafas",
            "da": "briller",
            "emoji": "👓",
            "bg": "#EEF3F8"
          },
          {
            "id": "bolso",
            "es": "bolso",
            "da": "taske",
            "emoji": "👜",
            "bg": "#FFE6EE"
          }
        ]
      },
      {
        "id": "unit-7-toej-l3",
        "number": 3,
        "title": "Tilbehør",
        "words": [
          {
            "id": "sombrero",
            "es": "sombrero",
            "da": "hat",
            "emoji": "🎩",
            "bg": "#ECEEF2"
          },
          {
            "id": "mochila",
            "es": "mochila",
            "da": "rygsæk",
            "emoji": "🎒",
            "bg": "#FFE5E0"
          },
          {
            "id": "corbata",
            "es": "corbata",
            "da": "slips",
            "emoji": "👔",
            "bg": "#E4F0FF"
          },
          {
            "id": "anillo",
            "es": "anillo",
            "da": "ring",
            "emoji": "💍",
            "bg": "#E6F4FF"
          },
          {
            "id": "lazo",
            "es": "lazo",
            "da": "sløjfe",
            "emoji": "🎀",
            "bg": "#FFE6F2"
          },
          {
            "id": "paraguas",
            "es": "paraguas",
            "da": "paraply",
            "emoji": "☂️",
            "bg": "#EFE6FF"
          }
        ]
      }
    ]
  },
  {
    "id": "unit-8-hjemmet",
    "number": 8,
    "title": "Hjemmet",
    "subtitle": "Møbler, køkken og ting i huset",
    "icon": "🛋️",
    "color": "#E17055",
    "shadow": "#C0553D",
    "lessons": [
      {
        "id": "unit-8-hjemmet-l1",
        "number": 1,
        "title": "Møbler",
        "words": [
          {
            "id": "cama",
            "es": "cama",
            "da": "seng",
            "emoji": "🛏️",
            "bg": "#E8EEFF"
          },
          {
            "id": "silla",
            "es": "silla",
            "da": "stol",
            "emoji": "🪑",
            "bg": "#F5EAE0"
          },
          {
            "id": "sofa",
            "es": "sofá",
            "da": "sofa",
            "emoji": "🛋️",
            "bg": "#FFE8E3"
          },
          {
            "id": "puerta",
            "es": "puerta",
            "da": "dør",
            "emoji": "🚪",
            "bg": "#F6E7D8"
          },
          {
            "id": "ventana",
            "es": "ventana",
            "da": "vindue",
            "emoji": "🪟",
            "bg": "#E1F4FF"
          },
          {
            "id": "espejo",
            "es": "espejo",
            "da": "spejl",
            "emoji": "🪞",
            "bg": "#EBF5FA"
          }
        ]
      },
      {
        "id": "unit-8-hjemmet-l2",
        "number": 2,
        "title": "I køkkenet",
        "words": [
          {
            "id": "taza",
            "es": "taza",
            "da": "kop",
            "emoji": "☕",
            "bg": "#F4EBE3"
          },
          {
            "id": "plato",
            "es": "plato",
            "da": "tallerken",
            "emoji": "🍽️",
            "bg": "#EEF2F6"
          },
          {
            "id": "cuchara",
            "es": "cuchara",
            "da": "ske",
            "emoji": "🥄",
            "bg": "#EFF3F7"
          },
          {
            "id": "cuchillo",
            "es": "cuchillo",
            "da": "kniv",
            "emoji": "🔪",
            "bg": "#EAEFF5"
          },
          {
            "id": "cuenco",
            "es": "cuenco",
            "da": "skål",
            "emoji": "🥣",
            "bg": "#E3F6EE"
          },
          {
            "id": "sarten",
            "es": "sartén",
            "da": "pande",
            "emoji": "🍳",
            "bg": "#FFF3D9"
          }
        ]
      },
      {
        "id": "unit-8-hjemmet-l3",
        "number": 3,
        "title": "Ting i huset",
        "words": [
          {
            "id": "jabon",
            "es": "jabón",
            "da": "sæbe",
            "emoji": "🧼",
            "bg": "#FFE8F2"
          },
          {
            "id": "escoba",
            "es": "escoba",
            "da": "kost",
            "emoji": "🧹",
            "bg": "#FAF0D9"
          },
          {
            "id": "vela",
            "es": "vela",
            "da": "lys",
            "emoji": "🕯️",
            "bg": "#FFF4D4"
          },
          {
            "id": "lampara",
            "es": "lámpara",
            "da": "lampe",
            "emoji": "💡",
            "bg": "#FFF8CC"
          },
          {
            "id": "telefono",
            "es": "teléfono",
            "da": "telefon",
            "emoji": "📱",
            "bg": "#E5F0FF"
          },
          {
            "id": "tijeras",
            "es": "tijeras",
            "da": "saks",
            "emoji": "✂️",
            "bg": "#FFE5E5"
          }
        ]
      }
    ]
  }
];
