// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { useNavigate } from "react-router";
import { FaStar } from "react-icons/fa";

const GameCard = ({ game }) => {
  const navigate = useNavigate();

  const goToGamePage = () => navigate(`game/${game.id}`);

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      initial={{ opacity: 0.1, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      onClick={goToGamePage}
      className="cursor-pointer bg-base-200 hover:bg-base-300 transition-colors rounded-box overflow-hidden  border border-base-300"
    >
      <div className="aspect-3/4 w-full overflow-hidden">
        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-4 space-y-2">
        <h3 className="text-lg font-semibold text-base-content/90 truncate">
          {game.title}
        </h3>

        <div className="flex items-center gap-1 text-warning">
          <FaStar className="w-4 h-4 fill-warning" />
          <span className="text-sm text-base-content/80">
            {Number(game.rating).toFixed(1)}
          </span>
        </div>

        {game.genre && (
          <p className="text-sm text-base-content/70">{game.genre}</p>
        )}
      </div>
    </motion.div>
  );
};

export default GameCard;
