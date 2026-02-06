// src/lib/pdfGenerator.ts
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";

export async function generatePDF(resumeText: string, coverLetterText?: string): Promise<Buffer> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage();
  const { width, height } = page.getSize();
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const margin = 50;
  let yPos = height - margin;

  const drawText = (text: string, fontSize = 12) => {
    const lines = text.split("\n");
    lines.forEach((line) => {
      if (yPos < margin) {
        // Add new page if content exceeds
        yPos = height - margin;
        pdfDoc.addPage();
      }
      page.drawText(line, {
        x: margin,
        y: yPos,
        size: fontSize,
        font,
        color: rgb(0, 0, 0),
      });
      yPos -= fontSize + 5;
    });
  };

  drawText("=== Optimized Resume ===", 16);
  drawText(resumeText, 12);

  if (coverLetterText) {
    yPos -= 20;
    drawText("=== Cover Letter ===", 16);
    drawText(coverLetterText, 12);
  }

  const pdfBytes = await pdfDoc.save();
  return Buffer.from(pdfBytes);
}
