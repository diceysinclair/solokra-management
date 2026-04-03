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
  },
];
