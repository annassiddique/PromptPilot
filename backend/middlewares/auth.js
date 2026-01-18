import { clerkClient } from "@clerk/express";

export const auth = async (req, res, next) => {
  console.log("Auth middleware hit");
  
  try {
    // Get auth from Clerk middleware
    const authResult = req.auth();
    const { userId, has } = authResult;
    
    if (!userId) {
      console.log("No userId found");
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    console.log("User ID:", userId);

    const hasPremiumPlan = await has({ plan: "premium" });
    console.log("Has premium plan:", hasPremiumPlan);

    const user = await clerkClient.users.getUser(userId);

    if (!hasPremiumPlan && user.privateMetadata?.free_usage) {
      req.free_usage = user.privateMetadata.free_usage;
    } else {
      await clerkClient.users.updateUserMetadata(userId, {
        privateMetadata: {
          free_usage: 0,
        },
      });
      req.free_usage = 0;
    }

    req.plan = hasPremiumPlan ? "premium" : "free";
    req.auth = () => ({ userId }); // make userId accessible in controller

    console.log("Auth middleware completed successfully");
    next();
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    res.status(401).json({ success: false, message: error.message });
  }
};