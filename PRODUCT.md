# Orko — Ürün bağlamı

Bu dosya Orko tanıtım sayfası için ürün gerçeklerini ve iddia sınırlarını toplar. Görsel kararlar burada değil; tasarım kuralları kodda (`src/styles/tokens.css`) ve `docs/wix-handoff.md` içinde.

## Ürün

Orko, kurumların sohbet, ses ve telefon üzerinde çalışan AI ajanlarını tasarlayıp test ettiği ve tek yerden yönettiği bir platformdur. Mars Teknoloji tarafından geliştirilir.

- **Uygulama:** `https://ai.orko.cloud` (SaaS) veya müşteriye özel izole kurulum.
- **Canlı tanıtım sitesi:** `https://www.orko.cloud/` (Wix). Bu repo Wix için referans tasarımdır; Wix'e aktarım elle yapılır.
- **İletişim:** `info@marsteknoloji.com.tr` · İstanbul Üniversitesi-Cerrahpaşa Avcılar Yerleşkesi, Teknokent Binası, Avcılar / İstanbul

## Sayfanın amacı

- **Kime:** Kurumsal karar vericiler (dijital, müşteri deneyimi, BT yöneticileri).
- **İstenen tepki:** "Bu ciddi bir araç, demo ayarlayalım."
- **Birincil eylem:** Demo talebi. **İkincil:** Ücretsiz deneme (`https://ai.orko.cloud`).
- **Ana mesaj:** Orko sahada kanıtlanmış bir platformdur. Ölçülmemiş iddialar ("yüksek performans" vb.) yerine gerçek müşteri kullanımı anlatılır.
- **Diller:** Türkçe ve İngilizce. Yeni dil eklemek tek bir metin dosyası çevirmekle yapılabilmeli.

## Müşteri kanıtları (onaylı, v2 ile güncel)

Ana kanıt tek ve derin bir hikâyedir: Karaca her gün Orko ile çalışıyor. Logo duvarı ve müşteri alıntısı yok. Anlatıda Mars'tan söz edilmez.

