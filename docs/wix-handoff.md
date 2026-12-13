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
| 1 | Hero (iki sütun + üç sahneli konuşma kartı) | Mint `#25C8A4` | — | (aynı görsel) | (aynı görsel) |
| 2 | Karaca (logo, 4 sayan rakam, değişen panel + 6 kullanım, "Karaca'yla sınırlı değil." kartları) | Ink `#0B2B26` | `karaca` / `karaca` | [02](screens/desktop/02-karaca.jpg) | [02](screens/mobile/02-karaca.jpg) |
| 3 | Size uyan yol (3 sütun) | Beyaz | `baslangic` / `getting-started` | [03](screens/desktop/03-nasil-baslanir.jpg) | [03](screens/mobile/03-nasil-baslanir.jpg) |
| 4 | Ürün vitrini | Mist `#F3F7F5` | `urun` / `product` (gezinmede yok) | [04](screens/desktop/04-urun.jpg) | [04](screens/mobile/04-urun.jpg) |
| 5 | Kanallar (tek ajan, yedi kanal şeması) | Mint | — | [05](screens/desktop/05-kanallar.jpg) | [05](screens/mobile/05-kanallar.jpg) |
| 6 | Yetenekler (3×2) | Beyaz | `yetenekler` / `capabilities` | [06](screens/desktop/06-yetenekler.jpg) | [06](screens/mobile/06-yetenekler.jpg) |
| 7 | SSS (7 soru) | Mist | `sss` / `faq`; son soru `sss-veri` / `faq-data` | [07](screens/desktop/07-sss.jpg) | [07](screens/mobile/07-sss.jpg) |
| 8 | Demo | Mint | `demo` / `demo` | [08](screens/desktop/08-demo.jpg) | [08](screens/mobile/08-demo.jpg) |
| — | Alt bilgi (adres alt satırda) | Ink | — | [09](screens/desktop/09-alt-bilgi.jpg) | [09](screens/mobile/09-alt-bilgi.jpg) |

Ekran görüntüleri 1440×900 ve 390×844'te, `/tr/?static` adresinden alındı. Toplam yükseklik 1440×900'de TR 6.978px, EN 6.994px (sınır 7.000px).

### Hero
- **≥1100px:** İki sütun, dikeyde ortalı; yükseklik `max(600px, min(100svh − 84px, 640px))`. Solda 6 sütun: üst etiket, H1, giriş, düğmeler, not. Sağda ürün çerçevesi (`clamp(540px, 53vw, 800px)`, ızgaranın sağına taşar; hero `overflow: hidden`).
- **Konuşma kartı:** Çerçevenin sol alt köşesine biner, 32px sola ve 32px aşağı taşar. Beyaz, 300px, 14px yarıçap, gölge `0 12px 40px rgb(11 43 38 / .18)`, 15px yazı. Üç sahne sırayla, her biri ~7 sn, aralarında 300ms çapraz solma:
  1. `smartphone` **Mobil uygulama** — müşteri yazar, ajan "yazıyor", ajan yanıtlar.
  2. `mic` **Mağaza kiosku** — müşteri balonunda ses dalgası (7 çubuk, 1,2 sn) ve altında yazıya dökülmüş soru; ajan balonunun solunda `volume-2` ikonu.
  3. `phone` **Telefon** — arayan ve ajan.
  Her sahnenin üstünde 16px ikon + 13px/600 etiket. Altta üç 6px nokta etkin sahneyi gösterir. Kart yüksekliği en uzun sahneye göre sabit. Müşteri balonu sağda `--mist`, ajan balonu solda `--mint-soft`. Hareket kapalıyken yalnızca sahne 1.
- <1100px'de kart çerçevenin altında, sola hizalı, çerçeveye 24px biner; <600px'de genişlik %86.
- **Wix'te:** ⚠ Üç sahnelik döngü Wix'te yok — Lottie ya da Velo (`setTimeout` + `show()/hide()`) gerekir; en basit karşılık sahne 1'in sabit hâli. ≈ Wix Slideshow (otomatik, solma geçişli, 3 slayt) yaklaşık karşılığı.

