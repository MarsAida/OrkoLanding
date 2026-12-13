# Plandan sapmalar

Bu liste, planlardan bilerek ayrılınan yerleri ve nedenlerini toplar:

- **v1:** `orko-landing-redesign.md` (ilk tasarım)
- **v2:** `orko-landing-v2.md` (ikinci tur)
- **v3:** `orko-landing-v3.md` (üçüncü tur)
- **v4:** `orko-landing-v4.md` (dördüncü tur: 7 bölüm, hareket sistemi; çelişen yerde en yeni plan geçerli)

Kontrol eden kişi (Fable) her maddeyi belirtilen dosyadan doğrulayabilir. Sonraki turlarda ortadan kalkan sapmalar listeden çıkarıldı (v4 ile kanıt şeridi, seçenek kartları, "Kendiniz deneyin", "Karaca'nın dışında" ve "Kurumsal güven" bölümleri kalktığı için onlara ait maddeler silindi).

---

## A. Erişilebilirlik (kullanıcı kararı: "standarda tam uygun olsun")

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| A1 | Odak halkası `3px solid --mint-strong` (mint zeminde `--ink`) | Açık ve mint zeminde `--ink`, koyu zeminde `--mint` | `--mint-strong` beyazda 2,59:1, `--mist` üzerinde 2,40:1; WCAG 1.4.11 odak göstergesi için 3:1 ister. Yeni değerler ≥ 7:1 | `src/styles/global.css` |
| A2 | Form alanı kenarlığı belirtilmemişti | `ink %55` (beyazda 3,62:1) | Form alanı sınırı için 3:1 gerekir | `src/components/DemoCta.astro` |
| A3 | "Başka vurgu rengi ekleme" | Yalnızca form hatası için `--error: #B42318` (beyazda 6,57:1) | Hata durumu yalnızca ink ile ayırt edilemiyordu; vurgu olarak hiçbir yerde kullanılmıyor | `src/styles/tokens.css` |
| A4 | Dil bağlantısında `aria-label` | Alt bilgi ve mobil menüdeki "TR / EN" bağlantılarının adı "TR — Türkçe" (görünmez ek metinle), `title` ile açıklama | Lighthouse `label-content-name-mismatch`: görünen "TR" ile okunan "Sayfayı Türkçe görüntüle" uyuşmuyordu | `src/components/LangSwitch.astro` |

## B. Yükseklik ve ritim

| # | Plan | Yapılan | Dosya |
|---|---|---|---|
| B1 | v1: bölüm dikey boşluğu masaüstü 128px | Ekran yüksekliğiyle ölçeklenir: `clamp(64px, 8vh, 112px)`; demo `clamp(64px, 8vh, 104px)`. Karaca bölümü v4'teki gibi `clamp(88px, 11vh, 144px)` | `tokens.css`, ilgili bileşenler |
| B3 | **v4: 1440×900'de en çok 6.400px** | **TR 6.662px, EN 6.653px** (`/tr/?static`, nav ve alt bilgi dahil). Ayrıntı aşağıda (V4-1) | — |
| B5 | v1: demo formu tek sütun | ≥1024px'de "Adınız soyadınız + İş e-postanız" ve "Şirketiniz + Konu" yan yana; mesaj 3 satır | `DemoCta.astro` |

## C. Önceki turlarda verilen ve hâlâ geçerli kararlar

