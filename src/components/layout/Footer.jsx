import { FaGithub, FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import Wrapper from "./Wrapper";
import Logo from "../shared/Logo";

const socialLinks = [
  {
    icon: FaGithub,
    url: "https://github.com/mahadyhassanutsho",
    label: "GitHub",
  },
  { icon: FaFacebook, url: "https://facebook.com/", label: "Facebook" },
  { icon: FaTwitter, url: "https://twitter.com/", label: "Twitter" },
  { icon: FaLinkedin, url: "https://linkedin.com/", label: "LinkedIn" },
];

const Footer = () => {
  return (
    <footer className="bg-base-200 py-2 border-t border-base-300">
      <Wrapper className="text-base-content/80 flex flex-col-reverse md:flex-row items-center md:justify-between gap-2 md:gap-0">
        <div className="flex gap-6 justify-center">
          {/* eslint-disable-next-line no-unused-vars */}
          {socialLinks.map(({ icon: Icon, url, label }) => (
            <motion.a
              key={label}
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-xl relative flex items-center justify-center w-10 h-10 rounded-full border border-base-content/20 overflow-hidden"
              whileHover={{ scale: 1.2, rotate: 15 }}
              whileTap={{ scale: 0.95, rotate: 0 }}
            >
              <motion.span
                className="absolute inset-0 bg-accent/20 rounded-full"
                initial={{ scale: 0 }}
                whileHover={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />
              <Icon
                className="relative z-10 text-base-content transition-colors hover:text-accent"
                size={20}
              />
            </motion.a>
          ))}
        </div>

        <div className="flex-1 flex justify-end">
          <Logo />
        </div>
      </Wrapper>

      <div className="mt-4 text-center text-sm text-base-content/60">
        <p>© {new Date().getFullYear()} Gamehub. All rights reserved.</p>
        <p className="mt-1 opacity-70">Made with ❤️ for gamers by Utsho MH</p>
      </div>
    </footer>
  );
};

export default Footer;
