import { Link } from "react-router";
import { FaGithub, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import Wrapper from "./Wrapper";

const Footer = () => {
  return (
    <footer className="bg-base-200 py-6">
      <Wrapper className="text-base-content/80">
        <div className="w-full flex items-center">
          {/* Logo */}
          <div className="flex-1">
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/logo.png"
                alt="Gamehub Logo"
                className="w-12 h-auto rotate-6 hover:scale-105 hover:rotate-0 transition-transform duration-300"
              />
              <span className="text-xl font-bold text-primary hidden sm:block">
                Gamehub
              </span>
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex gap-4 text-xl">
            <Link
              to="https://github.com/mahadyhassanutsho"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              aria-label="GitHub"
            >
              <FaGithub size={24} />
            </Link>
            <Link
              to="https://facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              aria-label="Facebook"
            >
              <FaFacebook size={24} />
            </Link>
            <Link
              to="https://twitter.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
              aria-label="Twitter"
            >
              <FaTwitter size={24} />
            </Link>
          </div>
        </div>

        {/* Contribution & Copyright */}
        <div className="text-sm text-center">
          <p className="opacity-75">
            © {new Date().getFullYear()} Gamehub. All rights reserved.
          </p>
        </div>
      </Wrapper>
    </footer>
  );
};

export default Footer;
