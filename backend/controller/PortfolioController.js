import mongoose from "mongoose";
import Portfolio from "../models/Portfolio.js";

export const addPorfolio = async (req, res) => {
  try {
    const {title,description,fullDescription,image,technologies,githubLink,liveLink } = req.body;

    const newPortfolio = new Portfolio({
      title,
      description,
      fullDescription,
      image,
      technologies,
      githubLink,
      liveLink,
    });
    await newPortfolio.save();
    res.status(200).json({
      message: "Portfolio Updated Successfully",
      Portfolio: newPortfolio,
    });
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
};
  // Saare projects page per show krwana 
export const GetAllProject = async (req, res) => {
  try {
    const Portfolios = await Portfolio.find();

    res.status(200).json({
      message: "Fetch Data Successfully",
      Portfolios,
    });
  } catch (error) {
    res.status(404).json({
      message: error.message,
    });
  }
};

export const GetProjectByID = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({
        message: "Project Not Found",
      });
    }

    const Portfolios = await Portfolio.findById(id);

    if (!Portfolios) {
      return res.status(404).json({
        message: "Project Not Found",
      });
    }

    res.status(200).json({
      message: "Project Fetched Successfully",
      Portfolios,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

export const updateProject = async (req,res)=>{
    try{
        const {id} = req.params;
        const Portfolios = await Portfolio.findByIdAndUpdate(id, req.body,{returnDocument: "after" , runValidators:true})

        if(!Portfolios){
            return res.status(404).json({
                message : "Project Not Found"
            })
        }
        res.status(200).json({
            message: "Project Updated Successfully",
            Portfolios
        })
    }
    catch(error){
        return res.status(500).json({
            message: error.message
        })
    }
}

export const DeleteProject = async (req , res)=>{
    try{
        const {id} = req.params;
        const portfolios = await Portfolio.findByIdAndDelete(id);

        if(!portfolios){
            return res.status(404).json({
                message: "Project Not Found"
            })
        }
        res.status(200).json({
            message: "Project Deleted Successfully",
            portfolios
        })
    }
    catch(error){
        return res.status(500).json({
            message: error.message
        })
    }
}