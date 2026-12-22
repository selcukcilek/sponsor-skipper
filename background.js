// Background service worker - SponsorBlock API çağrılarını yapar
// Content script CORS yüzünden doğrudan API'ye erişemez

const API_BASE = "https://sponsor.ajay.app/api";
const CATEGORIES = ["sponsor", "selfpromo", "interaction", "intro", "outro"];

chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
  if (msg.type === "getSegments" && msg.videoId) {
    const cats = JSON.stringify(CATEGORIES);
    const url = `${API_BASE}/skipSegments?videoID=${msg.videoId}&categories=${encodeURIComponent(cats)}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) throw new Error(res.status);
        return res.json();
      })
      .then((data) => sendResponse({ segments: data }))
      .catch(() => sendResponse({ segments: [] }));

    return true; // async sendResponse
  }
});
