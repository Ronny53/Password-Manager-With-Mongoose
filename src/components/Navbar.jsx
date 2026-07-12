import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav className="bg-slate-800 text-white p-2 flex justify-between items-center">
      <div className="my-container flex justify-between w-full items-center">
        <div className="text-2xl font-bold">
          <span className="text-green-600">&lt;</span>
          Secure
          <span className="text-green-600">X/&gt;</span>
        </div>

        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm text-green-200 hidden sm:inline">
              Hi, {user.name}
            </span>
          )}
          <button
            onClick={handleLogout}
            className="bg-green-700 px-4 py-1 rounded-full text-sm hover:bg-green-600"
          >
            Logout
          </button>
          <button className="bg-green-700 rounded-full">
            <a target="_blank" href="https://github.com/Ronny53" rel="noreferrer">
              <img
                className="invert"
                width={90}
                src="icons/github-text.png"
                alt="github logo"
              />
            </a>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
