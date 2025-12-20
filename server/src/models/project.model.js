import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Project name is required"],
      trim: true, 
      index: true // indexing for fast searching
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
      trim: true,
    },
    image: {
      type: String, // cloudinary URL
      required: [true, "Project image is required"],
    },
  },
  { timestamps: true }
);

export const Project = mongoose.model("Project", projectSchema);