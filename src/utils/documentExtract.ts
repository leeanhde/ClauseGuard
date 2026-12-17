import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Configure bundled PDF.js worker for 100% local, zero-CDN browser extraction
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.min.mjs',
  import.meta.url
).toString();

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024; // 10MB
export const SCANNED_PDF_MIN_CHARS = 100;

export interface ExtractedDocument {
  fileType: 'pdf' | 'docx';
  fileName: string;
  text: string;
  isScannedPdf: boolean;
  pageCount?: number;
}

export async function extractDocumentLocally(file: File): Promise<ExtractedDocument> {
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new Error('File exceeds the 10MB limit. Please upload a smaller .PDF or .DOCX document.');
  }

  const lowerName = file.name.toLowerCase();
  const isPdf = file.type === 'application/pdf' || lowerName.endsWith('.pdf');
  const isDocx =
    file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' ||
    lowerName.endsWith('.docx');

  if (!isPdf && !isDocx) {
    throw new Error('Unsupported file format. Please upload a .PDF or .DOCX contract document.');
  }

  const arrayBuffer = await file.arrayBuffer();

  if (isDocx) {
    const result = await mammoth.extractRawText({ arrayBuffer });
    const text = (result.value || '').trim();
    if (text.length < 20) {
      throw new Error(
        'Could not extract readable text from this .DOCX file. Try copying and pasting the contract text directly.'
      );
    }
    return {
      fileType: 'docx',
      fileName: file.name,
      text,
      isScannedPdf: false,
    };
  }

  // Local PDF text extraction via pdfjs-dist
  const loadingTask = pdfjsLib.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;
  const pageTexts: string[] = [];

  for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
    const page = await pdf.getPage(pageNum);
    const content = await page.getTextContent();
    const lines = content.items
      .map((item) => ('str' in item ? item.str : ''))
      .join(' ');
    pageTexts.push(lines);
  }

  const combinedText = pageTexts.join('\n\n').replace(/[ \t]+/g, ' ').trim();
  const isScannedPdf = combinedText.length < SCANNED_PDF_MIN_CHARS;

  return {
    fileType: 'pdf',
    fileName: file.name,
    text: combinedText,
    isScannedPdf,
    pageCount: pdf.numPages,
  };
}
