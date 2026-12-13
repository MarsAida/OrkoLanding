# Wix'e aktarım rehberi

Bu repo, `https://www.orko.cloud/` (Wix) için **referans tasarımdır**. Canlı referans: `https://marsaida.github.io/OrkoLanding/tr/` ve `/en/`. Hareketsiz, son hâliyle görmek için `?static` ekleyin (`/tr/?static`). Plandan bilerek ayrılınan yerler `docs/plan-sapmalari.md` içinde.

v4 ile "yalnızca Wix'te kurulabilen öğeler" kuralı gevşedi: görünüm ve hareket önceliklidir. Wix'te birebir karşılığı olmayan her öğe aşağıda **⚠ Wix'te yok** ya da **≈ yaklaşık karşılığı** diye işaretlendi.

## 1. Metinler

Sayfadaki tüm metinler iki dosyada, aynı anahtar yapısıyla:

- `src/i18n/tr.json`
- `src/i18n/en.json`

Bölüm başlıkları, düğmeler, sütunlar, vitrin, kanal şeması, form etiketleri, hata/başarı mesajları, SSS, görsel alt metinleri ve meta dahil. Bileşen dosyalarında metin yok.

## 2. Bölüm sırası ve zeminler

| # | Bölüm | Zemin | Wix bağlantı (anchor) TR / EN | Masaüstü | Mobil |
|---|---|---|---|---|---|
| — | Gezinme (üstte sabit, 84px; kaydırınca 64px) | Beyaz, kaydırınca altta 1px çizgi | — | [01](screens/desktop/01-nav-hero.jpg) | [01](screens/mobile/01-nav-hero.jpg) |
| 1 | Hero (iki sütun + konuşma kartı) | Mint `#25C8A4` | — | (aynı görsel) | (aynı görsel) |
| 2 | Karaca (logo, 4 sayan rakam, Aida + 6 kullanım, "Karaca'nın dışında da") | Ink `#0B2B26` | `karaca` / `karaca` | [02](screens/desktop/02-karaca.jpg) | [02](screens/mobile/02-karaca.jpg) |
| 3 | Size uyan yol (3 sütun + ürün vitrini) | Beyaz | `baslangic` / `getting-started` | [03](screens/desktop/03-nasil-baslanir.jpg) | [03](screens/mobile/03-nasil-baslanir.jpg) |
| 4 | Kanallar (tek ajan, yedi kanal şeması) | Mint | — | [04](screens/desktop/04-kanallar.jpg) | [04](screens/mobile/04-kanallar.jpg) |
| 5 | Yetenekler (3×2, başlık + tek paragraf) | Beyaz | `yetenekler` / `capabilities` | [05](screens/desktop/05-yetenekler.jpg) | [05](screens/mobile/05-yetenekler.jpg) |
| 6 | SSS (7 soru) | Mist `#F3F7F5` | `sss` / `faq`; son soru `sss-veri` / `faq-data` | [06](screens/desktop/06-sss.jpg) | [06](screens/mobile/06-sss.jpg) |
| 7 | Demo (form + "Ya da kendiniz deneyin." bloğu + e-posta) | Mint | `demo` / `demo` | [07](screens/desktop/07-demo.jpg) | [07](screens/mobile/07-demo.jpg) |
| — | Alt bilgi (adres alt satırda) | Ink | — | [08](screens/desktop/08-alt-bilgi.jpg) | [08](screens/mobile/08-alt-bilgi.jpg) |

Ekran görüntüleri 1440×900 ve 390×844'te, `/tr/?static` adresinden alındı. Toplam yükseklik 1440×900'de 6.662px.

