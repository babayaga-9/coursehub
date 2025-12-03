import { Schema, model } from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "User name is required"],
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    email: {
      type: String,
      required: [true, "User email is required"],
      unique: true,
      trim: true,
      lowercase: true,
      match: [/\S+@\S+\.\S+/, "Please fill a valid email address"],
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      minLength: 6,
    },
    role: {
      type: String,
      enum: ["PUBLIC", "INSTRUCTOR", "ADMIN"],
      default: "PUBLIC",
      required: [true, "User role is required"],
    },
    confirmPassword: {
      type: String,
      required: [true, "Confirm password is required"],
      minLength: 6,
    },
    active: {
      type: Boolean,
      default: true,
      required: [true, "Status of user is required"],
    },
  },
  { timestamps: true },
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) {
    next();
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(this.password, salt);
  this.password = hashedPassword;

  this.confirmPassword = undefined;
  next();
});

const User = model("User", userSchema);

export default User;
