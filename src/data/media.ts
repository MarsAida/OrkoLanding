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

import heroTr from '../assets/screens/tr/hero-c.png';
import heroEn from '../assets/screens/en/hero-c.png';
import tplGalleryTr from '../assets/screens/tr/tplGallery-b.png';
import tplGalleryEn from '../assets/screens/en/tplGallery-b.png';
import tplSurveyTr from '../assets/screens/tr/tplSurvey.png';
import tplSurveyEn from '../assets/screens/en/tplSurvey.png';
import tplQaTr from '../assets/screens/tr/tplQa-b.png';
import tplQaEn from '../assets/screens/en/tplQa-b.png';
import tplAgentTr from '../assets/screens/tr/tplAgent.png';
import tplAgentEn from '../assets/screens/en/tplAgent.png';
import tplAnalysisTr from '../assets/screens/tr/tplAnalysis-b.png';
import tplAnalysisEn from '../assets/screens/en/tplAnalysis-b.png';
import tplSearchTr from '../assets/screens/tr/tplSearch.png';
import tplSearchEn from '../assets/screens/en/tplSearch.png';
import tplVoiceTr from '../assets/screens/tr/tplVoice.png';
import tplVoiceEn from '../assets/screens/en/tplVoice.png';
import tplSummaryTr from '../assets/screens/tr/tplSummary.png';
import tplSummaryEn from '../assets/screens/en/tplSummary.png';
import tplImageTr from '../assets/screens/tr/tplImage.png';
import tplImageEn from '../assets/screens/en/tplImage.png';
import flowPlayTr from '../assets/screens/tr/flowPlay-b.png';
import flowPlayEn from '../assets/screens/en/flowPlay-b.png';
import flowResourcesTr from '../assets/screens/tr/flowResources.png';
import flowResourcesEn from '../assets/screens/en/flowResources.png';
import flowRagTr from '../assets/screens/tr/flowRag.png';
import flowRagEn from '../assets/screens/en/flowRag.png';
import flowBuildTr from '../assets/screens/tr/flowBuild-c.png';
import flowBuildEn from '../assets/screens/en/flowBuild-c.png';
import flowDebugTr from '../assets/screens/tr/flowDebug-b.png';
import flowDebugEn from '../assets/screens/en/flowDebug-b.png';

export type MediaId = 'hero' | 'tplGallery' | 'tplSurvey' | 'tplQa' | 'tplAgent' | 'tplAnalysis' | 'tplSearch' | 'tplVoice' | 'tplSummary' | 'tplImage' | 'flowBuild' | 'flowPlay' | 'flowResources' | 'flowRag' | 'flowDebug';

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

/** Dile göre ayrı ekran görüntüsü (2400×1500, 16:10; gerçek üründen, 2× çözünürlük). */
function shots(tr: ImageMetadata, en: ImageMetadata): Record<Locale, MediaSource> {
  return { tr: { poster: tr }, en: { poster: en } } as Record<Locale, MediaSource>;
}
void same;

const sources: Record<MediaId, Record<Locale, MediaSource>> = {
  // Hero: yalnızca tuval (1600×1000); çerçevenin görünen sol ~%88'ine göre kadrajlandı.
  hero: shots(heroTr, heroEn),
  tplGallery: shots(tplGalleryTr, tplGalleryEn),
  tplSurvey: shots(tplSurveyTr, tplSurveyEn),
  tplQa: shots(tplQaTr, tplQaEn),
  tplAgent: shots(tplAgentTr, tplAgentEn),
  tplAnalysis: shots(tplAnalysisTr, tplAnalysisEn),
  tplSearch: shots(tplSearchTr, tplSearchEn),
  tplVoice: shots(tplVoiceTr, tplVoiceEn),
  tplSummary: shots(tplSummaryTr, tplSummaryEn),
  tplImage: shots(tplImageTr, tplImageEn),
  flowPlay: shots(flowPlayTr, flowPlayEn),
  flowResources: shots(flowResourcesTr, flowResourcesEn),
  flowRag: shots(flowRagTr, flowRagEn),
  flowBuild: shots(flowBuildTr, flowBuildEn),
  flowDebug: shots(flowDebugTr, flowDebugEn),
};

export function getMedia(id: MediaId, locale: Locale): Media {
  return { id, ...sources[id][locale], alt: t(locale).media[id] };
}
