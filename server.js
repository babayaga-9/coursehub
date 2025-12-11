import express from "express";
import morgan from "morgan";
import errorMiddleware from "./src/middlewares/error.middleware.js";
import authRouter from "./src/routes/v1/auth.routes.js";

const app = express();
app.use(express.json());
app.use(morgan("combined"));
app.use("/api/v1/auth", authRouter);
app.use(errorMiddleware);

export default app;