### Hero
- **≥1100px:** İki sütun, dikeyde ortalı; yükseklik `max(600px, min(100svh − 84px, 680px))`. Solda 6 sütun: üst etiket, H1, giriş, düğmeler, not. Sağda ürün çerçevesi (`clamp(540px, 53vw, 800px)`, ızgaranın sağına taşar; hero `overflow: hidden`).
- **Konuşma kartı:** Çerçevenin sol alt köşesine biner, 32px sola ve 32px aşağı taşar. Beyaz, 300px, 14px yarıçap, gölge `0 12px 40px rgb(11 43 38 / .18)`, 16px dolgu, 15px yazı. Müşteri balonu sağda `--mist`, ajan balonu solda `--mint-soft`, 14px yarıçap (konuşan tarafın alt köşesi 4px). <1100px'de çerçevenin altında, sola hizalı, çerçeveye 24px biner; <600px'de genişlik %86.
- **Çerçeve:** 16:10 sabit, içerik sol üstten kırpılır.
- **Wix'te:** Konuşma kartı ≈ üç kutu + Wix "Animations" (giriş) ile yaklaşık; **⚠ döngüyle tekrar eden sıra Wix'te yok** — Lottie/GIF ya da Velo (`setTimeout` ile `show()/hide()`) gerekir. En basit karşılık: iki balon sabit.

### Karaca
- Dikey boşluk `clamp(88px, 11vh, 144px)`; metin beyaz, vurgu mint.
- Üst: Karaca logosu beyaz, 32px; yanında 22px/500 cümle. Altında dört rakam (Archivo genişlik 125, 800, `clamp(3.5rem, 5.6vw, 5.5rem)`, mint), aralarında 1px `rgb(255 255 255 / .16)`; etiket 15px beyaz %72. Mobilde 2×2.
- Orta: H2 tek satır, tam genişlik. ≥1024px solda 4 sütun Aida görseli (mint-soft panel, 20px yarıçap, yapışkan `top: 104px`), sağda 8 sütun altı satır: başlık (genişlik 112, 700, `clamp(1.375rem, 2vw, 1.75rem)`) ve tek cümle (16px, beyaz %72), satır dolgusu 28px, aralarında 1px çizgi. Üzerine gelince başlık mint olur ve 8px sağa kayar.
- Alt: 1px çizgi + 56px boşluk, mint küçük etiket "Karaca'nın dışında da", iki sütun: beyaz logo (Umvion 28px, Alarko Carrier 24px) + tek cümle (16px, beyaz %80).
- **Wix'te:** Yapışkan görsel ≈ Wix "Sticky" (pin) ayarı; satır hover rengi ≈ Wix hover durumu; **⚠ sayan rakamlar Wix'te yok** (Velo ya da üçüncü taraf "counter" uygulaması; yoksa sabit rakam).

### Size uyan yol
- H2 ve giriş alt alta, sola hizalı. Altında üç eşit sütun (≥900px), aralık 24px, eşit yükseklik, düğmeler alta hizalı. 14px yarıçap, 32px dolgu. İlk ikisi beyaz + 1px çizgi; üçüncüsü ink zemin, beyaz metin.
- Sütun: 24px ikon (`layout-template`, `workflow`, `handshake`), ad (genişlik 112, 700, 24px), "kimin için" (15px, ikincil), 1px çizgi, üç madde (16px, başında 16px `check` ikonu; açık sütunda `#13B68D`, koyu sütunda mint), 48px tam genişlik düğme, altında 13px not.
- Düğmeler: "Ücretsiz deneyin" birincil (ink) · "Ücretsiz deneyin" ikincil (çerçeveli) · "Demo isteyin" mint zemin, ink metin (`#demo`).
- Sütunların altında tek satır not (14px, ikincil).
- **Ürün vitrini** (88px altta): H3 28px; sağında duraklat/oynat düğmesi (44px daire). Beş öğeli yatay seçici: her öğede ad (16px, 600) ve 2px çizgi. Seçili öğenin çizgisi 7 sn'de dolar (`#13B68D`), dolunca sıradakine geçer; kullanıcı seçince otomatik geçiş kapanır. Altında tek 16:10 çerçeve (200ms çapraz solma) ve seçili öğenin cümlesi (18px), şablonlarda "Bu şablonu deneyin →". Vitrin genişliği en çok 1120px, kısa ekranlarda tek ekrana sığacak kadar daralır.
- **Wix'te:** Üç sütun ≈ Wix "Pricing" bölümü ya da üç kutu; vitrin ≈ **Wix Tabs** (yatay) + her sekmede bir video. **⚠ dolan ilerleme çizgisi ve otomatik geçiş Wix'te yok** (Wix Slideshow otomatik oynatma yaklaşık karşılığı; çizgi yok).

