// Sponsor Skipper - YouTube sponsor segmentlerini atlar
// API çağrıları background.js üzerinden yapılır (CORS)

(function () {
  "use strict";

  let segments = [];
  let currentVideoId = null;
  let enabled = true;
  let skippedNotice = null;
  let checkInterval = null;

  // Ayarları yükle
  chrome.storage.local.get({ enabled: true }, (data) => {
    enabled = data.enabled;
  });

  chrome.storage.onChanged.addListener((changes) => {
    if (changes.enabled) enabled = changes.enabled.newValue;
  });

  // Video ID'sini URL'den çıkar
  function getVideoId() {
    const params = new URLSearchParams(window.location.search);
    return params.get("v");
  }

  // Background script üzerinden segmentleri çek
  function fetchSegments(videoId) {
    return new Promise((resolve) => {
      chrome.runtime.sendMessage({ type: "getSegments", videoId }, (response) => {
        if (chrome.runtime.lastError) {
          console.warn("[Sponsor Skipper] Background bağlantı hatası:", chrome.runtime.lastError.message);
          resolve([]);
          return;
        }
        resolve(response?.segments || []);
      });
    });
  }

  // Atlama bildirimi göster
  function showNotice(category) {
    if (skippedNotice) skippedNotice.remove();

    const labels = {
      sponsor: "Sponsor",
      selfpromo: "Tanıtım",
      interaction: "Etkileşim",
      intro: "Giriş",
      outro: "Bitiş",
    };

    skippedNotice = document.createElement("div");
    skippedNotice.textContent = `⏭ ${labels[category] || category} bölümü atlandı`;
    Object.assign(skippedNotice.style, {
      position: "absolute",
      bottom: "80px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(0,0,0,0.85)",
      color: "#fff",
      padding: "10px 20px",
      borderRadius: "8px",
      fontSize: "14px",
      fontWeight: "600",
      zIndex: "99999",
      pointerEvents: "none",
      transition: "opacity 0.4s",
      whiteSpace: "nowrap",
    });

    const player =
      document.querySelector("#movie_player") ||
      document.querySelector(".html5-video-player");
    if (player) {
      player.appendChild(skippedNotice);
    } else {
      document.body.appendChild(skippedNotice);
    }

    setTimeout(() => {
      if (skippedNotice) {
        skippedNotice.style.opacity = "0";
        setTimeout(() => {
          skippedNotice?.remove();
          skippedNotice = null;
        }, 500);
      }
    }, 2500);
  }

  // İlerleme çubuğuna renkli segment işaretleri ekle
  function markProgressBar() {
    document.querySelectorAll(".ss-segment-mark").forEach((el) => el.remove());

    const container = document.querySelector(".ytp-progress-bar-container");
    if (!container || segments.length === 0) return;

    const video = document.querySelector("video");
    if (!video || !video.duration) return;

    const colors = {
      sponsor: "#00d400",
      selfpromo: "#ffff00",
      interaction: "#cc00ff",
      intro: "#00ffff",
      outro: "#0202ed",
    };

    segments.forEach((seg) => {
      const startPct = (seg.segment[0] / video.duration) * 100;
      const widthPct = ((seg.segment[1] - seg.segment[0]) / video.duration) * 100;

      const mark = document.createElement("div");
      mark.className = "ss-segment-mark";
      Object.assign(mark.style, {
        position: "absolute",
        bottom: "0",
        left: `${startPct}%`,
        width: `${widthPct}%`,
        height: "4px",
        background: colors[seg.category] || "#00d400",
        opacity: "0.9",
        pointerEvents: "none",
        zIndex: "41",
      });
      container.appendChild(mark);
    });
  }

  // Ana döngü: video zamanını kontrol et, segment içindeyse atla
  function checkAndSkip() {
    if (!enabled || segments.length === 0) return;

    const video = document.querySelector("video");
    if (!video || video.paused) return;

    const t = video.currentTime;

    for (const seg of segments) {
      const [start, end] = seg.segment;
      if (t >= start && t < end - 0.3) {
        console.log(
          `[Sponsor Skipper] ${seg.category} atlandı: ${start.toFixed(1)}s → ${end.toFixed(1)}s`
        );
        video.currentTime = end;
        showNotice(seg.category);
        break;
      }
    }
  }

  // Video değişikliğini izle
  async function onVideoChange() {
    const videoId = getVideoId();
    if (!videoId || videoId === currentVideoId) return;

    currentVideoId = videoId;
    segments = [];
    document.querySelectorAll(".ss-segment-mark").forEach((el) => el.remove());

    console.log(`[Sponsor Skipper] Video: ${videoId} - segmentler aranıyor...`);

    const data = await fetchSegments(videoId);
    if (Array.isArray(data) && data.length > 0) {
      segments = data;
      console.log(`[Sponsor Skipper] ${segments.length} segment bulundu:`, segments);

      // Video duration hazır olunca progress bar'ı işaretle
      const video = document.querySelector("video");
      if (video) {
        if (video.duration && video.duration > 0) {
          markProgressBar();
        } else {
          video.addEventListener("loadedmetadata", () => markProgressBar(), { once: true });
        }
        // Duration sonradan da değişebilir
        video.addEventListener("durationchange", () => markProgressBar(), { once: true });
      }
    } else {
      console.log("[Sponsor Skipper] Bu video için segment bulunamadı.");
    }
  }

  // YouTube SPA navigasyonunu izle - yt-navigate-finish en güvenilir yöntem
  window.addEventListener("yt-navigate-finish", () => {
    currentVideoId = null; // Yeni sayfada tekrar kontrol et
    onVideoChange();
  });

  // Fallback: URL değişikliğini de izle
  let lastUrl = location.href;
  const observer = new MutationObserver(() => {
    if (location.href !== lastUrl) {
      lastUrl = location.href;
      onVideoChange();
    }
  });

  if (document.body) {
    observer.observe(document.body, { childList: true, subtree: true });
  } else {
    document.addEventListener("DOMContentLoaded", () => {
      observer.observe(document.body, { childList: true, subtree: true });
    });
  }

  // İlk yükleme
  onVideoChange();

  // Her 500ms'de segment kontrolü
  if (checkInterval) clearInterval(checkInterval);
  checkInterval = setInterval(checkAndSkip, 500);
})();
