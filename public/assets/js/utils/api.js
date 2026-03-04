/* ========================================
   FlashLearn – API Utility
   Handles communication with the AI backend
   ======================================== */

/**
 * Generate study materials by calling the serverless function.
 * The serverless function proxies requests to Hack Club AI.
 *
 * @param {string} inputText - The text or topic to generate materials from
 * @returns {Promise<object>} - Parsed study data (topic, summary, quizzes, flashcards)
 */
export async function generateStudyMaterials(inputText) {
  try {
    const response = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: inputText }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `Server error: ${response.status}`);
    }

    const data = await response.json();

    // Validate the response structure
    if (!data.topic || !data.summary || !data.quizzes || !data.flashcards) {
      throw new Error('Invalid response format from AI');
    }

    return data;
  } catch (error) {
    console.error('[FlashLearn] API Error:', error);
    throw error;
  }
}

/**
 * Load sample data for testing when the AI is unavailable.
 *
 * @returns {Promise<object>} - Sample study data
 */
export async function loadSampleData() {
  try {
    const response = await fetch('/data/sample.json');
    if (!response.ok) throw new Error('Failed to load sample data');
    return await response.json();
  } catch (error) {
    console.error('[FlashLearn] Sample data error:', error);
    throw error;
  }
}
