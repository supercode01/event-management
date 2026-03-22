import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Search,
  MapPin,
  Star,
  Filter,
  Camera,
  Music,
  Utensils,
  Palette,
  Users,
  Sparkles,
} from "lucide-react";
import { serviceAPI } from "../services/api";

const Services = () => {
  const [filters, setFilters] = useState({
    search: "",
    category: "",
    location: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
  });
  const [showFilters, setShowFilters] = useState(false);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch services from API
  useEffect(() => {
    fetchServices();
  }, [filters]);

  const fetchServices = async () => {
    setLoading(true);
    try {
      const params = {};

      // Only add parameters if they have values
      if (filters.search) params.search = filters.search;
      if (filters.category) params.category = filters.category;
      if (filters.location) params.city = filters.location; // Backend expects 'city' not 'location'
      if (filters.minPrice) params.minPrice = filters.minPrice;
      if (filters.maxPrice) params.maxPrice = filters.maxPrice;
      // Note: rating filter is client-side only for now

      console.log("Fetching services with params:", params);

      const response = await serviceAPI.getAll(params);
      console.log("Services API response:", response);

      if (response.success) {
        setServices(response.data.services || []);
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    } finally {
      setLoading(false);
    }
  };

  // Sample services data (keeping as fallback/reference)
  const sampleServices = [
    {
      id: 1,
      name: "Professional Photography",
      provider: "Capture Moments Studio",
      category: "Photography",
      location: "Lahore",
      price: 25000,
      priceUnit: "per event",
      rating: 4.9,
      reviews: 87,
      icon: Camera,
      image: "/api/placeholder/400/300",
      verified: true,
      experience: "8 years",
    },
    {
      id: 2,
      name: "Wedding Catering Services",
      provider: "Royal Caterers",
      category: "Catering",
      location: "Karachi",
      price: 800,
      priceUnit: "per person",
      rating: 4.7,
      reviews: 156,
      icon: Utensils,
      image: "/api/placeholder/400/300",
      verified: true,
      experience: "12 years",
    },
    {
      id: 3,
      name: "DJ & Sound System",
      provider: "Beat Masters",
      category: "Music",
      location: "Islamabad",
      price: 35000,
      priceUnit: "per event",
      rating: 4.8,
      reviews: 64,
      icon: Music,
      image: "/api/placeholder/400/300",
      verified: true,
      experience: "6 years",
    },
    {
      id: 4,
      name: "Event Decoration & Styling",
      provider: "Dream Decor",
      category: "Decoration",
      location: "Lahore",
      price: 45000,
      priceUnit: "per event",
      rating: 4.9,
      reviews: 92,
      icon: Palette,
      image: "/api/placeholder/400/300",
      verified: true,
      experience: "10 years",
    },
    {
      id: 5,
      name: "Mehndi Artist",
      provider: "Henna Art by Ayesha",
      category: "Beauty",
      location: "Faisalabad",
      price: 15000,
      priceUnit: "per event",
      rating: 4.6,
      reviews: 43,
      icon: Sparkles,
      image: "/api/placeholder/400/300",
      verified: false,
      experience: "5 years",
    },
    {
      id: 6,
      name: "Event Planning & Coordination",
      provider: "Perfect Events Co.",
      category: "Planning",
      location: "Karachi",
      price: 50000,
      priceUnit: "per event",
      rating: 4.8,
      reviews: 78,
      icon: Users,
      image: "/api/placeholder/400/300",
      verified: true,
      experience: "15 years",
    },
  ];

  const categories = [
    { name: "All Services", icon: null },
    { name: "Photography", icon: Camera },
    { name: "Catering", icon: Utensils },
    { name: "Music", icon: Music },
    { name: "Decoration", icon: Palette },
    { name: "Beauty", icon: Sparkles },
    { name: "Planning", icon: Users },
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

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  // Transform API services to match UI format
  const transformedServices = services.map((service) => ({
    id: service._id,
    name: service.title,
    provider: service.provider?.name || "Provider",
    category: service.category,
    location:
      service.location?.city || service.location?.address || "Location TBA",
    price: service.pricing?.basePrice || 0,
    priceUnit: service.pricing?.pricingType || "per event",
    rating: service.averageRating || 0,
    reviews: service.reviewCount || 0,
    icon: getCategoryIcon(service.category),
    image: service.images?.[0]?.url || "/api/placeholder/400/300",
    verified: service.adminApprovalStatus === "approved",
    experience: service.provider?.experience || "N/A",
    description: service.description,
  }));

  // Helper function to get category icon
  function getCategoryIcon(category) {
    const categoryLower = category?.toLowerCase() || "";
    if (categoryLower.includes("photo")) return Camera;
    if (categoryLower.includes("cater")) return Utensils;
    if (categoryLower.includes("music") || categoryLower.includes("dj"))
      return Music;
    if (categoryLower.includes("decor")) return Palette;
    if (categoryLower.includes("beauty") || categoryLower.includes("makeup"))
      return Sparkles;
    if (categoryLower.includes("plan")) return Users;
    return Sparkles; // default
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#D7490C] mx-auto mb-4"></div>
          <p className="text-gray-600">Loading services...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">
          Browse Services
        </h1>
        <p className="text-lg text-gray-600">
          Find trusted professionals for your event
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
                    category: cat.name === "All Services" ? "" : cat.name,
                  }))
                }
                className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium whitespace-nowrap transition-all ${
                  (filters.category === "" && cat.name === "All Services") ||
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
              placeholder="Search services, providers..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
            />
          </div>

          {/* Location Filter */}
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

          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2"
          >
            <Filter className="h-5 w-5" />
            More Filters
          </button>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Minimum Rating
                </label>
                <select
                  name="rating"
                  value={filters.rating}
                  onChange={handleFilterChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent"
                >
                  <option value="">Any Rating</option>
                  <option value="4.5">4.5+ Stars</option>
                  <option value="4.0">4.0+ Stars</option>
                  <option value="3.5">3.5+ Stars</option>
                </select>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="flex justify-between items-center mb-6">
        <p className="text-gray-600">
          Showing{" "}
          <span className="font-semibold">{transformedServices.length}</span>{" "}
          services
        </p>
        <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#D7490C] focus:border-transparent">
          <option>Sort by: Recommended</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Rating: High to Low</option>
          <option>Most Experienced</option>
        </select>
      </div>

      {/* Services Grid */}
      {transformedServices.length === 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-12 text-center">
          <Sparkles className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            No services found
          </h3>
          <p className="text-gray-600 mb-6">
            Try adjusting your filters or search criteria
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {transformedServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {transformedServices.length > 0 && (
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
      )}
    </div>
  );
};

// Service Card Component
const ServiceCard = ({ service }) => {
  const IconComponent = service.icon;

  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden group">
      <div className="relative h-48 bg-gray-200 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {service.verified && (
          <span className="absolute top-2 left-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full flex items-center gap-1">
            ✓ Verified
          </span>
        )}
        <div className="absolute top-2 right-2 bg-white p-2 rounded-full">
          <IconComponent className="h-5 w-5 text-[#D7490C]" />
        </div>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 mb-1 line-clamp-1">
              {service.name}
            </h3>
            <p className="text-sm text-gray-600 mb-2">by {service.provider}</p>
          </div>
        </div>

        <div className="flex items-center gap-1 mb-3">
          <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
          <span className="font-semibold text-gray-900">{service.rating}</span>
          <span className="text-sm text-gray-600">
            ({service.reviews} reviews)
          </span>
        </div>

        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2 text-[#D7490C]" />
            {service.location}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <span className="font-medium mr-2">Experience:</span>
            {service.experience}
          </div>
        </div>

        <div className="border-t border-gray-200 pt-4">
          <div className="flex justify-between items-center mb-3">
            <div>
              <div className="text-xs text-gray-600">Starting from</div>
              <div className="text-xl font-bold text-[#D7490C]">
                PKR {service.price.toLocaleString()}
              </div>
              <div className="text-xs text-gray-600">{service.priceUnit}</div>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to={`/services/${service.id}`}
              className="flex-1 px-4 py-2 bg-gradient-to-r from-[#B7410E] to-[#D7490C] text-white rounded-lg hover:from-[#D7490C] hover:to-[#B7410E] transition-all text-center text-sm font-medium"
            >
              View Profile
            </Link>
            <Link
              to={`/services/${service.id}`}
              className="px-4 py-2 border border-[#D7490C] text-[#D7490C] rounded-lg hover:bg-orange-50 transition-colors text-sm font-medium"
            >
              Book
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Services;
