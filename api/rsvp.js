// Vercel-compatible serverless function for RSVP submissions to Google Sheets
// Place this file at /api/rsvp.js in your project root (not under src/)
// Store your Google credentials as environment variables in Vercel

import { google } from 'googleapis';

const SHEET_ID = "1tiwPJQoe8vzGhRtvckIdAarGgQ859vsHhF15dKagJcU"; // <-- Replace with your Sheet ID
const RANGE = "Sheet1!A:D"; // Adjust if your sheet/tab is named differently

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const { name, attending, note } = req.body;
  if (!name || !attending) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  try {
    // Build credentials from environment variables
    const credentials = {
      type: process.env.GOOGLE_TYPE,
      project_id: process.env.GOOGLE_PROJECT_ID,
      private_key_id: process.env.GOOGLE_PRIVATE_KEY_ID,
      private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
      client_email: process.env.GOOGLE_CLIENT_EMAIL,
      client_id: process.env.GOOGLE_CLIENT_ID,
      auth_uri: process.env.GOOGLE_AUTH_URI,
      token_uri: process.env.GOOGLE_TOKEN_URI,
      auth_provider_x509_cert_url: process.env.GOOGLE_AUTH_PROVIDER_X509_CERT_URL,
      client_x509_cert_url: process.env.GOOGLE_CLIENT_X509_CERT_URL,
    };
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
