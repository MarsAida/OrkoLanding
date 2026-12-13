/*
 * Hero ve ürün turu ortamları.
 *
 * Şimdilik her ortam gerçek ürün görüntülerinden geçici bir kapak görseli kullanıyor.
 * Ekran kayıtları geldiğinde dosyaları şu yola koyun:
 *
 *   public/videos/{tr,en}/{hero,tour1,tour2,tour3,tour4,tour5}.{mp4,webm,webp}
 *
 * ve ilgili satırı `recorded('<id>')` ile değiştirin, ör. `hero: recorded('hero'),`.
 * `.webp` dosyası videonun kapak karesidir. Başka kod değişikliği gerekmez.
 * Alt metinler src/i18n/*.json içindeki `media` anahtarlarından gelir.
 */
import type { ImageMetadata } from 'astro';
import { locales, t, type Locale } from '../i18n';

import flow from '../assets/tour/flow.png';
import template from '../assets/tour/template.png';

export type MediaId = 'hero' | 'tour1' | 'tour2' | 'tour3' | 'tour4' | 'tour5';

export interface MediaSource {
  /**
   * Kapak görseli: src/assets altından içe aktarılan görsel ya da public/ altındaki yol.
   * Yoksa çerçeve "ekran kaydı bekleniyor" yer tutucusunu gösterir.
   */
  poster?: ImageMetadata | string;
  /** İsteğe bağlı video; yollar public/ köküne göredir. */
  video?: { mp4: string; webm?: string };
  /**
   * Varsayılan `cover` (16:10 çerçeveyi doldurur, üstten hizalı). Oranı çok farklı geçici
   * görsellerde kırpılmayı önlemek için `contain` verilebilir.
   */
  fit?: 'cover' | 'contain';
}

export interface Media extends MediaSource {
  id: MediaId;
  alt: string;
}

/** Uygun geçici görseli olmayan ortamlar için yer tutucu. */
const pending: MediaSource = {};

/** Tüm dillerde aynı kaynağı kullanır. */
function same(source: MediaSource): Record<Locale, MediaSource> {
  return Object.fromEntries(locales.map((l) => [l, source])) as Record<Locale, MediaSource>;
}

/** public/videos/{dil}/{id}.* altındaki kayıtları kullanır. */
function recorded(id: MediaId): Record<Locale, MediaSource> {
  return Object.fromEntries(
    locales.map((l) => [
      l,
      {
        poster: `videos/${l}/${id}.webp`,
        video: { mp4: `videos/${l}/${id}.mp4`, webm: `videos/${l}/${id}.webm` },
      },
    ]),
  ) as Record<Locale, MediaSource>;
}
void recorded;

const sources: Record<MediaId, Record<Locale, MediaSource>> = {
  hero: same({ poster: flow }),
  tour1: same({ poster: template, fit: 'contain' }),
  tour2: same({ poster: flow }),
  tour3: same({ poster: flow }),
  tour4: same(pending),
  tour5: same(pending),
};

export function getMedia(id: MediaId, locale: Locale): Media {
  return { id, ...sources[id][locale], alt: t(locale).media[id] };
}
