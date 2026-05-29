import express from "express";
import fs from "fs";
import path from "path";
import ExcelJS from "exceljs";

const router = express.Router();
const excelPath = path.join(__dirname, "../data/rsvp.xlsx");

// Ensure the Excel file exists with headers
async function ensureExcelFile() {
  if (!fs.existsSync(excelPath)) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("RSVPs");
    sheet.addRow(["Name", "Attending", "Note", "Timestamp"]);
    await workbook.xlsx.writeFile(excelPath);
  }
}

router.post("/api/rsvp", async (req, res) => {
  const { name, attending, note } = req.body;
  if (!name || !attending) {
    return res.status(400).json({ error: "Missing required fields" });
  }
  await ensureExcelFile();
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(excelPath);
  const sheet = workbook.getWorksheet("RSVPs");
  sheet.addRow([
    name,
    attending,
    note || "",
    new Date().toISOString(),
  ]);
  await workbook.xlsx.writeFile(excelPath);
  res.json({ success: true });
});

export default router;
