import express from "express";
import dotenv from "dotenv";
import connectdatabase from "./config/db.js";
import courseroutes from "./routes/courseroutes.js";
import teacherroutes from "./routes/teacherroutes.js";
import cors from "cors";
import studentroutes from "./routes/studentroutes.js";
import userlogin from "./routes/userlogin.js";
import cookieParser from "cookie-parser"

dotenv.config();

const app = express();

// ✅ FIXED HERE
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true

}));

app.use(express.json());
app.use(cookieParser())
connectdatabase();
// app.use("",(req,res,next)=>{
//   console.log("this is middleware")
//   next()
// })
app.use("/api/courses", courseroutes);
app.use("/api/teachers", teacherroutes);
app.use("/api/students", studentroutes);
app.use("/api", userlogin);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "successful",
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port", PORT);
});