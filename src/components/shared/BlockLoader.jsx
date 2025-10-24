// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";

const SectionLoader = ({ color = "base-300", size = "lg" }) => {
  const bars = Array.from({ length: 5 });

  const sizeMap = {
    sm: "h-[150px]",
    md: "h-[300px]",
    lg: "h-[450px]",
  };

  const barHeight = sizeMap[size] || sizeMap.lg;

  return (
    <div
      className={`${barHeight} w-full flex items-center justify-center gap-2 bg-base-200 rounded-box overflow-hidden relative`}
    >
      {bars.map((_, i) => (
        <motion.div
          key={i}
          className={`bg-${color} flex-1 h-full`}
          animate={{
            y: [0, -10, 0],
            opacity: [0.65, 1, 0.65],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.15,
          }}
        />
      ))}
    </div>
  );
};

export default SectionLoader;
