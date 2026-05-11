import express from 'express'
import { createdata, createuser, deletedata, getuser, updata } from "../controllers/Course.js";
import { authentication } from '../middleware/auth.js';

const router =express.Router()
//courses

router.post("/",authentication, createuser)
router.get("/",authentication, createdata)
router.get("/:id", getuser)

router.put("/:id", updata)
router.delete("/:id", deletedata)

//teachers
export default router