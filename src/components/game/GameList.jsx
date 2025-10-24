import { use } from "react";
import GameCard from "./GameCard";

const GameList = ({ gamesFetcher, onSelect }) => {
  const games = use(gamesFetcher);
  const sorted = [...games].sort((a, b) => b.rating - a.rating);

  return (
    <section>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sorted.map((game) => (
          <GameCard
            key={game.id}
            game={game}
            onClick={() => onSelect?.(game)}
          />
        ))}
      </div>
    </section>
  );
};

export default GameList;
