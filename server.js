// Express server for handling RSVP submissions and saving to Google Sheets

import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { google } from 'googleapis';
import { fileURLToPath } from 'url';


const app = express();
const PORT = 3001;

const SHEET_ID = "1tiwPJQoe8vzGhRtvckIdAarGgQ859vsHhF15dKagJcU"; // <-- Replace with your Sheet ID
const RANGE = "Sheet1!A:D"; // Adjust if your sheet/tab is named differently

// ESM __dirname workaround
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(cors());
app.use(express.json());

app.post('/api/rsvp', async (req, res) => {
  const { name, attending, note } = req.body;
  if (!name || !attending) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  try {
    const credentialsPath = path.join(__dirname, 'google-credentials.json');
    const credentials = JSON.parse(fs.readFileSync(credentialsPath, 'utf8'));
    const auth = new google.auth.GoogleAuth({
      credentials,
      scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    });
    const sheets = google.sheets({ version: 'v4', auth });
    await sheets.spreadsheets.values.append({
      spreadsheetId: SHEET_ID,
      range: RANGE,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: [[name, attending, note || '', new Date().toISOString()]],
      },
    });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to save RSVP' });
  }
});

app.listen(PORT, () => {
  console.log(`RSVP backend listening on http://localhost:${PORT}`);
});
