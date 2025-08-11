
import express from "express";
import { getAccessToken, sendNotification } from "../services/fcmServices.js";

const router = express.Router();
router.post("/send-notification", async (req, res) => {
    console.log("Here is the req.body----",req.body)
    console.log("hello")
    const { token, title, body } = req?.body;

  if (!token || !title || !body) {
    return res.status(400).json({
      success: false,
      message: "Missing token, title, or body in request",
    });
  }

  try {
    const result = await sendNotification(token, title, body);
    const accessToken = await getAccessToken();
    res.json({
      success: true,
      message: "Notification sent successfully",
      result,
      accessToken: accessToken
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
