# Wix'e aktarım rehberi

Bu repo, `https://www.orko.cloud/` (Wix) için **referans tasarımdır**. Canlı referans: `https://marsaida.github.io/OrkoLanding/tr/` ve `/en/`. Plandan bilerek ayrılınan yerler `docs/plan-sapmalari.md` içinde.

## 1. Metinler

Sayfadaki tüm metinler iki dosyada, aynı anahtar yapısıyla:

- `src/i18n/tr.json`
- `src/i18n/en.json`

Bölüm başlıkları, düğmeler, form etiketleri, hata/başarı mesajları, SSS, görsel alt metinleri ve meta başlık/açıklama dahil. Wix'e metinleri buradan kopyalayın; bileşen dosyalarında metin yok.

## 2. Bölüm sırası ve zeminler

| # | Bölüm | Zemin | Wix bağlantı (anchor) TR / EN | Masaüstü | Mobil |
|---|---|---|---|---|---|
| — | Gezinme (üstte sabit, 72px) | Beyaz `#FFFFFF`, altta 1px çizgi | — | [01](screens/desktop/01-nav-hero.jpg) | [01](screens/mobile/01-nav-hero.jpg) |
| 1 | Hero | Mint `#25C8A4` | — | (aynı görsel) | (aynı görsel) |
| 2 | Kanıt şeridi (logolar + 4 rakam) | Beyaz | — | [02](screens/desktop/02-kanit-seridi.jpg) | [02](screens/mobile/02-kanit-seridi.jpg) |
| 3 | Ürün turu (sekmeler + video) | Mist `#F3F7F5` | `tur` / `tour` | [03](screens/desktop/03-urun-turu.jpg) | [03](screens/mobile/03-urun-turu.jpg) |
| 4 | Kanal bandı | Ink `#0B2B26` | — | [04](screens/desktop/04-kanal-bandi.jpg) | [04](screens/mobile/04-kanal-bandi.jpg) |
| 5 | Yetenekler (6 satırlık liste) | Beyaz | `yetenekler` / `capabilities` | [05](screens/desktop/05-yetenekler.jpg) | [05](screens/mobile/05-yetenekler.jpg) |
| 6 | Şablonlar (4×2) | Mist | `sablonlar` / `templates` | [06](screens/desktop/06-sablonlar.jpg) | [06](screens/mobile/06-sablonlar.jpg) |
| 7 | Müşteri hikâyeleri | Ink | `musteriler` / `customers` | [07](screens/desktop/07-musteri-hikayeleri.jpg) | [07](screens/mobile/07-musteri-hikayeleri.jpg) |
| 8 | Kurumsal güven | Beyaz | — | [08](screens/desktop/08-kurumsal-guven.jpg) | [08](screens/mobile/08-kurumsal-guven.jpg) |
| 9 | SSS | Mist | `sss` / `faq` | [09](screens/desktop/09-sss.jpg) | [09](screens/mobile/09-sss.jpg) |
| 10 | Demo (form) | Mint | `demo` / `demo` | [10](screens/desktop/10-demo.jpg) | [10](screens/mobile/10-demo.jpg) |
| 11 | Alt bilgi | Ink | — | [11](screens/desktop/11-alt-bilgi.jpg) | [11](screens/mobile/11-alt-bilgi.jpg) |

Ekran görüntüleri 1440px (masaüstü) ve 390px (mobil) genişlikte, Türkçe sayfadan alındı.

Hero'daki ürün çerçevesinin alt 96px'i (mobilde 48px) mint alandan taşıp kanıt şeridinin üstüne biner. Sayfadaki tek üst üste binme budur.

## 3. Renkler

| Token | Değer | Kullanım |
|---|---|---|
| `--mint` | `#25C8A4` | Hero ve demo bölümünün zemini; koyu zeminde vurgu metni ve rakamlar; koyu zeminde odak halkası |
| `--mint-strong` | `#13B68D` | Metin imleci (caret). Odak halkası için **kullanılmıyor** (kontrast yetersiz) |
| `--mint-soft` | `#E8FBF6` | Seçili sekme zemini, form başarı ikonu zemini |
| `--ink` | `#0B2B26` | Ana metin, birincil düğme, koyu bölüm zemini, açık zeminde odak halkası |
| `--ink-hover` | `#143D36` | Birincil düğme üzerine gelince |
| `--ink-2` | `#3D5651` | Açık zeminde ikincil metin |
| `--paper` | `#FFFFFF` | Varsayılan zemin, gezinme, form paneli |
| `--mist` | `#F3F7F5` | Dönüşümlü açık bölüm zemini, hikâye görsel alanı |
| `--line` | `rgba(11,43,38,.14)` | 1px çizgiler ve kart kenarları |
| `--line-on-ink` | `rgba(255,255,255,.16)` | Koyu zeminde çizgiler ve kart kenarları |
| `--on-ink-2` | `rgba(255,255,255,.72)` | Koyu zeminde ikincil metin |
| `--error` | `#B42318` | Yalnızca form hata mesajı ve hatalı alan kenarı |
| Form alanı kenarı | `rgba(11,43,38,.55)` | Giriş kutuları, seçim kutusu, mesaj alanı |

