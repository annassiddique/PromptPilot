import express from "express";
import cors from "cors";
import "dotenv/config";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import airouter from "./routes/AiRoutes.js";
import connectCloudinary from "./config/cloudinary.js";

const app = express();

await connectCloudinary();

app.use(cors());
app.use(express.json());
app.use(clerkMiddleware());

// Test route to verify server is working
app.get("/", (req, res) => res.send("Server is bussin"));

// Apply requireAuth only to protected routes
app.use("/api/ai", requireAuth(), airouter);

const PORT = process.env.PORT || "3000";

app.listen(PORT, () => {
  console.log("Server is bussin on port: ", PORT);
});
