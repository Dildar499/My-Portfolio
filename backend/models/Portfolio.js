import mongoose from "mongoose";
const PortfolioSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    description: {
      type: String,
      required: true,
    },

    fullDescription: {
      type: String,
      trim: true,
    },

    image: {
      type: String,
      required: true,
    },

    technologies: {
      type: [String],
      required: true,
    },

    githubLink: {
      type: String,
    },

    liveLink: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

const Portfolio = mongoose.model("Porfolio" , PortfolioSchema);

export default Portfolio;