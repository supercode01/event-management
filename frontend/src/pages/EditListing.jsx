import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Upload, X, Loader2 } from "lucide-react";
import { eventAPI, serviceAPI, resourceAPI, uploadAPI } from "../services/api";
import { useToast } from "../hooks/useToast";
import Toast from "../components/Toast";

const EditListing = () => {
  const navigate = useNavigate();
  const { type, id } = useParams(); // Get listing type and id from URL
  const { toast, showToast, hideToast } = useToast();
  const [listingType, setListingType] = useState(type || "event");
  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    location: "",
    price: "",
    capacity: "",
    quantity: "",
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

  // Fetch existing listing data
  useEffect(() => {
    fetchListingData();
  }, [id, type]);

  const fetchListingData = async () => {
    try {
      setFetchLoading(true);
      let response;

      if (type === "event") {
        response = await eventAPI.getById(id);
      } else if (type === "service") {
        response = await serviceAPI.getById(id);
      } else if (type === "resource") {
        response = await resourceAPI.getById(id);
      }

      if (response.success) {
        const data =
          response.data.event ||
          response.data.service ||
          response.data.resource;

        // Populate form data based on type
        if (type === "event") {
          setFormData({
            title: data.title || "",
            description: data.description || "",
            category: data.category || "",
            location: data.location?.city || "",
            price: data.charges || "",
            capacity: data.capacity || "",
            quantity: "",
          });
        } else if (type === "service") {
          setFormData({
            title: data.title || "",
            description: data.description || "",
            category: data.category || "",
            location: data.location?.city || "",
            price: data.pricing?.basePrice || "",
            capacity: "",
            quantity: "",
          });
        } else if (type === "resource") {
          setFormData({
            title: data.name || "",
            description: data.description || "",
            category: data.category || "",
            location: data.location?.city || "",
            price: data.rentalPrice || "",
            capacity: "",
            quantity: data.quantity || "",
          });
        }

        // Set existing images
        if (data.images && data.images.length > 0) {
          setExistingImages(data.images);
        }
      } else {
        showToast("Failed to fetch listing data", "error");
        setTimeout(() => navigate("/provider/dashboard"), 1500);
      }
    } catch (error) {
      console.error("Error fetching listing:", error);
      showToast("Failed to load listing data", "error");
      setTimeout(() => navigate("/provider/dashboard"), 1500);
    } finally {
      setFetchLoading(false);
    }
  };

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
    setImages((prev) => [...prev, ...newImages].slice(0, 5));
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index) => {
    setExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (existingImages.length === 0 && images.length === 0) {
      showToast("Please keep at least one image", "error");
      return;
    }

    try {
      setLoading(true);

      // Upload new images if any
      let uploadedImages = [...existingImages];

      if (images.length > 0) {
        const formDataImages = new FormData();
        images.forEach((image) => {
          formDataImages.append("images", image.file);
        });

        const uploadResponse = await uploadAPI.uploadMultiple(formDataImages);

        if (!uploadResponse.success) {
          throw new Error(uploadResponse.message || "Failed to upload images");
        }

        const newUploadedImages =
          uploadResponse.data.images || uploadResponse.data || [];
        uploadedImages = [
          ...existingImages,
          ...newUploadedImages.map((img) => ({
            url: img.url,
            publicId: img.publicId,
          })),
        ];
      }

      // Prepare update data based on listing type
      let response;

      if (type === "event") {
        const eventData = {
          title: formData.title,
          description: formData.description,
          category: formData.category.toLowerCase(),
          venue: formData.title,
          location: {
            city: formData.location,
            address: formData.location,
          },
          charges: Number(formData.price),
          capacity: Number(formData.capacity),
          images: uploadedImages,
        };

        response = await eventAPI.update(id, eventData);
      } else if (type === "service") {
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
          images: uploadedImages,
        };

        response = await serviceAPI.update(id, serviceData);
      } else if (type === "resource") {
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
          images: uploadedImages,
        };

        response = await resourceAPI.update(id, resourceData);
      }

      if (response.success) {
        showToast(
          `${
            type.charAt(0).toUpperCase() + type.slice(1)
          } updated successfully!`,
          "success"
        );
        setTimeout(() => navigate("/provider/dashboard"), 1500);
      } else {
        showToast(response.message || "Failed to update listing", "error");
      }
    } catch (error) {
      console.error("Error updating listing:", error);
      showToast(error.message || "Failed to update listing", "error");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-[#D7490C] mx-auto mb-4" />
          <p className="text-gray-600">Loading listing data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Edit {type.charAt(0).toUpperCase() + type.slice(1)}
          </h1>
          <p className="text-lg text-gray-600">
            Update your listing information
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              Basic Information
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  placeholder="Enter listing title"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  placeholder="Describe your listing..."
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                  >
                    <option value="">Select category</option>
                    {(type === "event"
                      ? eventCategories
                      : type === "service"
                      ? serviceCategories
                      : resourceCategories
                    ).map((cat) => (
                      <option key={cat} value={cat.toLowerCase()}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Location *
                  </label>
                  <select
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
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

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price (PKR) *
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                    placeholder="Enter price"
                  />
                </div>

                {type === "event" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Capacity *
                    </label>
                    <input
                      type="number"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleInputChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                      placeholder="Number of guests"
                    />
                  </div>
                )}

                {type === "resource" && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Available Quantity *
                    </label>
                    <input
                      type="number"
                      name="quantity"
                      value={formData.quantity}
                      onChange={handleInputChange}
                      required
                      min="1"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                      placeholder="Available quantity"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Images */}
          <div className="bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Images</h2>

            {/* Existing Images */}
            {existingImages.length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Current Images
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {existingImages.map((img, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={img.url}
                        alt={`Existing ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => removeExistingImage(index)}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* New Images */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Add New Images (Optional)
              </label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                {images.map((img, index) => (
                  <div key={index} className="relative group">
                    <img
                      src={img.preview}
                      alt={`Preview ${index + 1}`}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ))}

                {images.length + existingImages.length < 5 && (
                  <label className="flex flex-col items-center justify-center h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-[#D7490C] transition-colors">
                    <Upload className="w-8 h-8 text-gray-400 mb-2" />
                    <span className="text-sm text-gray-600">Upload Image</span>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                )}
              </div>
              <p className="text-sm text-gray-500">
                Total images: {images.length + existingImages.length}/5 (You can
                add {5 - images.length - existingImages.length} more)
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={loading}
              className="flex-1 px-8 py-4 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg font-semibold hover:from-[#D7490C] hover:to-[#B7410E] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Updating...
                </>
              ) : (
                "Update Listing"
              )}
            </button>
            <button
              type="button"
              onClick={() => navigate("/provider/dashboard")}
              className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
      {toast.show && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={hideToast}
        />
      )}
    </div>
  );
};

export default EditListing;
