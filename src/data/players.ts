import player1 from "@/assets/player-1.jpg";
import player2 from "@/assets/player-2.jpg";
import player3 from "@/assets/player-3.jpg";
import player4 from "@/assets/player-4.jpg";
import player5 from "@/assets/player-5.jpg";
import player6 from "@/assets/player-6.jpg";
import player7 from "@/assets/player-7.jpg";
import player8 from "@/assets/player-8.jpg";
import player9 from "@/assets/player-9.jpg";
import player10 from "@/assets/player-10.jpg";

export interface Transfer {
  season: string;
  from: string;
  to: string;
  fee?: string;
  type: "Permanent" | "Loan" | "Free" | "Youth";
}

export interface PersonalDetails {
  fullName: string;
  dateOfBirth: string;
  placeOfBirth: string;
  height: string;
  weight: string;
  preferredFoot: string;
  languages: string[];
  contractUntil: string;
  marketValue: string;
}

export interface CareerStats {
  club: string;
  seasons: string;
  appearances: number;
  goals: number;
  assists: number;
}

export interface Player {
  id: string;
  name: string;
  position: string;
  nationality: string;
  age: number;
  image: string;
  goals: number;
  assists: number;
  appearances: number;
  bio: string;
  profile: string;
  cvUrl?: string;
  personalDetails: PersonalDetails;
  transfers: Transfer[];
  careerHistory: CareerStats[];
}

