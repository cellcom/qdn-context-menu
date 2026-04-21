document.addEventListener("selectionchange", () => {
    const text = window.getSelection().toString();
    if (text) chrome.runtime.sendMessage({ type: "selectionChanged", text });
});

let lastTarget = null;
document.addEventListener("mouseover", (e) => {
    if (e.target === lastTarget) return;
    lastTarget = e.target;
    const text = e.target.textContent || "";
    if (text.length > 100 || !/\d/.test(text)) {
        chrome.runtime.sendMessage({ type: "hoverTarget", text: "" });
        return;
    }
    chrome.runtime.sendMessage({ type: "hoverTarget", text });
});
