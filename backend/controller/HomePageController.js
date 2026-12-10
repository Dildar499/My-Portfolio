import HomePageContent from "../models/HomePageContent.js";

export const getHomePageContent = async (req, res) => {
  try {
    let content = await HomePageContent.findOne();

    if (!content) {
      content = await HomePageContent.create({});
    }

    res.status(200).json(content);
  } catch (error) {
    console.error("Error loading homepage content:", error);
    res.status(500).json({ message: "Failed to load homepage content" });
  }
};

export const updateHomePageContent = async (req, res) => {
  try {
    const {
      greeting,
      name,
      role,
      image,
      buttonText,
      buttonLink,
      features,
      about,
      skills,
      servicesPage,
      contact,
    } = req.body;

    const updates = {
      greeting,
      name,
      role,
      image,
      buttonText,
      buttonLink,
    };

    if (Array.isArray(features)) {
      updates.features = features;
    }

    if (about && typeof about === "object" && !Array.isArray(about)) {
      updates.about = about;
    }
    if (skills && typeof skills === "object" && !Array.isArray(skills)) {
      updates.skills = skills;
    }
    if (
      servicesPage &&
      typeof servicesPage === "object" &&
      !Array.isArray(servicesPage)
    ) {
      updates.servicesPage = servicesPage;
    }
    if (contact && typeof contact === "object" && !Array.isArray(contact)) {
      updates.contact = contact;
    }

    const content = await HomePageContent.findOneAndUpdate({}, updates, {
      new: true,
      upsert: true,
      runValidators: true,
      setDefaultsOnInsert: true,
    });

    res.status(200).json(content);
  } catch (error) {
    console.error("Error updating homepage content:", error);
    res.status(500).json({ message: "Failed to update homepage content" });
  }
};
