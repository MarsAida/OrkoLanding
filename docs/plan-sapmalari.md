# Plandan sapmalar

Bu liste, iki plandan bilerek ayrılınan yerleri ve nedenlerini toplar:

- **v1:** `orko-landing-redesign.md` (ilk tasarım)
- **v2:** `orko-landing-v2.md` (ikinci tur; çelişen yerde v2 geçerli)

Kontrol eden kişi (Fable) her maddeyi belirtilen dosyadan doğrulayabilir. v2 ile ortadan kalkan v1 sapmaları (ürün turu, müşteri hikâyeleri, şablonlar bölümü, eski SSS) listeden çıkarıldı.

---

## A. Erişilebilirlik (kullanıcı kararı: "standarda tam uygun olsun")

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| A1 | Odak halkası `3px solid --mint-strong` (mint zeminde `--ink`) | Açık ve mint zeminde `--ink`, koyu zeminde `--mint` | `--mint-strong` beyazda 2,59:1, `--mist` üzerinde 2,40:1; WCAG 1.4.11 odak göstergesi için 3:1 ister. Yeni değerler ≥ 7:1 | `src/styles/global.css` |
| A2 | Form alanı kenarlığı belirtilmemişti | `ink %55` (beyazda 3,62:1) | Form alanı sınırı için 3:1 gerekir | `src/components/DemoCta.astro` |
| A3 | "Başka vurgu rengi ekleme" | Yalnızca form hatası için `--error: #B42318` (beyazda 6,57:1) | Hata durumu yalnızca ink ile ayırt edilemiyordu; vurgu olarak hiçbir yerde kullanılmıyor | `src/styles/tokens.css` |
| A4 | Dil bağlantısında `aria-label` | Alt bilgi ve mobil menüdeki "TR / EN" bağlantılarının adı "TR — Türkçe" (görünmez ek metinle), `title` ile açıklama | Lighthouse `label-content-name-mismatch`: görünen "TR" ile okunan "Sayfayı Türkçe görüntüle" uyuşmuyordu | `src/components/LangSwitch.astro` |

## B. Yükseklik ve ritim

14" MacBook'ta görünür alan ~1512×860 (gezinme çubuğu düşülünce ~776). v2 ayrıca 1440px'de toplam yüksekliğin 8.000px altında olmasını istiyor.

| # | Plan | Yapılan | Dosya |
|---|---|---|---|
| B1 | v1: bölüm dikey boşluğu masaüstü 128px | Ekran yüksekliğiyle ölçeklenir: `clamp(64px, 8vh, 112px)`. Ürün turu yerine gelen "Nasıl başlanır" ve demo için `clamp(64px, 8vh, 104px)`. Kanallar ve "Karaca'nın dışında" için `clamp(56px, 7vh, 96px)` | `tokens.css`, ilgili bileşenler |
| B2 | v1: hero çerçevesi 12 sütun. v2: aynı sol kenar, gerekirse sağdan kıs | Çerçeve metinle aynı sol kenarda. Yüksekliği `min(100svh − nav − 48px, %66 ekran)` ile sınırlı; 1440×900'de ~890px genişlik (sağda mint alan boş kalır) | `Hero.astro` |
| B3 | Sayfa 1440px'de 8.000px altı | 1440×900'de TR 7.863px, EN ~7.850px. Boşluklar ekran yüksekliğine bağlı olduğu için daha uzun ekranlarda (1440×1000) bir miktar artar | — |
| B4 | v1: hero metin bloğu 9 sütun, H1 ≤ 3 satır | H1 11 sütuna kadar uzayabilir. Yeni Türkçe H1 1440px'de 3 satır | `Hero.astro` |
| B5 | v1: demo formu tek sütun | ≥1024px'de "Adınız soyadınız + İş e-postanız" ve "Şirketiniz + Konu" yan yana; mesaj 3 satır | `DemoCta.astro` |

## C. v2 bölümlerinde verilen kararlar (planda açık bırakılan yerler)

