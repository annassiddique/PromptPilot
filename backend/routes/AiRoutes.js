import express from "express";
import { auth } from "../middlewares/auth.js";
import {
  generateArticle,
  generateBlogTitle,
  generateImage,
  removeImageBackground,
  removeImageObject,
  resumeReview,
} from "../controllers/AiController.js";
import { upload } from "../config/multer.js";

const airouter = express.Router();

// Add logging middleware to debug
airouter.use((req, res, next) => {
  console.log(`AI Route hit: ${req.method} ${req.path}`);
  console.log("Request body:", req.body);
  next();
});

airouter.post("/generate-article", auth, generateArticle);
airouter.post("/generate-blog-title", auth, generateBlogTitle);
airouter.post("/generate-image", auth, generateImage);
airouter.post(
  "/remove-image-background",
  upload.single("image"),
  auth,
  removeImageBackground
);
airouter.post(
  "/remove-image-object",
  upload.single("image"),
  auth,
  removeImageObject
);

airouter.post("/resume-review", upload.single("resume"), auth, resumeReview);

export default airouter;
