import admin from "firebase-admin";
import { google } from "googleapis";
import path from "path";
import { fileURLToPath } from "url";
import { createRequire } from "module";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const require = createRequire(import.meta.url);
const serviceAccount = require("../notificationreactnative-1a432-firebase-adminsdk-fbsvc-792aa337e1.json");


admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

async function sendNotification(token, title, body) {
  const message = {
    notification: { title, body },
    android: { priority: "high" },
    apns: {
      payload: {
        aps: {
          alert: { title, body },
          sound: "default",
          contentAvailable: true,
        },
      },
    },
    token,
  };

  try {
    const response = await admin.messaging().send(message);
    console.log("Notification sent successfully:", response);
    return response;
  } catch (error) {
    console.error("Error sending notification:", error);
    throw error;
  }
}

async function getAccessToken() {
  const auth = new google.auth.GoogleAuth({
    keyFile: path.join(__dirname, "../notificationreactnative-1a432-firebase-adminsdk-fbsvc-792aa337e1.json"),
    scopes: ["https://www.googleapis.com/auth/firebase.messaging"],
  });

  try {
    const accessToken = await auth.getAccessToken();
    console.log("Access Token:", accessToken);
    return accessToken;
  } catch (error) {
    console.error("Error fetching access token:", error);
    throw error;
  }
}

export { sendNotification, getAccessToken };
