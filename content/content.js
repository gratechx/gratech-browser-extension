// Listen for results from background
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'showResult') {
    showFloatingResult(request.result);
  }
});

function showFloatingResult(text) {
  // Remove existing
  const existing = document.getElementById('gratech-result');
  if (existing) existing.remove();

  // Create floating div
  const div = document.createElement('div');
  div.id = 'gratech-result';
  div.innerHTML = `
    <div class="gratech-header">
      <span>🤖 GraTech AI</span>
      <button class="gratech-close">✕</button>
    </div>
    <div class="gratech-content">${text}</div>
  `;
  document.body.appendChild(div);

  // Close button
  div.querySelector('.gratech-close').addEventListener('click', () => {
    div.remove();
  });

  // Auto close after 30s
  setTimeout(() => div.remove(), 30000);
}
