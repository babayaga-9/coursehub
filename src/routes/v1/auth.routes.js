import { Router } from "express";
import { login, logout, refresh } from "../../controllers/auth.controller.js";

const authRouter = Router();

authRouter.post("sign-up", (req, res) => {
  res.status(200).json({
    message: "Signed up successfully",
  });
});

authRouter.post("sign-in", login);
authRouter.post("sign-out", logout);
authRouter.post("refresh", refresh);

export default authRouter;
