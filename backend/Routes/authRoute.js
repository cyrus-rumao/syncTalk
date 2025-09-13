import { Router } from "express";
import express from "express";
import {
  login,
  signup,
  logout,
  refreshToken,
  // checkAuth,
  getProfile,
} from "../controllers/authController.js";
import { ProtectRoute } from "../middlewares/Auth.js";
import {
  loginvalidation,
  signupvalidation,
} from "../middlewares/AuthValidation.js";
const router = express.Router();
console.log("Auth route loaded");
router.post("/login", loginvalidation, login);
router.post("/signup", signupvalidation, signup);
router.post("/logout", logout);
router.post("/refresh-token", refreshToken);
// router.get("/check", checkAuth);
router.get('/profile',ProtectRoute, getProfile);
// router.post("/validate", validate);

export default router;
