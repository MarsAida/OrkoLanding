/*
 * Hero ve "Nasıl başlanır" bölümündeki ortamlar.
 *
 * Şimdilik her ortam gerçek ürün görsellerinden geçici bir kapak görseli kullanıyor.
 * Ekran kayıtları geldiğinde dosyaları şu yola koyun:
 *
 *   public/videos/{tr,en}/{hero,tplSurvey,tplQa,tplAgent,flowBuild,flowDebug,flowLive}.{mp4,webm,webp}
 *
 * ve ilgili satırı `recorded('<id>')` ile değiştirin, ör. `hero: recorded('hero'),`.
 * `.webp` dosyası videonun kapak karesidir. Başka kod değişikliği gerekmez.
 *
 * Video şart değil: yalnızca 2× çözünürlüklü durağan bir ekran görüntüsü de olur (16:10, ~2480×1550).
 * `src/assets/` altına koyup içe aktarın ve `same({ poster: gorsel, focus: '50% 30%' })` yazın.
 * Alt metinler src/i18n/*.json içindeki `media` anahtarlarından gelir.
 */
import type { ImageMetadata } from 'astro';
import { locales, t, type Locale } from '../i18n';

import flow from '../assets/tour/flow.png';
import voiceSurvey from '../assets/templates/voice-survey-template.png';
import ecommerceQa from '../assets/templates/ecommerce-qa-template.png';
import agent from '../assets/templates/agent-template.png';

export type MediaId = 'hero' | 'tplSurvey' | 'tplQa' | 'tplAgent' | 'flowBuild' | 'flowDebug' | 'flowLive';

export interface MediaSource {
  /** Kapak görseli: src/assets altından içe aktarılan görsel ya da public/ altındaki yol. */
  poster: ImageMetadata | string;
  /** İsteğe bağlı video; yollar public/ köküne göredir. */
  video?: { mp4: string; webm?: string };
  /**
   * Varsayılan `cover` (16:10 çerçeveyi doldurur, sol üstten hizalı). `contain`: görsel kırpılmadan,
   * `--mist` zeminde ortalanır, kendi piksel boyutunda (büyütülmez).
   */
  fit?: 'cover' | 'contain';
  /**
   * Yalnızca geçici kapak görselleri için: `cover` görseli çerçeve genişliğinin bu katı kadar
   * büyütüp sol üstten kırpar (ör. düğümler yarım kesilmesin diye). Kayıtlar 16:10 geldiğinde kaldırın.
   */
  zoom?: number;
  /**
   * Durağan görselde (video yokken) seçiliyken oynayan yavaş yakınlaşmanın (7 sn'de 1,00 → 1,04)
   * merkezi, CSS `transform-origin` biçiminde: ör. `'30% 20%'`. Varsayılan orta.
   */
  focus?: string;
}

export interface Media extends MediaSource {
  id: MediaId;
  alt: string;
}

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
  // 1384px genişliğin ilk 1120px'i: 16:10 çerçevede Router düğümünün altında biter.
  hero: same({ poster: flow, zoom: 1384 / 1120 }),
  tplSurvey: same({ poster: voiceSurvey, fit: 'contain' }),
  tplQa: same({ poster: ecommerceQa, fit: 'contain' }),
  tplAgent: same({ poster: agent, fit: 'contain' }),
  flowBuild: same({ poster: flow, fit: 'contain' }),
  flowDebug: same({ poster: flow, fit: 'contain' }),
  flowLive: same({ poster: flow, fit: 'contain' }),
};

export function getMedia(id: MediaId, locale: Locale): Media {
  return { id, ...sources[id][locale], alt: t(locale).media[id] };
}
