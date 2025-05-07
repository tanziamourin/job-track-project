import React, { useContext, useState, useEffect } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import { Menu, X } from "lucide-react";
import { HiLogin } from "react-icons/hi";
import { PiCashRegister } from "react-icons/pi";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/");
    } catch (error) {
      console.error(error.message);
    }
  };

  const navLinks = (
    <>
      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold border-b-2 px-2"
            : "text-accent"
        }
      >
        Home
      </NavLink>
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold border-b-2 px-2"
            : "text-accent"
        }
      >
        About
      </NavLink>
      <NavLink
        to="/career-tips"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold border-b-2 px-2 "
            : "text-accent"
        }
      >
        Career Tips
      </NavLink>
      <NavLink
        to="/applied-jobs"
        className={({ isActive }) =>
          isActive
            ? "text-primary font-semibold border-b-2 px-2"
            : "text-accent"
        }
      >
        Applied Jobs
      </NavLink>

      {!user ? (
        <>
          <NavLink
            to="/login"
            className={({ isActive }) =>
              isActive
                ? "text-primary font-semibold border-b-2 px-2 text-sm"
                : "text-accent text-sm "
            }
          >
            <span className=" flex  gap-2">
              {" "}
              Login <HiLogin className="mt-1" />
            </span>
          </NavLink>

          <NavLink
            to="/register"
            className={({ isActive }) =>
              isActive
                ? "text-primary font-semibold border-b-2 px-2   transition text-sm"
                : "text-accent text-sm "
            }
          >
            <span className=" flex  gap-2">
              {" "}
              Register <PiCashRegister className="mt-1" />
            </span>
          </NavLink>
        </>
      ) : (
        <>
          <button onClick={handleLogout} className="text-accent text-sm">
            Logout
          </button>
          <img
            onClick={() => navigate("/my-profile")}
            src={user.photoURL || "/default-user.png"}
            alt="Profile"
            className="w-8 h-8 rounded-full cursor-pointer"
            title={user.displayName}
          />
        </>
      )}
    </>
  );

  return (
    <nav className=" shadow-sm px-6 py-4 flex justify-between items-center relative z-50">
      {/* Logo without animation */}
      <div>
        <Link to="/" className="text-xl font-bold text-primary font-raleway">
          <span className="text-primary">JOB</span>
          <span className="text-accent"> Track</span>
        </Link>
      </div>

      {/* Desktop nav */}
      <div className="hidden lg:flex items-center gap-6">{navLinks}</div>

      {/* Mobile menu icon */}
      <div className="lg:hidden z-50">
        {isOpen ? (
          <X
            size={24}
            onClick={() => setIsOpen(false)}
            className="cursor-pointer text-primary"
          />
        ) : (
          <Menu
            size={24}
            onClick={() => setIsOpen(true)}
            className="cursor-pointer text-primary"
          />
        )}
      </div>

      {/* Animate Sidebar and Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              className="fixed inset-0 bg-black opacity-50 z-40"
              onClick={() => setIsOpen(false)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
            />
            <motion.div
              className="fixed top-0 left-0 h-full w-72 bg-white dark:bg-gray-800 p-6 flex flex-col gap-6 shadow-lg z-50 overflow-y-auto"
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: "tween", duration: 0.3 }}
            >
              <div className="flex justify-end mb-4">
                <X
                  size={24}
                  onClick={() => setIsOpen(false)}
                  className="cursor-pointer text-primary"
                />
              </div>
              <div className="flex flex-col gap-4 text-lg text-accent">
                {navLinks}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
