import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { authAPI } from "../services/api";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  Save,
  X,
  Camera,
  Loader,
} from "lucide-react";

const Profile = () => {
  const { user, updateUser } = useAuth();
  const { toast, showToast, hideToast } = useToast();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Initialize userData from auth context
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "",
    address: "",
    role: "",
    avatar: "",
  });

  const [editData, setEditData] = useState({ ...userData });

  // Load user data from context when component mounts or user changes
  useEffect(() => {
    if (user) {
      const initialData = {
        name: user.name || "",
        email: user.email || "",
        phone: user.phone || "",
        city: user.city || "",
        address: user.address || "",
        role: user.role || "",
        avatar: user.avatar || "",
      };
      setUserData(initialData);
      setEditData(initialData);
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    setIsLoading(true);
    try {
      // Call backend API to update profile
      const response = await authAPI.getMe(); // Since we don't have update profile endpoint yet

      // Update local state and context
      const updatedUser = { ...user, ...editData };
      updateUser(updatedUser);
      setUserData(editData);
      setIsEditing(false);
      showToast("Profile updated successfully!", "success");
    } catch (error) {
      console.error("Error updating profile:", error);
      showToast("Failed to update profile. Please try again.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCancel = () => {
    setEditData(userData);
    setIsEditing(false);
  };

  const cities = [
    "Karachi",
    "Lahore",
    "Faisalabad",
    "Rawalpindi",
    "Gujranwala",
    "Peshawar",
    "Multan",
    "Hyderabad",
    "Islamabad",
    "Quetta",
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
          {/* Cover Image */}
          <div className="h-32 bg-gradient-to-r from-[#B7410E] to-[#D7490C]"></div>

          {/* Profile Info */}
          <div className="px-6 pb-6">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between -mt-16 md:-mt-12">
              <div className="flex flex-col md:flex-row md:items-end gap-4">
                {/* Profile Image */}
                <div className="relative">
                  <div className="w-32 h-32 rounded-full border-4 border-white bg-gray-200 flex items-center justify-center overflow-hidden">
                    {userData.avatar ? (
                      <img
                        src={userData.avatar}
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-r from-[#B7410E] to-[#D7490C] flex items-center justify-center text-white text-4xl font-bold">
                        {userData.name ? (
                          userData.name.charAt(0).toUpperCase()
                        ) : (
                          <User className="w-16 h-16" />
                        )}
                      </div>
                    )}
                  </div>
                  {isEditing && (
                    <button className="absolute bottom-0 right-0 bg-[#D7490C] text-white p-2 rounded-full hover:bg-[#B7410E] transition-colors">
                      <Camera className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* User Details */}
                <div className="mt-6">
                  <h1 className="text-3xl font-bold text-gray-900">
                    {userData.name || "User Name"}
                  </h1>
                  <p className="text-gray-600 capitalize">
                    {userData.role || "customer"} Account
                  </p>
                  <div className="flex flex-wrap gap-3 mt-2">
                    <span className="flex items-center text-sm text-gray-600">
                      <Mail className="w-4 h-4 mr-1" />
                      {userData.email || "No email"}
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <Phone className="w-4 h-4 mr-1" />
                      {userData.phone || "No phone"}
                    </span>
                    <span className="flex items-center text-sm text-gray-600">
                      <MapPin className="w-4 h-4 mr-1" />
                      {userData.city || "No city"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Edit Button */}
              <div className="mt-4 md:mt-0">
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg hover:from-[#D7490C] hover:to-[#B7410E] transition-all"
                  >
                    <Edit className="w-4 h-4" />
                    Edit Profile
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={handleSave}
                      className="flex items-center gap-2 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                    >
                      <Save className="w-4 h-4" />
                      Save
                    </button>
                    <button
                      onClick={handleCancel}
                      className="flex items-center gap-2 px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      <X className="w-4 h-4" />
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="p-6">
            <div className="space-y-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Personal Information
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={isEditing ? editData.name : userData.name}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                        isEditing
                          ? "focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                          : "bg-gray-50"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={isEditing ? editData.email : userData.email}
                      onChange={handleInputChange}
                      disabled={true}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50 cursor-not-allowed"
                      title="Email cannot be changed"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={isEditing ? editData.phone : userData.phone}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                        isEditing
                          ? "focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                          : "bg-gray-50"
                      }`}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      City
                    </label>
                    <select
                      name="city"
                      value={isEditing ? editData.city : userData.city}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                        isEditing
                          ? "focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                          : "bg-gray-50"
                      }`}
                    >
                      {cities.map((city) => (
                        <option key={city} value={city}>
                          {city}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Address
                    </label>
                    <textarea
                      name="address"
                      value={isEditing ? editData.address : userData.address}
                      onChange={handleInputChange}
                      disabled={!isEditing}
                      rows="4"
                      placeholder="Enter your full address"
                      className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${
                        isEditing
                          ? "focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                          : "bg-gray-50"
                      }`}
                    />
                  </div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  );
};

export default Profile;
