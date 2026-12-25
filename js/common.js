// SportsCalc Hub Shared Helper Utilities

// Copy summary text to clipboard
function copyCalculationSummary(text, btnElement) {
  if (!navigator.clipboard) {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      showCopiedFeedback(btnElement);
    } catch (err) {
      console.error('Copy failed', err);
    }
    document.body.removeChild(textArea);
    return;
  }
  navigator.clipboard.writeText(text).then(() => {
    showCopiedFeedback(btnElement);
  }).catch(err => console.error('Copy failed', err));
}

function showCopiedFeedback(btnElement) {
  if (!btnElement) return;
  const originalHTML = btnElement.innerHTML;
  btnElement.innerHTML = `✓ Copied!`;
  btnElement.classList.add('bg-emerald-600', 'text-white');
  setTimeout(() => {
    btnElement.innerHTML = originalHTML;
    btnElement.classList.remove('bg-emerald-600', 'text-white');
  }, 2000);
}

// Trigger Print for Sideline / Tournament Sheet
function printSheet() {
  window.print();
}

// Format Date YYYY-MM-DD helper
function formatDateUS(date) {
  const options = { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

// LocalStorage Recent History Tracker
function saveRecentCalculation(toolKey, summaryData) {
  try {
    const history = JSON.parse(localStorage.getItem('sportscalc_recent') || '[]');
    const newEntry = {
      toolKey,
      summaryData,
      timestamp: new Date().toISOString()
    };
    // Keep max 10 entries
    const updated = [newEntry, ...history.filter(item => item.summaryData !== summaryData)].slice(0, 10);
    localStorage.setItem('sportscalc_recent', JSON.stringify(updated));
  } catch (e) {
    console.warn('LocalStorage save failed', e);
  }
}
