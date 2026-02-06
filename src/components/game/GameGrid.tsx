import { useState } from "react";
import ClickingRace from "../../games/ClickingRace/ClickingRace";
import GameCard from "../ui/GameCard";
import type {Game} from "../game/Types"; 

interface GameGridProps {
  onSelectGame: (game:Game) => void; 
}

export function GameGrid({onSelectGame}: GameGridProps) {
  const [hovered, setHovered] = useState<number | null>(null);

  const games: Game[] = [
    { id: "clicking-race", title: "ClickingRace", content: <ClickingRace /> },
    { id: "soon-1", title: "New game coming soon...", content: null },
    { id: "soon-2", title: "New game coming soon...", content: null },
  ];

  function handleClick() {
    console.log("du klickade på spelet", onSelectGame);
    onSelectGame();
  }

  return (
    /**--GRID CONTAINER-- */
    <div className="grid grid-cols-1 gap-y-10 md:grid-cols-2 lg:grid-cols-3 group">
      {games.map((game, i) => (
        <GameCard
          title={game.title}
          children={game.content}
          onClick={() => handleClick(selectedGame)}
          key={game.id}
          index={i}
          isHovered={hovered === i}
          isDimmed={hovered !== null && hovered !== i}
          onEnter={() => setHovered(i)}
          onLeave={() => setHovered(null)}
        />
      ))}
    </div>
  );
}
