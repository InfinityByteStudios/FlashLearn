/* ========================================
   FlashLearn – Storage Utility
   Manages localStorage for study data and progress
   ======================================== */

const STORAGE_KEYS = {
  STUDY_DATA: 'flashlearn_study_data',
  QUIZ_PROGRESS: 'flashlearn_quiz_progress',
  FLASHCARD_PROGRESS: 'flashlearn_flashcard_progress',
};

/* --- Study Data --- */

/**
 * Save generated study data to localStorage.
 * @param {object} data - The full study data object
 */
export function saveStudyData(data) {
  try {
    const payload = {
      ...data,
      savedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.STUDY_DATA, JSON.stringify(payload));
  } catch (error) {
    console.error('[FlashLearn] Storage save error:', error);
  }
}

/**
 * Retrieve saved study data from localStorage.
 * @returns {object|null} - The study data, or null if none exists
 */
export function getStudyData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.STUDY_DATA);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('[FlashLearn] Storage read error:', error);
    return null;
  }
}

/**
 * Check if study data exists in localStorage.
 * @returns {boolean}
 */
export function hasStudyData() {
  return localStorage.getItem(STORAGE_KEYS.STUDY_DATA) !== null;
}

/**
 * Clear all FlashLearn data from localStorage.
 */
export function clearAllData() {
  Object.values(STORAGE_KEYS).forEach((key) => {
    localStorage.removeItem(key);
  });
}

/* --- Quiz Progress --- */

/**
 * Save quiz progress.
 * @param {object} progress - { currentIndex, score, answers: [] }
 */
export function saveQuizProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEYS.QUIZ_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('[FlashLearn] Quiz progress save error:', error);
  }
}

/**
 * Get quiz progress.
 * @returns {object|null}
 */
export function getQuizProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.QUIZ_PROGRESS);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

/**
 * Clear quiz progress (for retries).
 */
export function clearQuizProgress() {
  localStorage.removeItem(STORAGE_KEYS.QUIZ_PROGRESS);
}

/* --- Flashcard Progress --- */

/**
 * Save flashcard review progress.
 * @param {object} progress - { known: [indices], review: [indices] }
 */
export function saveFlashcardProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEYS.FLASHCARD_PROGRESS, JSON.stringify(progress));
  } catch (error) {
    console.error('[FlashLearn] Flashcard progress save error:', error);
  }
}

/**
 * Get flashcard review progress.
 * @returns {object|null}
 */
export function getFlashcardProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.FLASHCARD_PROGRESS);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    return null;
  }
}

/**
 * Clear flashcard progress.
 */
export function clearFlashcardProgress() {
  localStorage.removeItem(STORAGE_KEYS.FLASHCARD_PROGRESS);
}
