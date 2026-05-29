import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import ExcelJS from "exceljs";
import path from "path";
import fs from "fs";

const excelPath = path.join(process.cwd(), "src/data/rsvp.xlsx");

async function ensureExcelFile() {
  if (!fs.existsSync(excelPath)) {
    const workbook = new ExcelJS.Workbook();
    const sheet = workbook.addWorksheet("RSVPs");
    sheet.addRow(["Name", "Attending", "Note", "Timestamp"]);
    await workbook.xlsx.writeFile(excelPath);
  }
}

export const submitRsvp = createServerFn({ method: "POST" })
  .inputValidator(
    z.object({
      name: z.string().min(1),
      attending: z.enum(["yes", "no"]),
      note: z.string().optional(),
    })
  )
  .handler(async ({ data }) => {
    await ensureExcelFile();
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(excelPath);
    const sheet = workbook.getWorksheet("RSVPs");
    sheet.addRow([
      data.name,
      data.attending,
      data.note || "",
      new Date().toISOString(),
    ]);
    await workbook.xlsx.writeFile(excelPath);
    return { success: true };
  });
