# Plandan sapmalar

Bu liste, `orko-landing-redesign.md` planından bilerek ayrılınan yerleri ve nedenlerini toplar. Kontrol eden kişi (Fable) her maddeyi kodda ilgili dosyadan doğrulayabilir.

## Erişilebilirlik (kullanıcı kararı: "standarda tam uygun olsun")

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| 1 | Odak halkası `3px solid --mint-strong` (mint zeminde `--ink`) | Açık zeminde ve mint zeminde `--ink`, koyu (`--ink`) zeminde `--mint` | `--mint-strong` beyazda 2,59:1, `--mist` üzerinde 2,40:1 veriyordu; WCAG 1.4.11 odak göstergesi için 3:1 ister. Yeni değerler: ink/beyaz 15,1:1, ink/mint 7,1:1, mint/ink 7,1:1 | `src/styles/global.css` |
| 2 | Form alanı kenarlığı belirtilmemişti (ilk sürümde `ink %42`) | `ink %55` | %42 beyazda 2,52:1 veriyordu; form alanı sınırı için 3:1 gerekir. Yeni: 3,62:1 | `src/components/DemoCta.astro` |
| 3 | "İki renk ve nötrler; başka vurgu rengi ekleme" | Yalnızca form hata durumu için `--error: #B42318` eklendi | Hata mesajı ve hatalı alan kenarı yalnızca koyu renk/kalınlıkla ayırt edilemiyordu. Vurgu olarak hiçbir yerde kullanılmıyor. Beyazda 6,57:1 | `src/styles/tokens.css` |

## Dizüstü ekranlara oturma (kullanıcı geri bildirimi: 14" MacBook'ta bölümler oturmuyor)

14" MacBook'ta tarayıcının görünür alanı yaklaşık 1512×860; sabit gezinme çubuğu (72px) düşülünce 788px kalıyor. Planın sabit değerleriyle hero'daki ürün çerçevesi tek başına 812px oluyordu, ürün turu 1064px, demo 1081px'ti; hiçbiri tek ekranda görünmüyordu.

| # | Plan | Yapılan | Dosya |
|---|---|---|---|
| 4 | Bölüm dikey boşluğu masaüstü 128px | `clamp(80px, 11vh, 128px)`; ürün turu ve demo için `clamp(64px, 8vh, 112px)`. Büyük ekranda yine 128px / 112px | `src/styles/tokens.css`, `global.css` |
| 5 | Hero video çerçevesi 12 sütun genişliğinde | 12 sütunu geçmez ama yüksekliği gezinme çubuğunun altındaki ekrana sığacak şekilde sınırlanır ve ortalanır (`max-width: (100svh − nav − 86px) × 1,6`). 1440×900'de 1240px yerine ~1190px | `src/components/Hero.astro` |
| 6 | Ürün turu: başlık, altında alt metin; solda 4 sütun sekme, sağda 8 sütun çerçeve | Başlık solda, alt metin sağda tek satırda (kanal bandıyla aynı düzen). Çerçeve en çok 8 sütun, ama ekran yüksekliğine göre daralır; sekme listesi kalan genişliği doldurur | `src/components/ProductTour.astro` |
| 7 | Demo formu tek sütun | ≥1024px'de "Ad Soyad + Şirket e-postası" ve "Kurum adı + Konu" yan yana; mesaj alanı 3 satır. Alan sırası ve etiketler aynı | `src/components/DemoCta.astro` |
| 8 | Hikâye kartı görsel oranı belirtilmemişti | 2:1 (yükseklik kısaldı) | `src/components/Stories.astro` |

Ölçülen sonuç (sabit gezinme çubuğu altında görünür alan): 1512×860 → hero çerçevesi 739 / ürün turu 783 / demo 743 (sınır 788). 1440×900 → 779 / 822 / 749 (sınır 828). 1920×1080 → 812 / 899 / 778 (sınır 1008).

## Düzen ve tipografi

