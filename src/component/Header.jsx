import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { UserContext } from "../context/UserContext";
import AuthService from "../services/authentication.service";
import Swal from "sweetalert2";

const Navbar = () => {
  const { userInfo, setUserInfo } = useContext(UserContext);

  const handleLogout = () => {
    AuthService.logout();
    setUserInfo(null);
    Swal.fire("Logged out Successfully", "", "success");
  };

  return (
    <div className="navbar bg-white shadow-md px-4 md:px-8">
      <div className="flex-1">
        <Link to="/" className="text-xl font-bold text-primary">
          MyBlog
        </Link>
      </div>
      <div className="flex-none">
        <ul className="menu menu-horizontal px-1 gap-2">
          {userInfo?.username ? (
            <>
              <li>
                <Link to="/createPost" className="font-medium">
                  Create New Post ( {userInfo.username})
                </Link>
              </li>
              <li>
                <button
                  onClick={handleLogout}
                  className="btn btn-error btn-sm text-white"
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="btn btn-primary btn-sm text-white"
                >
                  Register
                </Link>
              </li>
            </>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Navbar;
