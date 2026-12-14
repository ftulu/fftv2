export type MediaItem = { title: string; href?: string };
export type ReadingYear = { year: number; films: MediaItem[]; series: MediaItem[]; books: MediaItem[] };

// Hand-kept list up to 2025. Films from 2026 on come from Letterboxd (src/lib/letterboxd.ts);
// series and books stay here. Copy Letterboxd films into this file at year end (RSS keeps ~50 entries).
export const readingYears: ReadingYear[] = [
  {
    "year": 2025,
    "films": [
      {
        "title": "Dune: Part Two",
        "href": "https://www.imdb.com/title/tt15239678/"
      },
      {
        "title": "Gladiator II",
        "href": "https://www.imdb.com/title/tt9218128/"
      },
      {
        "title": "Conclave",
        "href": "https://www.imdb.com/title/tt20215234/"
      },
      {
        "title": "Marty Supreme",
        "href": "https://www.imdb.com/title/tt32916440/"
      }
    ],
    "series": [
      {
        "title": "Chernobyl",
        "href": "https://www.imdb.com/title/tt7366338/"
      }
    ],
    "books": [
      {
        "title": "SPQR: A History of Ancient Rome | Mary Beard"
      },
      {
        "title": "Cumhuriyetin 100 Günü | Emrah Safa Gürkan"
      },
      {
        "title": "Taht ve İktidar | Dan Jones"
      }
    ]
  },
  {
    "year": 2024,
    "films": [
      {
        "title": "Oppenheimer",
        "href": "https://www.imdb.com/title/tt15398776/"
      },
      {
        "title": "Killers of the Flower Moon",
        "href": "https://www.imdb.com/title/tt5537002/"
      }
    ],
    "series": [
      {
        "title": "Shōgun",
        "href": "https://www.imdb.com/title/tt2788316/"
      }
    ],
    "books": [
      {
        "title": "Hangi Atatürk? | Attilâ İlhan"
      },
      {
        "title": "Tek Adam | Şevket Süreyya Aydemir"
      },
      {
        "title": "Cumhuriyetin 100 İsmi | Emrah Safa Gürkan"
      }
    ]
  },
  {
    "year": 2023,
    "films": [
      {
        "title": "Tonari no Totoro",
        "href": "https://www.imdb.com/title/tt0096283/"
      },
      {
        "title": "Kurak Günler",
        "href": "https://www.imdb.com/title/tt14859416/"
      },
      {
        "title": "Top Gun: Maverick",
        "href": "https://www.imdb.com/title/tt1745960/"
      },
      {
        "title": "The Menu",
        "href": "https://www.imdb.com/title/tt9764362/"
      },
      {
        "title": "Babel",
        "href": "https://www.imdb.com/title/tt0449467/"
      },
      {
        "title": "Bullet Train",
        "href": "https://www.imdb.com/title/tt12593682/"
      },
      {
        "title": "The Founder",
        "href": "https://www.imdb.com/title/tt4276820/"
      }
    ],
    "series": [
      {
        "title": "Dünya Bu",
        "href": "https://www.imdb.com/title/tt26547403/"
      },
      {
        "title": "Blue Eyed Samurai",
        "href": "https://www.imdb.com/title/tt13309742/"
      },
      {
        "title": "See",
        "href": "https://www.imdb.com/title/tt7949218/"
      },
      {
        "title": "Ted Lasso",
        "href": "https://www.imdb.com/title/tt10986410/"
      },
      {
        "title": "Borgia",
        "href": "https://www.imdb.com/title/tt1736341/"
      }
    ],
    "books": [
      {
        "title": "Bir Osmanlı Askerinin Sıradışı Anıları 1688-1700 / Temeşvarlı Osman Ağa | Ekim Yayınları"
      },
      {
        "title": "Ezbere Yaşayanlar; Vazgeçemediğimiz Alışkanlıklarımızın Kökenleri | Emrah Safa Gürkan"
      }
    ]
  },
  {
    "year": 2022,
    "films": [
      {
        "title": "Incendies",
        "href": "https://www.imdb.com/title/tt1255953/"
      },
      {
        "title": "Star Wars: Episode II - Attack of the Clones",
        "href": "https://www.imdb.com/title/tt0121765/"
      },
      {
        "title": "Star Wars: Episode I - The Phantom Menace",
        "href": "https://www.imdb.com/title/tt0120915/"
      },
      {
        "title": "The Power of the Dog",
        "href": "https://www.imdb.com/title/tt10293406/"
      },
      {
        "title": "The Batman",
        "href": "https://www.imdb.com/title/tt1877830/"
      },
      {
        "title": "The Mitchells vs the Machines",
        "href": "https://www.imdb.com/title/tt7979580/"
      },
      {
        "title": "The Lighthouse",
        "href": "https://www.imdb.com/title/tt7984734/"
      },
      {
        "title": "Spider-Man: Into the Spider-Verse",
        "href": "https://www.imdb.com/title/tt4633694/"
      },
      {
        "title": "The Last Duel",
        "href": "https://www.imdb.com/title/tt4244994/"
      },
      {
        "title": "Nobody",
        "href": "https://www.imdb.com/title/tt7888964/"
      },
      {
        "title": "Don't Look Up",
        "href": "https://www.imdb.com/title/tt11286314/"
      }
    ],
    "series": [
      {
        "title": "House of the Dragon",
        "href": "https://www.imdb.com/title/tt11198330/"
      },
      {
        "title": "Invincible",
        "href": "https://www.imdb.com/title/tt6741278/"
      },
      {
        "title": "Star Wars: The Clone Wars",
        "href": "https://www.imdb.com/title/tt0458290/"
      },
      {
        "title": "Ersan Kuneri",
        "href": "https://www.imdb.com/title/tt13238304/"
      },
      {
        "title": "Succession",
        "href": "https://www.imdb.com/title/tt7660850/"
      }
    ],
    "books": [
      {
        "title": "Pirates for the Sultan: Holy War, Booty and Slavery in the Ottoman Mediterranean | Emrah Safa Gürkan"
      }
    ]
  },
  {
    "year": 2021,
    "films": [
      {
        "title": "Dune: Part One",
        "href": "https://www.imdb.com/title/tt1160419/"
      },
      {
        "title": "No Time to Die",
        "href": "https://www.imdb.com/title/tt2382320/"
      },
      {
        "title": "Venom",
        "href": "https://www.imdb.com/title/tt1270797/"
      },
      {
        "title": "Beni Çok Sev",
        "href": "https://www.imdb.com/title/tt13161356/"
      },
      {
        "title": "The Social Network",
        "href": "https://www.imdb.com/title/tt1285016/"
      },
      {
        "title": "Noah Land",
        "href": "https://www.imdb.com/title/tt8090580/"
      },
      {
        "title": "Green Book",
        "href": "https://www.imdb.com/title/tt6966692/"
      },
      {
        "title": "The Fighter",
        "href": "https://www.imdb.com/title/tt0964517/"
      },
      {
        "title": "The King",
        "href": "https://www.imdb.com/title/tt7984766/"
      }
    ],
    "series": [
      {
        "title": "Avatar: The Last Airbender",
        "href": "https://www.imdb.com/title/tt0417299/"
      },
      {
        "title": "The Legend of Korra",
        "href": "https://www.imdb.com/title/tt1695360/"
      },
      {
        "title": "The Last Czars",
        "href": "https://www.imdb.com/title/tt7949606/"
      },
      {
        "title": "How to Become a Tyrant",
        "href": "https://www.imdb.com/title/tt14832996/"
      }
    ],
    "books": [
      {
        "title": "The Crusades Through Arab Eyes | Amin Maalouf"
      },
      {
        "title": "Everybody Knows It: Right Answers to Wrong Questions in History | Emrah Safa Gürkan"
      },
      {
        "title": "HBR's 10 Must Reads on Managing Yourself | Harvard Business Review"
      },
      {
        "title": "The Age of Revolution: 1789-1848 | Eric J. Hobsbawm"
      },
      {
        "title": "Steve Jobs | Walter Isaacson"
      }
    ]
  }
];
