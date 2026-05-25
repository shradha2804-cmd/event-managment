import express from "express";
import { getImages, addImage, deleteImage } from "../controller/galleryController.js";
import upload from "../middleware/uploads.js";

const router = express.Router();

router.get("/", getImages);
router.post("/add", upload.single("image"), addImage);
router.delete("/:id", deleteImage);

export default router;