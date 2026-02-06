import { NextApiRequest, NextApiResponse } from 'next';
import { Formidable } from 'formidable';
import fs from 'fs';
import path from 'path';
import os from 'os';

// Disable body parsing for file uploads
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    // Create temp directory if it doesn't exist
    const tempDir = os.tmpdir();
    if (!fs.existsSync(tempDir)) {
      fs.mkdirSync(tempDir, { recursive: true });
    }

    // Parse the multipart form data
    const form = new Formidable({
      uploadDir: tempDir,
      keepExtensions: true,
      maxFileSize: 10 * 1024 * 1024, // 10MB
    });

    const [fields, files] = await form.parse(req);
    const file = files.file?.[0];

    if (!file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Check if it's a PDF
    if (!file.originalFilename?.toLowerCase().endsWith('.pdf')) {
      // Clean up uploaded file
      if (fs.existsSync(file.filepath)) {
        fs.unlinkSync(file.filepath);
      }
      return res.status(400).json({ error: 'Only PDF files are supported' });
    }

    // Check if file exists
    if (!fs.existsSync(file.filepath)) {
      return res.status(400).json({ error: 'Uploaded file not found' });
    }

    // Import pdf-parse on server side
    const pdfParseModule = await import('pdf-parse');
    const pdfParse = (pdfParseModule as any).default || pdfParseModule;

    // Read the file buffer
    const fileBuffer = fs.readFileSync(file.filepath);

    // Extract text from PDF
    const data = await pdfParse(fileBuffer);

    console.log('PDF extraction successful:', {
      numPages: data.numpages,
      textLength: data.text.length,
      textSample: data.text.slice(0, 200),
      filePath: file.filepath,
    });

    // Clean up uploaded file
    if (fs.existsSync(file.filepath)) {
      fs.unlinkSync(file.filepath);
    }

    // Clean the extracted text
    const cleanText = cleanExtractedText(data.text);

    // Return the extracted text
    res.status(200).json({
      success: true,
      data: {
        text: cleanText,
        pages: data.numpages,
        info: data.info,
      }
    });

  } catch (error) {
    console.error('PDF extraction error:', error);
    res.status(500).json({ 
      error: error instanceof Error ? error.message : 'Failed to extract PDF text' 
    });
  }
}

function cleanExtractedText(text: string): string {
  return text
    // Remove excessive whitespace
    .replace(/\s+/g, ' ')
    // Remove weird characters but keep important ones
    .replace(/[^\w\s\-\.\,\;\:\!\?\@\(\)\/\n\r\#\$\%\&\*\+\=\[\]\{\}]/g, '')
    // Fix line breaks
    .replace(/\n\s*\n/g, '\n\n')
    // Remove leading/trailing whitespace
    .trim();
}