### Kanallar
- Solda 5 sütun: H2 ve metin. Sağda 7 sütun şema: 88px beyaz daire içinde Orko işareti; ondan yedi eğri çizgi (1,5px, ink %35) sağa açılır; uçlarında haplar (beyaz, 44px, 22px yarıçap, 18px ikon, ad 15px/600, yanında örnek 13px ikincil), aralık 14px.
- Hareket: görününce çizgiler soldan sağa çizilir (600ms, 70ms arayla), haplar ardından belirir; sonra her 1,2 sn'de bir nokta ajandan bir haba gider ve hap 300ms ink zemin / beyaz metin olur.
- <1180px başlık üstte, şema altta; <900px dikey liste (üstte daire, haplar tam genişlik, solda tek dikey çizgi).
- **Wix'te:** ⚠ Şema Wix'te yok. Karşılık: şemanın hareketsiz bir SVG'si (çizgiler + haplar) ya da Lottie animasyonu; mobil için ayrı dikey liste. Erişilebilirlik için görsel alt metni `channels.diagramLabel`.

### Yetenekler
- Yalnızca H2; altında 3×2 ızgara (tablet 2×3, mobil tek sütun). Her hücre: üstte 1px çizgi, başlık 20px/600, tek paragraf 16px. Üzerine gelince çizgi 2px `#13B68D`. Altında "Verimiz nerede duruyor, kim görüyor? →" bağlantısı SSS'deki aynı soruya gider ve açar (`links.ts` → `dataSecurityPage`).
- **Wix'te:** Izgara ve hover kolay; **≈ bağlantı yalnızca SSS'ye kaydırır**, akordeonu açmak için Velo gerekir.

## 3. Renkler

| Token | Değer | Kullanım |
|---|---|---|
| `--mint` | `#25C8A4` | Hero, kanallar ve demo zemini; koyu zeminde vurgu (Karaca rakamları, etiket, ikonlar, "Demo isteyin" düğmesi); koyu zeminde odak halkası |
| `--mint-strong` | `#13B68D` | Açık zeminde onay işaretleri, vitrin ilerleme çizgisi, yetenek hover çizgisi. Metin ve odak halkası için **kullanılmıyor** |
| `--mint-soft` | `#E8FBF6` | Aida görsel paneli, ajan konuşma balonu, seçili dil |
| `--ink` | `#0B2B26` | Ana metin, birincil düğme, Karaca bölümü ve "Birlikte geliştirelim" sütunu zemini, açık zeminde odak halkası |
| `--ink-hover` | `#143D36` | Birincil düğme üzerine gelince |
| `--ink-2` | `#3D5651` | Açık zeminde ikincil metin |
| `--paper` | `#FFFFFF` | Varsayılan zemin, gezinme, sütunlar, form paneli, konuşma kartı, kanal hapları |
| `--mist` | `#F3F7F5` | SSS zemini, video çerçevesi içi, müşteri konuşma balonu |
| `--line` | `rgba(11,43,38,.14)` | 1px çizgiler ve kart kenarları |
| `--line-on-ink` | `rgba(255,255,255,.16)` | Koyu zeminde çizgiler |
| `--on-ink-2` | `rgba(255,255,255,.72)` | Koyu zeminde ikincil metin (ink üzerinde ≥ 9:1) |
| `--error` | `#B42318` | Yalnızca form hatası |
| Accent düğme hover | `#4FD6B8` | Mint düğme üzerine gelince |

Kurallar: mint zeminde metin her zaman ink; logo mint zemine konmaz (kanal şemasındaki işaret beyaz dairenin içinde). Gradyan ve cam efekti yok. Gölge yalnızca ürün çerçevesinde ve konuşma kartında.

## 4. Yazı tipi

