import { useState } from "react";
import { GameGrid } from "./components/game/GameGrid";
import { GameModal } from "./components/ui/GameModal";
import type {Game} from "./components/game/Types";

// import ClickingRace from "./games/ClickingRace/ClickingRace";

function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>();

  const selectGame = (game: Game) => {
    console.log("Id from child", game);
    setSelectedGame(game);
  };

  return (
    /**--GLOBAL WRAPPER--*/
    <div className="min-h-screen bg-primary flex flex-col text-white ">
      {/**--MAIN CONTAINER--*/}
      <main className=" p-4 max-w-6xl mx-auto w-full flex-1 flex flex-col gap-8">
        <h1 className=" sm:mt-8 sm:mb-8 text-2xl sm:text-3xl md:text-4xl font-bold text-center underline">
          Welcome to the Arcade Hub!
        </h1>
        <GameGrid selectGame={selectGame} />
        <GameModal game={selectGame} />
      </main>
    </div>
  );
}

export default App;
