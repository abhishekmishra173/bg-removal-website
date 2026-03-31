import axios from "axios";
import fs from "fs";
import FormData from "form-data";
import userModel from "../models/userModel.js";

const removeBgImage = async (req, res) => {
  try {
    // 1. Extract userId (must match what's in your auth.js middleware)
    const { userId } = req.body;

    // 2. Find user in DB
    const userData = await userModel.findById(userId);

    if (!userData) {
      return res
        .status(404)
        .json({ success: false, message: "User not found" });
    }

    // 3. Check Credits (Use userData here)
    if (userData.creditBalance <= 0) {
      return res.json({
        success: false,
        message: "Insufficient Credits",
        creditBalance: userData.creditBalance,
      });
    }

    // 4. Prepare Image for ClipDrop
    const imagePath = req.file.path;
    const imageFile = fs.createReadStream(imagePath);

    const formData = new FormData();
    formData.append("image_file", imageFile);

    // 5. Call ClipDrop API
    const { data } = await axios.post(
      "https://clipdrop-api.co/remove-background/v1",
      formData,
      {
        headers: {
          "x-api-key": process.env.CLIPDROP_API_KEY,
        },
        responseType: "arraybuffer",
      }
    );

    // 6. Deduct 1 credit from user
    await userModel.findByIdAndUpdate(userData._id, {
      creditBalance: userData.creditBalance - 1,
    });

    // 7. Process Result
    const base64Image = Buffer.from(data, "binary").toString("base64");
    const resultImage = `data:${req.file.mimetype};base64,${base64Image}`;

    // 8. Delete local file to save server space
    fs.unlinkSync(imagePath);

    res.status(200).json({
      success: true,
      resultImage,
      creditBalance: userData.creditBalance - 1,
      message: "Image background removed successfully",
    });
  } catch (error) {
    console.log("API Error:", error.message);
    res.status(500).json({ success: false, message: error.message });
  }
};

export { removeBgImage };
