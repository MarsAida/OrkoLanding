# Ekran görüntüsü ve video aracı

Gerçek Orko arayüzünden, kullanıcının açık oturumu üzerinden görüntü/video alır. Şifre gerekmez.

## Kurulum
1. Brave'i ayrı profille ve uzaktan denetim kapısıyla aç (kullanıcı giriş yapar):
   `"/Applications/Brave Browser.app/Contents/MacOS/Brave Browser" --remote-debugging-port=9222 --user-data-dir=<geçici klasör> <adres>`
2. Depo dışında bir çalışma klasöründe `npm i playwright-core`, bu klasördeki dosyaları oraya kopyala.
3. Adres: `ORKO_BASE=https://preprod-orko.krc.com.tr node <betik>.mjs` (çekimler preprod ortamından yapılır; varsayılan `https://karaca.orko.cloud`). Preprod'da proje adını uygulamanın kendi seçeneğiyle değiştirmek, demo proje açmak ve akışı "Düzeni toparla" ile düzenlemek serbest.

## Yardımcılar (`lib.mjs`)
- `open()` → `{ b, page }`; 1200×750 görünüm. `go(page, yol)`.
- `snap(page, dosya)` → 2400×1500 PNG (16:10, 2×). Playwright'ın `page.screenshot`'ı CDP bağlantısında 1× verir; hep `snap` kullan.
- `mask(page, [[eski, yeni]])` → ekrandaki metni yalnızca görüntüde değiştirir. Çekimden hemen önce çağır (React yeniden çizince geri döner).
- `nodes(page)`, `setView(page, ölçek, akışX, akışY, fx, fy)` → akış tuvalini yalnızca görsel olarak konumlar (kaydedilmez).
- `record(page, çıktıTabanı, async () => {...})` → `.mp4`, `.webm`, `.webp` (kapak). **Henüz denenmedi.**
- Örnekler: `example-shots.mjs` (altı ekran, TR+EN, dil değiştirme), `example-masked.mjs` (içerik maskeleme), `example-debug.mjs` (hata ayıklamayı çalıştırma).

## Kurallar (pazarlık yok)
- Hiçbir şeyi KAYDETME, YAYINLAMA, SİLME. "Kaydet", "Yayımla", "Oluştur", çöp kutusu düğmelerine basma. Tuvalde düğüm sürükleme.
- Girme: konuşma geçmişi, aramalar, pano/analitik, kullanıcılar, ayarlardaki anahtarlar.
- Görüntüde olmayacak: MCP/servis adresleri, API anahtarı, talimat (prompt) metni, harcama/istek rakamları, e-posta, "Test"/"Prod" ekleri, müşterinin iç metinleri (ör. anket soruları → genel örnekle maskele).
- "Karaca" kuruluş adı ve "Kiosk Aida" proje adı görünebilir.
- Akışı çalıştırmak gerçek araç çağrısı yapar ve kredi harcar; yalnızca Test projelerinde, zararsız bir soruyla.
- İş bitince arayüz dilini Türkçeye geri al.
- Siteye koymadan önce her kareyi/videoyu kullanıcıya göster.

## Siteye yerleştirme
- Görseller: `src/assets/screens/{tr,en}/<id>.png`, `src/data/media.ts` içinde `shots(tr, en)`.
- Videolar: `public/videos/{tr,en}/<id>.{mp4,webm,webp}`, `media.ts` içinde `recorded('<id>')` (dosya başındaki açıklamaya bak).
- Vitrin öğeleri `src/i18n/*.json` → `showcase.items` anahtarlarından gelir; anahtar bir `MediaId` olmalı.
- Dosya eklendikten sonra dev sunucusu "ImageNotFound" verirse `media.ts`'e dokun (`touch`).

