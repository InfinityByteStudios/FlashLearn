/* ========================================
   FlashLearn – Export Utility
   Download study data as JSON or CSV
   ======================================== */

/**
 * Trigger a file download in the browser.
 * @param {string} content - File content
 * @param {string} filename - Desired filename
 * @param {string} mimeType - MIME type of the file
 */
function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Export study data as a formatted JSON file.
 * @param {object} data - The study data object
 */
export function exportAsJSON(data) {
  const json = JSON.stringify(data, null, 2);
  const filename = `flashlearn_${(data.topic || 'study').replace(/\s+/g, '_').toLowerCase()}.json`;
  downloadFile(json, filename, 'application/json');
}

/**
 * Export study data as a CSV file.
 * Exports flashcards and quiz questions in a flat CSV format.
 * @param {object} data - The study data object
 */
export function exportAsCSV(data) {
  const rows = [];

  // Header
  rows.push(['Type', 'Content', 'Answer/Back', 'Options', 'Explanation'].join(','));

  // Summary
  if (data.summary) {
    data.summary.forEach((point) => {
      rows.push(['Summary', csvEscape(point), '', '', ''].join(','));
    });
  }

  // Flashcards
  if (data.flashcards) {
    data.flashcards.forEach((card) => {
      rows.push([
        'Flashcard',
        csvEscape(card.front),
        csvEscape(card.back),
        '',
        '',
      ].join(','));
    });
  }

  // Quizzes
  if (data.quizzes) {
    data.quizzes.forEach((q) => {
      rows.push([
        `Quiz (${q.type})`,
        csvEscape(q.question),
        csvEscape(q.answer),
        csvEscape((q.options || []).join('; ')),
        csvEscape(q.explanation || ''),
      ].join(','));
    });
  }

  const csv = rows.join('\n');
  const filename = `flashlearn_${(data.topic || 'study').replace(/\s+/g, '_').toLowerCase()}.csv`;
  downloadFile(csv, filename, 'text/csv');
}

/**
 * Copy text to the clipboard.
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - Whether the copy succeeded
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    // Fallback for older browsers
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    document.body.appendChild(textarea);
    textarea.select();
    const success = document.execCommand('copy');
    document.body.removeChild(textarea);
    return success;
  }
}

/**
 * Escape a value for CSV output.
 * @param {string} value
 * @returns {string}
 */
function csvEscape(value) {
  if (!value) return '';
  const str = String(value);
  if (str.includes(',') || str.includes('"') || str.includes('\n')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}
