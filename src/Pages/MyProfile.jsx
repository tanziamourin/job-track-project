import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { AuthContext } from "../Contexts/AuthContext";
import { updateProfile } from "firebase/auth";
import { HiLogout } from "react-icons/hi";

import toast from "react-hot-toast";
import { auth } from "../firebase.config";

const MyProfile = () => {
  useEffect(() => {
    document.title = "My Profile | JobTrack";
  }, []);

  const { user, logout } = useContext(AuthContext);
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.displayName || "");
  const [photoURL, setPhotoURL] = useState(user?.photoURL || "");
  const navigate = useNavigate();

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      await updateProfile(auth.currentUser, {
        displayName: name,
        photoURL: photoURL,
      });
      toast.success("Profile updated successfully");
      setIsEditing(false);
    } catch (error) {
      toast.error("Error updating profile: " + error.message);
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logged out successfully");
      navigate("/login");
    } catch (error) {
      toast.error("Error logging out: " + error.message);
    }
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
        <p className="text-center">Please log in to view your profile.</p>
        <div className="mt-4 text-center">
          <Link to="/login" className="text-amber-600 hover:underline">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-md rounded-md">
      <h2 className="text-2xl font-bold mb-6 text-center">My Profile</h2>

      <div className="flex flex-col items-center mb-6">
        <img
          src={user.photoURL || "/default-user.png"}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border-2 border-amber-500 mb-4"
        />

        {!isEditing ? (
          <>
            <h3 className="text-xl font-semibold">
              {user.displayName || "No Name"}
            </h3>
            <p className="text-sm text-gray-500">{user.email}</p>
            <button
              onClick={() => setIsEditing(true)}
              className="mt-4 px-4 py-2  rounded  bg-[#003366] hover:bg-[#005599] text-white "
            >
              Edit Profile
            </button>
            <NavLink
              onClick={handleLogout}
              className="mt-2 px-4 py-2 bg-[#003366] hover:bg-[#005599] text-white rounded "
            >
              <span className="flex gap-1">
                {" "}
                Logout <HiLogout className="mt-1 " />
              </span>
            </NavLink>
          </>
        ) : (
          <form onSubmit={handleUpdateProfile} className="w-full space-y-4">
            <div>
              <label
                htmlFor="name"
                className="block text-sm text-gray-700 mb-1"
              >
                Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div>
              <label
                htmlFor="photoURL"
                className="block text-sm text-gray-700 mb-1"
              >
                Photo URL
              </label>
              <input
                type="text"
                id="photoURL"
                value={photoURL}
                onChange={(e) => setPhotoURL(e.target.value)}
                className="w-full px-4 py-2 border rounded-md focus:ring-1 focus:ring-amber-500"
              />
            </div>
            <div className="flex justify-between">
              <button
                type="submit"
                className="px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600"
              >
                Save Changes
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default MyProfile;
