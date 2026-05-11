
import {login, Logout, userModel} from "../controllers/User.js";
import express from "express";

const router = express.Router()
router.post("/register", userModel)
router.post("/login", login)
router.post("/logout", Logout)

export default router