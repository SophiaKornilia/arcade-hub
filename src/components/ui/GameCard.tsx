import SmallButton from "./SmallButton";

interface GameCardProp {
  title: string;
  children: React.ReactNode;
  onClick: () => void;
  index: number;
  isHovered: boolean;
  isDimmed: boolean;
  onEnter: () => void;
  onLeave: () => void;
}
export default function GameCard({
  title,
  isHovered,
  isDimmed,
  onEnter,
  onLeave,
  onClick,
}: GameCardProp) {
  return (
    <>
      {/**--GAME CARD CONTAINER-- */}
      <div
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        className={`
        h-64 w-64 border-2
        transition-all duration-300
        ${isDimmed ? "blur-sm grayscale" : ""}
        ${isHovered ? "z-40" : "z-10"}
        relative cursor-pointer
      `}
      >
        <div
          className={`
          absolute left-full top-0 h-full w-48
          transition-all duration-500
          bg-slate-950/60 flex items-center justify-center opacity-0 -translate-x-5
          ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-5"}
        `}
        >
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-200 z-20">
            <h2>{title}</h2>
          </div>
        </div>
        <div className="flex h-full flex-wrap flex-col justify-between text-2xl m-2 items-center">
          {title}
          <div className="mb-6">
            <SmallButton onClick={onClick} text="Play game!!" />
          </div>
        </div>
      </div>
    </>
  );
}