Tek aile: **Archivo** (SIL OFL). [Google Fonts → Archivo](https://fonts.google.com/specimen/Archivo), `static/` klasörü:

| Dosya | Kullanım |
|---|---|
| `Archivo_Expanded-ExtraBold.ttf` | H1 (genişlik 122) ve Karaca rakamları (web'de genişlik 125, 800) |
| `Archivo_SemiExpanded-Bold.ttf` | H2, Karaca kullanım başlıkları, yol adları, vitrin başlığı (genişlik 112, 700) |
| `Archivo-SemiBold.ttf` | H3, düğmeler, etiketler, SSS soruları, hap adları |
| `Archivo-Medium.ttf` | Karaca cümlesi (500) |
| `Archivo-Regular.ttf` | Gövde |

| Rol | Boyut | Stil |
|---|---|---|
| H1 | ≥1100px `clamp(2.5rem, 3.9vw, 3.75rem)`; mobil `clamp(2rem, 8.4vw, 2.5rem)` | Expanded ExtraBold, satır 0,98 |
| H2 | `clamp(1.75rem, 3vw, 2.75rem)` | SemiExpanded Bold, satır 1,08 |
| Karaca rakamı | `clamp(3.5rem, 5.6vw, 5.5rem)`; mobil `clamp(2rem, 8.4vw, 3.5rem)` | Genişlik 125, 800, eşit genişlikli rakamlar |
| Kullanım başlığı | `clamp(1.375rem, 2vw, 1.75rem)` | SemiExpanded Bold |
| Yol adı / vitrin başlığı | 24px / 28px | SemiExpanded Bold |
| Gövde | 16–17px | Regular, satır 1,5–1,55 |

## 5. Izgara, boşluk, biçim

- 12 sütun, içerik en çok 1240px, sütun arası 24px, kenar `clamp(20px, 5vw, 64px)`.
- Bölüm dikey boşluğu 64–112px (ekran yüksekliğinin %8'i), Karaca 88–144px; mobilde 72px.
- Bölüm ritmi: Karaca'da H2 tek başına tam genişlik; yol bölümünde H2 ve giriş alt alta; kanallarda metin solda, şema sağda; yeteneklerde yalnızca H2; SSS'de başlık solda, liste sağda.
- Yarıçaplar: düğme ve alan 10px; çerçeve, sütun, kart 14px; Aida paneli 20px; hap 22px.
- "Ücretsiz deneyin" yolu dört yerde: gezinme, hero, yol sütunları, demo bloğu (artı vitrindeki "Bu şablonu deneyin →"). Hepsi `https://ai.orko.cloud`, yeni sekme.

## 6. Hareket

Kütüphane yok; `src/scripts/motion.ts` + CSS. Değişkenler: `--ease: cubic-bezier(.2,.7,.2,1)`, `--dur-1: 200ms`, `--dur-2: 500ms`, `--dur-3: 800ms`. "Hareketi azalt" açıkken ya da `?static` ile hiçbir şey hareket etmez; JS yoksa her şey görünür.

| Hareket | Ayrıntı | Wix |
|---|---|---|
| Belirme | Görünüme girince (%15) 20px aşağıdan yukarı + opaklık, 500ms; kardeşler 70ms arayla | ≈ Wix Animations "Float in" / "Fade in", gecikmeyle |
| Hero girişi | Metin öğeleri 70ms arayla; çerçeve 40px sağdan, 800ms | ≈ Wix Animations "Slide in" (sağdan) |
| Konuşma döngüsü | 8,5 sn döngü (Madde 2 › Hero) | ⚠ Wix'te yok (Lottie / Velo) |
| Sayan rakamlar | 0'dan hedefe 800ms, binlik ayırıcı dile göre | ⚠ Wix'te yok (Velo / uygulama) |
| Gezinme küçülmesi | 80px kaydırınca 84 → 64px, alt çizgi belirir, 200ms | ≈ Wix "Header scroll effect" (shrink) |
| Düğmeler | Üzerine gelince 1px yukarı; oklu bağlantılarda ok 4px sağa | ≈ Wix hover durumu |
| Kullanım satırı | Başlık mint + 8px sağa | ≈ Wix hover durumu |
| Vitrin | 7 sn ilerleme çizgisi, otomatik geçiş, duraklat/oynat | ⚠ Wix'te yok (≈ Slideshow otomatik oynatma) |
| Kanal şeması | Çizgiler çizilir, haplar belirir, nokta döngüsü | ⚠ Wix'te yok (Lottie) |
| Yetenek çizgisi | Üzerine gelince 2px `#13B68D` | ≈ Wix hover durumu |

## 7. Varlıklar ve kaynakları

| Dosya (repo) | Kullanım | Kaynak |
|---|---|---|
| `src/assets/logos/logo.png` | Gezinme logosu | Mevcut repo |
| `src/assets/logos/orko-mark.png` | Kanal şemasındaki ajan dairesi | `logo.png`'nin sol 158px'i |
| `src/assets/logos/logo-dark.png` | Alt bilgi logosu | Orko `public/logos/logo-dark.png` |
| `src/assets/logos/mars-logo.png` | "Powered by" (`links.ts` → `showPoweredBy`) | Mevcut repo |
| `public/favicon.ico`, `public/og/{tr,en}.png` | Favicon, paylaşım görseli | — |
| `src/assets/customers/karaca.svg` | Karaca logosu (beyaz, 32px) | karaca.com |
| `src/assets/customers/alarko-carrier.svg` | Alarko Carrier (beyaz, 24px) | alarko-carrier.com.tr |
| `src/assets/customers/umvion.png` | Umvion (beyaz, 28px; maskeyle) | umvion.com, üstten 112px kesildi |
| `src/assets/stories/aida.webp` | Karaca bölümündeki tek görsel | Mevcut repo |
| `src/assets/templates/{voice-survey,ecommerce-qa,agent}-template.png` | Vitrinin geçici kapakları (doğal boyutta, büyütülmez) | Orko `public/images/` |
| `src/assets/tour/flow.png` | Hero ve akış öğelerinin geçici görseli | Mevcut repo |

Wix'te Umvion için tek renkli (beyaz) bir sürüm hazırlamak gerekir.

### Ekran kayıtları (bekleniyor)

Yuvalar: `hero`, `tplSurvey`, `tplQa`, `tplAgent`, `flowBuild`, `flowDebug` (vitrinde) ve `flowLive` (tanımlı, şimdilik gösterilmiyor). Hepsi **16:10**. Dosyaları `public/videos/{tr,en}/{id}.mp4`, `.webm`, kapak `.webp` olarak koyun ve `src/data/media.ts` içinde ilgili satırı `recorded('<id>')` yapın (hero satırındaki `zoom` de kalkar). Wix'te: Wix Video, otomatik oynat + sessiz + döngü.

## 8. Wix'te farklı kurulacak yerler

| Bölüm | Bu repoda | Wix'te |
|---|---|---|
| Demo formu | İstemci tarafı doğrulama + başarı mesajı; gönderim yok (JS yoksa `mailto:`) | **Wix Forms**: Adınız soyadınız · İş e-postanız (zorunlu) · Şirketiniz · Konu (3 seçenek) · Mesajınız; bildirim `info@marsteknoloji.com.tr` |
| SSS | `<details>` akordeon; `#sss-veri` bağlantısı ilgili soruyu açar | **Wix akordeon**, hepsi kapalı |
| Dil seçici | Küre ikonlu açılır liste; alt bilgide TR/EN | **Wix Multilingual** |
| Mobil menü | 1220px altında tam genişlik panel | Wix mobil menüsü |
| Kök yönlendirme | Tarayıcı diline göre `/tr/` veya `/en/` | Wix Multilingual otomatik algılama |

## 9. Meta

`meta.title`, `meta.description` (her dil), paylaşım görseli `public/og/{tr,en}.png`; `hreflang` (tr, en, x-default) ve `canonical` tanımlı.

## 10. Ölçümler (v4)

- Lighthouse (mobil): performans 99, erişilebilirlik / en iyi uygulamalar / SEO 100; CLS 0.
- Sayfa yüksekliği 1440×900: TR 6.662px, EN 6.653px.
- Yatay taşma yok: 1440, 1180, 768, 390px.
- Hareket betikleri sıkıştırılmış toplam ~2,2 KB.
