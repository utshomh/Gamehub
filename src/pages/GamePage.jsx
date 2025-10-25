import { useLoaderData, useParams, useNavigate } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import {
  FaStar,
  FaGamepad,
  FaUserTie,
  FaDownload,
  FaArrowLeft,
} from "react-icons/fa";
import RouteTitle from "../components/router/RouteTitle";
import ScrollToTop from "../components/shared/ScrollToTop";

const GamePage = () => {
  const games = useLoaderData();
  const { id } = useParams();
  const navigate = useNavigate();
  const game = games.find((game) => game.id === id);

  const goBack = () => navigate(-1);

  if (!game) {
    return (
      <>
        <RouteTitle title="Game Not Found" />
        <ScrollToTop />

        <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 text-center">
          <motion.div
            className="text-base-content/75"
            animate={{ rotate: [0, 10, -10, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            <FaGamepad size={64} />
          </motion.div>

          <motion.p
            className="text-3xl font-semibold text-base-content/80"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            Oops! Game not found.
          </motion.p>

          <motion.button
            onClick={goBack}
            className="btn btn-primary mt-4 flex items-center gap-2"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaArrowLeft /> Go Back
          </motion.button>
        </div>
      </>
    );
  }

  return (
    <>
      <RouteTitle title={game.title} />

      <ScrollToTop />

      <motion.div
        className="container mx-auto px-4 py-6 space-y-8"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.button
          onClick={goBack}
          className="inline-flex items-center gap-2 text-base-content/70 hover:text-primary transition-colors cursor-pointer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <FaArrowLeft />
          Back
        </motion.button>

        <motion.img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-[50vh] sm:h-[60vh] md:h-[75vh] object-cover rounded-box shadow-2xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        />

        <motion.div
          className="bg-base-200 rounded-box p-6 sm:p-8 md:p-10 shadow-xl space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-bold text-[1.5rem] sm:text-4xl md:text-5xl text-center sm:text-left">
            {game.title}
          </h1>

          <div className="flex flex-wrap gap-2 sm:gap-4 text-base-content/80">
            <span className="badge badge-outline flex items-center gap-2">
              <FaGamepad />
              {game.category}
            </span>
            <span className="badge badge-outline flex items-center gap-2">
              <FaUserTie />
              {game.developer}
            </span>
            <span className="badge badge-outline flex items-center gap-2">
              <FaStar className="text-yellow-400" />
              {game.rating}
            </span>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-base-content/80">
            {game.description}
          </p>

          <motion.a
            href={game.downloadLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary btn-lg btn-wide flex items-center gap-2"
            whileHover={{ scale: 1.025 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload />
            <span className="text-xs sm:text-base">Download Now</span>
          </motion.a>
        </motion.div>
      </motion.div>
    </>
  );
};

export default GamePage;
