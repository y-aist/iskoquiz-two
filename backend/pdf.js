/* Reads the text inside a PDF file */
const { extractText } = require('unpdf');
const { makeError } = require('./errors');

async function readPdf(buffer) {
  // Every real PDF has "%PDF-" near its start. This catches renamed files.
  if (!buffer.subarray(0, 1024).toString('latin1').includes('%PDF-')) {
    throw makeError(400, 'That file is not a real PDF.');
  }

  let result;
  try {
    result = await extractText(new Uint8Array(buffer)); // result.text has one string per page
  } catch (error) {
    if (error.name === 'PasswordException') {
      throw makeError(400, 'This PDF has a password. Remove the password first, then try again.');
    }
    throw makeError(400, 'We could not open this PDF. It may be damaged.');
  }

  const text = result.text.join('\n\n').trim();
  if (!text) {
    throw makeError(422, 'No text found. This PDF may be scanned pictures. Try a PDF with selectable text, or paste your notes.');
  }
  return { text, pages: result.totalPages };
}

module.exports = { readPdf };
