import Package from "../models/Package.js";

// ✅ GET ALL
export const getPackages = async (req, res) => {
  try {
    const packages = await Package.find().sort({ createdAt: -1 });
    res.json(packages);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ GET BY VENUE
export const getPackagesByVenue = async (req, res) => {
  try {
    const venue = decodeURIComponent(req.params.venue);

    const packages = await Package.find({
      venue: venue
    });

    res.json(packages);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ ADD
export const addPackage = async (req, res) => {
  try {
    const {
      title,
      price,
      duration,
      features,
      eventType,
      eventId,
      venue
    } = req.body;

    if (!title || !price || !duration || !eventType || !eventId || !venue) {
      return res.status(400).json({
        message: "All fields required"
      });
    }

    const newPackage = new Package({
      title,
      price,
      duration,
      eventType,
      eventId,
      venue, // ✅ STRING ONLY
      features: features
        ? features.split(",").map(f => f.trim())
        : [],
      images: req.files?.map(file => file.filename) || []
    });

    await newPackage.save();

    res.status(201).json({
      message: "Package added",
      package: newPackage
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: error.message });
  }
};

// ✅ UPDATE
export const updatePackage = async (req, res) => {
  try {
    const {
      title,
      price,
      duration,
      features,
      eventType,
      venue
    } = req.body;

    const updatedData = {
      title,
      price,
      duration,
      eventType,
      venue,
      features: features
        ? features.split(",").map(f => f.trim())
        : []
    };

    if (req.files?.length > 0) {
      updatedData.images = req.files.map(file => file.filename);
    }

    const updated = await Package.findByIdAndUpdate(
      req.params.id,
      updatedData,
      { new: true }
    );

    res.json(updated);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ DELETE
export const deletePackage = async (req, res) => {
  try {
    await Package.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};