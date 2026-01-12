// Popup script to toggle detection
let enabled = true;
const statusEl = document.getElementById('status');

document.getElementById('toggle').addEventListener('click', () => {
    enabled = !enabled;
    statusEl.textContent = enabled ? 'Enabled' : 'Disabled';
    // Communicate with content script by reloading the page or sending a message
    chrome.tabs.query({ active: true, currentWindow: true }, tabs => {
        if (!tabs[0]) return;
        chrome.scripting.executeScript({
            target: { tabId: tabs[0].id },
            func: (en) => {
                window.__misinfoEnabled = en;
                if (!en) {
                    // Remove highlights
                    document.querySelectorAll('[title="Potential misinformation detected"]').forEach(el => {
                        el.style.boxShadow = '';
                        el.removeAttribute('title');
                    });
                } else {
                    // Reload to re‑run detection
                    location.reload();
                }
            },
            args: [enabled]
        });
    });
});
