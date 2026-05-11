import express from "express";
import { studentdelete, studentget, studentgetbyid, studentupdate, studentuser } from "../controllers/Student.js";
import { authentication } from "../middleware/auth.js";

const router = express.Router();
router.get("/",authentication, studentget);
router.post("/", studentuser);
router.get("/:id", studentgetbyid);
router.put("/:id", studentupdate);
router.delete("/:id", studentdelete);

export default router;