Kurallar:
- Mint zeminde metin her zaman ink. Mint üzerinde beyaz metin kullanmayın (kontrast 2,1:1).
- Logo hiçbir zaman mint zemine konmaz: gezinmede `logo.png` beyaz zeminde, alt bilgide `logo-dark.png` ink zeminde.
- Gradyan, gölge efekti, cam/bulanıklık kullanılmaz. Tek gölge ürün penceresi çerçevesinde: `0 30px 80px -30px rgba(11,43,38,.35)`.

## 4. Yazı tipi

Tek aile: **Archivo** (SIL Open Font License). Kaynak: [Google Fonts → Archivo](https://fonts.google.com/specimen/Archivo), indirilen paketteki `static/` klasörü. Wix'e yüklenecek dosyalar:

| Dosya | Kullanım |
|---|---|
| `Archivo_Expanded-ExtraBold.ttf` | H1, H2, büyük rakamlar (web'de genişlik 122, ağırlık 800) |
| `Archivo_SemiExpanded-Bold.ttf` | H3, sekme başlıkları, kanal listesi, mobil menü bağlantıları (web'de genişlik 110, ağırlık 700) |
| `Archivo-Regular.ttf` | Gövde metni |
| `Archivo-SemiBold.ttf` | Düğmeler, etiketler, üst etiket, SSS soruları |

| Rol | Boyut (min → max) | Stil |
|---|---|---|
| H1 | 41,6 → 92px (`clamp(2.6rem, 6.2vw, 5.75rem)`) | Expanded ExtraBold, satır yüksekliği 0,98, harf aralığı −%2 |
| H2 | 32 → 56px | Expanded ExtraBold, satır yüksekliği 1,02, harf aralığı −%2 |
| H3 | 20 → 24px | SemiExpanded Bold, satır yüksekliği 1,15 |
| Büyük rakam | 44 → 72px | Expanded ExtraBold, eşit genişlikli rakamlar |
| Giriş paragrafı | 18 → 22px | Regular, satır yüksekliği 1,45 |
| Gövde | 17px | Regular, satır yüksekliği 1,55, satır uzunluğu en çok ~62 karakter |
| Küçük | 14px | Regular |
| Üst etiket | 13px | SemiBold, büyük harf, harf aralığı +%8 (yalnızca hero ve müşteri hikâyeleri) |

Başlıklar cümle düzeninde yazılır (TÜMÜ BÜYÜK HARF değil). Büyük harfe çevrilen etiketlerde sayfa dili Türkçe olmalı (i → İ).

## 5. Izgara, boşluk, biçim

- 12 sütun, içerik en çok 1240px, sütun arası 24px, kenar boşluğu `clamp(20px, 5vw, 64px)`.
- Bölüm dikey boşluğu ekran yüksekliğine göre: 80–128px (ekran yüksekliğinin %11'i); ürün turu ve demo 64–112px (%8). Mobilde 72px. Amaç: hero çerçevesi, ürün turu ve demo bölümü 14" dizüstünde tek ekrana sığsın.
- Başlıklar sola hizalı.
- Köşe yarıçapı: düğme ve giriş alanı 10px; video çerçevesi, görsel, kart, form paneli 14px; etiket/hap 999px. Başka yarıçap yok.
- Düğme yüksekliği 52px, yatay dolgu 24px. Birincil: ink zemin, beyaz metin. İkincil: saydam zemin, 1,5px ink kenar.
- Ürün penceresi çerçevesi: beyaz zemin, 1px çizgi, üstte 36px çubukta üç küçük gri nokta, içerik oranı 16:10.
- Odak halkası: 3px, 3px boşluklu; açık ve mint zeminde ink, koyu zeminde mint.
- Hareket: bölüm içerikleri görünüme girerken 16px yukarı kayma + opaklık, 500ms, bir kez. "Hareketi azalt" açıkken hiç hareket yok.

## 6. Varlıklar ve kaynakları

| Dosya (repo) | Kullanım | Kaynak |
|---|---|---|
| `src/assets/logos/logo.png` | Gezinme logosu | Mevcut repo (Orko `public/logos/logo.png` ile aynı) |
| `src/assets/logos/logo-dark.png` | Alt bilgi logosu | Orko `public/logos/logo-dark.png` |
| `src/assets/logos/mars-logo.png` | "Powered by" (koyu zeminde beyaza çevrilir) | Mevcut repo |
| `public/favicon.ico` | Favicon | Orko `public/favicon.ico` |
| `public/og/tr.png`, `public/og/en.png` | Paylaşım görseli 1200×630 | Bu işte üretildi |
| `src/assets/customers/karaca.svg` | Karaca logosu (tek renk) | `https://www.karaca.com/homepage/_next/static/media/karaca.18zadd84dr4do.svg` |
| `src/assets/customers/alarko-carrier.svg` | Alarko Carrier logosu (tek renk) | `https://www.alarko-carrier.com.tr/assets/img/system/alarko-logo-01.svg` |
| `src/assets/customers/umvion.png` | Umvion logosu (tek renge filtrelenir) | `https://www.umvion.com/assets/img/umvion-logo.png` (sitede SVG yok) |
| `src/assets/stories/aida.webp` | Karaca Aida öne çıkan hikâye | Mevcut repo |
| `src/assets/stories/kiosk.webp` | Kiosk Live Aida | `https://static.wixstatic.com/media/6c9b1b_ec6af7a301a444d2ba1c7be9c895d733~mv2.webp` (canlı site) |
| `src/assets/stories/connectly.png` | Connectly Aida | Mevcut repo |
| `src/assets/stories/luma.png` | Luma | Mevcut repo |
| `src/assets/templates/*.png` (8 dosya) | Şablon kapakları | Orko `public/images/*-template.png` |
| `src/assets/tour/flow.png` | Hero, tur 02 ve 03 (geçici) | Mevcut repo |
| `src/assets/tour/template.png` | Tur 01 (geçici) | Mevcut repo |

Logolar sayfada tek renk gösterilir: açık zeminde ink %70 opaklık, koyu zeminde beyaz %90. Optik yükseklikler masaüstünde Karaca 30px, Alarko Carrier 24px, Umvion 44px (mobilde ×0,72).

### Ekran kayıtları (bekleniyor)

Altı ortam henüz kayıt bekliyor: `hero`, `tour1`–`tour5`. `hero` ve `tour1`–`tour3` şu an geçici ürün görselleriyle, `tour4` ve `tour5` "Ekran kaydı hazırlanıyor" yer tutucusuyla duruyor. Kayıtlar gelince:

1. Dosyaları `public/videos/{tr,en}/{id}.mp4`, `.webm` ve kapak karesi olarak `.webp` adıyla koyun.
2. `src/data/media.ts` içinde ilgili satırı `recorded('<id>')` yapın.

Video sessiz ve döngüde oynar, görünüme girince yüklenir; "hareketi azalt" açıkken yalnızca kapak karesi ve oynat düğmesi görünür. Wix'te: Wix Video öğesi, otomatik oynat + sessiz + döngü, kapak görseli aynı `.webp`.

## 7. Wix'te farklı kurulacak yerler

| Bölüm | Bu repoda | Wix'te |
|---|---|---|
| Demo formu | İstemci tarafı doğrulama + başarı mesajı; gerçek gönderim yok (JS yoksa `mailto:` ile e-posta istemcisini açar) | **Wix Forms**. Alanlar: Ad Soyad · Şirket e-postası (zorunlu) · Kurum adı · Nasıl yardımcı olabiliriz? (3 seçenek) · Mesajınız. Hata ve başarı metinleri `demo.form` anahtarlarında. Bildirim adresi `info@marsteknoloji.com.tr` |
| Ürün turu sekmeleri | Erişilebilir sekme listesi (ok tuşları), çerçevede katmanlar arasında 200ms geçiş | **Wix Tabs** (dikey). Mobilde yatay kaydırılan etiketler; açıklama videonun altında |
| SSS | `<details>` akordeon | **Wix akordeon** (Collapsible text / Accordion). Varsayılan hepsi kapalı |
| Dil değiştirici | `/tr/` ↔ `/en/` | **Wix Multilingual**; dil dosyaları metin kaynağı |
| Mobil menü | 1120px altında tam genişlik panel | Wix mobil menüsü; bağlantılar, birincil düğme, "Giriş yap" ve dil |
| Kök yönlendirme | Tarayıcı diline göre `/tr/` veya `/en/` | Wix Multilingual'ın otomatik dil algılaması |

## 8. Meta

| | TR | EN |
|---|---|---|
| Başlık | `meta.title` | `meta.title` |
| Açıklama | `meta.description` (hero giriş metni) | `meta.description` |
| Paylaşım görseli | `public/og/tr.png` | `public/og/en.png` |

Her dilde `hreflang` (tr, en, x-default) ve `canonical` tanımlı.

## 9. Ölçümler (referans sürüm)

- Lighthouse (12, giriş animasyonu kapalı): masaüstü performans 100, mobil 98; erişilebilirlik, en iyi uygulamalar ve SEO her iki dilde 100.
- Kontrast: tüm metinler ≥ 6:1; odak halkası ve form kenarları ≥ 3:1.
- Yatay taşma yok: 1440, 1512, 1024, 768, 390px.
