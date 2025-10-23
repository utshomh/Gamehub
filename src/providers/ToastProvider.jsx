import {
  use,
  useState,
  useCallback,
  createContext,
  useRef,
  useEffect,
} from "react";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { FaX } from "react-icons/fa6";

const ToastContext = createContext({
  showToast: (
    message,
    // eslint-disable-next-line no-unused-vars
    variant = "success"
  ) => {},
});

// eslint-disable-next-line react-refresh/only-export-components
export const useToast = () => {
  const toast = use(ToastContext);
  if (!toast) {
    throw new Error("useToast is only usable inside ToastProvider");
  }
  return toast;
};

const ToastProvider = ({ timeout = 3000, children }) => {
  const [message, setMessage] = useState(null);
  const [variant, setVariant] = useState("success");
  const [toastIsActive, setToastIsActive] = useState(false);
  const [progress, setProgress] = useState(100);

  const isPausedRef = useRef(false);
  const timerRef = useRef(null);

  const BAR_COLORS = {
    success: "bg-success",
    error: "bg-error",
    warning: "bg-warning",
    info: "bg-info",
  };

  const activateToast = useCallback(() => setToastIsActive(true), []);
  const deactivateToast = useCallback(() => {
    clearInterval(timerRef.current);
    setToastIsActive(false);
  }, []);

  const showToast = useCallback(
    (msg, v = "success") => {
      clearInterval(timerRef.current);
      setMessage(msg);
      setVariant(v);
      setProgress(100);
      activateToast();

      const stepTime = 10;
      const decrement = (100 / timeout) * stepTime;

      timerRef.current = setInterval(() => {
        if (!isPausedRef.current) {
          setProgress((p) => {
            if (p <= 0) {
              clearInterval(timerRef.current);
              deactivateToast();
              return 0;
            }
            return p - decrement;
          });
        }
      }, stepTime);
    },
    [activateToast, deactivateToast, timeout]
  );

  useEffect(() => () => clearInterval(timerRef.current), []);

  const handlePause = () => {
    isPausedRef.current = true;
  };
  const handleResume = () => {
    isPausedRef.current = false;
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {toastIsActive && (
        <motion.div
          className="fixed bottom-8 right-4 z-50"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 25 }}
          transition={{ duration: 0.25 }}
        >
          <div
            onMouseEnter={handlePause}
            onMouseLeave={handleResume}
            className={`relative alert alert-soft bg-opacity-20 border border-base-300 py-4 rounded-lg shadow-lg backdrop-blur-md`}
          >
            <button
              onClick={deactivateToast}
              className="absolute top-1 right-2 p-1 cursor-pointer hover:scale-105 transition-transform duration-200"
            >
              <FaX size={14} />
            </button>
            <span className="font-semibold text-sm">{message}</span>

            <motion.div
              className={`absolute bottom-0 left-0 h-1 ${BAR_COLORS[variant]} rounded-b`}
              style={{ width: `${progress}%` }}
              transition={{ ease: "linear", duration: 0.1 }}
            />
          </div>
        </motion.div>
      )}

      {children}
    </ToastContext.Provider>
  );
};

export default ToastProvider;
