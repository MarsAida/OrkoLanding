# Plandan sapmalar

Bu liste, iki plandan bilerek ayrılınan yerleri ve nedenlerini toplar:

- **v1:** `orko-landing-redesign.md` (ilk tasarım)
- **v2:** `orko-landing-v2.md` (ikinci tur)
- **v3:** `orko-landing-v3.md` (üçüncü tur, küçük düzeltmeler; çelişen yerde en yeni plan geçerli)

Kontrol eden kişi (Fable) her maddeyi belirtilen dosyadan doğrulayabilir. Sonraki turlarda ortadan kalkan sapmalar listeden çıkarıldı.

---

## A. Erişilebilirlik (kullanıcı kararı: "standarda tam uygun olsun")

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| A1 | Odak halkası `3px solid --mint-strong` (mint zeminde `--ink`) | Açık ve mint zeminde `--ink`, koyu zeminde `--mint` | `--mint-strong` beyazda 2,59:1, `--mist` üzerinde 2,40:1; WCAG 1.4.11 odak göstergesi için 3:1 ister. Yeni değerler ≥ 7:1 | `src/styles/global.css` |
| A2 | Form alanı kenarlığı belirtilmemişti | `ink %55` (beyazda 3,62:1) | Form alanı sınırı için 3:1 gerekir | `src/components/DemoCta.astro` |
| A3 | "Başka vurgu rengi ekleme" | Yalnızca form hatası için `--error: #B42318` (beyazda 6,57:1) | Hata durumu yalnızca ink ile ayırt edilemiyordu; vurgu olarak hiçbir yerde kullanılmıyor | `src/styles/tokens.css` |
| A4 | Dil bağlantısında `aria-label` | Alt bilgi ve mobil menüdeki "TR / EN" bağlantılarının adı "TR — Türkçe" (görünmez ek metinle), `title` ile açıklama | Lighthouse `label-content-name-mismatch`: görünen "TR" ile okunan "Sayfayı Türkçe görüntüle" uyuşmuyordu | `src/components/LangSwitch.astro` |

## B. Yükseklik ve ritim

14" MacBook'ta görünür alan ~1512×860 (gezinme çubuğu düşülünce ~776). v2, 1440px'de toplam yüksekliğin 8.000px altında olmasını istiyor.

| # | Plan | Yapılan | Dosya |
|---|---|---|---|
| B1 | v1: bölüm dikey boşluğu masaüstü 128px | Ekran yüksekliğiyle ölçeklenir: `clamp(64px, 8vh, 112px)`. Ürün turu yerine gelen "Nasıl başlanır" ve demo için `clamp(64px, 8vh, 104px)`. Kanallar ve "Karaca'nın dışında" için `clamp(56px, 7vh, 96px)` | `tokens.css`, ilgili bileşenler |
| B3 | Sayfa yüksekliği sınırı (v2: 8.000px, v3: 8.400px) | 1440×900'de TR 7.416px, EN 7.543px. Boşluklar ekran yüksekliğine bağlı | — |
| B5 | v1: demo formu tek sütun | ≥1024px'de "Adınız soyadınız + İş e-postanız" ve "Şirketiniz + Konu" yan yana; mesaj 3 satır | `DemoCta.astro` |

## C. v2 bölümlerinde verilen kararlar (planda açık bırakılan yerler)

