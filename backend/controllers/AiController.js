import { clerkClient } from "@clerk/express";
import OpenAI from "openai";
import { db } from "../config/db.js";
import { creations } from "../models/schema.js";
import axios from "axios";
import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import pdf from "pdf-parse/lib/pdf-parse.js";

const openai = new OpenAI({
  apiKey: process.env.GEMINI_API_KEY,
  baseURL: "https://generativelanguage.googleapis.com/v1beta/openai/",
});

export const generateArticle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, length } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    console.log("User ID:", userId);
    console.log("Plan:", plan);
    console.log("Free usage:", free_usage);

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue",
      });
    }

    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: parseInt(length) || 8000,
    });

    const content = response.choices[0].message.content;

    // Insert into DB using Drizzle
    await db.insert(creations).values({
      userId,
      prompt,
      content,
      type: "article",
    });

    // Update user usage count
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error generating article:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const generateBlogTitle = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt } = req.body;
    const plan = req.plan;
    const free_usage = req.free_usage;

    console.log("User ID:", userId);
    console.log("Plan:", plan);
    console.log("Free usage:", free_usage);

    if (plan !== "premium" && free_usage >= 10) {
      return res.json({
        success: false,
        message: "Limit reached. Upgrade to continue",
      });
    }

    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 100,
    });

    const content = response.choices[0].message.content;

    // Insert into DB using Drizzle
    await db.insert(creations).values({
      userId,
      prompt,
      content,
      type: "blog_title",
    });

    // Update user usage count
    if (plan !== "premium") {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: free_usage + 1,
        },
      });
    }

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const generateImage = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { prompt, publish } = req.body;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "Feature available for premium users only",
      });
    }

    const form = new FormData();
    form.append("prompt", prompt);

    const { data } = await axios.post(
      "https://clipdrop-api.co/text-to-image/v1",
      form,
      {
        headers: { "x-api-key": process.env.CLIP_API_KEY },
        responseType: "arraybuffer",
      }
    );

    const base64 = `data:image.png;base34,${Buffer.from(
      data,
      "binary"
    ).toString("base64")}`;

    const { secureUrl } = await cloudinary.uploader.upload(base64);

    // Insert into DB using Drizzle
    await db.insert(creations).values({
      userId,
      prompt,
      content: secureUrl,
      publish,
      type: "image",
    });

    res.json({ success: true, content: secureUrl });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const removeImageBackground = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { image } = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "Feature available for premium users only",
      });
    }

    const { secureUrl } = await cloudinary.uploader.upload(image.path, {
      transformation: [
        {
          effect: "background_removal",
          background_removal: "remove_the_background",
        },
      ],
    });

    // Insert into DB using Drizzle
    await db.insert(creations).values({
      userId,
      prompt: "Remove background from image",
      content: secureUrl,
      type: "image",
    });

    res.json({ success: true, content: secureUrl });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const removeImageObject = async (req, res) => {
  try {
    const { userId } = req.auth();
    const { image } = req.file;
    const { object } = req.body;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "Feature available for premium users only",
      });
    }

    const { public_id } = await cloudinary.uploader.upload(image.path);
    const imageUrl = cloudinary.url(public_id, {
      transformation: [{ effect: `gen_remove${object}` }],
      resource_type: "image",
    });

    // Insert into DB using Drizzle
    await db.insert(creations).values({
      userId,
      prompt: `Remove ${object} from image`,
      content: imageUrl,
      type: "image",
    });

    res.json({ success: true, content: imageUrl });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};

export const resumeReview = async (req, res) => {
  try {
    const { userId } = req.auth();
    const resume = req.file;
    const plan = req.plan;

    if (plan !== "premium") {
      return res.json({
        success: false,
        message: "Feature available for premium users only",
      });
    }

    if (resume.size > 5 * 1024 * 1024) {
      return res.json({
        success: false,
        message: "Resume file size exceeds allowed size (5MB)",
      });
    }

    const dataBuffer = fs.readFileSync(resume.path);
    const pdfData = await pdf(dataBuffer);

    const prompt = `Review the following resume and provide a constructive feedback on its strengths,
     weaknesses and area for improvement. Resume Content:\n\n${pdfData.text}`;

    const response = await openai.chat.completions.create({
      model: "gemini-2.0-flash",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = response.choices[0].message.content;

    await db.insert(creations).values({
      userId,
      prompt: "Review uploaded resume",
      content,
      type: "resume_review",
    });

    res.json({ success: true, content });
  } catch (error) {
    console.error("Error generating blog:", error);
    res.status(500).json({ success: false, message: "Something went wrong" });
  }
};
