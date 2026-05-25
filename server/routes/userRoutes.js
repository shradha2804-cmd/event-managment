import express from "express";
import {
  registerUser,
  loginUser,
  forgotPassword,
  changePassword,
  updateProfile,
  getAllUsers,
  deleteUser,
  getUserProfile
} from "../controller/userController.js"; // ✅ FIXED NAME

const router = express.Router();

// 🔐 Auth
router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/change-password", changePassword);

// 👤 Profile
router.get("/profile", getUserProfile);
router.put("/profile", updateProfile);

// 👑 Admin
router.get("/", getAllUsers);
router.delete("/:id", deleteUser);

export default router;