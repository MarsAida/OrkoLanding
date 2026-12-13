export const links = {
  app: 'https://ai.orko.cloud',
  email: 'info@marsteknoloji.com.tr',
  terms: 'https://www.orko.cloud/termsofuse',
  privacy: 'https://www.orko.cloud/membership-privacy-notice',
} as const;

/**
 * "Bu şablonu deneyin" bağlantıları. Şablona doğrudan giden adres henüz yok; şimdilik hepsi
 * uygulamanın açılış adresine gider. Adresler gelince tek tek değiştirin.
 */
export const templateTryLinks = {
  tplSurvey: 'https://ai.orko.cloud',
  tplQa: 'https://ai.orko.cloud',
  tplAgent: 'https://ai.orko.cloud',
} as const;

/** Alt bilgideki "Powered by" + Mars logosu. Kaldırmak için false yapın. */
export const showPoweredBy = true;
