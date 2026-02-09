import GameCard from "./GameCard";

export default function GameGrid({ data }) {
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-3 auto-rows-fr">{data.map((game) => (
          <GameCard game={game} key={game.id}/>
      ))}</div>
    </>
  );
}
