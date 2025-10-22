import { useNavigate } from "react-router";
import { FiArrowLeft } from "react-icons/fi";

const NotFoundPage = () => {
  const navigate = useNavigate();

  const goHome = () => navigate("/");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 text-base-content px-4">
      {/* 404 Heading */}
      <h1 className="text-[8rem] font-extrabold text-secondary mb-4 animate-pulse">
        404
      </h1>

      {/* Message */}
      <h2 className="text-3xl md:text-4xl font-semibold mb-2 text-accent">
        Oops! Page Not Found
      </h2>
      <p className="text-center text-base-content/70 mb-6 max-w-md">
        The page you’re looking for doesn’t exist.
      </p>

      {/* Back Button */}
      <button
        onClick={goHome}
        className="btn btn-primary btn-lg flex items-center gap-2"
      >
        <FiArrowLeft size={20} /> Go Home
      </button>
    </div>
  );
};

export default NotFoundPage;