### Karaca
- Dikey boşluk `clamp(88px, 11vh, 144px)`; metin beyaz, vurgu mint.
- Üst: Karaca logosu beyaz, 32px; yanında 22px/500 cümle. Altında dört rakam (Archivo genişlik 125, 800, `clamp(3.5rem, 5.6vw, 5.5rem)`, mint), aralarında 1px `rgb(255 255 255 / .16)`; etiket 15px beyaz %72. Mobilde 2×2.
- Orta: H2 tek satır. ≥1024px solda 4 sütun **panel** (4:5, mint-soft, 20px yarıçap, yapışkan `top: 104px`), sağda 8 sütun altı satır (başlık genişlik 112, 700, `clamp(1.375rem, 2vw, 1.75rem)`; tek cümle 16px beyaz %72; satır dolgusu 28px; aralarında 1px çizgi).
- **Etkin satır** panelde kendi içeriğini gösterir (250ms çapraz solma); etkin satırın başlığı mint ve 8px sağda. Fareyle üzerine gelme, odak ya da dokunma etkinleştirir; etkileşim yokken 4 sn'de bir sıradakine geçer, ilk etkileşimde durur. Klavye: yukarı/aşağı ok.

  | Satır | Panel |
  |---|---|
  | Alışveriş asistanı — Aida | `aida.webp` |
  | Mağazada sesli asistan | `kiosk.webp` |
  | Mağaza ekibinin yardımcısı | `connectly-screen.png`, en çok 250px, 6px ink çerçeve, 28px yarıçap (telefon gibi) |
  | Yorum analizi ve özeti | Kodla çizilmiş kart A: pazar yeri yorumları, 4/5 yıldız, "Beğenilenler" / "Şikâyetler" hapları, kısa özet |
  | Çalışan memnuniyeti anketi | Kodla çizilmiş kart B: giden arama, süre 01:42, ses dalgası, soru ve yanıt balonları, "Soru 3 / 8" ilerleme |
  | Satış analizi — Luma | `luma-screen.png`, telefon çerçevesi |

  Görseller ortalı, panelin en çok %84 yüksekliğinde (masaüstünde telefon ekranları %96), kendi piksel boyutundan büyük gösterilmez. Kartlar beyaz, 14px yarıçap, hero kartıyla aynı gölge; metinleri `karaca.scenes` anahtarlarında. <1024px panel listenin üstünde, en çok 380px.
- Alt: 1px çizgi, 72px boşluk, H3 **Karaca'yla sınırlı değil.** (genişlik 112, 700, `clamp(1.5rem, 2.4vw, 2rem)`). Altında iki eşit kart: 1px `rgb(255 255 255 / .16)` kenarlık, 14px yarıçap, 32px dolgu, saydam; üzerine gelince kenarlık mint. İçerik: beyaz logo (Umvion 28px, Alarko Carrier 24px) · kanal satırı (16px ikon + 13px/600 mint) · başlık (20px/600) · cümle (16px, beyaz %72). Mobilde alt alta.
- **Wix'te:** Panel ≈ **Wix Tabs (dikey)** ya da çoklu durum kutusu (multi-state box): satırlar sekme, panel durumlar; hover ile değişim ve 4 sn'lik otomatik geçiş ⚠ Velo ister. Yapışkan panel ≈ Wix "Sticky". Kod kartları Wix'te kutu + metin + hap olarak kurulabilir (ya da görsel olarak dışa aktarılır). ⚠ Sayan rakamlar Wix'te yok (Velo / uygulama; yoksa sabit).

