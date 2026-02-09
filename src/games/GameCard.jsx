import gamePlaceholder from "../assets/download.jpeg";
import { IoStar } from "react-icons/io5";
import Button from "../components/ui/Button";
import { MdAddShoppingCart } from "react-icons/md";

export default function GameCard({ game }) {
  return (
    <div className="flex flex-col gap-5 w-full relative text-white rounded-xl flex flex-col bg-surface-dark transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_30px_-10px_rgba(43,75,238,0.3)] pb-5">
      <div className="flex gap-1 font-medium text-lg items-center absolute top-2 left-2 bg-black/65 rounded-xl p-1 px-3">
        <IoStar color="#FFDE21" />
        {Math.round(game.rating)}
      </div>
      <img
        src={gamePlaceholder}
        alt="game card image"
        className="w-full rounded-t-xl max-h-72 aspect-[4/3] object-cover"
      />

      <div className="px-8 flex flex-col gap-4">
        <div className="flex gap-3 text-md text-text-secondary font-medium">
          {game.genres.map((item) => (
            <span
              key={item}
              className="px-2 py-0.5 rounded-lg bg-surface-light"
            >
              {item}
            </span>
          ))}
        </div>
        <div className="flex flex-col gap-3">
          <div className="text-xl font-bold">{game.name}</div>
          <p className="line-clamp-2 text-text-secondary text-md">
            {game.summary}
          </p>
        </div>
      </div>

      <div className="flex relative justify-between items-center px-9 text-3xl font-bold mt-auto pt-3 ">
        <span>${game.price}</span>
        <Button className="" size="lg" variant="white">
          Add <MdAddShoppingCart />
        </Button>
        <div class="absolute top-0 left-10 right-10 border-t border-text-text-secondary opacity-20"></div>
      </div>
    </div>
  );
}
