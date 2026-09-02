const toggleBtn = document.getElementById('toggle-btn');
const statusText = document.getElementById('status-text');

// Define a unique ID for our blocking rule
const BLOCK_RULE_ID = 1;

// Check the current state when the popup opens
chrome.declarativeNetRequest.getDynamicRules((rules) => {
  const isBlocking = rules.some(rule => rule.id === BLOCK_RULE_ID);
  updateUI(isBlocking);
});

// Handle button click
toggleBtn.addEventListener('click', () => {
  chrome.declarativeNetRequest.getDynamicRules((rules) => {
    const isBlocking = rules.some(rule => rule.id === BLOCK_RULE_ID);

    if (isBlocking) {
      // Turn Internet ON: Remove the blocking rule
      chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: [BLOCK_RULE_ID]
      }, () => {
        updateUI(false);
      });
    } else {
      // Turn Internet OFF: Add a rule to block all URLs
      chrome.declarativeNetRequest.updateDynamicRules({
        addRules: [{
          id: BLOCK_RULE_ID,
          priority: 1,
          action: { type: 'block' },
          condition: { urlFilter: '*', resourceTypes: ['main_frame', 'sub_frame', 'stylesheet', 'script', 'image', 'xmlhttprequest'] }
        }]
      }, () => {
        updateUI(true);
      });
    }
  });
});

// Update the interface elements
function updateUI(isOffline) {
  if (isOffline) {
    statusText.innerText = 'OFFLINE';
    statusText.className = 'offline';
    toggleBtn.innerText = 'Turn Internet On';
    toggleBtn.className = 'btn-offline';
  } else {
    statusText.innerText = 'ONLINE';
    statusText.className = 'online';
    toggleBtn.innerText = 'Turn Internet Off';
    toggleBtn.className = 'btn-online';
  }
}
