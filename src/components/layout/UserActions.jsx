import { Link } from "react-router";
import { logoutUser } from "../../services/firebase";
import { useAuth } from "../../providers/AuthProvider";
import { useToast } from "../../providers/ToastProvider";
import Loading from "../shared/Loading";

const UserActions = ({ closeMenu }) => {
  const { user, authIsReady, clearUser } = useAuth();
  const { showToast } = useToast();

  const handleLogout = async () => {
    const { success, message } = await logoutUser();
    closeMenu();
    if (success) {
      clearUser();
      showToast(message, "info");
    } else {
      showToast(message, "error");
    }
  };

  if (!authIsReady) return <Loading />;

  if (user) {
    return (
      <div className="dropdown dropdown-end">
        <div
          tabIndex={0}
          role="button"
          className="w-12 h-12 bg-base-300 border-2 border-base-200 hover:border-accent rounded-full cursor-pointer transition-colors duration-300"
        >
          <img
            src={user.photoURL}
            alt="User Avatar"
            className="w-full h-full object-cover rounded-full"
          />
        </div>

        <ul
          tabIndex={0}
          className="mt-3 p-4 shadow menu menu-sm dropdown-content bg-base-200 rounded-box w-fit min-w-52 space-y-2"
        >
          <li>
            <Link
              onClick={closeMenu}
              to="/profile"
              className="btn btn-outline btn-secondary"
            >
              Profile
            </Link>
          </li>
          <li>
            <button onClick={handleLogout} className="btn btn-secondary w-full">
              Logout
            </button>
          </li>
        </ul>
      </div>
    );
  }

  return (
    <div className="flex gap-4">
      <Link
        onClick={closeMenu}
        to="/login"
        className="btn btn-outline btn-primary"
      >
        Login
      </Link>
      <Link onClick={closeMenu} to="/register" className="btn btn-primary">
        Register
      </Link>
    </div>
  );
};

export default UserActions;
