import Gallery from "../models/Gallery.js";

// GET
export const getImages = async (req, res) => {
  try {
    const data = await Gallery.find().sort({ createdAt: -1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD
export const addImage = async (req, res) => {
  try {
    const { title, category } = req.body;

    const newImage = new Gallery({
      title,
      category, // wedding, birthday, corporate
      image: req.file ? req.file.filename : ""
    });

    await newImage.save();
    res.json(newImage);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE
export const deleteImage = async (req, res) => {
  try {
    await Gallery.findByIdAndDelete(req.params.id);
    res.json({ message: "Image deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};