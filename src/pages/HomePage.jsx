// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import RouteTitle from "../components/router/RouteTitle";

const HomePage = () => {
  return (
    <>
      <RouteTitle title="Home" />

      <motion.main
        className="flex flex-col justify-center items-center"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold text-center text-primary mb-6">
          Welcome to Gamehub
        </h1>
        <p className="text-center text-base-content max-w-xl">
          Explore your favorite games, track your library, and dive into a
          curated gaming world. Sign in to start your adventure!
        </p>
        <div className="mt-8 flex gap-4">
          <motion.button
            className="btn btn-primary btn-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
          <motion.button
            className="btn btn-secondary btn-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Learn More
          </motion.button>
        </div>
      </motion.main>
    </>
  );
};

export default HomePage;
