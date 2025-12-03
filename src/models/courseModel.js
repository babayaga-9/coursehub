import { Schema, model } from "mongoose";

const courseSchema = new Schema(
  {
    name: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    summary: {
      type: String,
      required: [true, "Summary is required"],
      minLength: 6,
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
    },
    instructor: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Instructor is required"],
      index: true,
    },
    slug: {
      type: String,
      required: [true, "Slug is required"],
    },
  },
  { timestamps: true },
);

const Course = model("Course", courseSchema);

export default Course;