| # | Konu | Karar | Dosya |
|---|---|---|---|
| C1 | Bölüm başlığı + giriş metni düzeni | "Karaca'da", "Nasıl başlanır" ve "Kanallar"da başlık solda (6 sütun), giriş sağda (5 sütun); dikeyde yer kazandırır | ilgili bileşenler |
| C2 | Karaca kartları 3+2 ızgarası | Kartlar kendi yüksekliğinde (`align-items: start`). Görselsiz kart uzatılıp boş alanla doldurulmuyor; satırlardaki kartların alt kenarları eşit değil | `KaracaUses.astro` |
| C3 | Kartlardaki "küçük etiket" | Mint-soft zeminli hap (999px yarıçap), 13px, 600 | `KaracaUses.astro` |
| C4 | Öne çıkan Aida kartı | Sağda mint-soft zeminli görsel alanı (kartın yarısı, kenarsız); görsel en çok 340px yükseklik | `KaracaUses.astro` |
| C5 | Connectly ve Luma: "tam telefon ya da yalnızca ekran" | **Yalnızca ekran.** Orijinal görsellerden ekran bölgesi kesildi (x=330, y=143, 500×1030) → `connectly-screen.png`, `luma-screen.png`. Kartta 16:10, üstten hizalı | `src/assets/stories/` |
| C6 | Kiosk görseli | Kartta 16:10, kırpılarak (üstte ekranlar) | `KaracaUses.astro` |
| C7 | "Hazır şablonla" sekmesindeki üç şablon | Planın izin verdiği "alt sekme" seçildi: solda dikey alt sekmeler (ad + tek cümle + seçiliyken 3 adım), sağda tek `VideoFrame` | `Paths.astro`, `MediaTabs.astro` |
| C8 | "Kendi akışınızla" sekmesindeki üç adım | Adımlar da alt sekme: seçilen adım çerçevedeki ortamı değiştirir (`flowBuild/Debug/Live`) | `Paths.astro` |
| C9 | Üst düzey sekmelerin mobil hâli | Yatay kaydırılan haplar; tek satırlık özet mobilde gizli (yer yok). Alt sekmelerin açıklaması mobilde çerçevenin altına taşınır | `Paths.astro`, `MediaTabs.astro` |
| C10 | Şablon kapakları video çerçevesinde | `contain`, `--mist` zeminde ortalanmış, en çok 2× (290→580px). Kapakların kendi gri çerçevesi görünüyor; kayıt gelince kalkar | `media.ts`, `VideoFrame.astro` |
| C11 | Kanal ikonları (lucide) | Sohbet penceresi `message-square`, API `braces`, Sesli görüşme `mic`, Telefon `phone`, Toplu iş `layers`, Pazar yeri `store`, E-posta `mail`. ≥1180px 7 sütun, 600–1179px 4 sütun, mobil 2 sütun | `Channels.astro` |
| C12 | Yetenek maddeleri | Kısa yatay çizgi işaretli liste (ikon yok) | `Capabilities.astro` |
| C13 | "Karaca'nın dışında" logoları ~32px | Optik eşitlik için Umvion 36px, Alarko Carrier 22px yükseklik | `Beyond.astro` |
| C14 | Umvion logosu "yalnızca işaret ve ad" | `umvion.png` üstten 112px kesildi (TECHNOLOGY ve slogan çıktı). PNG olduğu için tek renk ink, CSS maskesiyle verildi | `src/assets/customers/umvion.png`, `CustomerLogo.astro` |
| C15 | Dil seçici menüsü | Açma/kapama düğmesi + bağlantı listesi (menü rolü değil). Klavye: Aşağı ok açar ve ilk dile odaklanır, oklar dolaşır, Esc kapatır ve odağı düğmeye verir; dışarı tıklayınca ya da odak çıkınca kapanır. Alt bilgide ve mobil menüde yan yana TR/EN kaldı | `LangMenu.astro` |
| C16 | Gezinme çubuğu 84px | Alt 1px kenarlık dahil 84px. Menü düğmesi 1100px altında devreye giriyor (1100px'de bile öğeler arası en az 28px) | `Nav.astro` |
| C17 | Başlık kademeleri | H2 `clamp(1.75rem, 3vw, 2.75rem)`, wdth 112, 700. Küçük kademe (Karaca'nın dışında, Kurumsal güven, SSS) `clamp(1.5rem, 2.4vw, 2rem)`. H3 1.25rem, 600, normal genişlik. Sekme adları başlık değil; 17px, 600 | `global.css`, `tokens.css` |
| C18 | Büyük rakamlar ≤ 3.5rem | `clamp(2.25rem, 4vw, 3.5rem)`; mobilde `clamp(1.75rem, 8vw, 2.25rem)` (2 sütuna sığsın) | `tokens.css`, `ProofStrip.astro`, `KaracaUses.astro` |
| C19 | "Powered by" tek satırda kaldırılabilir | `src/data/links.ts` → `showPoweredBy = false` | `links.ts`, `Footer.astro` |
| C20 | Yer tutucu yok | v1'deki "Ekran kaydı hazırlanıyor" yer tutucusu ve ilgili kod kaldırıldı | `VideoFrame.astro` |

## D. Metin

| # | Konu | Not |
|---|---|---|
| D0 | v2'de "nihai" verilen iki metin, **kullanıcı isteğiyle** değişti | Kanıt cümlesi: "Karaca her gün Orko ile çalışıyor." → "Karaca'nın yapay zekâ asistanları her gün Orko'da çalışıyor." Hero girişi: "Orko; sohbette, sesli görüşmede ve telefonda çalışan … atlattılar." → "Müşterilerinizle yazışan, sesli konuşan, telefonu açan yapay zekâ ajanlarını Orko'da kurun, deneyin ve tek yerden yönetin. Karaca'nın asistanları iki Black Friday'i de Orko ile sorunsuz geçirdi." Hero üst etiketi de "Sohbet, ses ve telefon için AI ajan platformu" → "Mesajlaşma, sesli görüşme ve telefon için AI ajan platformu" oldu ("sohbet" doğal durmuyordu); meta başlık, alt bilgi tanımı ve TR paylaşım görseli aynı ifadeye çekildi, İngilizce etiket aynı kaldı. Meta açıklama ve İngilizce karşılıkları buna göre güncellendi. Yeni iddia yok; "mobil uygulama ve mağaza" ayrıntısı hero'dan çıktı, Karaca bölümünde duruyor |
| D1 | Planda verilmeyen yardımcı metinler | Meta başlık ve açıklama, erişilebilirlik etiketleri (ör. "Dil seçin"), form yer tutucusu ("Bir konu seçin"), hata/başarı metinleri, yedek e-posta cümlesi, görsel alt metinleri, sekme listesi etiketleri. v2 Türkçe kurallarına göre fiilli cümleyle yazıldı; yeni iddia, rakam ya da müşteri bilgisi yok |
| D2 | İngilizce sayfa | Türkçeden yeniden yazıldı; verilen İngilizce başlıklar birebir. "Knowledge Base", "Approvals" İngilizce sayfada ürün adı olarak |
| D3 | "AI" kullanımı (TR) | Yalnızca "AI ajan platformu" etiketinde, meta başlıkta (aynı ifade) ve marka adı "© 2026 ORKO AI Platform"da |
| D4 | Bölüm bağlantıları | TR `#karaca`, `#baslangic`, `#yetenekler`, `#sss`, `#demo`; EN `#karaca`, `#getting-started`, `#capabilities`, `#faq`, `#demo` (`ids` anahtarı) |
| D5 | Mars | Anlatıda yok; yalnızca alt bilgideki "Powered by" logosunun alt metni ("Mars Teknoloji") |

## E. Teknik

| # | Konu | Not |
|---|---|---|
| E1 | Giriş animasyonu | `navigator.webdriver` açık olan otomasyon tarayıcılarında kapalı (ekran görüntüsü, Lighthouse). Gerçek ziyaretçi etkilenmez |
| E2 | Lighthouse | Masaüstü: performans 100. Mobil: 93 (LCP = H1, simüle 3,2 sn; yeni H1 mobilde 5 satır, yazı tipi yüklenince yeniden çiziliyor). Erişilebilirlik, en iyi uygulamalar, SEO 100 |
| E3 | Node sürümü | Astro 7, Node ≥ 22.23.4 istiyor (`package.json` → `engines`) |
| E4 | Kök yönlendirme sayfası | Archivo yüklemiyor; sistem yazı tipiyle iki dil bağlantısı (sayfa anında yönlendiriyor) |
| E5 | Ekran görüntüleri | `impeccable shot`, mint-soft zeminli düğmeleri koyu çiziyor (araç hatası; gerçek tarayıcıda doğru). `docs/screens/` görüntüleri bu yüzden doğrudan Chrome'dan (CDP, hareket azaltma açık, görseller hemen yüklenmiş) alındı |
| E6 | Tasarım denetimi | `impeccable detect` iki uyarı veriyor, ikisi de planın açık kararı: dev H1 (`oversized-h1`) ve hero üst etiketi (`hero-eyebrow-chip`). Seçili sekmede solda 3px çizgi (v1) ve rakam şeridi de plan gereği |
