import express from "express";
import { registerUser, authUser, getUserProfile } from "../controllers/userController.js";
import { protect } from "../middleware/authMiddleware.js";
import asyncHandler from "express-async-handler";
import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

const router = express.Router();

// Public routes
router.post("/", registerUser);      // instead of createUser
router.post("/login", authUser);

// Protected route
router.get("/profile", protect, getUserProfile);

// TEMPORARY: Promote user to admin and get new token
router.put(
  "/makeadmin/:id",
  asyncHandler(async (req, res) => {
    const user = await User.findById(req.params.id);
    if (user) {
      user.isAdmin = true;
      await user.save();

      const token = jwt.sign(
        { id: user._id, isAdmin: user.isAdmin },
        process.env.JWT_SECRET,
        { expiresIn: "30d" }
      );

      res.json({
        message: `${user.name} is now admin`,
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          isAdmin: user.isAdmin,
        },
        token,
      });
    } else {
      res.status(404).json({ message: "User not found" });
    }
  })
);

export default router;
