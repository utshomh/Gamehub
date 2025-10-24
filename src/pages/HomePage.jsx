import { Suspense } from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { fetchRandomGames } from "../lib/fetchers";
import BlockLoader from "../components/shared/BlockLoader";
import RouteTitle from "../components/router/RouteTitle";
import Newsletter from "../components/layout/home/Newsletter";
import Banner from "../components/layout/home/Banner";

const HomePage = () => {
  return (
    <>
      <RouteTitle title="Home" />

      <motion.div
        className="space-y-4"
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="h-2" />

        <Suspense fallback={<BlockLoader />}>
          <Banner appsFetcher={fetchRandomGames(5)} />
        </Suspense>

        <Newsletter />
      </motion.div>
    </>
  );
};

export default HomePage;
