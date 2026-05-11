import Teachers from "../models/teacher.js";

export const teachermodel = async (req, res) => {
  try {
    // console.log("Body:", req.body);
    const teacher = await Teachers.create(req.body);
    res.status(201).json({
      success: true,
      message: "successfully create",
      teacher,
    });
  } catch (error) {
    console.log(error);
  }
};
export const getdata = async (req, res) => {
  try {
    const page =parseInt(req.query.page)|| 1;
    const limit=parseInt(req.query.limit)||6
    const skip =(page -1 )* limit
    const totalTeacher =await Teachers.countDocuments;
    const teacher = await Teachers.find().sort({createdAt: -1}).skip(skip).limit(limit);

    // console.log("RAW TEACHERS:", teachers);

    const populated = await Teachers.find().populate("course");

    // console.log("POPULATED:", populated);
console.log(teacher)
    res.json({
      success: true,
      totalTeacher,
      currentpage:page,
      
      totalpage:Math.ceil(totalTeacher / limit),
      
    });
  } catch (error) {
    console.log(error);
  }
};
export const getusersdata = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teachers.findById(id);
    res.status(200).json({
      success: true,
      teachers: teacher,
    });
  } catch (error) {
    console.log(error);
  }
};
export const getdeletedata = async (req, res) => {
  try {
    const { id } = req.params;
    await Teachers.findByIdAndDelete(id);
    res.status(200).json({
      sucess: true,
      message: "deleted data",
    });
  } catch (error) {
    console.log(error);
  }
};
export const getupdatedata = async (req, res) => {
  try {
    const { id } = req.params;
    const teacher = await Teachers.findByIdAndUpdate(id, req.body, {
      new: true,
    });
    res.status(200).json({
      success: true,
      teacher,
    });
  } catch (error) {
    console.log(error);
  }
};
