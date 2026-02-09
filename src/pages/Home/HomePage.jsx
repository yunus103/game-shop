import GameCard from "../../games/GameCard";
import gameMapper from "../../services/gameMapper";
import { mockData } from "../../services/mockData";
import GameGrid from "../../games/GameGrid";

export default function HomePage() {
  // const game = gameMapper(mockData[0]);
  // console.log(game);

  const games = mockData.map((item) => gameMapper(item));
  console.log(games);

  return (
    <>
      <div>HomePage</div>
      {/* <GameCard game={game}></GameCard> */}
      <GameGrid data={games} />
    </>
  );
}