export const players: Player[] = [
  {
    id: "marcus-johnson",
    name: "Marcus Johnson",
    position: "Forward",
    nationality: "England",
    age: 24,
    image: player1,
    goals: 87,
    assists: 34,
    appearances: 192,
    bio: "A prolific striker with exceptional pace and clinical finishing. Marcus has been a standout performer in the Premier League for three consecutive seasons, earning international recognition.",
    profile: "Marcus Johnson is a dynamic forward who burst onto the professional scene at age 17 with his hometown club, quickly establishing himself as one of the most exciting young talents in English football. Known for his explosive acceleration, intelligent movement off the ball, and deadly accuracy in front of goal, Marcus has consistently ranked among the top scorers in his league. Off the pitch, he is an ambassador for youth sports initiatives and regularly participates in community coaching programmes. He is represented exclusively by Solokra Management Firm.",
    cvUrl: "/cv/marcus-johnson.pdf",
    personalDetails: {
      fullName: "Marcus David Johnson",
      dateOfBirth: "14 March 2002",
      placeOfBirth: "Manchester, England",
      height: "1.83m (6'0\")",
      weight: "78 kg",
      preferredFoot: "Right",
      languages: ["English"],
      contractUntil: "June 2028",
      marketValue: "€45M",
    },
    transfers: [
      { season: "2019", from: "Manchester City Academy", to: "Manchester City", type: "Youth" },
      { season: "2021", from: "Manchester City", to: "Southampton FC", fee: "Loan", type: "Loan" },
      { season: "2022", from: "Manchester City", to: "Brighton & Hove Albion", fee: "€18M", type: "Permanent" },
      { season: "2024", from: "Brighton & Hove Albion", to: "Tottenham Hotspur", fee: "€38M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Manchester City U21", seasons: "2018–2020", appearances: 34, goals: 22, assists: 8 },
      { club: "Southampton FC (Loan)", seasons: "2021–2022", appearances: 32, goals: 14, assists: 5 },
      { club: "Brighton & Hove Albion", seasons: "2022–2024", appearances: 78, goals: 35, assists: 12 },
      { club: "Tottenham Hotspur", seasons: "2024–Present", appearances: 48, goals: 16, assists: 9 },
    ],
  },
  {
    id: "alejandro-silva",
    name: "Alejandro Silva",
    position: "Midfielder",
    nationality: "Brazil",
    age: 27,
    image: player2,
    goals: 45,
    assists: 78,
    appearances: 230,
    bio: "A creative maestro who controls the tempo of every match. Alejandro's vision and passing range make him one of the most sought-after midfielders in world football.",
    profile: "Born in São Paulo, Alejandro Silva developed his craft in the renowned Brazilian futsal system before transitioning to professional football. His exceptional technical ability, 360-degree awareness, and metronomic passing have drawn comparisons to some of Brazil's greatest playmakers. A two-time league champion and national team regular, Alejandro combines flair with work rate, covering more ground per match than almost any midfielder in Europe. Away from the game, he is passionate about music production and philanthropy in his home community.",
    cvUrl: "/cv/alejandro-silva.pdf",
    personalDetails: {
      fullName: "Alejandro Matheus Silva Ferreira",
      dateOfBirth: "22 July 1999",
      placeOfBirth: "São Paulo, Brazil",
      height: "1.76m (5'9\")",
      weight: "72 kg",
      preferredFoot: "Left",
      languages: ["Portuguese", "Spanish", "English"],
      contractUntil: "June 2027",
      marketValue: "€60M",
    },
    transfers: [
      { season: "2017", from: "São Paulo FC Academy", to: "São Paulo FC", type: "Youth" },
      { season: "2019", from: "São Paulo FC", to: "SL Benfica", fee: "€12M", type: "Permanent" },
      { season: "2022", from: "SL Benfica", to: "Real Betis", fee: "€28M", type: "Permanent" },
      { season: "2024", from: "Real Betis", to: "Atlético Madrid", fee: "€52M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "São Paulo FC", seasons: "2017–2019", appearances: 58, goals: 8, assists: 18 },
      { club: "SL Benfica", seasons: "2019–2022", appearances: 96, goals: 15, assists: 32 },
      { club: "Real Betis", seasons: "2022–2024", appearances: 64, goals: 18, assists: 22 },
      { club: "Atlético Madrid", seasons: "2024–Present", appearances: 12, goals: 4, assists: 6 },
    ],
  },
  {
    id: "daniel-kofi",
    name: "Daniel Kofi",
    position: "Goalkeeper",
    nationality: "Ghana",
    age: 29,
    image: player3,
    goals: 0,
    assists: 2,
    appearances: 310,
    bio: "An imposing presence between the posts, Daniel combines incredible reflexes with commanding aerial ability. A serial winner with multiple league titles to his name.",
    profile: "Daniel Kofi is widely regarded as one of the finest goalkeepers on the African continent and a formidable force in European club football. Standing at 6'4\", his remarkable wingspan and lightning-fast reflexes make him a nightmare for opposition strikers. Daniel captained his national team at the Africa Cup of Nations and has kept over 120 clean sheets across his professional career. He is known for his composure under pressure and exceptional distribution, effectively acting as an extra outfield player. Daniel is a dedicated family man and an advocate for mental health awareness in sport.",
    cvUrl: "/cv/daniel-kofi.pdf",
    personalDetails: {
      fullName: "Daniel Kwame Kofi",
      dateOfBirth: "5 January 1997",
      placeOfBirth: "Accra, Ghana",
      height: "1.93m (6'4\")",
      weight: "88 kg",
      preferredFoot: "Right",
      languages: ["English", "Twi", "French"],
      contractUntil: "June 2027",
      marketValue: "€30M",
    },
    transfers: [
      { season: "2015", from: "Accra Hearts of Oak", to: "Accra Hearts of Oak", type: "Youth" },
      { season: "2017", from: "Accra Hearts of Oak", to: "FC Lorient", fee: "€2M", type: "Permanent" },
      { season: "2019", from: "FC Lorient", to: "AS Monaco", fee: "€8M", type: "Permanent" },
      { season: "2022", from: "AS Monaco", to: "Leicester City", fee: "€18M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Accra Hearts of Oak", seasons: "2015–2017", appearances: 52, goals: 0, assists: 0 },
      { club: "FC Lorient", seasons: "2017–2019", appearances: 68, goals: 0, assists: 0 },
      { club: "AS Monaco", seasons: "2019–2022", appearances: 98, goals: 0, assists: 1 },
      { club: "Leicester City", seasons: "2022–Present", appearances: 92, goals: 0, assists: 1 },
    ],
  },
  {
    id: "lucas-berg",
    name: "Lucas Berg",
    position: "Defender",
    nationality: "Germany",
    age: 22,
    image: player4,
    goals: 12,
    assists: 25,
    appearances: 145,
    bio: "A modern full-back who combines defensive solidity with attacking flair. Lucas is one of the brightest young talents in European football.",
    profile: "Lucas Berg emerged from the Bundesliga youth academy system as a teenager with a rare blend of defensive discipline and creative attacking instincts. His overlapping runs, pinpoint crosses, and ability to recover quickly have earned him a spot in his national team setup at just 22 years old. Lucas is technically gifted on the ball and comfortable playing in multiple defensive positions. He is a keen student of the game, studying tactical analysis in his spare time, and aspires to move into coaching after his playing career.",
    cvUrl: "/cv/lucas-berg.pdf",
    personalDetails: {
      fullName: "Lucas Maximilian Berg",
      dateOfBirth: "9 November 2003",
      placeOfBirth: "Munich, Germany",
      height: "1.81m (5'11\")",
      weight: "75 kg",
      preferredFoot: "Right",
      languages: ["German", "English"],
      contractUntil: "June 2029",
      marketValue: "€35M",
    },
    transfers: [
      { season: "2020", from: "Bayern Munich Academy", to: "Bayern Munich II", type: "Youth" },
      { season: "2022", from: "Bayern Munich", to: "SC Freiburg", fee: "Loan", type: "Loan" },
      { season: "2023", from: "Bayern Munich", to: "Bayer Leverkusen", fee: "€22M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Bayern Munich II", seasons: "2020–2022", appearances: 38, goals: 3, assists: 10 },
      { club: "SC Freiburg (Loan)", seasons: "2022–2023", appearances: 30, goals: 2, assists: 7 },
      { club: "Bayer Leverkusen", seasons: "2023–Present", appearances: 77, goals: 7, assists: 8 },
    ],
  },
  {
    id: "ethan-calloway",
    name: "Ethan Calloway",
    position: "Midfielder",
    nationality: "Scotland",
    age: 25,
    image: player5,
    goals: 32,
    assists: 61,
    appearances: 178,
    bio: "A tireless box-to-box midfielder known for his engine and late runs into the box. Ethan has become a key figure in his national team's resurgence on the international stage.",
    profile: "Ethan Calloway is a tenacious and versatile midfielder whose relentless energy and tactical intelligence have made him indispensable to every team he has represented. Raised in Glasgow, he joined a professional academy at 14 and made his senior debut at 18. Ethan's ability to break up play, carry the ball forward, and arrive in the box at the perfect moment sets him apart. He has been instrumental in Scotland's improved performances in major tournament qualifiers and is seen as a future captain. Off the pitch, he is involved in grassroots football development across Scotland.",
    cvUrl: "/cv/ethan-calloway.pdf",
    personalDetails: {
      fullName: "Ethan James Calloway",
      dateOfBirth: "18 August 2001",
      placeOfBirth: "Glasgow, Scotland",
      height: "1.80m (5'11\")",
      weight: "76 kg",
      preferredFoot: "Right",
      languages: ["English"],
      contractUntil: "June 2028",
      marketValue: "€28M",
    },
    transfers: [
      { season: "2019", from: "Celtic FC Academy", to: "Celtic FC", type: "Youth" },
      { season: "2021", from: "Celtic FC", to: "Rangers FC", fee: "Free", type: "Free" },
      { season: "2023", from: "Rangers FC", to: "Leeds United", fee: "€14M", type: "Permanent" },
      { season: "2025", from: "Leeds United", to: "Aston Villa", fee: "€24M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Celtic FC", seasons: "2019–2021", appearances: 48, goals: 6, assists: 14 },
      { club: "Rangers FC", seasons: "2021–2023", appearances: 62, goals: 12, assists: 22 },
      { club: "Leeds United", seasons: "2023–2025", appearances: 54, goals: 10, assists: 18 },
      { club: "Aston Villa", seasons: "2025–Present", appearances: 14, goals: 4, assists: 7 },
    ],
  },
  {
    id: "nikolas-petrov",
    name: "Nikolas Petrov",
    position: "Forward",
    nationality: "Croatia",
    age: 23,
    image: player6,
    goals: 54,
    assists: 19,
    appearances: 132,
    bio: "A versatile attacker comfortable across the front line. Nikolas possesses blistering speed and an eye for the spectacular, making him a fans' favourite wherever he plays.",
    profile: "Nikolas Petrov is an electrifying young forward whose pace, skill, and audacious finishing have thrilled fans across Europe. Growing up on the Dalmatian coast, he honed his abilities in street football before being scouted by a top Croatian academy. Nikolas can play on either wing or through the centre, and his unpredictability makes him virtually unplayable on his day. He has already netted spectacular goals in continental competition and is tipped for a move to one of Europe's elite clubs. He is passionate about marine conservation and supports ocean cleanup initiatives.",
    cvUrl: "/cv/nikolas-petrov.pdf",
    personalDetails: {
      fullName: "Nikolas Ivan Petrov",
      dateOfBirth: "3 April 2003",
      placeOfBirth: "Split, Croatia",
      height: "1.79m (5'10\")",
      weight: "73 kg",
      preferredFoot: "Left",
      languages: ["Croatian", "English", "Italian"],
      contractUntil: "June 2028",
      marketValue: "€40M",
    },
    transfers: [
      { season: "2020", from: "Hajduk Split Academy", to: "Hajduk Split", type: "Youth" },
      { season: "2022", from: "Hajduk Split", to: "Atalanta BC", fee: "€8M", type: "Permanent" },
      { season: "2024", from: "Atalanta BC", to: "SSC Napoli", fee: "€32M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Hajduk Split", seasons: "2020–2022", appearances: 44, goals: 16, assists: 5 },
      { club: "Atalanta BC", seasons: "2022–2024", appearances: 62, goals: 26, assists: 10 },
      { club: "SSC Napoli", seasons: "2024–Present", appearances: 26, goals: 12, assists: 4 },
    ],
  },
  {
    id: "oliver-strand",
    name: "Oliver Strand",
    position: "Defender",
    nationality: "Sweden",
    age: 26,
    image: player7,
    goals: 8,
    assists: 30,
    appearances: 205,
    bio: "A composed centre-back who reads the game better than most. Oliver's leadership and aerial dominance have earned him comparisons to some of Scandinavia's greatest defenders.",
    profile: "Oliver Strand is a commanding centre-back whose reading of the game, aerial prowess, and calm distribution under pressure have established him as one of the best defenders in Scandinavian football. A natural leader, he wore the captain's armband at his club from the age of 23 and has been a mainstay in the Swedish national team. Oliver is equally comfortable playing out from the back or making last-ditch tackles, and his consistency over multiple seasons has attracted interest from top clubs across Europe. He holds a degree in sports science and is a vocal advocate for player welfare.",
    cvUrl: "/cv/oliver-strand.pdf",
    personalDetails: {
      fullName: "Oliver Erik Strand",
      dateOfBirth: "27 June 2000",
      placeOfBirth: "Gothenburg, Sweden",
      height: "1.91m (6'3\")",
      weight: "86 kg",
      preferredFoot: "Right",
      languages: ["Swedish", "English", "Norwegian"],
      contractUntil: "June 2028",
      marketValue: "€25M",
    },
    transfers: [
      { season: "2018", from: "IFK Göteborg Academy", to: "IFK Göteborg", type: "Youth" },
      { season: "2020", from: "IFK Göteborg", to: "FC Copenhagen", fee: "€4M", type: "Permanent" },
      { season: "2023", from: "FC Copenhagen", to: "VfL Wolfsburg", fee: "€15M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "IFK Göteborg", seasons: "2018–2020", appearances: 45, goals: 2, assists: 6 },
      { club: "FC Copenhagen", seasons: "2020–2023", appearances: 88, goals: 4, assists: 14 },
      { club: "VfL Wolfsburg", seasons: "2023–Present", appearances: 72, goals: 2, assists: 10 },
    ],
  },
  {
    id: "rafael-mendez",
    name: "Rafael Mendez",
    position: "Goalkeeper",
    nationality: "Spain",
    age: 31,
    image: player8,
    goals: 0,
    assists: 1,
    appearances: 348,
    bio: "A veteran shot-stopper with cat-like reflexes and unshakeable composure. Rafael's experience and penalty-saving record make him one of the most reliable keepers in Europe.",
    profile: "Rafael Mendez is a seasoned goalkeeper whose illustrious career spans over a decade at the highest levels of Spanish and European football. Renowned for his extraordinary penalty-saving record — he has stopped over 40% of the spot-kicks he has faced — Rafael combines traditional shot-stopping with modern sweeper-keeper abilities. A La Liga champion and Europa League winner, his experience and vocal presence organise defences and inspire confidence in those around him. Rafael is a qualified UEFA coaching badge holder and plans to transition into goalkeeping coaching upon retirement. He is also a dedicated philanthropist, funding football academies in underserved communities across Spain.",
    cvUrl: "/cv/rafael-mendez.pdf",
    personalDetails: {
      fullName: "Rafael Antonio Mendez García",
      dateOfBirth: "11 September 1995",
      placeOfBirth: "Seville, Spain",
      height: "1.89m (6'2\")",
      weight: "84 kg",
      preferredFoot: "Right",
      languages: ["Spanish", "English", "Portuguese"],
      contractUntil: "June 2026",
      marketValue: "€12M",
    },
    transfers: [
      { season: "2013", from: "Sevilla FC Academy", to: "Sevilla FC B", type: "Youth" },
      { season: "2015", from: "Sevilla FC", to: "Celta Vigo", fee: "Loan", type: "Loan" },
      { season: "2016", from: "Sevilla FC", to: "Real Sociedad", fee: "€6M", type: "Permanent" },
      { season: "2020", from: "Real Sociedad", to: "Valencia CF", fee: "€14M", type: "Permanent" },
      { season: "2024", from: "Valencia CF", to: "Villarreal CF", fee: "Free", type: "Free" },
    ],
    careerHistory: [
      { club: "Sevilla FC B", seasons: "2013–2015", appearances: 42, goals: 0, assists: 0 },
      { club: "Celta Vigo (Loan)", seasons: "2015–2016", appearances: 28, goals: 0, assists: 0 },
      { club: "Real Sociedad", seasons: "2016–2020", appearances: 130, goals: 0, assists: 0 },
      { club: "Valencia CF", seasons: "2020–2024", appearances: 118, goals: 0, assists: 1 },
      { club: "Villarreal CF", seasons: "2024–Present", appearances: 30, goals: 0, assists: 0 },
    ],
  },
  {
    id: "kwame-asante",
    name: "Kwame Asante",
    position: "Winger",
    nationality: "Ghana",
    age: 22,
    image: player9,
    goals: 29,
    assists: 41,
    appearances: 112,
    bio: "An electrifying winger with blistering pace, exceptional dribbling, and pinpoint crossing ability. Kwame is one of Africa's brightest emerging talents.",
    profile: "Kwame Asante is a dazzling wide attacker who made his name at the prestigious Right to Dream Academy in Ghana before earning a move to Europe at age 17. Known for his explosive speed, mesmerising footwork, and ability to deliver decisive assists, Kwame has rapidly established himself as one of the most exciting wingers in European football. His performances in the Champions League have drawn comparisons to some of the continent's greatest ever wide players. Off the pitch, Kwame is passionate about promoting grassroots football in West Africa and runs a scholarship programme for young athletes in Accra. He is proudly represented by Solokra Management Firm.",
    cvUrl: "/cv/kwame-asante.pdf",
    personalDetails: {
      fullName: "Kwame Osei Asante",
      dateOfBirth: "2 July 2004",
      placeOfBirth: "Accra, Ghana",
      height: "1.76m (5'9\")",
      weight: "71 kg",
      preferredFoot: "Left",
      languages: ["English", "Twi", "French"],
      contractUntil: "June 2029",
      marketValue: "€30M",
    },
    transfers: [
      { season: "2019", from: "Right to Dream Academy", to: "FC Nordsjælland", type: "Youth" },
      { season: "2021", from: "FC Nordsjælland", to: "RB Salzburg", fee: "€8M", type: "Permanent" },
      { season: "2024", from: "RB Salzburg", to: "Bayer Leverkusen", fee: "€28M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "FC Nordsjælland", seasons: "2019–2021", appearances: 38, goals: 8, assists: 12 },
      { club: "RB Salzburg", seasons: "2021–2024", appearances: 52, goals: 14, assists: 19 },
      { club: "Bayer Leverkusen", seasons: "2024–Present", appearances: 22, goals: 7, assists: 10 },
    ],
  },
  {
    id: "takeshi-nakamura",
    name: "Takeshi Nakamura",
    position: "Attacking Midfielder",
    nationality: "Japan",
    age: 25,
    image: player10,
    goals: 52,
    assists: 68,
    appearances: 198,
    bio: "A technically gifted playmaker with sublime vision, silky ball control, and an eye for the spectacular. Takeshi orchestrates play with effortless elegance.",
    profile: "Takeshi Nakamura is a world-class attacking midfielder who rose through the youth ranks of one of Japan's top academies before making the leap to European football at age 19. Renowned for his exceptional passing range, creative ingenuity, and ability to unlock the tightest defences, Takeshi has become the heartbeat of every team he has played for. A regular in the Japan national team, he played a pivotal role in their impressive Asian Cup campaigns and World Cup qualifying runs. Takeshi is also a keen advocate for cultural exchange in sport and supports several initiatives connecting Japanese and European youth football programmes. He is exclusively represented by Solokra Management Firm.",
    cvUrl: "/cv/takeshi-nakamura.pdf",
    personalDetails: {
      fullName: "Takeshi Hiroshi Nakamura",
      dateOfBirth: "18 November 2000",
      placeOfBirth: "Osaka, Japan",
      height: "1.75m (5'9\")",
      weight: "70 kg",
      preferredFoot: "Both",
      languages: ["Japanese", "English", "German"],
      contractUntil: "June 2028",
      marketValue: "€38M",
    },
    transfers: [
      { season: "2017", from: "Cerezo Osaka Academy", to: "Cerezo Osaka", type: "Youth" },
      { season: "2020", from: "Cerezo Osaka", to: "SC Freiburg", fee: "€5M", type: "Permanent" },
      { season: "2023", from: "SC Freiburg", to: "Borussia Dortmund", fee: "€32M", type: "Permanent" },
    ],
    careerHistory: [
      { club: "Cerezo Osaka", seasons: "2017–2020", appearances: 62, goals: 12, assists: 18 },
      { club: "SC Freiburg", seasons: "2020–2023", appearances: 84, goals: 18, assists: 28 },
      { club: "Borussia Dortmund", seasons: "2023–Present", appearances: 52, goals: 22, assists: 22 },
    ],
  },
];
