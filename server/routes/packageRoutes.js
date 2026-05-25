import express from "express";
import multer from "multer";

import {
  getPackages,
  updatePackage,
  deletePackage,
  addPackage,
  getPackagesByVenue
} from "../controller/packageController.js";

const router = express.Router();

// ✅ MULTER CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },

  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// ================= ROUTES =================

// 🔹 GET ALL PACKAGES
router.get("/", getPackages);

// 🔹 GET PACKAGES BY VENUE (VERY IMPORTANT)
router.get("/venue/:venue", getPackagesByVenue);

// 🔹 ADD PACKAGE
router.post("/add",upload.array("images", 5),addPackage);

// 🔹 UPDATE PACKAGE
router.put("/:id",upload.array("images", 5),updatePackage);

// 🔹 DELETE PACKAGE
router.delete("/:id", deletePackage);

export default router;