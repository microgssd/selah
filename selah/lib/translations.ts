export const TRANSLATIONS = [
  { id: 'kjv', short: 'KJV', name: 'King James Version' },
  { id: 'bsb', short: 'BSB', name: 'Berean Standard Bible' },
  { id: 'web', short: 'WEB', name: 'World English Bible' },
] as const;

export type TranslationId = (typeof TRANSLATIONS)[number]['id'];
export const DEFAULT_TRANSLATION: TranslationId = 'kjv';

export function toTranslation(value: string | string[] | undefined | null): TranslationId {
  const v = (Array.isArray(value) ? value[0] : value)?.toLowerCase();
  return (TRANSLATIONS.find((t) => t.id === v)?.id ?? DEFAULT_TRANSLATION) as TranslationId;
}
