const API_BASE = 'https://api.gratech.sa';

// Context menu
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: 'gratech-explain',
    title: '🤖 اشرح هذا النص',
    contexts: ['selection']
  });
  chrome.contextMenus.create({
    id: 'gratech-translate',
    title: '🌐 ترجم للعربية',
    contexts:  ['selection']
  });
  chrome.contextMenus.create({
    id: 'gratech-summarize',
    title:  '📝 لخص هذا',
    contexts: ['selection']
  });
});

// Handle context menu clicks
chrome.contextMenus.onClicked.addListener(async (info, tab) => {
  const text = info.selectionText;
  let prompt = '';

  switch (info.menuItemId) {
    case 'gratech-explain':
      prompt = `اشرح هذا النص بالتفصيل:\n\n${text}`;
      break;
    case 'gratech-translate':
      prompt = `ترجم هذا النص للعربية:\n\n${text}`;
      break;
    case 'gratech-summarize':
      prompt = `لخص هذا النص:\n\n${text}`;
      break;
  }

  const response = await callAPI(prompt, 'gpt-4.1');
  
  // Send to content script to show result
  chrome.tabs.sendMessage(tab.id, {
    action: 'showResult',
    result: response. reply || response.error
  });
});

// Handle messages from popup
chrome.runtime.onMessage. addListener((request, sender, sendResponse) => {
  if (request.action === 'chat') {
    callAPI(request.message, request.model)
      .then(sendResponse)
      .catch(err => sendResponse({ error: err. message }));
    return true; // async response
  }
});

// API call
async function callAPI(message, model) {
  try {
    // Get API key from storage
    const { apiKey } = await chrome.storage.sync.get(['apiKey']);
    
    if (!apiKey) {
      return { error: '⚠️ يرجى إدخال API Key في الإعدادات' };
    }

    const response = await fetch(`${API_BASE}/api/v1/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization':  `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        message:  message,
        model: model
      })
    });

    const data = await response.json();
    return { reply: data.response || data.message || JSON.stringify(data) };
  } catch (error) {
    return { error: `❌ ${error.message}` };
  }
}
