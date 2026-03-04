/* ========================================
   FlashLearn – Input Page Logic
   Handles text/file input and study generation
   ======================================== */

import { initNav } from '../components/nav.js';
import { showLoader, hideLoader, showToast } from '../components/loader.js';
import { generateStudyMaterials, loadSampleData } from '../utils/api.js';
import { saveStudyData, getStudyData } from '../utils/storage.js';
import { exportAsJSON, exportAsCSV } from '../utils/export.js';

// --- Initialize ---
document.addEventListener('DOMContentLoaded', () => {
  initNav('home');
  initTabs();
  initTextInput();
  initFileUpload();
  initGenerateButton();
  initExportButtons();
  checkExistingData();
});

// --- Tab Switching ---
function initTabs() {
  const tabs = document.querySelectorAll('.input-tab');
  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      // Deactivate all tabs and content
      tabs.forEach((t) => t.classList.remove('active'));
      document.querySelectorAll('.tab-content').forEach((c) => c.classList.remove('active'));

      // Activate selected
      tab.classList.add('active');
      const tabId = `tab-${tab.dataset.tab}`;
      document.getElementById(tabId).classList.add('active');

      updateGenerateButton();
    });
  });
}

// --- Text Input ---
function initTextInput() {
  const textarea = document.getElementById('text-input');
  const charCount = document.getElementById('char-count');

  textarea.addEventListener('input', () => {
    charCount.textContent = textarea.value.length;
    updateGenerateButton();
  });
}

// --- File Upload ---
let uploadedFileContent = '';

function initFileUpload() {
  const dropZone = document.getElementById('file-drop-zone');
  const fileInput = document.getElementById('file-input');
  const fileNameEl = document.getElementById('file-name');
  const fileNameText = document.getElementById('file-name-text');
  const removeFile = document.getElementById('remove-file');

  // Click to browse
  dropZone.addEventListener('click', () => fileInput.click());

  // Drag events
  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('dragover');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('dragover');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('dragover');
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  });

  // File input change
  fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    if (file) handleFile(file);
  });

  // Remove file
  removeFile.addEventListener('click', () => {
    uploadedFileContent = '';
    fileInput.value = '';
    fileNameEl.classList.remove('show');
    updateGenerateButton();
  });

  function handleFile(file) {
    // Validate file type
    const validTypes = ['.txt', '.md', '.text'];
    const ext = '.' + file.name.split('.').pop().toLowerCase();
    if (!validTypes.includes(ext)) {
      showToast('Please upload a .txt or .md file', 'error');
      return;
    }

    // Validate size (1MB max)
    if (file.size > 1024 * 1024) {
      showToast('File is too large. Max size is 1MB.', 'error');
      return;
    }

    // Read file
    const reader = new FileReader();
    reader.onload = (e) => {
      uploadedFileContent = e.target.result;
      fileNameText.textContent = file.name;
      fileNameEl.classList.add('show');
      updateGenerateButton();
    };
    reader.readAsText(file);
  }
}

// --- Generate Button ---
function initGenerateButton() {
  const btn = document.getElementById('generate-btn');

  btn.addEventListener('click', async () => {
    const inputText = getInputText();
    if (!inputText || inputText.trim().length < 10) {
      showToast('Please enter at least 10 characters of text', 'error');
      return;
    }

    btn.disabled = true;
    showLoader('Generating study materials...', 'This may take a moment');

    try {
      // Try AI generation first, fall back to sample data
      let data;
      try {
        data = await generateStudyMaterials(inputText);
      } catch (aiError) {
        console.warn('[FlashLearn] AI unavailable, loading sample data:', aiError.message);
        showToast('AI unavailable – loaded sample data for demo', 'error');
        data = await loadSampleData();
      }

      // Save to localStorage
      saveStudyData(data);

      // Show results
      showResults(data);
      showToast('Study materials generated!', 'success');
    } catch (error) {
      console.error('[FlashLearn] Generation failed:', error);
      showToast('Failed to generate materials. Please try again.', 'error');
    } finally {
      hideLoader();
      btn.disabled = false;
    }
  });
}

/**
 * Get the current input text (from textarea or uploaded file).
 */
function getInputText() {
  const activeTab = document.querySelector('.input-tab.active');
  if (activeTab && activeTab.dataset.tab === 'file') {
    return uploadedFileContent;
  }
  return document.getElementById('text-input').value;
}

/**
 * Enable/disable the generate button based on input.
 */
function updateGenerateButton() {
  const btn = document.getElementById('generate-btn');
  const text = getInputText();
  btn.disabled = !text || text.trim().length < 10;
}

// --- Show Results ---
function showResults(data) {
  const section = document.getElementById('results-section');
  const topic = document.getElementById('results-topic');
  const quizCount = document.getElementById('quiz-count');
  const flashcardCount = document.getElementById('flashcard-count');
  const summaryCount = document.getElementById('summary-count');

  topic.textContent = `Topic: ${data.topic}`;
  quizCount.textContent = data.quizzes ? data.quizzes.length : 0;
  flashcardCount.textContent = data.flashcards ? data.flashcards.length : 0;
  summaryCount.textContent = data.summary ? data.summary.length : 0;

  section.classList.add('show');
  section.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// --- Check for Existing Data ---
function checkExistingData() {
  const data = getStudyData();
  if (data) {
    showResults(data);
  }
}

// --- Export Buttons ---
function initExportButtons() {
  const jsonBtn = document.getElementById('export-json-btn');
  const csvBtn = document.getElementById('export-csv-btn');

  jsonBtn.addEventListener('click', () => {
    const data = getStudyData();
    if (data) {
      exportAsJSON(data);
      showToast('JSON file downloaded!', 'success');
    }
  });

  csvBtn.addEventListener('click', () => {
    const data = getStudyData();
    if (data) {
      exportAsCSV(data);
      showToast('CSV file downloaded!', 'success');
    }
  });
}