| # | Plan | Yapılan | Neden | Dosya |
|---|---|---|---|---|
| 9 | Hero metin bloğu 9 sütun, H1 en çok 3 satır | Metin bloğu 9 sütun; H1 11 sütuna kadar uzayabilir | Türkçe H1 9 sütunda 4 satıra düşüyordu. Şimdi 1024px ve üstünde 2 satır | `Hero.astro` |
| 10 | Kanıt şeridi rakam hücreleri eşit genişlik | Hücreler içeriğe göre genişler, aralara eşit boşluk dağıtılır | "~30.000" eşit hücreye sığmayıp yandaki hücreye taşıyordu | `ProofStrip.astro` |
| 11 | Büyük rakam `clamp(2.75rem, 5vw, 4.5rem)` | Mobilde kanıt şeridinde `clamp(2rem, 9vw, 2.75rem)`, hikâyelerde `clamp(1.75rem, 8vw, 2.75rem)` | 390px'de 2×2 ve 3'lü hücrelere sığmıyordu (detector: text-overflow) | `ProofStrip.astro`, `Stories.astro` |
| 12 | Kanal listesinde `·` ayırıcı | Ayırıcı her öğenin **sonuna** konuyor | Başa konunca satır kayınca yeni satır `·` ile başlıyordu | `Channels.astro` |
| 13 | "Mobilde çalışan bir menü" | Menü düğmesi 1120px altında devreye giriyor | 1024px'de tüm bağlantılar + dil + giriş + düğme tek satıra sığmıyor | `Nav.astro` |
| 14 | Birincil düğme: ink zemin, beyaz metin ("mint ve beyaz zeminde aynı") | Koyu zemin için ek varyant: beyaz zemin, ink metin | Ink zeminde ink düğme görünmez. Şu an sayfada kullanılmıyor, bileşende hazır | `Button.astro` |
| 15 | Metin bağlantısında ok sağda | Bağlantı satır kaydırabilir, ok son kelimenin yanında kalır | Uzun bağlantı ("Beklemek istemiyor musunuz?…") 390px'de yatay taşma yapıyordu | `Button.astro` |
| 16 | Şablon kartı: kapak görseli, ad, açıklama | Kapak kartın üstünde kenara kadar; ek gölge/çerçeve yok | Şablon görsellerinin kendi çerçevesi var; içte ikinci kutu "kutu içinde kutu" görünüyordu | `Templates.astro` |
| 17 | Hikâye görselleri | Tüm hikâye görselleri `--mist` zeminli, 14px yarıçaplı bir alanda | Görsellerin zeminleri farklı (şeffaf / dokulu mint); koyu zeminde tutarlı görünsün diye | `Stories.astro` |
| 18 | `VideoFrame` görseli `object-fit: cover`, üstten hizalı | Varsayılan aynı; `media.ts`'de ortam bazında `fit: 'contain'` seçeneği eklendi, yalnızca `tour1`'de açık | Geçici `template.png` 2:1 oranında; cover ile kenarlardaki şablon kartları kesiliyordu. Kayıt gelince gerek kalmaz | `media.ts`, `VideoFrame.astro` |

## İçerik ve varlıklar

| # | Plan | Yapılan | Neden |
|---|---|---|---|
| 19 | `tour4` = `ecommerce-qa-hero.png`, `tour5` = `voice-agent-template-v2.png` | İkisi de "Ekran kaydı hazırlanıyor" yer tutucusu | Kullanıcı isteği. Biri çizim (gerçek ekran değil), diğeri 290px (bulanık) |
| 20 | Karaca logosu: repodaki `karaca.jpg`'den temizi | karaca.com'daki resmi SVG | Plan "daha temiz bulursan kullan" diyor |
| 21 | Logolar tercihen SVG | Umvion için yalnızca PNG var (umvion.com); CSS filtresiyle tek renge çevrildi | Sitede SVG yok |
| 22 | Planda verilmeyen metinler | SSS başlığı ("Sıkça sorulan sorular" / "Frequently asked questions"), form hata/başarı metinleri, erişilebilirlik etiketleri, görsel alt metinleri, Karaca öne çıkan hikâyesinin EN başlığı, form yedek e-posta cümlesi | Sayfa için gerekli; hiçbiri yeni iddia, rakam veya müşteri adı içermiyor. Başarı mesajında yanıt süresi sözü verilmedi |
| 23 | Sayfa içi bağlantılar `#tur`, `#yetenekler`, `#musteriler`, `#sss`, `#demo` | TR'de aynı; EN'de `#tour`, `#capabilities`, `#customers`, `#faq`, `#demo`. Ayrıca şablonlar için `#sablonlar` / `#templates` (alt bilgideki "Şablonlar" bağlantısı için) | Bağlantı adları dil dosyasında (`ids`) |
| 24 | SSS'de 1.3 ile çelişen cümle çıkarılır | Kullanıcıya soruldu; "most accurate" ve "highest privacy standards" ifadeleri **kullanıcı kararıyla** canlı siteyle birebir bırakıldı | 1.3 listesinde birebir yoktu, ölçülmemiş üstünlük iddiası olduğu için soruldu |

## Teknik

| # | Konu | Not |
|---|---|---|
| 25 | Giriş animasyonu | `navigator.webdriver` açık olan otomasyon tarayıcılarında (ekran görüntüsü, Lighthouse) kapalı; gerçek ziyaretçi etkilenmez. Tam sayfa ekran görüntülerinde öğeler yarı saydam yakalanıyordu. Lighthouse puanları bu yüzden animasyonsuz ölçüldü |
| 26 | Node sürümü | Astro 7, Node ≥ 22.23.4 istiyor (`package.json` → `engines`). Yereldeki nvm Node 22.18 yetmiyor; CI'da `withastro/action` güncel Node 22 kullanıyor |
| 27 | Kök yönlendirme sayfası (`/`) | Archivo yüklemiyor, sistem yazı tipiyle iki dil bağlantısı gösteriyor; sayfa betikle anında yönlendirdiği için yazı tipi yüklemek gereksiz |

## Bilerek **uyulan** ama tasarım denetiminin (impeccable) uyardığı yerler

- **Üst etiket (eyebrow):** Hero ("Kurumsal AI ajan platformu") ve müşteri hikâyeleri ("Sahadan"). `impeccable detect` bunu `kicker-above-heading` olarak işaretliyor; plan açıkça istediği için kaldı.
- **Seçili sekmede solda 3px ink çizgi:** Plan istiyor. Beceri yuvarlak köşeli kutularda tek kenar çizgisini reddediyor; sekmeler köşesiz olduğu için kural dışında kalıyor.
- **Rakam şeritleri (büyük rakam + küçük açıklama):** Beceri bunu kalıp sayıyor; plan açıkça istiyor.
