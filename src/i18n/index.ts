/*
 * Sayfadaki tüm metinler bu klasördeki JSON dosyalarından gelir.
 * tr.json şemanın kaynağıdır; diğer diller birebir aynı anahtarları taşımak zorundadır,
 * eksik ya da fazla anahtar `pnpm build` sırasında tip hatası verir.
 *
 * Yeni dil eklemek:
 *   1. tr.json'u kopyalayıp çevirin (ör. de.json).
 *   2. Aşağıya `import de from './de.json';` ekleyip `dictionaries` içine `de` yazın.
 * Yönlendirme, hreflang ve dil değiştirici yeni dili kendiliğinden kullanır.
 */
import tr from './tr.json';
import en from './en.json';

const dictionaries = { tr, en };

export type Dictionary = typeof tr;
export type Locale = keyof typeof dictionaries;

export const defaultLocale: Locale = 'tr';
export const locales = Object.keys(dictionaries) as Locale[];

export function t(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && value in dictionaries;
}

/* ---- Derleme zamanı denetimi: her dil tr.json ile aynı anahtar yapısına sahip olmalı ---- */

type SameShape<A, B> = [A] extends [string]
  ? [B] extends [string]
    ? true
    : false
  : [A] extends [readonly (infer AI)[]]
    ? [B] extends [readonly (infer BI)[]]
      ? SameShape<AI, BI>
      : false
    : [A] extends [object]
      ? [B] extends [object]
        ? [Exclude<keyof A, keyof B> | Exclude<keyof B, keyof A>] extends [never]
          ? false extends { [K in keyof A & keyof B]: SameShape<A[K], B[K]> }[keyof A & keyof B]
            ? false
            : true
          : false
        : false
      : false;

type MismatchedLocales = {
  [L in Locale]: SameShape<(typeof dictionaries)[L], Dictionary> extends true ? never : L;
}[Locale];

const _localesMatchSchema: [MismatchedLocales] extends [never]
  ? true
  : `Bu dil dosyalarının anahtarları tr.json ile uyuşmuyor: ${MismatchedLocales}` = true;
void _localesMatchSchema;