| # | Konu | Karar | Dosya |
|---|---|---|---|
| C1 | Bölüm başlığı + giriş metni düzeni | "Karaca'da", "Nasıl başlanır" ve "Kanallar"da başlık solda (6 sütun), giriş sağda (5 sütun); dikeyde yer kazandırır | ilgili bileşenler |
| C3 | Kartlardaki "küçük etiket" | Mint-soft zeminli hap (999px yarıçap), 13px, 600 | `KaracaUses.astro` |
| C7 | "Hazır şablonla" sekmesindeki üç şablon | Planın izin verdiği "alt sekme" seçildi: solda dikey alt sekmeler, sağda tek `VideoFrame`. v3 Madde 8.4 ile açıklama (tek cümle + 3 adım + "Bu şablonu deneyin →") sekme düğmesinin içinden çıkıp listenin hemen altındaki ayrı bir `tabpanel`e taşındı; bağlantı düğmenin içine konamaz. Mobildeki açıklama kopyalama betiği de bu yüzden kalktı | `Paths.astro`, `MediaTabs.astro` |
| C8 | "Kendi akışınızla" sekmesindeki üç adım | Adımlar da alt sekme: seçilen adım çerçevedeki ortamı değiştirir (`flowBuild/Debug/Live`) | `Paths.astro` |
| C9 | Üst düzey sekmelerin mobil hâli | v3 sonrası seçenek kartları mobilde alt alta ("ya da" ve üçgen gizli). Alt sekmeler yatay haplar; açıklama paneli çerçevenin altında | `Paths.astro`, `MediaTabs.astro` |
| C10 | Şablon kapakları video çerçevesinde | `contain`, `--mist` zeminde ortalanmış, v3 ile en çok 1,5× (290→435px). Kapakların kendi gri çerçevesi görünüyor; kayıt gelince kalkar | `media.ts`, `VideoFrame.astro` |
| C11 | Kanal ikonları (lucide) | Sohbet penceresi `message-square`, API `braces`, Sesli görüşme `mic`, Telefon `phone`, Toplu iş `layers`, Pazar yeri `store`, E-posta `mail`. ≥1180px 7 sütun, 600–1179px 4 sütun, mobil 2 sütun | `Channels.astro` |
| C12 | Yetenek maddeleri | Kısa yatay çizgi işaretli liste (ikon yok) | `Capabilities.astro` |
| C14 | Umvion logosu "yalnızca işaret ve ad" | `umvion.png` üstten 112px kesildi (TECHNOLOGY ve slogan çıktı). PNG olduğu için tek renk ink, CSS maskesiyle verildi | `src/assets/customers/umvion.png`, `CustomerLogo.astro` |
| C15 | Dil seçici menüsü | Açma/kapama düğmesi + bağlantı listesi (menü rolü değil). Klavye: Aşağı ok açar ve ilk dile odaklanır, oklar dolaşır, Esc kapatır ve odağı düğmeye verir; dışarı tıklayınca ya da odak çıkınca kapanır. Alt bilgide ve mobil menüde yan yana TR/EN kaldı | `LangMenu.astro` |
| C16 | Gezinme çubuğu 84px | Alt 1px kenarlık dahil 84px. v3 Madde 8.2 ile "Ücretsiz deneyin" düğmesi eklenince menü düğmesi eşiği 1220px'e çıktı (Türkçede 1200px'de bağlantılarla sağ grup arası 16px'e düşüyordu; 1220px ve üstünde ≥24px). 1180px'de menü düğmesi görünür | `Nav.astro` |
| C17 | Başlık kademeleri | H2 `clamp(1.75rem, 3vw, 2.75rem)`, wdth 112, 700. Küçük kademe (Karaca'nın dışında, Kurumsal güven, SSS) `clamp(1.5rem, 2.4vw, 2rem)`. H3 1.25rem, 600, normal genişlik. Sekme adları başlık değil; 17px, 600 | `global.css`, `tokens.css` |
| C18 | Büyük rakamlar ≤ 3.5rem | `clamp(2.25rem, 4vw, 3.5rem)`; mobilde `clamp(1.75rem, 8vw, 2.25rem)` (2 sütuna sığsın) | `tokens.css`, `ProofStrip.astro`, `KaracaUses.astro` |
| C19 | "Powered by" tek satırda kaldırılabilir | `src/data/links.ts` → `showPoweredBy = false` | `links.ts`, `Footer.astro` |
| C20 | Yer tutucu yok | v1'deki "Ekran kaydı hazırlanıyor" yer tutucusu ve ilgili kod kaldırıldı | `VideoFrame.astro` |

## C′. v3'te planın açık bıraktığı yerler

| # | Konu | Karar | Dosya |
|---|---|---|---|
| V1 | Hero çerçevesi "~760px" | `clamp(540px, 53vw, 800px)`: 1440px'de 763px, 1512px'de 800px, 1180px'de 625px. Tamamı ilk ekranda (1440×900, 1512×860, 1180×800, 1366×768 ölçüldü) | `Hero.astro` |
| V2 | Hero üst/alt boşluğu | ≥1100px'de hero yüksekliği `max(600px, min(100svh − 84px, 760px))`, içerik dikeyde ortalı. Altında `clamp(40px, 6vh, 72px)` üst, `clamp(48px, 7vh, 80px)` alt boşluk | `Hero.astro` |
| V3 | H1 boyutu 768–1099px arası | Plan yalnızca ≥1100px ve mobil için ölçü verdi; arada v1 ölçüsü (`clamp(2.6rem, 6.2vw, 5.75rem)`) kaldı. Mobil ölçü 767px altında | `Hero.astro` |
| V4 | Hero metin sütunu | 6 sütun, iç boşluk yok; 1512px'de Türkçe H1'in 3 satırda kalması için (iç boşlukla 4 satıra düşüyordu) | `Hero.astro` |
| V5 | Kanıt şeridi rakamları | 900px altında 2×2 (v2'de 768px altındaydı); 768px'de "~30.000" içerik alanından taşıyordu | `ProofStrip.astro` |
| V6 | Aida kartı görsel alanı | En az 300px, görsel en çok 300px yükseklik ve kendi genişliğinden (1289px) büyük değil; <1024px'de 280px | `KaracaUses.astro` |
| V7 | Beş kullanım satırı | Satırlar sağ sütunda eşit paylı (`flex: 1`), böylece liste Aida kartıyla aynı yüksekliğe uzar ve satırlar eşit görünür | `KaracaUses.astro` |
| V8 | "Diğer şablonlar" 2 sütun | **Tek sütun.** 1440px'de sol sütun ~476px; iki sütunda açıklamalar tek satıra sığmıyordu. Planın "sığmıyorsa tek sütun" kuralı uygulandı; açıklama kısaltılmadan, gerekirse iki satır | `Paths.astro`, `MediaTabs.astro` |
| V9 | "Hazır şablonla" sekmesinde yükseklik | "Diğer şablonlar" sola taşınınca sol sütun artık çerçeveden uzun; çerçevenin altı boş kalıyor (sol ve sağ üstten hizalı) | `MediaTabs.astro` |
| V10 | Mobilde Karaca logosu 28px | Logo bileşeninin ölçek değişkeniyle (36 → 28) | `ProofStrip.astro` |
| V11 | Hero not satırının kontrastı | 14px, ink %80 opaklık, mint üzerinde 4,76:1 (≥4,5 sağlanıyor) | `Hero.astro` |
| V12 | Gezinmedeki "Giriş yap" | Aynı adrese gider ama deneme yolu sayılmadı; yeni sekmede açılmıyor (giriş, aynı sekmede beklenen davranış) | `Nav.astro` |
| V13 | "Kendiniz deneyin" adımları | Numara 28px daire (sekme içindeki 22px adım daireleriyle aynı dil), başlık 17px 600, açıklama 15px. Not satırı adımların altında, üstünde 1px çizgi | `TryIt.astro` |
| V14 | Seçenek kartlarında etiket hapı | Sağ üstte mutlak konum; adın uzun olduğu durumda üst üste binmesin diye adın sağında 96px boşluk | `Paths.astro` |
| V15 | "ya da" yazısı | Kartlar arasında 40px'lik ayrı sütunda, dikeyde ortada, `aria-hidden`. Sekme listesinin içinde ama erişilebilirlik ağacında yok | `Paths.astro` |
| V16 | Panel girişlerindeki özet | Kartlardan çıkan v2 özetleri panelin ilk cümlesi olarak kalın yazıldı; "Kendi akışınızla" panelinde özet tek başına bir giriş satırı | `Paths.astro` |
| V17 | Sayfa yüksekliği | v3 Madde 8 ile sınır 8.400px; 1440×900'de TR 7.416px, EN 7.543px | — |

## D. Metin

| # | Konu | Not |
|---|---|---|
| D0 | v2'de "nihai" verilen iki metin, **kullanıcı isteğiyle** değişti | Kanıt cümlesi: "Karaca her gün Orko ile çalışıyor." → "Karaca'nın yapay zekâ asistanları her gün Orko'da çalışıyor." Hero girişi: "Orko; sohbette, sesli görüşmede ve telefonda çalışan … atlattılar." → "Müşterilerinizle yazışan, sesli konuşan, telefonu açan yapay zekâ ajanlarını Orko'da kurun, deneyin ve tek yerden yönetin. Karaca'nın asistanları iki Black Friday'i de Orko ile sorunsuz geçirdi." Meta açıklama ve İngilizce karşılıkları buna göre güncellendi. v3 ile hero girişinde "sesli konuşan" → "konuşan" oldu ve üst etiket "Kurumsal yapay zekâ ajan platformu" / *Enterprise AI agent platform* olarak plana bağlandı (artık sapma değil) Yeni iddia yok; "mobil uygulama ve mağaza" ayrıntısı hero'dan çıktı, Karaca bölümünde duruyor |
| D1 | Planda verilmeyen yardımcı metinler | Meta başlık ve açıklama, erişilebilirlik etiketleri (ör. "Dil seçin"), form yer tutucusu ("Bir konu seçin"), hata/başarı metinleri, yedek e-posta cümlesi, görsel alt metinleri, sekme listesi etiketleri. v2 Türkçe kurallarına göre fiilli cümleyle yazıldı; yeni iddia, rakam ya da müşteri bilgisi yok |
| D2 | İngilizce sayfa | Türkçeden yeniden yazıldı; verilen İngilizce başlıklar birebir. "Knowledge Base", "Approvals" İngilizce sayfada ürün adı olarak |
| D3 | "AI" kullanımı (TR) | v3 sonrası yalnızca marka adı "© 2026 ORKO AI Platform"da; etiket, başlık ve alt bilgi "yapay zekâ" |
| D4 | Bölüm bağlantıları | TR `#karaca`, `#baslangic`, `#yetenekler`, `#sss`, `#demo`; EN `#karaca`, `#getting-started`, `#capabilities`, `#faq`, `#demo` (`ids` anahtarı) |
| D5 | Mars | Anlatıda yok; yalnızca alt bilgideki "Powered by" logosunun alt metni ("Mars Teknoloji") |

## E. Teknik

| # | Konu | Not |
|---|---|---|
| E1 | Giriş animasyonu | `navigator.webdriver` açık olan otomasyon tarayıcılarında kapalı (ekran görüntüsü, Lighthouse). Gerçek ziyaretçi etkilenmez |
| E2 | Lighthouse | Masaüstü: performans 100. Mobil: 96–97. Erişilebilirlik, en iyi uygulamalar, SEO 100 (iki dil) |
| E3 | Node sürümü | Astro 7, Node ≥ 22.23.4 istiyor (`package.json` → `engines`) |
| E4 | Kök yönlendirme sayfası | Archivo yüklemiyor; sistem yazı tipiyle iki dil bağlantısı (sayfa anında yönlendiriyor) |
| E5 | Ekran görüntüleri | `impeccable shot`, mint-soft zeminli düğmeleri koyu çiziyor (araç hatası; gerçek tarayıcıda doğru). `docs/screens/` görüntüleri bu yüzden doğrudan Chrome'dan (CDP, hareket azaltma açık, görseller hemen yüklenmiş) alındı |
| E6 | Tasarım denetimi | v3 sonrası `impeccable detect` 1440 ve 390px'de, iki dilde uyarı vermiyor. Seçili alt sekmede solda 3px çizgi (v1) ve rakam şeridi plan gereği |
| E7 | Kullanılmayan görseller | `kiosk.webp`, `connectly-screen.png`, `luma-screen.png` v3 ile sayfadan kalktı; plan gereği dosyalar silinmedi (`src/assets/stories/`) |
