import player1 from "@/assets/player-1.jpg";
import player2 from "@/assets/player-2.jpg";
import player3 from "@/assets/player-3.jpg";
import player4 from "@/assets/player-4.jpg";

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
];
