import Video from "../models/Video.js";

// GET ALL VIDEOS
export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json(videos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// ADD VIDEO
export const addVideo = async (req, res) => {
  try {
    const video = new Video({
      title: req.body.title,
      file: req.file.filename
    });

    await video.save();
    res.json(video);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE VIDEO
export const deleteVideo = async (req, res) => {
  try {
    await Video.findByIdAndDelete(req.params.id);
    res.json({ message: "Video deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};