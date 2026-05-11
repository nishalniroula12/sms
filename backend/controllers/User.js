import Users from "../models/UserModel.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

export const userModel = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // ✅ proper validation
    if (!username || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const existingUser = await Users.findOne({ email });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    const newUser = new Users({
      username,
      email,
      password: hashPassword,
    });

    await newUser.save();

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
      
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }
    const user = await Users.findOne({ email });
    console.log(user);
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "user not found",
      });
    }
    const matchPassword = await bcrypt.compare(password, user.password);
    console.log(matchPassword);
    if (!matchPassword) {
      return res.status(400).json({
        success: false,
        message: "invalid password",
      });
    }
    const token = generateToken({ id: user._id }, process.env.secret, "7d");
    res.cookie("token", token, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      path:"/",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    console.log(token);
    res.status(200).json({
      success: true,
      message: "user login successfully",
     users:user,
     token:token
    });
  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};
export const Logout = async(req,res) =>{
   try {
    res.clearCookie("token",{
      httpOnly: true,
      secure: false,
      sameSite: "strict",
    })
    res.json({message:"logout successfully"})
   } catch (error) {
    console.log(error)
   }
}
