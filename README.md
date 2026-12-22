# Sponsor Skipper – YouTube Sponsor Atlama Eklentisi / Auto-Skip Sponsor Extension

[![GitHub release](https://img.shields.io/github/v/release/selcukcilek/sponsor-skipper?style=flat-square)](https://github.com/selcukcilek/sponsor-skipper/releases)
[![Browser](https://img.shields.io/badge/Browser-Chrome%20%7C%20Edge%20%7C%20Brave-blue?style=flat-square)](#)
[![Language](https://img.shields.io/badge/Lang-TR%20%7C%20EN-green?style=flat-square)](#)

[🇹🇷 Türkçe](#-türkçe) | [🇬🇧 English](#-english)

---

## 🇹🇷 Türkçe

**Sponsor Skipper**, YouTube videolarındaki sponsorlu bölümleri ve reklam içerikli kesitleri otomatik olarak algılayıp atlamak için geliştirilmiş hızlı, hafif ve ücretsiz bir **Chrome eklentisidir**. Kesintisiz video izleme deneyimi sunar ve tarayıcınızı yavaşlatmaz.

### ✨ Özellikler
- **Otomatik Sponsor Atlama:** Videolardaki sponsorlu bölümleri manuel ileri sarmaya gerek kalmadan geçer.
- **Hafif ve Hızlı:** Arka planda minimum bellek tüketir.
- **Açık Kaynak & Ücretsiz:** Reklamsızdır ve Chrome Web Mağazası dışında doğrudan GitHub üzerinden güvenle kurulabilir.
- **Chromium Uyumluluğu:** Google Chrome, Microsoft Edge, Brave ve Opera tarayıcılarında çalışır.

### 🚀 Kurulum (Geliştirici Modu)
1. Sağ taraftaki **[Releases](https://github.com/selcukcilek/sponsor-skipper/releases)** bölümünden en güncel `sponsor-skipper.zip` dosyasını indirin ve bir klasöre çıkartın.
2. Tarayıcınızın adres çubuğuna `chrome://extensions/` yazıp Enter'a basın.
3. Sağ üst köşedeki **Geliştirici modu (Developer mode)** anahtarını açın.
4. Sol üstteki **Paketlenmemiş öğe yükle (Load unpacked)** butonuna tıklayın.
5. Az önce çıkarttığınız `sponsor-skipper` klasörünü seçin.

Kurulum tamamlandı! Eklenti simgesini araç çubuğuna sabitleyerek hızlıca erişebilirsiniz.

---

## 🇬🇧 English

**Sponsor Skipper** is a lightweight, fast, and free **Chrome extension** designed to automatically detect and skip sponsored segments in YouTube videos. Enjoy an uninterrupted viewing experience without slowing down your browser.

### ✨ Features
- **Auto-Skip Sponsors:** Automatically bypasses sponsored segments without manual seeking.
- **Lightweight & Fast:** Minimal memory footprint and optimized performance.
- **Open Source & Free:** No ads, no tracking, distributed directly via GitHub.
- **Chromium Compatible:** Works seamlessly on Google Chrome, Microsoft Edge, Brave, and Opera.

### 🚀 Installation (Developer Mode)
1. Download the latest `sponsor-skipper.zip` from the **[Releases](https://github.com/selcukcilek/sponsor-skipper/releases)** section and extract it to a folder.
2. Open your browser and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top right corner.
4. Click **Load unpacked** in the top left corner.
5. Select the extracted `sponsor-skipper` folder.

That's it! Pin the extension icon to your toolbar for quick access.

---

## 📁 Proje Yapısı / Project Structure

- `manifest.json` – Extension configuration & permissions / Eklenti yapılandırması ve izinler
- `background.js` – Background service worker / Arka plan servis çalışanı
- `content.js` – Video detection & auto-skip logic / Video algılama ve atlama mantığı
- `popup.html` / `popup.js` – Extension popup interface / Açılır pencere arayüzü
- `icon48.png` / `icon128.png` – Extension icons / Eklenti simgeleri

## 🛠️ Katkıda Bulunma / Contributing

Hata bildirimi veya özellik önerisi için **[Issues](https://github.com/selcukcilek/sponsor-skipper/issues)** sekmesini kullanabilirsiniz. / Feel free to open an **[Issue](https://github.com/selcukcilek/sponsor-skipper/issues)** for bug reports or feature requests.
