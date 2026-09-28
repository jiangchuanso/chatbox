import ar from './locales/ar/translation.json'
import de from './locales/de/translation.json'
import en from './locales/en/translation.json'
import es from './locales/es/translation.json'
import fr from './locales/fr/translation.json'
import itIT from './locales/it-IT/translation.json'
import ja from './locales/ja/translation.json'
import ko from './locales/ko/translation.json'
import nbNO from './locales/nb-NO/translation.json'
import ptPT from './locales/pt-PT/translation.json'
import ru from './locales/ru/translation.json'
import sv from './locales/sv/translation.json'
import tr from './locales/tr/translation.json'
import zhHans from './locales/zh-Hans/translation.json'
import zhHant from './locales/zh-Hant/translation.json'
import { forkTranslations } from './fork-translations'

const enTranslation = { ...en, ...forkTranslations.en }

export type TranslationKey = keyof typeof enTranslation
export { type I18nLanguage, languageNameMap, languages, supportedLanguages } from './languages'

export const translationResources = {
  en: { translation: enTranslation },
  'zh-Hans': { translation: { ...zhHans, ...forkTranslations['zh-Hans'] } },
  'zh-Hant': { translation: { ...zhHant, ...forkTranslations['zh-Hant'] } },
  ja: { translation: { ...ja, ...forkTranslations.ja } },
  ko: { translation: { ...ko, ...forkTranslations.ko } },
  ru: { translation: { ...ru, ...forkTranslations.ru } },
  de: { translation: { ...de, ...forkTranslations.de } },
  fr: { translation: { ...fr, ...forkTranslations.fr } },
  'pt-PT': { translation: { ...ptPT, ...forkTranslations['pt-PT'] } },
  es: { translation: { ...es, ...forkTranslations.es } },
  ar: { translation: { ...ar, ...forkTranslations.ar } },
  'it-IT': { translation: { ...itIT, ...forkTranslations['it-IT'] } },
  sv: { translation: { ...sv, ...forkTranslations.sv } },
  'nb-NO': { translation: { ...nbNO, ...forkTranslations['nb-NO'] } },
  tr: { translation: { ...tr, ...forkTranslations.tr } },
} as const
