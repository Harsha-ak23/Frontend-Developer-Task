import React, { useEffect, useState } from "react";
import { User, Mail, Phone, X } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getUserDetails, updateUserDetails } from "../slices/userSlice";

export default function EditUserModal({ isOpen, onClose }) {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.user.userDetails);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    phone: "",
  });

  // Load user details when modal opens
  useEffect(() => {
    if (isOpen) {
      dispatch(getUserDetails());
    }
  }, [isOpen, dispatch]);

  // Set form data when redux user data arrives
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || "",
        email: user.email || "",
        phone: user.phone || "",
      });
    }
  }, [user]);

  // ESC key close
  useEffect(() => {
    if (!isOpen) return;
    function onKey(e) {
      if (e.key === "Escape") onClose?.();
    }
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateUserDetails({ id: user._id, updatedData: formData }));

    alert("User updated successfully!");
    onClose?.();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center animate-fadeIn">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-xl mx-4 animate-slideUp">
        <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute right-3 top-3 z-10 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          >
            <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
          </button>

          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 text-center text-white">
            <h1 className="text-2xl font-bold">Edit User Details</h1>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-5">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Name
              </label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500 outline-none text-gray-900 dark:text-white"
                  placeholder="Enter name"
                  required
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500 outline-none text-gray-900 dark:text-white"
                  placeholder="Enter email"
                  required
                />
              </div>
            </div>

            {/* Phone */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                Phone
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-3.5 h-5 w-5 text-gray-400" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 dark:border-gray-600 dark:bg-gray-800 rounded-lg focus:border-purple-500 outline-none text-gray-900 dark:text-white"
                  placeholder="Enter phone number"
                  required
                />
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold py-3 rounded-lg hover:scale-[1.02] transition shadow-lg"
            >
              Save Changes
            </button>
          </form>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        .animate-fadeIn { animation: fadeIn 0.2s ease-out; }
        .animate-slideUp { animation: slideUp 0.25s ease-out; }

        @keyframes fadeIn {
          from { opacity: 0; } 
          to { opacity: 1; }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
