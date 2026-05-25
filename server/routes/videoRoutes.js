import express from "express";
import multer from "multer";
import {
  getVideos,
  addVideo,
  deleteVideo
} from "../controller/videoController.js";

const router = express.Router();

// multer config
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// routes
router.get("/", getVideos);
router.post("/add", upload.single("video"), addVideo);
router.delete("/:id", deleteVideo);

export default router;