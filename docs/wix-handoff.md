# Wix'e aktarım rehberi

Bu repo, `https://www.orko.cloud/` (Wix) için **referans tasarımdır**. Canlı referans: `https://marsaida.github.io/OrkoLanding/tr/` ve `/en/`. Plandan bilerek ayrılınan yerler `docs/plan-sapmalari.md` içinde.

## 1. Metinler

Sayfadaki tüm metinler iki dosyada, aynı anahtar yapısıyla:

- `src/i18n/tr.json`
- `src/i18n/en.json`

Bölüm başlıkları, düğmeler, sekmeler, form etiketleri, hata/başarı mesajları, SSS, görsel alt metinleri ve meta başlık/açıklama dahil. Wix'e metinleri buradan kopyalayın; bileşen dosyalarında metin yok.

## 2. Bölüm sırası ve zeminler

| # | Bölüm | Zemin | Wix bağlantı (anchor) TR / EN | Masaüstü | Mobil |
|---|---|---|---|---|---|
| — | Gezinme (üstte sabit, 84px; mobilde 64px) | Beyaz `#FFFFFF`, altta 1px çizgi | — | [01](screens/desktop/01-nav-hero.jpg) | [01](screens/mobile/01-nav-hero.jpg) |
| 1 | Hero (≥1100px iki sütun) | Mint `#25C8A4` | — | (aynı görsel) | (aynı görsel) |
| 2 | Kanıt (Karaca logosu + 4 rakam) | Beyaz | — | [02](screens/desktop/02-kanit.jpg) | [02](screens/mobile/02-kanit.jpg) |
| 3 | Karaca'da Orko (solda Aida kartı, sağda 5 satırlık liste) | Mist `#F3F7F5` | `karaca` / `karaca` | [03](screens/desktop/03-karacada.jpg) | [03](screens/mobile/03-karacada.jpg) |
| 4 | Nasıl başlanır (üç seçenek kartı + panel) | Beyaz | `baslangic` / `getting-started` | [04](screens/desktop/04-nasil-baslanir.jpg) | [04](screens/mobile/04-nasil-baslanir.jpg) |
| 5 | Kendiniz deneyin (kısa bant) | Mint-soft `#E8FBF6` | `deneyin` / `try` | [05](screens/desktop/05-kendiniz-deneyin.jpg) | [05](screens/mobile/05-kendiniz-deneyin.jpg) |
| 6 | Kanallar | Ink `#0B2B26` | — | [06](screens/desktop/06-kanallar.jpg) | [06](screens/mobile/06-kanallar.jpg) |
| 7 | Yetenekler (3×2) | Beyaz | `yetenekler` / `capabilities` | [07](screens/desktop/07-yetenekler.jpg) | [07](screens/mobile/07-yetenekler.jpg) |
| 8 | Karaca'nın dışında (Umvion, Alarko Carrier) | Mist | — | [08](screens/desktop/08-karacanin-disinda.jpg) | [08](screens/mobile/08-karacanin-disinda.jpg) |
| 9 | Kurumsal güven | Beyaz | — | [09](screens/desktop/09-kurumsal-guven.jpg) | [09](screens/mobile/09-kurumsal-guven.jpg) |
| 10 | SSS (7 soru) | Mist | `sss` / `faq` | [10](screens/desktop/10-sss.jpg) | [10](screens/mobile/10-sss.jpg) |
| 11 | Demo (form + "Ya da kendiniz deneyin" bloğu) | Mint | `demo` / `demo` | [11](screens/desktop/11-demo.jpg) | [11](screens/mobile/11-demo.jpg) |
| 12 | Alt bilgi | Ink | — | [12](screens/desktop/12-alt-bilgi.jpg) | [12](screens/mobile/12-alt-bilgi.jpg) |

Ekran görüntüleri 1440×900 (masaüstü) ve 390×844 (mobil) ekranda, Türkçe sayfadan alındı. Sayfanın toplam yüksekliği 1440×900'de 7.416px (sınır 8.400px).

