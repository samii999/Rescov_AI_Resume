// src/lib/fileParser.ts
const pdfParse = require("pdf-parse");

export async function parsePDF(fileBuffer: Buffer): Promise<string> {
  try {
    const data = await pdfParse(fileBuffer);
    return data.text;
  } catch (error) {
    console.error("Error parsing PDF:", error);
    throw error;
  }
}

export async function parseDOCX(fileBuffer: Buffer): Promise<string> {
  try {
    // Use docx library's built-in text extraction
    const zip = await import('jszip');
    const JSZip = zip.default || zip;
    const zipfile = await JSZip.loadAsync(fileBuffer);
    const docXml = await zipfile.file('word/document.xml')?.async('string');
    
    if (!docXml) {
      throw new Error('Could not read document content');
    }
    
    // Simple XML parsing to extract text
    const text = docXml
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    
    return text;
  } catch (error) {
    console.error("Error parsing DOCX:", error);
    throw error;
  }
}

// Main parser function
export async function parseResume(fileBuffer: Buffer, fileType: string): Promise<string> {
  if (fileType === "application/pdf") {
    return parsePDF(fileBuffer);
  } else if (
    fileType ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document" ||
    fileType === "application/msword"
  ) {
    return parseDOCX(fileBuffer);
  } else {
    throw new Error("Unsupported file type");
  }
}
