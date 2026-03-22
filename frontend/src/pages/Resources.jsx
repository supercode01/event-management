import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  Filter,
  Armchair,
  Speaker,
  Tent,
  Lightbulb,
  Utensils as Plate,
  Camera as VideoCamera,
  Loader2,
} from "lucide-react";
import { resourceAPI } from "../services/api";

const Resources = () => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    location: "",
    minPrice: "",
    maxPrice: "",
    availability: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch resources from API
  useEffect(() => {
    const fetchResources = async () => {
      try {
        setLoading(true);
        setError(null);

        // Build query params
        const params = {};
        if (filters.search) params.search = filters.search;
        if (filters.category) params.category = filters.category;
        if (filters.location) params.city = filters.location;
        if (filters.minPrice) params.minPrice = filters.minPrice;
        if (filters.maxPrice) params.maxPrice = filters.maxPrice;

        console.log("Fetching resources with params:", params);
        const response = await resourceAPI.getAll(params);
        console.log("Resources API response:", response);

        // Handle different response structures
        // Backend returns: { success: true, data: { resources, totalPages, currentPage, total } }
        if (response.data && Array.isArray(response.data.resources)) {
          setResources(response.data.resources);
        } else if (Array.isArray(response.data)) {
          setResources(response.data);
        } else if (Array.isArray(response)) {
          setResources(response);
        } else {
          console.warn("Unexpected response structure:", response);
          setResources([]);
        }
      } catch (err) {
        console.error("Error fetching resources:", err);
        setError(err.message || "Failed to load resources");
      } finally {
        setLoading(false);
      }
    };

    fetchResources();
  }, [
    filters.search,
    filters.category,
    filters.location,
    filters.minPrice,
    filters.maxPrice,
  ]);

  const categories = [
    { name: "All Resources", icon: null },
    { name: "Furniture", icon: Armchair },
    { name: "Audio Equipment", icon: Speaker },
    { name: "Tents", icon: Tent },
    { name: "Lighting", icon: Lightbulb },
    { name: "Camera Equipment", icon: VideoCamera },
  ];

  const cities = [
    "All Cities",
    "Lahore",
    "Karachi",
    "Islamabad",
    "Faisalabad",
    "Multan",
    "Rawalpindi",
  ];

  // Helper function to get category icon
  const getCategoryIcon = (category) => {
    const categoryMap = {
      furniture: Armchair,
      "audio equipment": Speaker,
      tents: Tent,
      lighting: Lightbulb,
      "camera equipment": VideoCamera,
    };
    return categoryMap[category?.toLowerCase()] || Armchair;
  };

  // Resolve image URL from various shapes returned by the API
  const resolveImage = (img) => {
    const placeholder = "/api/placeholder/400/300";
    if (!img) return placeholder;
    // If image is an object (e.g. { url, secure_url })
    if (typeof img === "object") {
      return img.url || img.secure_url || img.path || placeholder;
    }
    // If it's a string
    if (typeof img === "string") {
      // Absolute URL (http(s) or protocol relative)
      if (img.startsWith("http") || img.startsWith("//")) return img;
      // Relative path starting with slash -> prefix API base
      if (img.startsWith("/")) {
        const base = import.meta.env.VITE_API_URL || "http://localhost:5000";
        return `${base.replace(/\/$/, "")}${img}`;
      }
      // Otherwise return as-is (could be already usable)
      return img;
    }
    return placeholder;
  };

  // Transform resources data for UI
  const transformedResources = Array.isArray(resources)
    ? resources.map((resource) => ({
        id: resource._id,
        name: resource.name || resource.title || "Unnamed Resource",
        provider:
          resource.provider?.providerInfo?.businessName ||
          resource.provider?.name ||
          "Unknown Provider",
        category: resource.category || "General",
        location:
          typeof resource.location === "object"
            ? resource.location?.city || resource.city || "Not specified"
            : resource.city || resource.location || "Not specified",
        price: resource.rentalPrice || resource.price || 0,
        priceUnit: resource.priceUnit || "per day",
        rating: resource.averageRating || resource.rating || 0,
        reviews: resource.totalReviews || resource.reviews?.length || 0,
        icon: getCategoryIcon(resource.category),
        // Resolve first image (handles string, object, or relative path)
        image: resolveImage(resource.images?.[0] ?? resource.image),
        verified: resource.provider?.isVerified || false,
        quantity: resource.availableQuantity || resource.quantity || 0,
        availability:
          (resource.availableQuantity || resource.quantity || 0) > 0
            ? resource.availableQuantity > 10
              ? "Available"
              : "Limited"
            : "Unavailable",
      }))
    : [];

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Browse Resources
        </h1>
        <p className="text-lg text-gray-600">
          Rent equipment and resources for your event
        </p>
      </div>

      {/* Category Tabs */}
      <div className="mb-8 overflow-x-auto">
        <div className="flex gap-3 pb-2">
          {categories.map((cat) => {
            const IconComponent = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    category: cat.name === "All Resources" ? "" : cat.name,
                  }))
                }
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  (filters.category === "" && cat.name === "All Resources") ||
                  filters.category === cat.name
                    ? "bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-50 border border-gray-200"
                }`}
              >
                {IconComponent && <IconComponent className="h-5 w-5" />}
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
            <input
              type="text"
              name="search"
              value={filters.search}
              onChange={handleFilterChange}
              placeholder="Search resources, equipment..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
            />
          </div>

          {/* Quick Filters */}
          <div className="flex gap-3">
            <select
              name="location"
              value={filters.location}
              onChange={handleFilterChange}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
            >
              {cities.map((city) => (
                <option key={city} value={city === "All Cities" ? "" : city}>
                  {city}
                </option>
              ))}
            </select>

            <select
              name="availability"
              value={filters.availability}
              onChange={handleFilterChange}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
            >
              <option value="">All Availability</option>
              <option value="Available">Available</option>
              <option value="Limited">Limited Stock</option>
            </select>

            <button
              onClick={() => setShowFilters(!showFilters)}
              className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
            >
              <Filter className="h-5 w-5" />
              More Filters
            </button>
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Min Price (PKR)
                </label>
                <input
                  type="number"
                  name="minPrice"
                  value={filters.minPrice}
                  onChange={handleFilterChange}
                  placeholder="Min price"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Max Price (PKR)
                </label>
                <input
                  type="number"
                  name="maxPrice"
                  value={filters.maxPrice}
                  onChange={handleFilterChange}
                  placeholder="Max price"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-semibold">{transformedResources.length}</span>{" "}
          resources
        </p>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent">
          <option>Sort by: Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Rating: High to Low</option>
          <option>Availability</option>
        </select>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-20">
          <Loader2 className="h-12 w-12 animate-spin text-[#D7490C]" />
          <span className="ml-3 text-lg text-gray-600">
            Loading resources...
          </span>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
          <p className="text-red-600 font-medium">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && transformedResources.length === 0 && (
        <div className="text-center py-20">
          <div className="text-gray-400 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No resources found
          </h3>
          <p className="text-gray-600">
            Try adjusting your filters or search criteria
          </p>
        </div>
      )}

      {/* Resources Grid */}
      {!loading && !error && transformedResources.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transformedResources.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>
      )}

      {/* Pagination */}
      <div className="mt-12 flex justify-center gap-2">
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          Previous
        </button>
        <button className="px-4 py-2 bg-[#D7490C] text-white rounded-lg">
          1
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          2
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          3
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
          Next
        </button>
      </div>
    </div>
  );
};

// Resource Card Component
const ResourceCard = ({ resource }) => {
  const IconComponent = resource.icon;

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={resource.image}
          alt={resource.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {resource.verified && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full">
            ✓ Verified
          </span>
        )}
        <span
          className={`absolute top-2 right-2 text-white text-xs px-2 py-1 rounded-full ${
            resource.availability === "Available"
              ? "bg-green-500"
              : "bg-orange-500"
          }`}
        >
          {resource.availability}
        </span>
      </div>

      <div className="p-5">
        <div className="flex items-start gap-3 mb-2">
          <div className="bg-orange-100 p-2 rounded-lg">
            <IconComponent className="h-6 w-6 text-[#D7490C]" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
              {resource.name}
            </h3>
            <p className="text-sm text-gray-600">by {resource.provider}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-gray-900">{resource.rating}</span>
          <span className="text-sm text-gray-600">
            ({resource.reviews} reviews)
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-[#D7490C]" />
            {resource.location}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium mr-2">Available:</span>
            {resource.quantity} units
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <div className="text-xs text-gray-600">Rental Price</div>
              <div className="text-xl font-bold text-[#D7490C]">
                PKR {resource.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600">{resource.priceUnit}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/resources/${resource.id}`}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg hover:from-[#D7490C] hover:to-[#B7410E] transition-all text-center text-sm font-medium"
            >
              View Details
            </Link>
            <Link
              to={`/resources/${resource.id}`}
              className="px-4 py-2 border border-[#D7490C] text-[#D7490C] rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium"
            >
              Rent
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Resources;
