import { Suspense } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { fetchGames, fetchRandomGames } from "../lib/fetchers";
import Loader from "../components/shared/Loader";
import RouteTitle from "../components/router/RouteTitle";
import ScrollToTop from "../components/shared/ScrollToTop";
import Newsletter from "../components/layout/home/Newsletter";
import Banner from "../components/layout/home/Banner";
import GameList from "../components/game/GameList";
import DiscoverSection from "../components/layout/home/DiscoverSection";

const HomePage = () => {
  return (
    <>
      <RouteTitle title="Home" />
      <ScrollToTop />

      <motion.div
        className="space-y-12"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Suspense fallback={<Loader />}>
          <Banner gamesFetcher={fetchRandomGames(5)} />
        </Suspense>

        <DiscoverSection />

        <Suspense fallback={<Loader />}>
          <div className="flex items-center justify-between mb-8" id="popular">
            <h2 className="text-3xl font-bold text-base-content">
              Popular Games
            </h2>
          </div>
          <GameList gamesFetcher={fetchGames(6)} />
        </Suspense>

        <Newsletter />
      </motion.div>
    </>
  );
};

export default HomePage;
