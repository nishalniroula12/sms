import { populate } from "dotenv";
import Students from "../models/student.js";
import Teachers from "../models/teacher.js";

export const studentuser = async (req, res) => {
  try {
    // console.log("REQ BODY:", req.body);
    const students = await Students.create(req.body);
    res.status(201).json({
      success: true,
      message: "data created successfully",
      students,
    });
  } catch (error) {
    console.log(error);
  }
};
export const studentget = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 6;

    const skip = (page - 1) * limit;

    const totalStudent = await Students.countDocuments();

    const students = await Students.find()
      .populate({
        path: "course",
        select: "name",
      })
      .populate({
        path: "teacher",
        select: "name",
      })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    console.log(students);

    res.status(200).json({
      success: true,
      students,
      currentpage: page,
      totalpages: Math.ceil(totalStudent / limit),
    });
  } catch (error) {
    console.log(error);
  }
};
export const studentgetbyid = async (req, res) => {
  try {
    const { id } = req.params;
    const students = await Students.findById(id);
    res.status(200).json({
      success: true,
      students,
    });
  } catch (error) {
    console.log(error);
  }
};
export const studentupdate = async (req, res) => {
  try {
    const { id } = req.params;
    const students = await Students.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      students,
    });
  } catch (error) {
    console.log(error);
  }
};
export const studentdelete = async (req, res) => {
  try {
    const { id } = req.params;

    await Students.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "deleted successfully",
    });
  } catch (error) {
    console.log(error);
  }
};