| # | Konu | Karar | Dosya |
|---|---|---|---|
| C14 | Umvion logosu "yalnızca işaret ve ad" | `umvion.png` üstten 112px kesildi. PNG olduğu için tek renk, CSS maskesiyle verildi (v4'te beyaz) | `src/assets/customers/umvion.png`, `CustomerLogo.astro` |
| C15 | Dil seçici menüsü | Açma/kapama düğmesi + bağlantı listesi (menü rolü değil). Klavye: Aşağı ok açar, oklar dolaşır, Esc kapatır; dışarı tıklayınca ya da odak çıkınca kapanır | `LangMenu.astro` |
| C16 | Gezinme çubuğu 84px | Alt çizgi dahil 84px. 1220px altında menü düğmesi (Türkçede dört bağlantı ve iki düğme daha dar ekrana sığmıyor) | `Nav.astro` |
| C17 | Başlık kademeleri | H2 `clamp(1.75rem, 3vw, 2.75rem)`, wdth 112, 700. SSS başlığı küçük kademe `clamp(1.5rem, 2.4vw, 2rem)` | `global.css`, `tokens.css` |
| C19 | "Powered by" tek satırda kaldırılabilir | `src/data/links.ts` → `showPoweredBy = false` | `links.ts`, `Footer.astro` |
| V1 | Hero çerçevesi | `clamp(540px, 53vw, 800px)`, sağ sütunun solundan başlar, ızgaranın sağına taşar | `Hero.astro` |
| V3 | H1 boyutu 768–1099px arası | v1 ölçüsü (`clamp(2.6rem, 6.2vw, 5.75rem)`); mobil ölçü 767px altında | `Hero.astro` |
| V11 | Hero not satırının kontrastı | 14px, ink %80, mint üzerinde 4,76:1 | `Hero.astro` |
| V12 | Gezinmedeki "Giriş yap" | Aynı adrese gider ama deneme yolu sayılmadı; yeni sekmede açılmıyor | `Nav.astro` |

## V4. Dördüncü turda planın açık bıraktığı ya da bilerek ayrılınan yerler

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| V4-1 | Sayfa ≤ 6.400px (1440×900) | 6.662px. Kırpılan: hero yüksekliği 760 → en çok 680px (içerik ve konuşma kartı sığıyor), Karaca H2'si tek satır ve tam genişlik, vitrin tek ekrana sığacak kadar daraltıldı (V4-6), adres alt bilginin alt satırına alındı | Planda sabit verilen ölçüler (Karaca dikey boşluğu, altı satır × 28px dolgu, vitrinin 88px üst boşluğu, 16:10 çerçeve, sütunların 32px dolgusu) korunarak daha fazla kısaltılamadı. Bölümler: hero 680, Karaca 1.484, yol 1.658, kanallar 536, yetenekler 629, SSS 557, demo 716, alt bilgi 319, nav 84. Kalan 262px için önerim: vitrin çerçevesinin üst sınırını düşürmek ya da Karaca dikey boşluğunu 88px'e sabitlemek | `Hero.astro`, `Karaca.astro`, `Showcase.astro`, `Footer.astro` |
| V4-2 | Karaca rakamları `clamp(3.5rem, 6.4vw, 6rem)`, tek satır | `clamp(3.5rem, 5.6vw, 5.5rem)`, aralarındaki boşluk `clamp(16px, 1.8vw, 24px)`; sütunlar içerik genişliğinde (`auto`), aralarına eşit boşluk | Genişlik 125'te "~30.000" 92px'de 441px; dört rakam 6,4vw'de her genişlikte ızgaradan taşıyordu (1440px'de 12px yatay kaydırma). Mobil 2×2'de `clamp(2rem, 8.4vw, 3.5rem)`: 390px'de "~30.000" yarım sütuna ancak bu boyutta sığıyor | `Karaca.astro` |
| V4-3 | Hero görseli "yarım düğüm görünmesin" | Geçiş (gradyan) yerine ölçekleme: geçici `flow.png` 1,236× büyütülüp sol üstten kırpılıyor; 16:10 çerçeve Router düğümünün hemen altında bitiyor | Plan iki seçenek verdi; gradyan kuralına istisna açmamak için ölçekleme seçildi. Kayıt gelince `media.ts` → `zoom` satırı silinir | `media.ts`, `VideoFrame.astro` |
| V4-4 | Konuşma döngüsü ~9 sn | 8,5 sn: müşteri 0,3 sn, "yazıyor" 2,2–3,1 sn (0,9 sn), ajan 3,1 sn, 3 sn bekleme, 0,6 sn'de silinme, 1,4 sn boş | Plan adımları bu sürelere oturuyor. Döngü yalnızca CSS (betik yok); balonlar ve gösterge aynı hücrede durduğu için kart yüksekliği hiç değişmiyor | `Hero.astro` |
| V4-5 | Konuşma kartı <1100px'de "çerçevenin altına, sola hizalı, 24px binerek" | Çerçevenin sol kenarıyla hizalı, `margin-top: -24px` | — | `Hero.astro` |
| V4-6 | Vitrin çerçevesi "ızgaranın tamamı, en çok 1120px" | Vitrin (seçici + çerçeve + cümle) genişliği `min(1120px, max(640px, (100svh − 364px) × 1,6))`: 1440×900'de 858px, 1080px yüksek ekranda 1120px. Sola hizalı | Tam genişlikte çerçeve 737px yükseklikle tek ekrana sığmıyor ve sayfaya ~110px ekliyordu (V4-1) | `Showcase.astro` |
| V4-7 | Vitrin kapakları "doğal boyutunda" | `contain` artık büyütmüyor (v3'teki 1,5× kalktı) | Plan | `VideoFrame.astro` |
| V4-8 | Gezinme çubuğu 84 → 64px | Dış kutu akışta hep 84px yer tutuyor; yalnızca içteki beyaz şerit küçülüyor, altta kalan 20px saydam ve tıklamayı geçiriyor. Alt çizgi yalnızca küçülünce (ya da mobil menü açıkken) | Yükseklik değişimi sayfayı kaydırmasın (CLS 0). Mobilde zaten 64px; yalnızca çizgi belirir | `Nav.astro`, `scripts/motion.ts` |
| V4-9 | "Yalnızca `transform` ve `opacity`" | Üç bilinçli istisna, hepsi planda istenen: gezinme şeridinin yüksekliği (V4-8), kanal çizgilerinin `stroke-dashoffset` ile çizilmesi, hap ve yetenek çizgisi renk geçişleri ayrı bir katmanın opaklığıyla yapıldı (renk canlandırılmıyor) | — | `Nav.astro`, `Channels.astro`, `Capabilities.astro` |
| V4-10 | Belirme "20px aşağıdan, kardeşler 70ms arayla" | CSS `@keyframes` + `animation-fill-mode: backwards`: animasyon bitince öğenin kendi stilleri geçerli, böylece üzerine gelince kayma gibi hareketler gecikmiyor | — | `global.css` |
| V4-11 | `?static` | `?static`, "hareketi azalt" ya da IntersectionObserver yoksa `<html class="js still">`; aksi hâlde `js motion`. Gizleme ve tüm döngüler yalnızca `.motion` altında. v3'teki `navigator.webdriver` istisnası kalktı | Kontrol için `/tr/?static` ve `/en/?static` | `Base.astro` |
| V4-12 | Sayan rakamlar "genişlik sabit" | Son değer görünmez bir kopya olarak aynı ızgara hücresinde durur; ekran okuyucu yalnızca son değeri okur. Binlik ayırıcı sayfa diline göre (`Intl.NumberFormat`: TR "30.000", EN "30,000") | — | `Karaca.astro`, `global.css`, `scripts/motion.ts` |
| V4-13 | Kanal şeması | Ajan dairesi 88px, çizgi alanı 132px, 7 hap × 44px, aralık 14px (şema 392px). Haplar içerik genişliğinde. 1180px altında başlık üstte, şema altında; 900px altında dikey liste. Ajan işareti `logo.png`'nin sol 158px'inden kesildi (`orko-mark.png`). Nokta ve hap döngüsü bölüm görünmüyorken ya da sekme gizliyken durur | `Channels.astro`, `src/assets/logos/orko-mark.png` |
| V4-14 | Vitrin otomatik geçişi | Duraklat/oynat düğmesi başlığın sağında, 44px daire (yalnızca hareket açıkken görünür). Kullanıcı öğe seçince otomatik geçiş kapanır; düğmeyle yeniden başlatılabilir. Ok tuşları seçimi değiştirir (otomatik etkinleştirme) | WCAG 2.2.2 | `Showcase.astro` |
| V4-15 | "Demo isteyin" (koyu sütun) | Yeni `accent` düğme türü: mint zemin, ink metin; üzerine gelince `#4FD6B8` | — | `Button.astro` |
| V4-16 | Sütunlar altındaki not 14px | Tam genişlikte tek satır (1440px'de) | — | `Paths.astro` |
| V4-17 | SSS'ye giden bağlantı soruyu açar | Hedef `#sss-veri` / `#faq-data`. Adres `links.ts` → `dataSecurityPage` boşken SSS'ye gider; "Güvenlik ve veri" sayfası gelince oraya | — | `Capabilities.astro`, `Faq.astro`, `links.ts` |
| V4-18 | Adres alt bilgiye | Alt bilgi alt satırında, telif ile "Powered by" arasında | Alt bilginin uzamaması için (V4-1) | `Footer.astro` |

## D. Metin

| # | Konu | Not |
|---|---|---|
| D0 | v2'de "nihai" verilen iki metin **kullanıcı isteğiyle** değişti | Kanıt cümlesi: "Karaca'nın yapay zekâ asistanları her gün Orko'da çalışıyor." Hero girişi: "Müşterilerinizle yazışan, konuşan, telefonu açan …". Yeni iddia yok |
| D1 | Planda verilmeyen yardımcı metinler | Meta, erişilebilirlik etiketleri, form metinleri, görsel alt metinleri. v4 ile eklenen: kanal şemasının `aria-label`'ı, vitrin duraklat/başlat etiketleri ("Otomatik geçişi durdur/başlat"), alt bilgideki görünmez "Adres:" etiketi. Yeni iddia, rakam ya da müşteri bilgisi yok |
| D2 | İngilizce sayfa | Türkçeden yeniden yazıldı; verilen İngilizce başlıklar birebir. "Knowledge Base", "Voice Survey", "Agent" İngilizce sayfada ürün adı olarak |
| D3 | "AI" kullanımı (TR) | Yalnızca marka adı "© 2026 ORKO AI Platform"da |
| D4 | Bölüm bağlantıları | TR `#karaca`, `#baslangic`, `#yetenekler`, `#sss`, `#sss-veri`, `#demo`; EN `#karaca`, `#getting-started`, `#capabilities`, `#faq`, `#faq-data`, `#demo`. `#deneyin` / `#try` kalktı |
| D5 | Mars | Anlatıda yok; yalnızca alt bilgideki "Powered by" logosunun alt metni |
| D6 | v4 Umvion cümlesi (EN) | Logo hemen yanında olduğu için "Orko's voice agent answers callers to its support line…" |

## E. Teknik

| # | Konu | Not |
|---|---|---|
| E2 | Lighthouse (v4) | Mobil: performans 99 (TR ve EN), LCP ~2,1 sn, CLS 0, TBT 0. Erişilebilirlik, en iyi uygulamalar, SEO 100 |
| E3 | Node sürümü | Astro 7, Node ≥ 22.23.4 istiyor (`package.json` → `engines`) |
| E4 | Kök yönlendirme sayfası | Archivo yüklemiyor; sistem yazı tipiyle iki dil bağlantısı |
| E5 | Ekran görüntüleri | `docs/screens/` doğrudan Chrome'dan (CDP), `/tr/?static` adresinden, bölüm sınırlarından kesilerek alındı |
| E7 | Kullanılmayan görseller | `kiosk.webp`, `connectly-screen.png`, `luma-screen.png` ve beş "diğer şablon" kapağı (`comment-*`, `image-to-image`, `product-search`, `voice-agent-template-v2`) sayfada yok; plan gereği dosyalar silinmedi |
| E8 | Hareket betiği boyutu | Sıkıştırılmış: `motion` 0,6 KB, vitrin 0,9 KB, kanallar 0,6 KB (toplam ~2,2 KB; sınır 4 KB) |
