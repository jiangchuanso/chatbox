/**
 * Fork-only translation overlay.
 *
 * Kept in a dedicated file so the upstream locale JSONs stay byte-identical to
 * upstream and never conflict during an upstream sync. Languages without a
 * dedicated translation fall back to the English text.
 */
const en = {
  'Disable Chatbox Cloud': 'Disable Chatbox Cloud',
  'Disable Chatbox Cloud Description':
    'Disable all requests to Chatbox cloud (api.chatboxai.app). Enable this when running fully offline or on an intranet that only uses self-hosted or local models.',
} as const

const zhHans = {
  'Disable Chatbox Cloud': '禁用 Chatbox 云服务',
  'Disable Chatbox Cloud Description':
    '关闭所有对 Chatbox 云（api.chatboxai.app）的访问。仅在完全离线、或仅使用自托管/本地模型的内网环境中开启。',
} as const

const zhHant = {
  'Disable Chatbox Cloud': '停用 Chatbox 雲端服務',
  'Disable Chatbox Cloud Description':
    '關閉所有對 Chatbox 雲端（api.chatboxai.app）的存取。僅在完全離線、或僅使用自託管/本地模型的內網環境中開啟。',
} as const

export const forkTranslations = {
  en,
  'zh-Hans': zhHans,
  'zh-Hant': zhHant,
  ja: en,
  ko: en,
  ru: en,
  de: en,
  fr: en,
  'pt-PT': en,
  es: en,
  ar: en,
  'it-IT': en,
  sv: en,
  'nb-NO': en,
  tr: en,
} as const