### Size uyan yol
- H2 ve giriş alt alta, sola hizalı. Altında üç eşit sütun (≥900px), aralık 24px, eşit yükseklik, düğmeler alta hizalı. 14px yarıçap, 32px dolgu. İlk ikisi beyaz + 1px çizgi; üçüncüsü ink zemin, beyaz metin.
- Sütun: ad satırı (22px ikon adın solunda, 10px aralık, ilk satıra hizalı: `layout-template`, `workflow`, `handshake`; ad genişlik 112, 700, 24px), "kimin için" (15px, ikincil), 1px çizgi, üç madde (16px, 16px `check` ikonu; açık sütunda `#13B68D`, koyu sütunda mint), 48px tam genişlik düğme, altında 13px not.
- Düğmeler: ilk iki sütunda **özdeş** birincil "Ücretsiz deneyin" (ink zemin, beyaz metin); üçüncüde "Demo isteyin" mint zemin, ink metin (`#demo`).
- İkinci sütunun notu "Kredi kartı gerekmez.*"; sütunların altındaki dipnot 13px ve yıldızla başlar: "* Özel kod çalıştırma, …".
- **Wix'te:** ≈ Wix "Pricing" bölümü ya da üç kutu.

### Ürün vitrini
- Ayrı bölüm, mist zemin, normal dikey boşluk. H2 **Orko'yu iş başında görün.**
- Altı eşit sütunlu yatay seçici (Şablonlar · Sesli anket · E-ticaret soru-cevap · Asistan · Akış editörü · Adım adım deneme; sütun sayısı öğe sayısından gelir): ad 16px/600, altında 2px çizgi; seçili öğenin çizgisi 7 sn'de dolar (`#13B68D`), dolunca sıradakine geçer. Kullanıcı seçince otomatik geçiş kapanır.
- Altında tam ızgara genişliğinde (en çok 1240px) 16:10 çerçeve; içi beyaz, aynı gölge, 200ms çapraz solma.
- Alt satır: solda seçili öğenin cümlesi (18px); sağda "Bu şablonu deneyin →" (şablon öğelerinde) ve duraklat/oynat düğmesi (44px daire).
- Durağan ekran görüntüsü seçiliyken 7 sn'de 1,00 → 1,04 yavaş yakınlaşma (merkez `media.ts` → `focus`). Videoda yok.
- Mobilde seçici yatay kaydırılır.
- **Wix'te:** ≈ **Wix Tabs** (yatay) + her sekmede görsel/video. ⚠ Dolan ilerleme çizgisi, otomatik geçiş ve yakınlaşma Wix'te yok (≈ Slideshow otomatik oynatma; Wix Animations "Zoom" efekti yakın).

