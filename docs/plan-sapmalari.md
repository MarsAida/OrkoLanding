# Plandan sapmalar

Bu liste, planlardan bilerek ayrılınan yerleri ve nedenlerini toplar:

- **v1:** `orko-landing-redesign.md` (ilk tasarım)
- **v2:** `orko-landing-v2.md` (ikinci tur)
- **v3:** `orko-landing-v3.md` (üçüncü tur)
- **v4:** `orko-landing-v4.md` (dördüncü tur: 7 bölüm, hareket sistemi)
- **v5:** `orko-landing-v5.md` (beşinci tur: ince ayar, vitrin ayrı bölüm; çelişen yerde en yeni plan geçerli)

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
| B3 | v5: 1440×900'de en çok 7.000px | TR 6.978px, EN 6.994px (`/tr/?static`, nav ve alt bilgi dahil). Sınıra sığmak için küçük boşluk kısaltmaları yapıldı (V5-9) | — |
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
| V4-2 | Karaca rakamları `clamp(3.5rem, 6.4vw, 6rem)`, tek satır | `clamp(3.5rem, 5.6vw, 5.5rem)`, aralarındaki boşluk `clamp(16px, 1.8vw, 24px)`; sütunlar içerik genişliğinde (`auto`), aralarına eşit boşluk | Genişlik 125'te "~30.000" 92px'de 441px; dört rakam 6,4vw'de her genişlikte ızgaradan taşıyordu (1440px'de 12px yatay kaydırma). Mobil 2×2'de `clamp(2rem, 8.4vw, 3.5rem)`: 390px'de "~30.000" yarım sütuna ancak bu boyutta sığıyor | `Karaca.astro` |
| V4-3 | Hero görseli "yarım düğüm görünmesin" (v5'te değişmedi) | Geçiş (gradyan) yerine ölçekleme: geçici `flow.png` 1,236× büyütülüp sol üstten kırpılıyor; 16:10 çerçeve Router düğümünün hemen altında bitiyor | Plan iki seçenek verdi; gradyan kuralına istisna açmamak için ölçekleme seçildi. Kayıt gelince `media.ts` → `zoom` satırı silinir | `media.ts`, `VideoFrame.astro` |
| V4-4 | ~~Konuşma döngüsü~~ (v5 ile üç sahneye döndü, V5-2) | Eskiden 8,5 sn: müşteri 0,3 sn, "yazıyor" 2,2–3,1 sn (0,9 sn), ajan 3,1 sn, 3 sn bekleme, 0,6 sn'de silinme, 1,4 sn boş | Plan adımları bu sürelere oturuyor. Döngü yalnızca CSS (betik yok); balonlar ve gösterge aynı hücrede durduğu için kart yüksekliği hiç değişmiyor | `Hero.astro` |
| V4-5 | Konuşma kartı <1100px'de "çerçevenin altına, sola hizalı, 24px binerek" | Çerçevenin sol kenarıyla hizalı, `margin-top: -24px` | — | `Hero.astro` |
| V4-7 | Vitrin kapakları "doğal boyutunda" | `contain` büyütmüyor. v5: vitrin çerçevesinin içi beyaz (mist bölüm zemininde) | Plan | `VideoFrame.astro`, `Showcase.astro` |
| V4-8 | Gezinme çubuğu 84 → 64px | Dış kutu akışta hep 84px yer tutuyor; yalnızca içteki beyaz şerit küçülüyor, altta kalan 20px saydam ve tıklamayı geçiriyor. Alt çizgi yalnızca küçülünce (ya da mobil menü açıkken) | Yükseklik değişimi sayfayı kaydırmasın (CLS 0). Mobilde zaten 64px; yalnızca çizgi belirir | `Nav.astro`, `scripts/motion.ts` |
| V4-9 | "Yalnızca `transform` ve `opacity`" | Üç bilinçli istisna, hepsi planda istenen: gezinme şeridinin yüksekliği (V4-8), kanal çizgilerinin `stroke-dashoffset` ile çizilmesi, hap ve yetenek çizgisi renk geçişleri ayrı bir katmanın opaklığıyla yapıldı (renk canlandırılmıyor) | — | `Nav.astro`, `Channels.astro`, `Capabilities.astro` |
| V4-10 | Belirme "20px aşağıdan, kardeşler 70ms arayla" | CSS `@keyframes` + `animation-fill-mode: backwards`: animasyon bitince öğenin kendi stilleri geçerli, böylece üzerine gelince kayma gibi hareketler gecikmiyor | — | `global.css` |
| V4-11 | `?static` | `?static`, "hareketi azalt" ya da IntersectionObserver yoksa `<html class="js still">`; aksi hâlde `js motion`. Gizleme ve tüm döngüler yalnızca `.motion` altında. v3'teki `navigator.webdriver` istisnası kalktı | Kontrol için `/tr/?static` ve `/en/?static` | `Base.astro` |
| V4-12 | Sayan rakamlar "genişlik sabit" | Son değer görünmez bir kopya olarak aynı ızgara hücresinde durur; ekran okuyucu yalnızca son değeri okur. Binlik ayırıcı sayfa diline göre (`Intl.NumberFormat`: TR "30.000", EN "30,000") | — | `Karaca.astro`, `global.css`, `scripts/motion.ts` |
| V4-13 | Kanal şeması | Ajan dairesi 88px, çizgi alanı 132px, 7 hap × 44px, aralık 14px (şema 392px). Haplar içerik genişliğinde. 1180px altında başlık üstte, şema altında; 900px altında dikey liste. Ajan işareti `logo.png`'nin sol 158px'inden kesildi (`orko-mark.png`). Nokta ve hap döngüsü bölüm görünmüyorken ya da sekme gizliyken durur | `Channels.astro`, `src/assets/logos/orko-mark.png` |
| V4-14 | Vitrin otomatik geçişi | Duraklat/oynat düğmesi (v5: çerçevenin altında, sağda), 44px daire (yalnızca hareket açıkken görünür). Kullanıcı öğe seçince otomatik geçiş kapanır; düğmeyle yeniden başlatılabilir. Ok tuşları seçimi değiştirir (otomatik etkinleştirme) | WCAG 2.2.2 | `Showcase.astro` |
| V4-15 | "Demo isteyin" (koyu sütun) | Yeni `accent` düğme türü: mint zemin, ink metin; üzerine gelince `#4FD6B8` | — | `Button.astro` |
| V4-16 | Sütunlar altındaki not 14px | Tam genişlikte tek satır (1440px'de) | — | `Paths.astro` |
| V4-17 | SSS'ye giden bağlantı soruyu açar | Hedef `#sss-veri` / `#faq-data`. Adres `links.ts` → `dataSecurityPage` boşken SSS'ye gider; "Güvenlik ve veri" sayfası gelince oraya | — | `Capabilities.astro`, `Faq.astro`, `links.ts` |
| V4-18 | Adres alt bilgiye | Alt bilgi alt satırında, telif ile "Powered by" arasında | Alt bilgi kısa kalsın | `Footer.astro` |

## V5. Beşinci turda planın açık bıraktığı ya da bilerek ayrılınan yerler

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| V5-1 | "Telefonu açan" düzeltmesi | Hero girişi, meta açıklama, kanallar metni, Telefon hapı ("Gelen ve giden arama"), "Ses ve telefon" yeteneği değişti. OG görsellerinde bu ifade yoktu (yalnızca başlık), yeniden üretilmedi | — | `i18n/*.json` |
| V5-2 | Konuşma kartı üç sahne, her biri ~7 sn, 300ms çapraz solma | 21 sn'lik tek CSS döngüsü; sahne k'nin öğeleri k × 7 sn gecikmeyle oynar. Her sahnede müşteri 0,3 sn'de, "yazıyor" 2,0–2,9 sn, yanıt 2,9 sn'de, ~3,4 sn bekleme; sahne 6,85–7,15 sn arasında sönerken sıradaki belirir. Kiosk sahnesinde ses dalgası (7 çubuk) 0,3–1,5 sn oynar, yazıya dökülmüş metin 1,5 sn'de gelir. Üç sahne aynı ızgara hücresinde: kart en uzun sahne kadar (1440px'de 209px) ve hiç zıplamıyor | Betiksiz, durunca/hareketsizken yalnızca sahne 1 görünür | `Hero.astro` |
| V5-3 | Kiosk sahnesi EN metinleri | *What's the difference between these two pot sets?* / *The left one is cast iron, the right one steel. The right one also works on induction.* Telefon: *My order still hasn't arrived.* / *I've opened a ticket and passed it to the team. Could you confirm your number?* | Plan "aynı sadelikte" dedi | `en.json` |
| V5-4 | Karaca paneli: görseller "panelin en çok %84'ü, doğal boyuttan büyük değil" | Panel 4:5, iç boşluk %8; görseller `contain` ve en çok %84 yükseklik; srcset 1× (400/600/800, telefon ekranları 250/500) olduğu için CSS boyutu hiçbir zaman kaynak pikselini aşmıyor. Telefon ekranları en çok 250px, 6px ink çerçeve, 28px yarıçap. <1024px panel tam genişlik, en çok 380px | — | `Karaca.astro` |
| V5-5 | Kodla çizilmiş sahne kartları "genişlik ~%78" | Panel iç alanının %92'si (= panelin ~%78'i), 18px dolgu, 14px yazı | Plan oranı panele göre | `Karaca.astro` |
| V5-6 | Satır etkinleştirme | Fare üzerine gelince (yalnızca gerçek fare; dokunmada `click`), odak ya da tıklama; ok tuşları (yukarı/aşağı, Home/End) odağı ve seçimi birlikte taşır. Otomatik geçiş bölüm %30 görünürken 4 sn'de bir; ilk etkileşimde durur. Satırlar `li role="tab"`, içlerindeki H3 korunuyor | — | `Karaca.astro` |
| V5-7 | "Karaca'yla sınırlı değil." kartları | Kart başlıkları H4 (bölümde H2 → H3 → H4 sırası). Üst çizginin üstünde 40px, altında 72px | V5-9 | `Karaca.astro` |
| V5-8 | Vitrin ayrı bölüm, çerçeve tam ızgara | 1240px'e kadar tam genişlik (v4'teki ekran yüksekliğine göre daraltma kalktı). Alt satır: solda cümle, sağda "Bu şablonu deneyin →" ve duraklat/oynat. Durağan görsel seçiliyken 7 sn'de 1,00 → 1,04 yakınlaşma (`media.ts` → `focus`); hero'da da aynı (tek katman, bir kez oynar ve 1,04'te kalır). Videoda uygulanmaz. VideoFrame srcset'ine 2480px eklendi | — | `Showcase.astro`, `VideoFrame.astro`, `media.ts` |
| V5-9 | Sayfa ≤ 7.000px | Sığmak için: hero en çok 640px (v4'te 680; içerik ve kart sığıyor), Karaca başlık/rakam/şerit boşlukları 8–16px kısaldı, vitrin seçici üst boşluğu 24px, yetenek ızgarası aralığı 32px, yol sütunları üst boşluğu 40px, alt bilgi 48/28px dolgu | Vitrin çerçevesi tam genişlikte 811px yüksekliğinde | ilgili bileşenler |
| V5-10 | Hero girişi ve LCP | Hero metin girişi opaklığı 0 yerine 0,001'den başlatıyor | Tam sıfırda tarayıcı giriş paragrafını LCP için animasyon bitene kadar saymıyordu (mobil LCP 3,2 sn, performans 93). Görünüşte fark yok; şimdi LCP 0,9 sn | `Hero.astro` |
| V5-11 | Yıldızlı dipnot | Yıldızlar `aria-hidden`; "Kredi kartı gerekmez.*" satırı `aria-describedby="paths-footnote"` | — | `Paths.astro` |

## D. Metin

| # | Konu | Not |
|---|---|---|
| D0 | v2'de "nihai" verilen iki metin **kullanıcı isteğiyle** değişti | Kanıt cümlesi: "Karaca'nın yapay zekâ asistanları her gün Orko'da çalışıyor." Hero girişi: "Müşterilerinizle yazışan, konuşan, telefonu açan …". Yeni iddia yok |
| D1 | Planda verilmeyen yardımcı metinler | Meta, erişilebilirlik etiketleri, form metinleri, görsel alt metinleri. v4 ile eklenen: kanal şemasının `aria-label`'ı, vitrin duraklat/başlat etiketleri ("Otomatik geçişi durdur/başlat"), alt bilgideki görünmez "Adres:" etiketi. Yeni iddia, rakam ya da müşteri bilgisi yok |
| D2 | İngilizce sayfa | Türkçeden yeniden yazıldı; verilen İngilizce başlıklar birebir. "Knowledge Base", "Voice Survey", "Agent" İngilizce sayfada ürün adı olarak |
| D3 | "AI" kullanımı (TR) | Yalnızca marka adı "© 2026 ORKO AI Platform"da |
| D4 | Bölüm bağlantıları | TR `#karaca`, `#baslangic`, `#urun`, `#yetenekler`, `#sss`, `#sss-veri`, `#demo`; EN `#karaca`, `#getting-started`, `#product`, `#capabilities`, `#faq`, `#faq-data`, `#demo`. `#deneyin` / `#try` kalktı |
| D5 | Mars | Anlatıda yok; yalnızca alt bilgideki "Powered by" logosunun alt metni |
| D6 | Sahne kartlarındaki yorum ve anket metinleri | Uydurma, temsilî; gerçek marka/ürün adı yok (plan gereği) |

## E. Teknik

| # | Konu | Not |
|---|---|---|
| E2 | Lighthouse (v5) | Mobil: performans 100 (TR ve EN), LCP 0,9 sn, CLS 0. Erişilebilirlik, en iyi uygulamalar, SEO 100 |
| E3 | Node sürümü | Astro 7, Node ≥ 22.23.4 istiyor (`package.json` → `engines`) |
| E4 | Kök yönlendirme sayfası | Archivo yüklemiyor; sistem yazı tipiyle iki dil bağlantısı |
| E5 | Ekran görüntüleri | `docs/screens/` doğrudan Chrome'dan (CDP), `/tr/?static` adresinden, bölüm sınırlarından kesilerek alındı |
| E7 | Kullanılmayan görseller | Beş "diğer şablon" kapağı (`comment-*`, `image-to-image`, `product-search`, `voice-agent-template-v2`) sayfada yok; dosyalar silinmedi. `kiosk.webp`, `connectly-screen.png`, `luma-screen.png` v5 ile Karaca panelinde |
| E8 | Hareket betiği boyutu | Sıkıştırılmış: `motion` 0,6 KB, vitrin 0,9 KB, kanallar 0,6 KB, Karaca 0,6 KB (toplam ~2,9 KB; sınır 4 KB) |

## v5 sonrası: gerçek ekran görüntüleri (planlayıcı tarafından)

| # | Konu | Yapılan | Dosya |
|---|---|---|---|
| S1 | Hero ve vitrin görselleri | Geçici kapaklar yerine gerçek üründen alınmış 2400×1500 (16:10, 2×) ekran görüntüleri; TR ve EN arayüz ayrı. Proje adı görüntüde "Kiosk Aida", akış adı "Kiosk Flow" olarak düzeltildi; anket soruları ve segment adları genel örneklerle değiştirildi (müşterinin iç metni görünmesin diye). | `src/assets/screens/{tr,en}/`, `src/data/media.ts` |
| S2 | Vitrin öğeleri | Altı öğe: Şablonlar · Sesli anket · E-ticaret soru-cevap · Asistan · Akış editörü · Adım adım deneme. Görüntüler preprod ortamından, akışların kayıtlı düzeniyle ("Düzeni toparla" kullanılmadan) alındı. Seçici sütun sayısı öğe sayısından gelir (`--show-count`). | `src/i18n/*.json`, `Showcase.astro` |
| S3 | Hero görseli | Uygulama çerçevesi olmadan yalnızca tuval (akış seçici, yönlendirici ve dalları), 1600×1000; `zoom` kullanılmıyor. | `src/data/media.ts` |
| S4 | Akış görüntüleri (TR) | `flowBuild` ve `flowDebug` `tools/screens/shots-flow-straight.mjs` ile: başlangıç düğümünün altındaki çizgi yalnızca görüntüde düzleştirildi | `src/assets/screens/tr/` |
| S5 | Karaca paneli ölçekleri (v5 Madde 3'ten sapma) | ≥1024px'de telefon ekranları panel iç yüksekliğinin %84'ü yerine %96'sına çıktı (1440px'de 208×416px; yine kendi boyutlarını aşmıyor); kod kartları tam iç genişlikte (334px), 15px yazı, 22px dolgu. Mobilde v5 ölçüleri kaldı (380px panele sığsın diye) | `Karaca.astro` |
| S6 | Vitrin altı öğeyle | 1440, 1180, 768, 390px'de denetlendi: seçici 1180px'de altı sütuna sığıyor, mobilde yatay kaydırılıyor; yatay taşma yok. Sayfa yüksekliği 1440×900'de TR 6.978px, EN 6.994px; Lighthouse mobil 100 | — |
| S4 | v5 sonrası düzeltmeler (kullanıcıyla birlikte) | Hero: yalnızca tuval görüntüsü, konuşma kartı çerçevenin sağ altında. Vitrin: ≥1024px'de solda dikey sekmeler, sağda çerçeve; sekiz öğe; otomatik geçiş ve duraklat düğmesi kaldırıldı; yakınlaşma efekti kaldırıldı. Karaca paneli: altı sahnenin tamamı kodla çizilmiş kartlar (gerçek fotoğraf yok). Yol sütunları: üçüncü sütun mint-soft zemin, koyu değil. Gezinme: masaüstünde "Giriş yap" yok. Bağlantı kaydırması: `scroll-padding-top: 64px`. Kanallar: "E-posta ve takvim". Görüntülerde model adları maskeli. | `Hero.astro`, `Showcase.astro`, `Karaca.astro`, `Paths.astro`, `Nav.astro`, `global.css`, `src/i18n/*.json` |
| S5 | Hero illüstrasyonu ve kanallar | Hero'da ekran görüntüsü yerine kodla çizilmiş illüstrasyon: solda yedi kanal hapı, ortada Orko, sağda dönen konuşma kartı; sırayla bir kanaldan Orko'ya nokta gider. Ayrı "Bir kez kurun, her kanalda çalışsın" bölümü kaldırıldı (illüstrasyon onun yerini tutuyor); sayfa altı bölüm. Gezinmeden dil menüsü çıktı (kök adres tarayıcı diline göre yönlendiriyor; dil bağlantıları alt bilgide ve mobil menüde). Yeteneklere ikon, SSS'ye "Bize sorun", demo bölümüne üç maddelik görüşme özeti eklendi. | `Hero.astro`, `Nav.astro`, `Capabilities.astro`, `Faq.astro`, `DemoCta.astro` |
