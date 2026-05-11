import Courses from "../models/course.js";

// CREATE
export const createuser = async (req, res) => {
  try {
    // console.log("BODY:", req.body);
    
    const course = await Courses.create({...req.body, });

    res.status(201).json({
      success: true,
      message: "Created successfully",
      course,
    });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL
export const createdata = async (req, res) => {
  try {
    const page =parseInt(req.query.page)||1;
    const limit =parseInt(req.query.limit) || 6;
    const skip =(page -1) * limit
    const totalCourse = await Courses.countDocuments()
    console.log(totalCourse)
    const course = await Courses.find().sort({createdAt:-1}).skip(skip).limit(limit);

    res.status(200).json({
      success: true,
      count: course.length,
        currentpage :page,
      totalpages:Math.ceil(totalCourse / limit),
      course,
    });

  } catch (error) {
    console.log(error);
  }
};

// GET BY ID
export const getuser = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Courses.findById(id);

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.log(error);
  }
};

// UPDATE
export const updata = async (req, res) => {
  try {
    const { id } = req.params;

    const course = await Courses.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({
      success: true,
      course,
    });
  } catch (error) {
    console.log(error);
  }
};

// DELETE
export const deletedata = async (req, res) => {
  try {
    const { id } = req.params;

    await Courses.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (error) {
    console.log(error);
  }
};