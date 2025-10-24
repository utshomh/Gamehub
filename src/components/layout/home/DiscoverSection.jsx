import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaUser } from "react-icons/fa6";

const DiscoverSection = () => (
  <section className="w-fit mx-auto px-4">
    <div className="rounded-2xl text-center space-y-6">
      <motion.div
        initial={{ opacity: 0.1, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex flex-col items-center gap-3"
      >
        <div className="p-3 bg-primary/10 rounded-full border border-primary/20">
          <FaUser className="w-8 h-8 text-primary" />
        </div>

        <h2 className="text-4xl font-bold text-base-content">
          Discover, Play, and Share
        </h2>
      </motion.div>

      <motion.p
        className="max-w-2xl mx-auto text-base-content/80 text-lg"
        initial={{ opacity: 0.1 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
      >
        Gamehub is where you can explore worlds, build your gaming collection,
        and showcase what makes your playstyle unique. Dive into your profile to
        see your stats, reviews, and achievements come alive.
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
          className="btn btn-primary btn-lg btn-wide font-semibold text-base"
        >
          Get Started!
        </Link>
      </motion.div>
    </div>
  </section>
);

export default DiscoverSection;