### Kanallar
- Solda 5 sütun: H2 ve metin. Sağda 7 sütun şema: 88px beyaz daire içinde Orko işareti; ondan yedi eğri çizgi (1,5px, ink %35) sağa açılır; uçlarında haplar (beyaz, 44px, 22px yarıçap, 18px ikon, ad 15px/600, yanında örnek 13px ikincil), aralık 14px. Telefon hapının örneği "Gelen ve giden arama".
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
| `--mint-strong` | `#13B68D` | Açık zeminde onay işaretleri, vitrin ilerleme çizgisi, yetenek hover çizgisi, kart yıldızları ve ses dalgası. Metin ve odak halkası için **kullanılmıyor** |
| `--mint-soft` | `#E8FBF6` | Karaca paneli, ajan konuşma balonu, beğeni hapları, seçili dil |
| `--ink` | `#0B2B26` | Ana metin, birincil düğme, Karaca bölümü ve "Birlikte geliştirelim" sütunu zemini, açık zeminde odak halkası |
| `--ink-hover` | `#143D36` | Birincil düğme üzerine gelince |
| `--ink-2` | `#3D5651` | Açık zeminde ikincil metin |
| `--paper` | `#FFFFFF` | Varsayılan zemin, gezinme, sütunlar, form paneli, konuşma kartı, kanal hapları |
| `--mist` | `#F3F7F5` | Vitrin ve SSS zemini, hero çerçevesi içi, müşteri konuşma balonu, şikâyet hapı |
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
| Konuşma kartı | Üç sahne, 21 sn döngü (Madde 2 › Hero) | ⚠ Wix'te yok (Lottie / Velo; ≈ Slideshow) |
| Karaca paneli | Etkin satıra göre 250ms çapraz solma; 4 sn otomatik geçiş; kart A'da haplar 70ms arayla, kart B'de ses dalgası | ≈ Wix Tabs / multi-state box; ⚠ hover ve otomatik geçiş Velo |
| Vitrin yakınlaşması | Durağan görselde 7 sn'de 1,00 → 1,04 | ≈ Wix Animations "Zoom" |
| Sayan rakamlar | 0'dan hedefe 800ms, binlik ayırıcı dile göre | ⚠ Wix'te yok (Velo / uygulama) |
| Gezinme küçülmesi | 80px kaydırınca 84 → 64px, alt çizgi belirir, 200ms | ≈ Wix "Header scroll effect" (shrink) |
| Düğmeler | Üzerine gelince 1px yukarı; oklu bağlantılarda ok 4px sağa | ≈ Wix hover durumu |
| Kullanım satırı | Etkin satırın başlığı mint + 8px sağa | ≈ Wix Tabs seçili durumu |
| "Karaca'yla sınırlı değil." kartı | Üzerine gelince kenarlık mint | ≈ Wix hover durumu |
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
| `src/assets/stories/aida.webp` | Karaca paneli: Aida | Mevcut repo |
| `src/assets/stories/kiosk.webp` | Karaca paneli: mağaza kiosku | Canlı site (`static.wixstatic.com/media/6c9b1b_ec6af7a301a444d2ba1c7be9c895d733~mv2.webp`) |
| `src/assets/stories/connectly-screen.png`, `luma-screen.png` | Karaca paneli: telefon ekranları (500×1030; en çok 250px gösterilir) | Repodaki eski `connectly.png` / `luma.png`'den kesildi |
| `src/assets/screens/{tr,en}/*.png` | Hero (1600×1000, yalnızca tuval) ve vitrinin altı ekranı (2400×1500, 16:10, 2×); dile göre ayrı. Wix'e aynı dosyalar yüklenir | Gerçek üründen (preprod), `tools/screens/` betikleriyle; içerik maskeleri ve kurallar `tools/screens/README.md` içinde |

Wix'te Umvion için tek renkli (beyaz) bir sürüm hazırlamak gerekir.

### Ekran kayıtları (bekleniyor)

Yuvalar: `hero`, `tplSurvey`, `tplQa`, `tplAgent`, `flowBuild`, `flowDebug` (vitrinde) ve `flowLive` (tanımlı, şimdilik gösterilmiyor). Hepsi **16:10**. **Video şart değil:** 2× durağan ekran görüntüsü (~2480×1550) `src/assets/` altına konup `same({ poster: gorsel, focus: '50% 30%' })` ile verilebilir; seçiliyken yavaş yakınlaşır. Dosyaları `public/videos/{tr,en}/{id}.mp4`, `.webm`, kapak `.webp` olarak koyun ve `src/data/media.ts` içinde ilgili satırı `recorded('<id>')` yapın (hero satırındaki `zoom` de kalkar). Wix'te: Wix Video, otomatik oynat + sessiz + döngü.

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

## 10. Ölçümler (v5)

- Lighthouse (mobil): performans 100, erişilebilirlik / en iyi uygulamalar / SEO 100; LCP 0,9 sn, CLS 0.
- Sayfa yüksekliği 1440×900: TR 6.978px, EN 6.994px (sınır 7.000px).
- Yatay taşma yok: 1440, 1180, 768, 390px (iki dil).
- Hareket betikleri sıkıştırılmış toplam ~2,9 KB.
