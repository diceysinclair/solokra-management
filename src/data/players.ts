import player1 from "@/assets/player-1.jpg";
import player2 from "@/assets/player-2.jpg";
import player3 from "@/assets/player-3.jpg";
import player4 from "@/assets/player-4.jpg";
import player5 from "@/assets/player-5.jpg";
import player6 from "@/assets/player-6.jpg";
import player7 from "@/assets/player-7.jpg";
import player8 from "@/assets/player-8.jpg";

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
  },
];
