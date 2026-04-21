let pendingNumber = null;

chrome.runtime.onInstalled.addListener(() => {
    chrome.contextMenus.create({
        id: "search-qdn",
        title: "Search in QDN",
        contexts: ["all"],
        visible: false
    });
});

function extractPhoneNumber(text) {
    const trimmed = text.trim();
    if (!/^[0-9\s\-+]+$/.test(trimmed)) return null;
    const digits = trimmed.replace(/[^0-9]/g, "");
    return digits.length >= 9 && digits.length <= 20 ? digits : null;
}

function findPhoneNumber(text) {
    const strict = extractPhoneNumber(text);
    if (strict) return strict;
    const matches = text.match(/[0-9][0-9\s\-+]{7,27}[0-9]/g);
    if (!matches) return null;
    for (const m of matches) {
        const digits = m.replace(/[^0-9]/g, "");
        if (digits.length >= 9 && digits.length <= 20) return digits;
    }
    return null;
}

chrome.runtime.onMessage.addListener((msg) => {
    if (msg.type === "selectionChanged") {
        const number = extractPhoneNumber(msg.text || "");
        pendingNumber = number;
        chrome.contextMenus.update("search-qdn", { visible: !!number });
    } else if (msg.type === "hoverTarget") {
        const number = findPhoneNumber(msg.text || "");
        pendingNumber = number;
        chrome.contextMenus.update("search-qdn", { visible: !!number });
    }
});

chrome.contextMenus.onClicked.addListener((info) => {
    if (info.menuItemId !== "search-qdn") return;
    const number = info.selectionText
        ? (extractPhoneNumber(info.selectionText) || pendingNumber)
        : pendingNumber;
    pendingNumber = null;
    if (number) {
        chrome.tabs.create({
            url: `https://qdn.corp.cellcom.co.il/qdn/${encodeURIComponent(number)}`
        });
    }
});
