# Tanıtım videosu (LinkedIn, 1080×1350, 4:5)

`promo.html` sitenin yazı tipi, renkleri, logoları ve gerçek ürün ekran görüntüleriyle (`src/assets/screens/`) kurulmuş bir zaman çizelgesidir; `window.render(t)` her kareyi saniyeye göre çizer. `render.mjs` Brave'i başsız ve sRGB profiliyle açıp 30 fps kare kare işler, `ffmpeg` ile mp4 üretir.

    # playwright-core kurulu bir klasörden (ya da buraya node_modules bağlayarak)
    node render.mjs tr <çıktı.mp4>          # tam video
    node render.mjs tr <önek> 2,8,17        # yalnızca bu saniyelerin kareleri (hızlı kontrol)

- Metinler ve sahne süreleri `promo.html` içindeki `T` ve `SC` nesnelerinde; `?lang=en` İngilizce sürüm.
- Ses yok; müzik sonradan eklenecek.
- Sahneler: başlık · kanallar ve konuşma · Karaca rakamları · dört ürün ekranı (Kurun, Öğretin, Deneyin, Konuşun) · çağrı.
- Mint zeminde logo beyaz kutu içinde gösterilir. Şablonlara özel kısa videolar (ör. e-ticaret soru-cevap onay akışı) ayrı kurgular olarak planlandı; bu video platformu anlatır.

## Şablon videoları
`template.html` şablona özel ~18 sn'lik kurgudur (ad, üç numaralı adım, çağrı): `TEMPLATE=agent|qa node render.mjs tr <çıktı.mp4>`. Metinler ve ekranlar dosyadaki `ALL` nesnesinde; yalnızca videoda kullanılan ekran görüntüleri `shots/{tr,en}/` altında. Yeni şablon eklemek için `ALL`'a bir giriş (üç adım: başlık, alt cümle, görsel, kaydırma) yeter.

## Müzik
`music.py` telifsiz arka plan müziğini kodla üretir (numpy + scipy; `pip install -r requirements-music.txt`): `python music.py muzik.wav 34.5`. Ölçü 2,1 sn; sahne geçişleri ölçü başlarına denk gelir. Videoya gömmek için:
`ffmpeg -i video.mp4 -i muzik.wav -map 0:v -map 1:a -c:v copy -af loudnorm=I=-16:TP=-1.5 -c:a aac -b:a 192k -shortest cikti.mp4`
Şablon videoları (18,6 sn) için kısa sürüm: `ARP=2 DRUM=4 HAT=5 OUTRO=7 python music.py kisa.wav 18.6`.
