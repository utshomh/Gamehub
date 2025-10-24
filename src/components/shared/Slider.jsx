import { useState, useEffect } from "react";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";

const Slider = ({ images, delay = 3000 }) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev >= images.length - 1 ? 0 : prev + 1));
    }, delay);
    return () => clearInterval(timer);
  }, [images.length, delay]);

  return (
    <div className="relative w-full mx-auto overflow-hidden rounded-box shadow-2xl border border-base-300">
      <AnimatePresence mode="wait">
        <motion.img
          key={index}
          src={images[index]}
          alt={`Slide ${index}`}
          className="aspect-square md:aspect-video w-full h-auto object-cover select-none rounded"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1, ease: "easeInOut" }}
        />
      </AnimatePresence>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              i === index ? "bg-primary scale-125" : "bg-base-300"
            }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-linear-to-t from-base-100/30 to-transparent pointer-events-none" />
    </div>
  );
};

export default Slider;
