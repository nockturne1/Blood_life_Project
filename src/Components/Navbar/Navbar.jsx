import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthProvider";

export default function Navbar() {
  const { user, logoutUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const isAdmin = user?.email === "admin@gmail.com";

  const handleLogout = async () => {
    try {
      await logoutUser();
      setOpen(false);
      navigate("/login");
    } catch (err) {
      console.log(err.message);
    }
  };

  return (
    <nav className="bg-red-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        
        <Link to="/" className="text-xl font-bold">
          <span className="text-xl font-black text-white tracking-tight ml-2"> 
              BLOOD<span className="text-black ml-2">LIFE</span>
            </span>
        </Link>

        
        <div className="hidden md:flex items-center gap-6">

          <Link to="/" className="hover:text-gray-200">Home</Link>

          {/* 👤 NORMAL USER NAV */}
          {!user && (
            <>
              <Link to="/donors" className="hover:text-gray-200">Find Donors</Link>
              <Link to="/donate" className="hover:text-gray-200">Donate</Link>

              <Link
                to="/login"
                className="bg-white text-red-600 px-4 py-1 rounded hover:bg-gray-200"
              >
                Login
              </Link>
            </>
          )}

          {/* 👤 LOGGED USER */}
          {user && !isAdmin && (
            <>
              <Link to="/donors" className="hover:text-gray-200">Find Donors</Link>
              <Link to="/donate" className="hover:text-gray-200">Donate</Link>

              {/* Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setOpen(!open)}
                  className="bg-white text-red-600 px-4 py-1 rounded cursor-pointer"
                >
                  {user.displayName || user.email.split("@")[0]}
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-44 bg-white text-black rounded shadow-md z-50">

                    <button
                      onClick={() => {
                        navigate("/profile");
                        setOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Profile
                    </button>

                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                      Logout
                    </button>

                  </div>
                )}
              </div>
            </>
          )}

          {/* 🛠 ADMIN NAV */}
          {user && isAdmin && (
            <>
              <Link
                to="/admin"
                className="bg-black px-4 py-1 rounded hover:bg-gray-800"
              >
                Admin Dashboard
              </Link>

              <button
                onClick={handleLogout}
                className="bg-white text-red-600 px-4 py-1 rounded hover:bg-gray-200 cursor-pointer"
              >
                Logout
              </button>
            </>
          )}
        </div>

        {/* 📱 Mobile Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* 📱 Mobile Menu */}
      {open && (
        <div className="md:hidden bg-red-500 px-4 py-3 flex flex-col gap-3">

          <Link to="/" onClick={() => setOpen(false)}>Home</Link>

          {!user && (
            <>
              <Link to="/donors" onClick={() => setOpen(false)}>Find Donors</Link>
              <Link to="/donate" onClick={() => setOpen(false)}>Donate</Link>
              <Link to="/login" onClick={() => setOpen(false)}>Login</Link>
            </>
          )}

          {user && !isAdmin && (
            <>
              <Link to="/donors" onClick={() => setOpen(false)}>Find Donors</Link>
              <Link to="/donate" onClick={() => setOpen(false)}>Donate</Link>
              <Link to="/profile" onClick={() => setOpen(false)}>Profile</Link>

              <button onClick={handleLogout} className="text-left cursor-pointer">
                Logout
              </button>
            </>
          )}

          {user && isAdmin && (
            <>
              <Link to="/admin" onClick={() => setOpen(false)}>
                Admin Dashboard
              </Link>

              <button onClick={handleLogout} className="text-left cursor-pointer">
                Logout
              </button>
            </>
          )}

        </div>
      )}
    </nav>
  );
}