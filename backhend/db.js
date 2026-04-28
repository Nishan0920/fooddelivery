import mongoose from "mongoose";
const MongoURL =
  "mongodb+srv://YummyRunner023:Yummy@cluster0.b8quylc.mongodb.net/yummurunner?appName=Cluster0";
const ConnectDB = async () => {
  try {
    const db = await mongoose.connect(MongoURL);
    console.log("connected");
  } catch (error) {
    console.log("error", error.message);
  }
};
export default ConnectDB;
