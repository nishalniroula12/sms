import express from "express";
import {
  teachermodel,
  getdata,
  getdeletedata,
  getupdatedata,
  getusersdata
} from "../controllers/Teacher.js";
import { authentication,} from "../middleware/auth.js";

const router = express.Router();

router.post("/",authentication, teachermodel);
router.get("/",authentication, getdata);
router.get("/:id" , getusersdata);
router.put("/:id", getupdatedata);
router.delete("/:id", getdeletedata);

export default router;