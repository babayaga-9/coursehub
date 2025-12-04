import { Schema, model } from "mongoose";

const courseSchema = new Schema(
  {
    title: {
      type: String,
      required: [true, "Course name is required"],
      trim: true,
      minLength: 2,
      maxLength: 50,
    },
    description: {
      type: String,
      required: [true, "Summary is required"],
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
    averageRating: {
      type: Number,
      required: [true, "Avg. Rating is required"],
      default: 5,
    },
  },
  { timestamps: true },
);

const Course = model("Course", courseSchema);

export default Course;
