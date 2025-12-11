import jwt from "jsonwebtoken";
import User from "../models/userModel";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";

const generateAccessToken = (user) => {
  return jwt.sign({ sub: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "15m",
  });
};

const generateRefreshToken = (user) => {
  return jwt.sign(
    { sub: user._id, role: user.role },
    process.env.REFRESH_SECRET,
    { expiresIn: "7d" },
  );
};

export const signUp = async (req, res, next) => {
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      const error = new Error("User already exists");
      error.statusCode = 409;
      throw error;
    }
    const newUsers = await User.create(
      [
        {
          name: name,
          email: email,
          password: password,
          role: "PUBLIC",
          active: true,
        },
      ],
      {
        session,
      },
    );
    const accessToken = generateAccessToken(newUsers[0]);
    const refreshToken = generateRefreshToken(newUsers[0]);
    await session.commitTransaction();
    session.endSession();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      success: true,
      message: "Signed up successfully",
      data: {
        token: accessToken,
        user: newUsers[0],
      },
    });
  } catch (err) {
    await session.abortTransaction();
    session.endSession();
    next(err);
  }
};

export const signIn = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      const err = new Error("User not found!");
      err.statusCode = 404;
      throw err;
    }
    const isPasswordValid = await bcrypt.compare(
      password,
      existingUser.password,
    );
    if (!isPasswordValid) {
      const error = new Error("Invalid password!");
      error.statusCode = 401;
      throw error;
    }
    const accessToken = generateAccessToken(existingUser);
    const refreshToken = generateRefreshToken(existingUser);
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      success: true,
      message: "Signed in successfully",
      data: {
        token: accessToken,
        user: existingUser,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const refresh = (req, res) => {
  const refreshToken = req.cookies.refreshToken;
  if (!refreshToken)
    return res.status(401).json({ message: "Refresh token missing" });
  jwt.verify(refreshToken, process.env.REFRESH_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid refresh token" });
    const newAccessToken = generateAccessToken({
      _id: user._id,
      role: user.role,
    });
    res.json({ accessToken: newAccessToken });
  });
};

export const signOut = (req, res) => {
  res.clearCookie("refreshToken");
  res.json({ message: "Logged out successfully" });
};
