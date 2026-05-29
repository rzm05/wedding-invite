// This API route receives RSVP data and appends it to a Google Sheet.
// 1. Place your Google service account credentials JSON in the project root as google-credentials.json (DO NOT commit to git).
// 2. Set your Google Sheet ID below.

// Removed TypeScript type imports for JS compatibility
import { google } from "googleapis";

const SHEET_ID = "1tiwPJQoe8vzGhRtvckIdAarGgQ859vsHhF15dKagJcU"; // <-- Replace with your Sheet ID
const RANGE = "Sheet1"; // Adjust if your sheet/tab is named differently

export default async function handler(req, res) {
  console.log("RSVP API called", req.method, req.body);
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { name, attending, note } = req.body;
  if (!name || !attending) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    // Load credentials from environment variable
    if (!process.env.GOOGLE_CREDENTIALS) {
      return res.status(500).json({ error: "Missing Google credentials" });
    }
    const credentials = JSON.parse(process.env.GOOGLE_CREDENTIALS);
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ["https://www.googleapis.com/auth/spreadsheets"],
    });
    const sheets = google.sheets({ version: "v4", auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: RANGE,
      valueInputOption: "USER_ENTERED",
      requestBody: {
        values: [[name, attending, note || "", new Date().toISOString()]],
      },
    });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save RSVP" });
  }
}
