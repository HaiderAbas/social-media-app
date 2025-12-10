import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    message: {
      type: String,
      required: true,
    },
    creator: {
      type: String,
      required: true,
    },
    tags: {
      type: [String],
      required: true,
    },
    selectedFile: {
      type: String,
      required: true,
    },
    likes: {
      type: [String],
      default: [],
    },
    createdAt: {
      type: Date,
      default: Date.now, // <-- Best practice
    },
  },
  { timestamps: true } // <-- optional: automatically adds createdAt & updatedAt
);

const PostMessage = mongoose.model("PostMessage", postSchema);
export default PostMessage;
