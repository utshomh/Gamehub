import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import RouteTitle from "../components/router/RouteTitle";
import ScrollToTop from "../components/shared/ScrollToTop";

const AboutPage = () => {
  return (
    <>
      <RouteTitle title="About" />
      <ScrollToTop />

      <motion.div
        initial={{ opacity: 0, y: -25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-5xl font-bold text-center text-base-content mb-8">
          About Gamehub
        </h1>

        <section className="max-w-4xl mx-auto space-y-6 text-base-content">
          <p className="text-lg">
            <strong>Gamehub</strong> is your interactive online library for
            discovering and supporting indie game developers. Whether you're a
            gamer seeking new experiences or a creator showcasing your game,
            Gamehub brings the community together in one place.
          </p>

          <p className="text-lg">
            Built with <strong>React</strong> and <strong>Firebase</strong>,
            Gamehub combines modern web technologies with a sleek, urban design.
            Enjoy smooth animations, responsive layouts, and a secure
            authentication system while exploring games.
          </p>

          <p className="text-lg">🌟 Key Features include:</p>
          <ul className="list-disc list-inside space-y-2 ml-4">
            <li>Dynamic homepage with banners and top-rated games.</li>
            <li>
              Protected game details pages — login required for full access.
            </li>
            <li>Email/Google authentication with profile management.</li>
            <li>Responsive design for mobile, tablet, and desktop.</li>
            <li>Smooth animations powered by Framer Motion.</li>
          </ul>

          <p className="text-lg">
            Gamehub is more than just a game library — it's a platform where
            gamers meet creators. Explore new worlds, support indie developers,
            and be part of a growing gaming community.
          </p>

          <p className="text-lg text-center font-semibold mt-6">
            Ready to explore?{" "}
            <Link to="/" className="text-primary underline">
              Go to the homepage
            </Link>{" "}
            and start your adventure!
          </p>
        </section>
      </motion.div>
    </>
  );
};

export default AboutPage;