## Durum
- `shots-preprod.mjs` sitedeki sekiz ekranın tamamını TR ve EN üretir (hero, flowBuild, flowDebug, tplSurvey, tplQa, tplAgent, tplAnalysis, tplGallery). Yeniden çekmek için bunu çalıştır.
- Akışlarda "Düzeni toparla" KULLANMA: düğümleri (ör. satış sonrası dalını) merkeze taşıyıp düzeni bozuyor. Kayıtlı düzenle çek; kadrajı `setView` ile ayarla.
- Hata ayıklamayı çalıştırınca "Debug anyway / yine de" onayı çıkabilir; betik bunu geçiyor.
- "Kiosk Aida Lokal" ve "Aida Preprod" preprod'da çalışmıyor (MCP adresi/inceleme); çalışan proje "Aida".
- Video: `record()` çalışıyor (`example-debug-video.mjs`), ama kullanıcı şimdilik durağan görselde karar kıldı.

## Akış görüntüleri
- TR arayüzde başlangıç düğümü ("BAŞLANGIÇ" rozeti yüzünden) daha geniş olduğu için altındaki düğüme inen çizgi eğri çıkıyor. `shots-flow-straight.mjs` içindeki `straighten()` bunu yalnızca görüntüde düzeltir; akış görüntülerini (flowBuild, flowDebug) bu betikle çek.

## Kapanan işler
- Karaca paneli: masaüstünde telefon ekranları ve kod kartları Aida görseliyle aynı ağırlıkta (`Karaca.astro`, `docs/plan-sapmalari.md` S5).
- Vitrin altı öğeyle 1440, 1180, 768 ve 390px'de denetlendi; taşma yok (S6).
- Görüntülerde model adı görünmez: "Gemini Balanced" → "Balanced" gibi maskelenir (kullanıcı kararı: hangi modelin kullanıldığı gösterilmeyecek). Yeni çekimlerde maske listesine ekle.
- Geliştirme sunucusu aynı adlı görseli bellekten eski haliyle vermeye devam edebiliyor. Bir görseli değiştirdiysen ve sitede eskisi görünüyorsa dosya adına sonek ekle (ör. `hero-b.png`) ve `media.ts`'teki import'u güncelle ya da sunucuyu yeniden başlat.
- Vitrin 11 öğe (sekiz şablon + galeri + iki akış ekranı). Kullanıcı kararı: daha fazla ekran eklenmeyecek. E-ticaret soru-cevap sekmesi onay ekranını gösterir (`shot-qa-approval.mjs`; satırlar ve çekmece içeriği sentetik, gerçek müşteri soruları görünmez). Preprod'da "Yorum Özeti" adlı demo proje bu çekimler için açıldı.
- Vitrinin ikinci grubu "Platform": Akış editörü, Adım adım deneme, Deneme alanı. RAG ve yapılandırma ekranları bilerek eklenmedi (preprod'daki içerik deneme kayıtları ve iç değerler; ayrıca vitrin kalabalıklaşmasın). Sohbet penceresi ayar ekranı da eklenmedi (önizlemesi boş iskelet).
- Vitrin sırası: önce "Platform" (Akış editörü, Kaynaklar, Adım adım deneme, Deneme alanı, Bilgi bankası), sonra "Hazır şablonlar". Bilgi bankası tablosu ve Kaynaklar'daki MCP adları/adresleri yalnızca görüntüde demo değerlerle değiştirilir (`shot-resources-rag.mjs`); preprod'daki kayıtlar silinmez.
- `snap()` artık önce sekmeyi öne getirir: Brave penceresi arka plandayken `Page.captureScreenshot` süresiz bekliyor (bir çekim 38 dk asılı kaldı). Uzun betik yerine kısa adımlar çalıştır.
- Paylaşım (OG) görselleri `public/og/{tr,en}.png` (1200×630). Yeniden üretmek için: `public/` altına geçici bir HTML koy (yazı tipi ve logo `/OrkoLanding/@fs<repo>/...` yoluyla dev sunucusundan), `impeccable shot <url> --viewport 1200x630` ile çek, geçici dosyayı sil. Brave üzerinden ÇEKME: Brave ekran profiline göre renk yönetimi yapıyor, mint `#25C8A4` yerine `#60C5A6` çıkıyor. (Aynı sebeple Brave ile alınan ürün ekran görüntülerinde de yeşiller bir ton soluk; `--force-color-profile=srgb` ile başlatmak düzeltir.)
