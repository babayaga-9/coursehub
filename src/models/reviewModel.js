import { Schema, model } from "mongoose";

const reviewSchema = new Schema({
  review: {
    type: "String",
    required: [true, "Review is required"],
  },
  rating: {
    type: Number,
    required: [true, "Rating is required"],
    min: 0,
    max: 5,
  },
  user: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: [true, "User is required"],
  },
  course: {
    type: Schema.Types.ObjectId,
    ref: "Course",
    required: [true, "Course is required"],
  },
});

const Review = model("Review", reviewSchema);

export default Review;
