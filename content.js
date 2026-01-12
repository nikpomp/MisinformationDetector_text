// Simple heuristic: flag sentences containing certain trigger words/phrases
const TRIGGERS = [
    "according to sources",
    "unverified",
    "rumor",
    "claims that cannot be verified",
    "some say",
    "reportedly"
];

function getVisibleText() {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    let text = '';
    let node;
    while ((node = walker.nextNode())) {
        if (node.parentElement && getComputedStyle(node.parentElement).visibility !== 'hidden' &&
            getComputedStyle(node.parentElement).display !== 'none') {
            text += node.textContent + ' ';
        }
    }
    return text;
}

function flagElement(el) {
    el.style.boxShadow = '0 0 0 3px rgba(255,0,0,0.6)';
    el.title = 'Potential misinformation detected';
}

function scanAndFlag() {
    const bodyText = getVisibleText().toLowerCase();
    const matches = TRIGGERS.filter(t => bodyText.includes(t));
    if (matches.length === 0) return;
    // Highlight paragraphs containing any trigger
    const paragraphs = document.querySelectorAll('p, div, span');
    paragraphs.forEach(p => {
        const txt = p.innerText.toLowerCase();
        if (TRIGGERS.some(t => txt.includes(t))) {
            flagElement(p);
        }
    });
}

// Run after DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scanAndFlag);
} else {
    scanAndFlag();
}
