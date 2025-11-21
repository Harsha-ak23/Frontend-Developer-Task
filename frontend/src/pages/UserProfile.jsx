import React, { useEffect } from "react";
import { User, X, Mail, Phone, MapPin, Globe, Briefcase } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails } from "../slices/userSlice";

const UserProfile = ({ onClose, isOpen }) => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.userDetails);

  useEffect(() => {
    if (isOpen) dispatch(getUserDetails());
  }, [dispatch, isOpen]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* HEADER */}
        <div className="relative p-6 border-b dark:border-gray-700">
          <h2 className="text-2xl font-bold flex items-center text-gray-900 dark:text-white">
            <User className="w-6 h-6 mr-2 text-indigo-500" />
            User Profile
          </h2>

          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* BODY */}
        <div className="p-6 space-y-6 overflow-y-auto">
          <div>
            <h3 className="text-3xl font-semibold text-gray-900 dark:text-white">
              {user?.username}
            </h3>

            <p className="text-lg text-indigo-600 dark:text-indigo-400">
              {user?.email}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Email */}
            <div className="flex items-center gap-3">
              <Mail className="text-indigo-500" />
              <p className="text-gray-900 dark:text-white">{user?.email}</p>
            </div>

            {/* Phone */}
            <div className="flex items-center gap-3">
              <Phone className="text-indigo-500" />
              <p className="text-gray-900 dark:text-white">
                {user?.phone || "Not Provided"}
              </p>
            </div>

            {/* Address (optional) */}
            <div className="flex items-center gap-3">
              <MapPin className="text-indigo-500" />
              <p className="text-gray-900 dark:text-white">
                {user?.location || "No Address"}
              </p>
            </div>

            {/* UserType */}
            <div className="flex items-center gap-3">
              <Briefcase className="text-indigo-500" />
              <p className="text-gray-900 dark:text-white">
                {user?.userType || "User"}
              </p>
            </div>
          </div>

          {/* Website */}
          {user?.website && (
            <div>
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                <Globe /> Website
              </h4>
              <p className="text-indigo-600 dark:text-indigo-400">
                {user.website}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
