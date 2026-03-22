const Event = require("../models/Event");
const { uploadMultipleToCloudinary } = require("../middleware/upload");
const { createNotification } = require("../utils/notificationHelper");
const User = require("../models/User");

// @desc    Get all events (with filters)
// @route   GET /api/events
// @access  Public
exports.getEvents = async (req, res, next) => {
  try {
    const {
      category,
      city,
      minPrice,
      maxPrice,
      date,
      page = 1,
      limit = 10,
      sort = "createdAt",
      order = "desc",
      adminApprovalStatus,
    } = req.query;

    // Base query - only filter by approval status if not specified
    const query = {};

    // If adminApprovalStatus is provided in query params, use it
    // Otherwise, default to approved for public listings
    if (adminApprovalStatus) {
      query.adminApprovalStatus = adminApprovalStatus;
    } else {
      // For public queries (customers), only show approved and published events
      query.adminApprovalStatus = "approved";
      query.isPublished = true;
      query.isActive = true;
    }

    // Apply filters
    if (category) query.category = category;
    if (city) query["location.city"] = new RegExp(city, "i");
    if (minPrice || maxPrice) {
      query.charges = {};
      if (minPrice) query.charges.$gte = Number(minPrice);
      if (maxPrice) query.charges.$lte = Number(maxPrice);
    }
    if (date) {
      query["availableDates.date"] = new Date(date);
    }

    const events = await Event.find(query)
      .populate("provider", "name email phone city avatar")
      .sort({ [sort]: order === "desc" ? -1 : 1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await Event.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        events,
        totalPages: Math.ceil(count / limit),
        currentPage: page,
        total: count,
      },
    });
  } catch (error) {
    console.error("Get events error:", error);
    next(error);
  }
};

// @desc    Get single event
// @route   GET /api/events/:id
// @access  Public
exports.getEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id).populate(
      "provider",
      "name email phone city avatar providerInfo"
    );

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    res.status(200).json({
      success: true,
      data: { event },
    });
  } catch (error) {
    console.error("Get event error:", error);
    next(error);
  }
};

// @desc    Create event
// @route   POST /api/events
// @access  Private/Provider
exports.createEvent = async (req, res, next) => {
  try {
    const {
      title,
      description,
      category,
      venue,
      location,
      charges,
      capacity,
      availableDates,
      images: preUploadedImages,
    } = req.body;

    // Upload images if files are provided
    let images = [];
    if (req.files && req.files.length > 0) {
      images = await uploadMultipleToCloudinary(req.files, "evnity/events");
    } else if (preUploadedImages && Array.isArray(preUploadedImages)) {
      // Use pre-uploaded images if provided
      images = preUploadedImages;
    }

    // Parse location if it's a string, otherwise use as is
    const locationData =
      typeof location === "string" ? JSON.parse(location) : location;

    // Parse availableDates if it's a string, otherwise use as is or empty array
    const availableDatesData =
      typeof availableDates === "string"
        ? JSON.parse(availableDates)
        : availableDates || [];

    const event = await Event.create({
      provider: req.user._id,
      title,
      description,
      category,
      venue,
      location: locationData,
      images,
      charges: Number(charges),
      capacity: Number(capacity),
      availableDates: availableDatesData,
    });

    // Notify admin (create notification)
    const adminUsers = await User.find({ role: "admin" });
    for (const admin of adminUsers) {
      await createNotification({
        user: admin._id,
        type: "admin_approval",
        title: "New Event Pending Approval",
        message: `New event "${title}" is pending approval`,
        relatedEntity: { entityType: "event", entityId: event._id },
        actionUrl: `/admin/events/${event._id}`,
      });
    }

    res.status(201).json({
      success: true,
      message: "Event created successfully. Waiting for admin approval.",
      data: { event },
    });
  } catch (error) {
    console.error("Create event error:", error);
    next(error);
  }
};

// @desc    Update event
// @route   PUT /api/events/:id
// @access  Private/Provider
exports.updateEvent = async (req, res, next) => {
  try {
    let event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check ownership
    if (event.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to update this event",
      });
    }

    const {
      title,
      description,
      category,
      venue,
      location,
      charges,
      capacity,
      availableDates,
      images: providedImages,
    } = req.body;

    // Handle images - either from files or pre-uploaded
    if (providedImages && Array.isArray(providedImages)) {
      // Use provided images array (from edit form with existing + new)
      event.images = providedImages;
    } else if (req.files && req.files.length > 0) {
      // Upload new images if files are provided
      const newImages = await uploadMultipleToCloudinary(
        req.files,
        "evnity/events"
      );
      event.images = newImages;
    }

    // Update other fields
    if (title) event.title = title;
    if (description) event.description = description;
    if (category) event.category = category;
    if (venue) event.venue = venue;
    if (location) {
      event.location =
        typeof location === "string" ? JSON.parse(location) : location;
    }
    if (charges) event.charges = Number(charges);
    if (capacity) event.capacity = Number(capacity);
    if (availableDates) {
      event.availableDates =
        typeof availableDates === "string"
          ? JSON.parse(availableDates)
          : availableDates;
    }

    // Reset approval status if updated
    if (event.adminApprovalStatus === "approved") {
      event.adminApprovalStatus = "pending";
      event.isPublished = false;
    }

    await event.save();

    res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: { event },
    });
  } catch (error) {
    console.error("Update event error:", error);
    next(error);
  }
};

// @desc    Delete event
// @route   DELETE /api/events/:id
// @access  Private/Provider
exports.deleteEvent = async (req, res, next) => {
  try {
    const event = await Event.findById(req.params.id);

    if (!event) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    // Check ownership
    if (event.provider.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "Not authorized to delete this event",
      });
    }

    await event.deleteOne();

    res.status(200).json({
      success: true,
      message: "Event deleted successfully",
    });
  } catch (error) {
    console.error("Delete event error:", error);
    next(error);
  }
};

// @desc    Get provider's events
// @route   GET /api/events/provider/my-events
// @access  Private/Provider
exports.getMyEvents = async (req, res, next) => {
  try {
    const events = await Event.find({ provider: req.user._id })
      .sort({ createdAt: -1 })
      .populate("provider", "name email");

    res.status(200).json({
      success: true,
      data: { events },
    });
  } catch (error) {
    console.error("Get my events error:", error);
    next(error);
  }
};
