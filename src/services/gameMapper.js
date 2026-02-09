import priceCalculator from "../utils/priceCalculator";

const genreIdToName = {
  2: "Point-and-click",
  4: "Fighting",
  5: "Shooter",
  7: "Music",
  8: "Platform",
  9: "Puzzle",
  10: "Racing",
  11: "RTS",
  12: "RPG",
  13: "Simulator",
  14: "Sport",
  15: "Strategy",
  16: "TBS",
  24: "Tactical",
  25: "Hack and slash",
  26: "Trivia",
  30: "Pinball",
  31: "Adventure",
  32: "Indie",
  33: "Arcade",
  34: "Visual Novel",
  35: "Board Game",
  36: "MOBA",
};

function gameMapper(res) {
  const releaseYear = res.first_release_date
    ? new Date(res.first_release_date * 1000).getFullYear()
    : "Unknown";

  const price = priceCalculator({
    id: res.id,
    releaseDate: releaseYear,
    rating: res.rating || res.aggregated_rating,
  });
  
  const game = {
    id: res.id,
    cover: res.cover,
    releaseDate: releaseYear,
    genres: res.genres?.map((item) => genreIdToName[item] || "Other") || [], // [2, 7]
    gameModes: res.game_modes,
    gameType: res.game_type,
    keywords: res.keywords,
    name: res.name,
    platforms: res.platforms,
    price: price,
    rating: res.rating ? res.rating : "N/A",
    ratingCount: res.rating_count,
    screenShots: res.screenshots,
    similarGames: res.similar_games,
    slug: res.touchdown_football,
    storyline: res.storyline,
    summary: res.summary,
  };
  return game;
}

export default gameMapper;
