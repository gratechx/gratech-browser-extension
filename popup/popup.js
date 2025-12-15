const messagesContainer = document.getElementById('messages');
const userInput = document. getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const modelSelect = document.getElementById('model-select');
const settingsLink = document.getElementById('settings-link');

// Load saved model preference
chrome.storage.sync.get(['selectedModel'], (result) => {
  if (result.selectedModel) {
    modelSelect.value = result.selectedModel;
  }
});

// Save model preference
modelSelect.addEventListener('change', () => {
  chrome.storage. sync.set({ selectedModel: modelSelect.value });
});

// Send message
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

async function sendMessage() {
  const message = userInput.value.trim();
  if (!message) return;

  // Add user message
  addMessage(message, 'user');
  userInput.value = '';

  // Show loading
  const loadingDiv = addMessage('⏳ جاري التفكير... ', 'ai');

  try {
    const response = await chrome.runtime.sendMessage({
      action: 'chat',
      message: message,
      model: modelSelect.value
    });

    loadingDiv.textContent = response.reply || response.error || 'حدث خطأ';
  } catch (error) {
    loadingDiv.textContent = '❌ خطأ في الاتصال';
  }
}

function addMessage(text, type) {
  const div = document.createElement('div');
  div.className = `message ${type}`;
  div.textContent = text;
  messagesContainer.appendChild(div);
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
  return div;
}

// Open settings
settingsLink.addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});
