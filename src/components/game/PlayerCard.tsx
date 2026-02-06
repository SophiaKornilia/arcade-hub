import Button from "../ui/Button";

interface CardProps {
  onScore: () => void;
  name: string;
  score: number;
}

export default function PlayerCard({ name, score, onScore }: CardProps) {
  //KATODO: skicka med poängen och visa de också!
  //KATODO: styling, boolean prop i playercard som visar isLeading för att kunna styla en snygg border runt det kort som vinner
  //KATODO: Isället för namn så ändra till spelare 1 och spelare 2 osv alt lägg till input för namn.
  return (
    <div className="h-80 border-2 border-indigo-600 flex flex-row gap-4 justify-center items-center">
      <div className="h-48 border-2 border-green-600 flex flex-col justify-between">
        <div>
          <p>{name}</p>
          <p>{score}</p>
        </div>
        <Button text="Click for points" onClick={onScore} />
      </div>
    </div>
  );
}
