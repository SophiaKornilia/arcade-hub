import { useState } from "react";
import PlayerCard from "../../components/game/PlayerCard";
import Button from "../../components/ui/Button";
import { FaInfoCircle } from "react-icons/fa";

//KATODO: STYLING
export interface Player {
  name: string;
  id: number;
  score: number;
}

export default function ClickingRace() {
  const [scoreOne, setScoreOne] = useState<number>(0);
  const [scoreTwo, setScoreTwo] = useState<number>(0);
  const [startGame, setStartGame] = useState<boolean>(false);
  const [playerList, setPlayerList] = useState<Player[]>([
    { id: 1, name: "Spelare 1", score: 0 },
    { id: 2, name: "Spelare 2", score: 0 },
  ]);

  // let winnerText = "";

  // const handleStartClick = () => {
  //   setStartGame(true);
  // };

  // const handleScore = (id: number) => {
  //   console.log("Score!", id);

  //   setPlayerList((prev) =>
  //     prev.map((player) =>
  //       player.id === id ? { ...player, score: player.score + 1 } : player,
  //     ),
  //   );

  //   if (id === 1) {
  //     setScoreOne((prevScoreOne) => prevScoreOne + 1);
  //   } else if (id === 2) {
  //     setScoreTwo((prevScoreTwo) => prevScoreTwo + 1);
  //   }
  // };

  // console.log("score", scoreOne, "score", scoreTwo);

  // if (scoreOne > scoreTwo) {
  //   winnerText = "Player one is the winner!";
  // } else if (scoreOne < scoreTwo) {
  //   winnerText = "Player two is the winner!";
  // } else {
  //   winnerText = "It´s a tie!";
  // }

  // const handleResetScore = () => {
  //   setPlayerList((prev) =>
  //     prev.map((player) => ({
  //       ...player,
  //       score: 0,
  //     })),
  //   );
  // };

  return (
    <div>
      THIS IS THE CLICKINGRACE!
    </div>
  )
}
    // <div>
      {/* {startGame ? (
        <>
          <div className="m-5 ml-0">
            <Button onClick={handleResetScore} text="ResetGame" />
          </div>
          {playerList.map((player) => (
            <PlayerCard
              key={player.id}
              name={player.name}
              score={player.score}
              onScore={() => handleScore(player.id)}
            />
          ))} */}
        {/* </>
      ) : ( */}
        {/* <div className="flex flex-col items-center gap-2 relative">
          <div className="flex"> */}
            {/* <h3 className="text-2xl">ClickingRace</h3> */}
            {/* <div className="group relative"> */}
              {/* <FaInfoCircle className="cursor-pointer" />
              <p
                className="
                  absolute
                  top-full
                  left-1/2
                  -translate-x-1/2
                  mt-2
                  w-40
                  text-sm
                  text-white
                  bg-black
                  rounded
                  px-2
                  py-1
                  opacity-0
                  group-hover:opacity-100
                  pointer-events-none
                  z-100
                "
              >
                Här är information om spelet
              </p> */}
            {/* </div>
          </div> */}
          {/* <div>
            <Button text="Start game!" onClick={handleStartClick} />
          </div> */}
        // </div>
      // )}

      {/* {scoreOne > 0 || scoreTwo > 0 ? (
        <div>
          <p>{winnerText}</p>
        </div>
      ) : null} */}
  //   </div>
  // );
//  }
