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

## Müşteri kanıtları (onaylı)

| Müşteri | Söylenebilecek |
|---|---|
| Karaca | Orko'nun neredeyse tüm özellikleri Karaca'da üretimde. Aida asistanı iki Black Friday'i Orko üzerinde sorunsuz geçirdi (yıl yazılmaz). Günde yaklaşık 30.000 LLM çağrısı. |
| Karaca AIDA | Web ve mobilde doğal dille ürün bulma, kişiselleştirilmiş hediye önerisi, kampanya desteği. Satış dönüşüm oranında **%7** artış, müşteri hizmetleri yükünde **%40** azalma, 7/24 destek. |
| Connectly AIDA | Mağaza satış danışmanları için stok sorgulama, benzer ürün bulma, teknik bilgi. **600+** mağaza personeli. |
| Kiosk Live AIDA | Karaca mağazalarında müşteriyle birebir canlı sesli görüşme; çok dilli destek, hızlı ürün karşılaştırma, mağaza stok ve ürün bilgisi. |
| Luma | Orko üzerinde geliştirilen analitik asistan; satış verisinden trend analizi ve raporlama. |
| Umvion — UMİ | Helpdesk hattına gelen telefonları karşılayan sesli asistan. Arayanı dinler, sık sorunları adım adım çözdürür, çözemediği çağrıyı özetiyle ekibe aktarır, arayanın diline geçer. Orko'nun sesli ajan altyapısıyla telefonda çalışır. |
| Alarko Carrier | Yalnızca logo ve "Orko'yu seçti". "Kullanıyor" veya "canlıda" denmez. |

Eski sayfadaki "%24 dönüşüm artışı" yanlıştır; doğrusu %7.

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

Ürün arayüzündeki adlar kullanılır: Flow, Playground, Approvals, Copilot, Knowledge Base.
