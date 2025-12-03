import dotenv from "dotenv";
dotenv.config({ path: "./src/config/config.env" });
import app from "./server.js";
import connectToDB from "./src/config/db.js";

connectToDB(process.env.MONGODB_URI);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
