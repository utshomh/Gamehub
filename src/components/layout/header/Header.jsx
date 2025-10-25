import { NavLink } from "react-router";
import { FiMenu, FiX } from "react-icons/fi";
import useToggle from "../../../hooks/useToggle";
import Wrapper from "../Wrapper";
import UserActions from "./UserActions";
import Logo from "../../shared/Logo";

const NAV_ITEMS = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
];

const Header = () => {
  const {
    value: menuIsOpen,
    toggle: toggleMenu,
    set: setMenuIsOpen,
  } = useToggle();

  const closeMenu = () => setMenuIsOpen(false);

  return (
    <header className="sticky top-0 z-10 border-b border-base-300">
      <Wrapper className="navbar bg-base-200 shadow-md px-6">
        {/* Logo */}
        <div className="flex-1">
          <Logo />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <nav className="flex gap-6">
            {NAV_ITEMS.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `text-base-content border-b-2 ${
                    isActive
                      ? "font-bold border-primary text-accent"
                      : "border-transparent"
                  } hover:border-primary transition-colors duration-300`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <UserActions closeMenu={closeMenu} />
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={toggleMenu}
          className="md:hidden text-2xl text-base-content hover:text-accent transition-colors z-50"
        >
          {menuIsOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Mobile Dropdown Menu */}
        {menuIsOpen && (
          <div className="absolute top-0 right-0 w-full min-h-screen bg-base-200 flex flex-col items-center justify-center p-4 rounded shadow-lg gap-4 md:hidden animate-fade-in overflow-hidden z-40">
            {NAV_ITEMS.map(({ path, label }) => (
              <NavLink
                key={path}
                to={path}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `text-lg ${
                    isActive ? "text-accent font-semibold" : "text-base-content"
                  } hover:text-accent transition-colors`
                }
              >
                {label}
              </NavLink>
            ))}

            <UserActions closeMenu={closeMenu} />
          </div>
        )}
      </Wrapper>
    </header>
  );
};

export default Header;