**Hero:**
- **≥1100px:** İki sütun, dikeyde ortalı. Solda 6 sütun: üst etiket, H1, giriş, düğmeler. Sağda ürün çerçevesi: sağ sütunun sol kenarından başlar, genişliği `clamp(540px, 53vw, 800px)` (1440px'de ~763px) olduğu için ızgaranın sağına taşar. Sağ kenarı ekran dışında kalabilir; hero `overflow: hidden`.
- **Yükseklik:** `max(600px, min(100svh − 84px, 760px))`. Hero kendi içinde biter, alt bölüme binmez.
- **<1100px:** Metin üstte, altında tam genişlik çerçeve.
- **Not satırı:** Düğmelerin altında 14px, ink %80 (mint üzerinde 4,76:1).
- **Wix'te:** Taşma için çerçeve şeridin dışına uzatılıp şerit kırpılır.

## 3. Renkler

| Token | Değer | Kullanım |
|---|---|---|
| `--mint` | `#25C8A4` | Hero ve demo zemini; koyu zeminde vurgu (kanal ikonları, seçili sekme numarası); koyu zeminde odak halkası |
| `--mint-strong` | `#13B68D` | Metin imleci. Odak halkası için **kullanılmıyor** (kontrast yetersiz) |
| `--mint-soft` | `#E8FBF6` | Seçili alt sekme zemini, etiket hapları, Aida kartının görsel alanı, seçili dil |
| `--ink` | `#0B2B26` | Ana metin, birincil düğme, seçili üst sekme, koyu bölüm zemini, açık zeminde odak halkası, logolar |
| `--ink-hover` | `#143D36` | Birincil düğme üzerine gelince |
| `--ink-2` | `#3D5651` | Açık zeminde ikincil metin |
| `--paper` | `#FFFFFF` | Varsayılan zemin, gezinme, kartlar, form paneli |
| `--mist` | `#F3F7F5` | Dönüşümlü açık bölüm zemini, video çerçevesi içi |
| `--line` | `rgba(11,43,38,.14)` | 1px çizgiler ve kart kenarları |
| `--line-on-ink` | `rgba(255,255,255,.16)` | Koyu zeminde çizgiler |
| `--on-ink-2` | `rgba(255,255,255,.72)` | Koyu zeminde ikincil metin |
| `--error` | `#B42318` | Yalnızca form hata mesajı ve hatalı alan kenarı |
| Form alanı kenarı | `rgba(11,43,38,.55)` | Giriş kutuları, seçim kutusu, mesaj alanı |

Kurallar:
- Mint zeminde metin her zaman ink. Mint üzerinde beyaz metin yok.
- Logo hiçbir zaman mint zemine konmaz: gezinmede `logo.png` beyaz zeminde, alt bilgide `logo-dark.png` ink zeminde.
- Gradyan, cam/bulanıklık yok. Tek gölge ürün penceresi çerçevesinde: `0 30px 80px -30px rgba(11,43,38,.35)`. Kartlarda gölge yok.

## 4. Yazı tipi

Tek aile: **Archivo** (SIL Open Font License). Kaynak: [Google Fonts → Archivo](https://fonts.google.com/specimen/Archivo), indirilen paketteki `static/` klasörü. Wix'e yüklenecek dosyalar:

| Dosya | Kullanım |
|---|---|
| `Archivo_Expanded-ExtraBold.ttf` | **Yalnızca H1** ve büyük rakamlar (web'de genişlik 122, ağırlık 800) |
| `Archivo_SemiExpanded-Bold.ttf` | H2 (web'de genişlik 112, ağırlık 700) |
| `Archivo-SemiBold.ttf` | H3, sekme adları, düğmeler, etiketler, SSS soruları |
| `Archivo-Regular.ttf` | Gövde metni |

| Rol | Boyut (min → max) | Stil |
|---|---|---|
| H1 | ≥1100px: 40 → 60px (`clamp(2.5rem, 3.9vw, 3.75rem)`); 768–1099px: 48 → 68px; mobil: 32 → 40px (`clamp(2rem, 8.4vw, 2.5rem)`) | Expanded ExtraBold, satır yüksekliği 0,98, harf aralığı −%2. Türkçe en çok 3 satır |
| H2 | 28 → 44px (`clamp(1.75rem, 3vw, 2.75rem)`) | SemiExpanded Bold, satır yüksekliği 1,08 |
| H2 küçük (Karaca'nın dışında, Kurumsal güven, SSS) | 24 → 32px | SemiExpanded Bold |
| H3 | 20px | SemiBold, normal genişlik, satır yüksekliği 1,3 |
| Büyük rakam | 36 → 56px (mobilde 28 → 36px) | Expanded ExtraBold, eşit genişlikli rakamlar |
| Giriş paragrafı | 18 → 22px | Regular, satır yüksekliği 1,45, en çok ~62 karakter |
| Gövde | 17px | Regular, satır yüksekliği 1,55 |
| Küçük | 14px | Regular |
| Üst etiket (yalnızca hero) | 15px | SemiBold, cümle düzeni, harf aralığı yok, tek satır |

Başlıklar ve etiketler cümle düzeninde; sayfada büyük harfe çevrilen metin yok.

## 5. Izgara, boşluk, biçim

- 12 sütun, içerik en çok 1240px, sütun arası 24px, kenar boşluğu `clamp(20px, 5vw, 64px)`.
- Bölüm dikey boşluğu ekran yüksekliğine göre: 64–112px (ekran yüksekliğinin %8'i); mobilde 72px. Kanallar ve "Karaca'nın dışında" 56–96px.
- Başlıklar sola hizalı. Karaca'da, Nasıl başlanır ve Kanallar bölümlerinde başlık solda, giriş metni sağda.
- Köşe yarıçapı: düğme, giriş alanı, açılır liste 10px; video çerçevesi, kart, sekme kartı, form paneli 14px; hap etiket ve mobil sekmeler 999px.
- Düğme: sayfa içinde 52px yükseklik, 24px yatay dolgu; gezinme çubuğunda 40px, 18px dolgu, 15px yazı.
- Gezinme: logo 32px; logodan bağlantılara 48px, bağlantılar arası 32px. Sağda dil · Giriş yap · **Ücretsiz deneyin** (ikincil, 40px) · **Demo isteyin** (birincil, 40px), aralarında 28px.
- Gezinmede 1220px altında menü düğmesi; dört öğe Türkçede 1220px'in altında sığmıyor. Mobil menüde iki düğme alt alta tam genişlik, altında "Giriş yap" ve dil.
- **"Ücretsiz deneyin / Ücretsiz hesap açın" yolu:** Beş yerde görünür: gezinme, hero (düğme + not satırı), "Kendiniz deneyin" bölümü, şablon sekmesindeki "Bu şablonu deneyin →" bağlantıları, demo bölümündeki çerçeveli blok. Hepsi `https://ai.orko.cloud`, yeni sekme. Şablon bağlantılarının adresleri `src/data/links.ts` → `templateTryLinks` içinde ayrı ayrı tanımlı.
- Ürün penceresi çerçevesi: beyaz, 1px çizgi, üstte 36px çubukta üç gri nokta, içerik 16:10.
- Odak halkası 3px, 3px boşluklu; açık ve mint zeminde ink, koyu zeminde mint.
- Hareket: içerik görünüme girerken 16px yukarı kayma + opaklık, 500ms, bir kez. "Hareketi azalt" açıkken hiç hareket yok.

## 6. Varlıklar ve kaynakları

| Dosya (repo) | Kullanım | Kaynak |
|---|---|---|
| `src/assets/logos/logo.png` | Gezinme logosu | Mevcut repo |
| `src/assets/logos/logo-dark.png` | Alt bilgi logosu | Orko `public/logos/logo-dark.png` |
| `src/assets/logos/mars-logo.png` | "Powered by" (koyu zeminde beyaza çevrilir; `links.ts` → `showPoweredBy` ile kapatılabilir) | Mevcut repo |
| `public/favicon.ico` | Favicon | Orko `public/favicon.ico` |
| `public/og/tr.png`, `public/og/en.png` | Paylaşım görseli 1200×630 | Bu işte üretildi |
| `src/assets/customers/karaca.svg` | Karaca logosu (kanıt bölümü, ink, 36px; mobilde 28px) | `https://www.karaca.com/homepage/_next/static/media/karaca.18zadd84dr4do.svg` |
| `src/assets/customers/alarko-carrier.svg` | Alarko Carrier logosu (ink, 26px) | `https://www.alarko-carrier.com.tr/assets/img/system/alarko-logo-01.svg` |
| `src/assets/customers/umvion.png` | Umvion işareti ve adı (ink, 32px) | `https://www.umvion.com/assets/img/umvion-logo.png`, üstten 112px kesildi (alt yazısız) |
| `src/assets/stories/aida.webp` | Alışveriş asistanı (Aida kartı; bölümdeki **tek** görsel, kendi boyutundan büyük gösterilmez) | Mevcut repo |
| `src/assets/stories/kiosk.webp` | **Şu an kullanılmıyor** (v3); ileride net ekran görüntüsüyle dönebilir | `https://static.wixstatic.com/media/6c9b1b_ec6af7a301a444d2ba1c7be9c895d733~mv2.webp` (canlı site) |
| `src/assets/stories/connectly-screen.png` | **Şu an kullanılmıyor** (v3) | Repodaki eski `connectly.png`'den kesildi |
| `src/assets/stories/luma-screen.png` | **Şu an kullanılmıyor** (v3) | Repodaki eski `luma.png`'den kesildi |
| `src/assets/templates/*.png` (8 dosya) | Şablon kapakları ("Diğer şablonlar" 64px; öne çıkan üç şablonun geçici çerçeve görseli, en çok 1,5× büyütülür) | Orko `public/images/*-template.png` |
| `src/assets/tour/flow.png` | Hero ve "Kendi akışınızla" geçici görseli | Mevcut repo |

Logolar tek renk: ink (koyu zeminde beyaz). Umvion PNG olduğu için web'de maskeyle renklendiriliyor; Wix'te tek renkli bir sürüm hazırlamak gerekir.

### Ekran kayıtları (bekleniyor)

Yedi ortam kayıt bekliyor: `hero`, `tplSurvey`, `tplQa`, `tplAgent`, `flowBuild`, `flowDebug`, `flowLive`. Şu an hepsi geçici görselle duruyor (kırpılmadan, mist zeminde). Kayıtlar gelince:

1. Dosyaları `public/videos/{tr,en}/{id}.mp4`, `.webm` ve kapak karesi olarak `.webp` adıyla koyun.
2. `src/data/media.ts` içinde ilgili satırı `recorded('<id>')` yapın.

Video sessiz ve döngüde oynar, görünüme girince yüklenir; "hareketi azalt" açıkken yalnızca kapak karesi ve oynat düğmesi görünür. Wix'te: Wix Video, otomatik oynat + sessiz + döngü, kapak aynı `.webp`.

## 7. Wix'te farklı kurulacak yerler

| Bölüm | Bu repoda | Wix'te |
|---|---|---|
| Demo formu | İstemci tarafı doğrulama + başarı mesajı; gerçek gönderim yok (JS yoksa `mailto:` açar). Sol sütunda "Ya da kendiniz deneyin." bloğu: 1,5px ink kenar, saydam, 14px yarıçap, 24px dolgu, ikincil düğme | **Wix Forms**. Alanlar: Adınız soyadınız · İş e-postanız (zorunlu) · Şirketiniz · Konu (3 seçenek) · Mesajınız; düğme "Demo isteyin". Hata/başarı metinleri `demo.form` anahtarlarında. Bildirim: `info@marsteknoloji.com.tr` |
| Nasıl başlanır: üç yol | Numarasız seçenek kartları: 22px ikon (`layout-template`, `workflow`, `handshake`), ad, "kimin için" satırı, sağ üstte etiket hapı (En hızlısı / Tam kontrol / Size özel). Aralarında "ya da" (masaüstü). Seçili kart ink zeminli, altında panele bakan 8px üçgen. Kartın özeti panelin ilk cümlesi (kalın) | **Wix Tabs** (yatay, özel kart tasarımı) ya da üç düğme + çoklu durum kutusu (multi-state box). Mobilde kartlar alt alta, "ya da" ve üçgen yok |
| Hazır şablonla / Kendi akışınızla içindeki listeler | Solda dikey alt sekmeler ve hemen altında seçili sekmenin açıklaması (adımlar ve şablonlarda "Bu şablonu deneyin →"); sağda tek video çerçevesi (üstten hizalı), seçimle değişir. "Hazır şablonla"da "Diğer şablonlar" listesi sol sütunda, alt sekmelerin altında (tek sütun: 64px kapak, ad, açıklama). "Şablon dar gelirse…" satırı en altta tam genişlikte | **Wix Tabs** (dikey) iç içe, ya da her öğe için ayrı satır (metin + video). Mobilde açıklama videonun altında |
| SSS | `<details>` akordeon | **Wix akordeon**, hepsi kapalı başlar |
| Dil seçici | Gezinmede küre ikonlu açılır liste; alt bilgide TR/EN | **Wix Multilingual** dil menüsü (açılır, küre ikonlu) |
| Mobil menü | 1100px altında tam genişlik panel | Wix mobil menüsü: dört bağlantı, "Demo isteyin", "Giriş yap", dil |
| Kök yönlendirme | Tarayıcı diline göre `/tr/` veya `/en/` | Wix Multilingual otomatik dil algılaması |

## 8. Meta

| | TR | EN |
|---|---|---|
| Başlık | `meta.title` | `meta.title` |
| Açıklama | `meta.description` | `meta.description` |
| Paylaşım görseli | `public/og/tr.png` | `public/og/en.png` |

Her dilde `hreflang` (tr, en, x-default) ve `canonical` tanımlı.

## 9. Ölçümler (referans sürüm)

- Lighthouse 12: masaüstü performans 100, mobil 96–97; erişilebilirlik, en iyi uygulamalar ve SEO 100.
- İlk ekran (1440×900, 1512×860, 1180×800, 1366×768): H1, giriş, iki düğme ve ürün çerçevesinin tamamı görünüyor.
- `impeccable detect`: uyarı yok (1440 ve 390px, iki dil).
- Kontrast: tüm metinler ≥ 6:1; odak halkası ve form kenarları ≥ 3:1.
- Yatay taşma yok: 1440, 1180, 768, 390px.
- Gezinme 84px, içindeki düğme 40px; 1180px'de öğeler arası en az 28px.
