import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Upload, X, Plus, Check } from "lucide-react";
import { eventAPI, serviceAPI, resourceAPI, uploadAPI } from "../services/api";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";

const AddListing = () => {
  const navigate = useNavigate();
  const { toast, showToast, hideToast } = useToast();
  const [listingType, setListingType] = useState("event");
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    // Common fields
    title: "",
    description: "",
    category: "",
    location: "",
    price: "",

    // Event specific
    capacity: "",
    amenities: [],

    // Service specific
    experience: "",

    // Resource specific
    quantity: "",
    minOrder: "",
    priceUnit: "per day",
  });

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

  const eventCategories = [
    "Wedding",
    "Birthday",
    "Corporate",
    "Religious",
    "Cultural",
    "Sports",
    "Music",
    "Other",
  ];
  const serviceCategories = [
    "Photography",
    "Videography",
    "Catering",
    "DJ",
    "Entertainment",
    "Planning",
    "Decorator",
    "Makeup",
    "Other",
  ];
  const resourceCategories = [
    "Furniture",
    "Equipment",
    "Decoration",
    "Lighting",
    "Sound",
    "Catering",
    "Tent",
    "Other",
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const newImages = files.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
    }));
    setImages((prev) => [...prev, ...newImages].slice(0, 5)); // Max 5 images
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (images.length === 0) {
      showToast("Please upload at least one image", "error");
      return;
    }

    try {
      setLoading(true);

      // Upload images first
      const formDataImages = new FormData();
      images.forEach((image) => {
        formDataImages.append("images", image.file);
      });

      const uploadResponse = await uploadAPI.uploadMultiple(formDataImages);

      console.log("Upload response:", uploadResponse);

      if (!uploadResponse.success) {
        throw new Error(uploadResponse.message || "Failed to upload images");
      }

      // Extract images array from response
      const uploadedImages =
        uploadResponse.data.images || uploadResponse.data || [];

      console.log("Uploaded images:", uploadedImages);

      if (uploadedImages.length === 0) {
        throw new Error("No images were uploaded");
      }

      // Prepare data based on listing type
      let response;

      if (listingType === "event") {
        const eventData = {
          title: formData.title,
          description: formData.description,
          category: formData.category.toLowerCase(),
          venue: formData.title, // venue is same as title for now
          location: {
            city: formData.location,
            address: formData.location, // You can add a separate address field later
          },
          charges: Number(formData.price),
          capacity: Number(formData.capacity),
          images: uploadedImages.map((img) => ({
            url: img.url,
            publicId: img.publicId,
          })),
        };

        console.log("Event data to send:", eventData);
        response = await eventAPI.create(eventData);
      } else if (listingType === "service") {
        const serviceData = {
          title: formData.title,
          description: formData.description,
          category: formData.category.toLowerCase(),
          pricing: {
            basePrice: Number(formData.price),
            pricingType: "package",
          },
          location: {
            city: formData.location,
            address: formData.location,
          },
          images: uploadedImages.map((img) => ({
            url: img.url,
            publicId: img.publicId,
          })),
        };

        response = await serviceAPI.create(serviceData);
      } else if (listingType === "resource") {
        const resourceData = {
          name: formData.title,
          description: formData.description,
          category: formData.category.toLowerCase(),
          rentalPrice: Number(formData.price),
          quantity: Number(formData.quantity),
          availableQuantity: Number(formData.quantity),
          location: {
            city: formData.location,
            address: formData.location,
          },
          images: uploadedImages.map((img) => ({
            url: img.url,
            publicId: img.publicId,
          })),
        };

        response = await resourceAPI.create(resourceData);
      }

      if (response.success) {
        showToast(
          `${
            listingType.charAt(0).toUpperCase() + listingType.slice(1)
          } listing submitted for admin approval!`,
          "success"
        );
        setTimeout(() => navigate("/provider/dashboard"), 1500);
      } else {
        throw new Error(response.message || "Failed to create listing");
      }
    } catch (error) {
      console.error("Error creating listing:", error);
      showToast(error.message || "Failed to create listing. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const getCategories = () => {
    switch (listingType) {
      case "event":
        return eventCategories;
      case "service":
        return serviceCategories;
      case "resource":
        return resourceCategories;
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-3xl font-bold mb-2">Add New Listing</h1>
          <p className="text-orange-100">
            Create a new listing to offer your services
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* Listing Type Selection */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Select Listing Type
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button
              onClick={() => setListingType("event")}
              className={`p-4 border-2 rounded-lg font-semibold transition-all ${
                listingType === "event"
                  ? "border-[#D7490C] bg-orange-50 text-[#D7490C]"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              Event Venue
            </button>
            <button
              onClick={() => setListingType("service")}
              className={`p-4 border-2 rounded-lg font-semibold transition-all ${
                listingType === "service"
                  ? "border-[#D7490C] bg-orange-50 text-[#D7490C]"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              Service
            </button>
            <button
              onClick={() => setListingType("resource")}
              className={`p-4 border-2 rounded-lg font-semibold transition-all ${
                listingType === "resource"
                  ? "border-[#D7490C] bg-orange-50 text-[#D7490C]"
                  : "border-gray-300 hover:border-gray-400"
              }`}
            >
              Resource
            </button>
          </div>
        </div>

        {/* Listing Form */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Listing Details
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {listingType === "event"
                  ? "Venue"
                  : listingType === "service"
                  ? "Service"
                  : "Resource"}{" "}
                Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleInputChange}
                required
                placeholder="e.g., Grand Wedding Hall"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
              />
            </div>

            {/* Category & Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category <span className="text-red-500">*</span>
                </label>
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                >
                  <option value="">Select category</option>
                  {getCategories().map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  City <span className="text-red-500">*</span>
                </label>
                <select
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                >
                  <option value="">Select city</option>
                  {cities.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                required
                rows="5"
                placeholder="Describe your offering in detail..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
              />
            </div>

            {/* Price */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Price (PKR) <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  required
                  min="1"
                  placeholder="e.g., 150000"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                />
              </div>

              {/* Event: Capacity */}
              {listingType === "event" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Capacity (guests) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="capacity"
                    value={formData.capacity}
                    onChange={handleInputChange}
                    required
                    min="1"
                    placeholder="e.g., 500"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  />
                </div>
              )}

              {/* Service: Experience */}
              {listingType === "service" && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience (years) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="experience"
                    value={formData.experience}
                    onChange={handleInputChange}
                    required
                    min="0"
                    placeholder="e.g., 5"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  />
                </div>
              )}

              {/* Resource: Quantity & Min Order */}
              {listingType === "resource" && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Available Quantity <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      required
                      min="1"
                      placeholder="e.g., 500"
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                    />
                  </div>
                </>
              )}
            </div>

            {/* Resource: Price Unit & Min Order */}
            {listingType === "resource" && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Unit
                  </label>
                  <select
                    name="priceUnit"
                    value={formData.priceUnit}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  >
                    <option value="per day">per day</option>
                    <option value="per unit">per unit</option>
                    <option value="per event">per event</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Minimum Order Quantity{" "}
                    <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="minOrder"
                    value={formData.minOrder}
                    onChange={handleInputChange}
                    required
                    min="1"
                    placeholder="e.g., 50"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  />
                </div>
              </div>
            )}

            {/* Images Upload */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Upload Images <span className="text-red-500">*</span>
                <span className="text-xs text-gray-500 ml-2">
                  (Max 5 images)
                </span>
              </label>

              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-4">
                {images.map((image, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={image.preview}
                      alt={`Upload ${index + 1}`}
                      className="w-full h-24 object-cover rounded-lg border-2 border-gray-300"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {images.length < 5 && (
                  <label className="cursor-pointer">
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                    <div className="w-full h-24 border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center hover:border-[#D7490C] transition-colors">
                      <Plus className="w-6 h-6 text-gray-400" />
                      <span className="text-xs text-gray-500 mt-1">
                        Add Image
                      </span>
                    </div>
                  </label>
                )}
              </div>
              <p className="text-xs text-gray-500">
                Upload clear, high-quality images. First image will be the cover
                photo.
              </p>
            </div>

            {/* Submission Note */}
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <div className="flex items-start gap-2">
                <Check className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-blue-800">
                  <p className="font-semibold mb-1">Before submitting:</p>
                  <ul className="list-disc list-inside space-y-1">
                    <li>Ensure all information is accurate and complete</li>
                    <li>Upload clear, professional images</li>
                    <li>Admin will review your listing within 24-48 hours</li>
                    <li>You'll be notified once approved</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Submit Buttons */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg font-semibold hover:from-[#D7490C] hover:to-[#B7410E] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Submitting...
                  </>
                ) : (
                  <>
                    <Upload className="w-5 h-5" />
                    Submit for Approval
                  </>
                )}
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={() => navigate("/provider/dashboard")}
                className="px-6 py-3 border border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Toast Notification */}
      {toast.show && (
        <Toast message={toast.message} type={toast.type} onClose={hideToast} />
      )}
    </div>
  );
};

export default AddListing;
