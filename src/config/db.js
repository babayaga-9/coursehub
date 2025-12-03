import { connect } from "mongoose";

const connectToDB = async (conn_str) => {
  try {
    await connect(conn_str);
    console.log("Connected to DB");
  } catch (err) {
    console.log(err);
  }
};
export default connectToDB;