| Kullanım | Söylenebilecek |
|---|---|
| Karaca — alışveriş asistanı (Aida) | **Yalnızca mobil uygulamada** (web'de yok). Ürün bulma, hediye önerisi, kampanya desteği. Satış dönüşümünde %7 artış, müşteri hizmetleri yükünde %40 azalma. İki Black Friday'i sorunsuz geçirdi (yıl yazılmaz). |
| Karaca — mağazada sesli asistan (Kiosk Live Aida) | Mağazadaki kioskta sesli asistan (tek kullanım). Çok dilli, ürün karşılaştırma, stok ve ürün bilgisi. |
| Karaca — mağaza ekibinin yardımcısı (Connectly Aida) | 600+ mağaza çalışanı. Stok, benzer ürün, teknik bilgi. |
| Karaca — yorum analizi ve özeti | Pazar yerlerindeki Karaca ürün yorumları; "on binlerce yorum" (kesin rakam yok). |
| Karaca — çalışan memnuniyeti anketi | İnsan kaynakları için; Sesli Anket şablonundan geliştirildi; çalışanları telefonla arar. Yayına alınmak üzere; süre/geçmiş iddiası yok. |
| Karaca — satış analizi (Luma) | Satış verisinden eğilim analizi ve raporlama. |
| Karaca — hacim | Günde yaklaşık 30.000 yapay zekâ çağrısı. |
| Umvion | Destek hattını arayanları sesli ajan karşılar; destek kaydı için bilgileri toplar, e-posta ya da Teams üzerinden ekibe iletir. |
| Alarko Carrier | Web ve mobilde dijital danışmanını Orko ile **kuruyor** (henüz canlı değil; "kullanıyor" denmez). |

Yeni vaat (onaylı): ihtiyaca özel şablon, entegrasyon ve eklenti geliştirme. Süre, fiyat ya da "her şeyi yaparız" sözü verilmez.

## Ürün yetenekleri (koddan doğrulandı)

- **Kanallar:** REST ve WebSocket API, gömülebilir sohbet widget'ı, tarayıcıda gerçek zamanlı ses (WebRTC), telefon (SIP), toplu iş (CSV), pazar yeri ve e-posta tetikleyicileri. Aynı akış hepsinde çalışır.
- **Kurma:** Sürükle-bırak görsel akış editörü; akışı metinden planlayıp uygulayan Copilot; Prompt Coach; 8 hazır şablon (Agent, Voice Agent, Voice Survey, E-commerce Q&A, Comment Analysis, Comment Summary, Product Search, Image to image).
- **Test:** Adım adım hata ayıklayıcı (breakpoint, adım/devam, düğüm bazında girdi-çıktı, yönlendirme kararları, araç çağrısı izleri); canlı sürüme dokunmadan taslak üzerinde çalışır. Playground (akışlı sohbet, dosya ekleri, canlı mikrofon).
- **İnsan onayı:** Akış bir kişinin onayına kadar durur; onaylayan değerleri düzenleyebilir; yalnızca onaylanan değerler gönderilir. Onay kutusu (Approvals) arayüzü.
- **Güvenlik:** MCP/OpenAPI araç sözleşmeleri sabitlenir, sözleşmesi değişen araç otomatik devre dışı kalır; ek model çağrısı gerektirmeyen prompt-injection kontrolleri; müşteri Python kodu ağ erişimi olmayan izole süreçte çalışır; sırlar, konuşma kayıtları ve oturum durumu AES-256-GCM ile şifrelenir.
- **Bilgi bankası (Knowledge Base):** PDF, metin, Excel, web adresi; vektör + tam metin hibrit arama; tablo verisi üzerinde sorgu; metin, fotoğraf ve "buna benzer" ile ürün arama.
- **Entegrasyonlar:** Trendyol, Hepsiburada, Gmail + Google Takvim, Microsoft 365 Outlook + Takvim, Microsoft Teams, IMAP/SMTP e-posta, genel Webhook, MCP sunucuları, OpenAPI şemaları.
- **Modeller:** Google Gemini ve Vertex AI, OpenAI, Anthropic, Microsoft Foundry (Azure), OpenRouter. Proje bazında kendi API anahtarı. Gerçek zamanlı ses: Gemini Live, OpenAI Realtime.
- **Yönetim:** Çağrı bazında maliyet ve kredi takibi, proje bazında harcama; kuruluş ve proje rolleri (6 hazır rol + özel roller); denetim kaydı; proje bazında konuşma saklama süresi; Langfuse ile izleme; KVKK metinleri; Google ve Microsoft hesabıyla giriş; tam Türkçe ve İngilizce arayüz.

## Yazılmayacak iddialar

WhatsApp, Slack veya Telegram entegrasyonu; paralel dallar; alt akışlar; çoklu ajan orkestrasyonu; zamanlanmış (cron) akış; SAML, SCIM, 2FA; SOC 2, ISO sertifikası; müşterinin kendi veri merkezine kurulum; "yüksek performans", "en hızlı", benchmark rakamı; OpenTelemetry; PII maskeleme; sürüm geçmişi ve geri alma; canlı temsilciye devir (Orko özelliği olarak). Yukarıdaki tablolarda olmayan hiçbir rakam, müşteri adı veya alıntı kullanılmaz.

## Terimler

Türkçe sayfada ürün adları Türkçe: Bilgi bankası, Onay kutusu, Deneme alanı (Playground), Sesli anket; "Copilot" ve "Playground" özel ad olarak kalabilir. Türkçe sayfada "yapay zekâ" yazılır; "AI" yalnızca marka adında (© ORKO AI Platform). "Mesajlaşma" kullanılmaz (sunulmayan WhatsApp/SMS kanallarını çağrıştırır). İngilizce sayfada: Flow, Playground, Approvals, Copilot, Knowledge Base.
