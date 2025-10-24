import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaGamepad } from "react-icons/fa6";

const DiscoverSection = () => (
  <section className="w-fit mx-auto px-4">
    <div className="rounded-2xl text-center space-y-6">
      <motion.div
        initial={{ opacity: 0.1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center gap-3 text-center"
      >
        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
          <FaGamepad className="w-12 h-12 text-primary" />
        </div>

        <h2 className="text-2xl sm:text-4xl font-bold text-base-content">
          Gamehub
        </h2>
      </motion.div>

      <motion.p
        className="max-w-2xl mx-auto text-base-content/85 text-lg"
        initial={{ opacity: 0.1 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        An engaging online library for discovering and supporting{" "}
        <b>game developers</b>. You can browse indie games, see detailed
        information, and install if you like them.
      </motion.p>

      <motion.div
        initial={{ opacity: 0.1 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Link
          to="/profile"
          className="btn btn-primary sm:btn-lg sm:btn-wide font-semibold text-base"
        >
          Get Started!
        </Link>
      </motion.div>
    </div>
  </section>
);

export default DiscoverSection;
