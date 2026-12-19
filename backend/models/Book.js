import mongoose from "mongoose";

const bookSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [200, "Title cannot exceed 200 characters"],
    },
    author: {
      type: String,
      required: [true, "Author is required"],
      trim: true,
      maxlength: [150, "Author cannot exceed 150 characters"],
    },
    tags: {
      type: [String],
      default: [],
    },
    status: {
      type: String,
      enum: {
        values: ["Want to Read", "Reading", "Completed"],
        message: "{VALUE} is not a valid reading status",
      },
      default: "Want to Read",
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: [true, "Book owner is required"],
      index: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Book", bookSchema);
