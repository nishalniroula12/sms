import mongoose from "mongoose";

const connectdatabase = async () => {
  try {
    await mongoose.connect(process.env["DATA_URL"]);
    console.log("Successfully connected database");
  } catch (error) {
    console.log(error);
  }
};

export default connectdatabase;