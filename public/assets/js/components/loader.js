/* ========================================
   FlashLearn – Loader Component
   Shows/hides loading overlay
   ======================================== */

/**
 * Show the loading overlay.
 * @param {string} [message] - Optional loading message
 * @param {string} [subtext] - Optional subtext
 */
export function showLoader(message, subtext) {
  const loader = document.getElementById('loader');
  if (!loader) return;

  if (message) {
    const textEl = loader.querySelector('.loader-text');
    if (textEl) textEl.textContent = message;
  }

  if (subtext) {
    const subEl = loader.querySelector('.loader-subtext');
    if (subEl) subEl.textContent = subtext;
  }

  loader.classList.remove('hidden');
}

/**
 * Hide the loading overlay.
 */
export function hideLoader() {
  const loader = document.getElementById('loader');
  if (!loader) return;
  loader.classList.add('hidden');
}

/**
 * Show a toast notification.
 * @param {string} message - Toast message
 * @param {string} [type] - 'success', 'error', or '' (default)
 * @param {number} [duration] - Duration in ms (default 3000)
 */
export function showToast(message, type = '', duration = 3000) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  // Reset classes
  toast.className = 'toast';
  if (type) toast.classList.add(`toast-${type}`);

  toast.textContent = message;
  toast.classList.add('show');

  // Auto-hide
  clearTimeout(toast._timeout);
  toast._timeout = setTimeout(() => {
    toast.classList.remove('show');
  }, duration);
}
