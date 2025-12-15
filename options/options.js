const apiKeyInput = document.getElementById('api-key');
const defaultModelSelect = document.getElementById('default-model');
const saveBtn = document.getElementById('save-btn');
const status = document.getElementById('status');

// Load settings
chrome.storage.sync.get(['apiKey', 'selectedModel'], (result) => {
  if (result.apiKey) apiKeyInput.value = result.apiKey;
  if (result. selectedModel) defaultModelSelect.value = result.selectedModel;
});

// Save settings
saveBtn. addEventListener('click', () => {
  chrome.storage.sync.set({
    apiKey: apiKeyInput. value,
    selectedModel: defaultModelSelect.value
  }, () => {
    status.textContent = '✅ تم حفظ الإعدادات! ';
    setTimeout(() => status.textContent = '', 3000);
  });
});
