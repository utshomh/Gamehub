import { Link } from "react-router";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const Logo = ({ size = 16 }) => {
  const logoVariants = {
    initial: { scale: 1, rotate: 0 },
    hover: {
      scale: 1.05,
      rotate: -90,
      transition: { type: "spring", stiffness: 300 },
    },
  };

  const textVariants = {
    initial: { x: 0 },
    hover: { x: -25, transition: { type: "spring", stiffness: 250 } },
  };

  return (
    <motion.div whileHover="hover" initial="initial">
      <Link to="/" className="flex items-center gap-2">
        <motion.img
          src="/logo.png"
          alt="Gamehub Logo"
          className={`w-${size} h-auto`}
          variants={logoVariants}
        />
        <motion.span
          className="text-xl font-bold text-primary"
          variants={textVariants}
        >
          Gamehub
        </motion.span>
      </Link>
    </motion.div>
  );
};

export default Logo;
