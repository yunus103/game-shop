export default function priceCalculator(game) {
  const { releaseDate, rating, id } = game;
  const currentYear = new Date().getFullYear();

  // Determine Base Price by Age
  let basePrice = 59.99;
  const age = releaseDate === "Unknown" ? 5 : currentYear - releaseDate;

  if (age > 10) basePrice = 14.99;
  else if (age > 5) basePrice = 29.99;
  else if (age > 2) basePrice = 49.99;

  const uniqueOffset = (id % 800) / 100;
  const qualityBonus = rating ? rating / 10 : 5;

  let finalPrice = basePrice + uniqueOffset + qualityBonus;

  return Math.floor(finalPrice) + 0.99;
}
