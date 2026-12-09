import en from './en';
import bn from './bn';

export type Locale = 'en' | 'bn';
type Widen<T> = T extends string ? string : T extends readonly (infer Item)[] ? readonly Widen<Item>[] : T extends object ? { [Key in keyof T]: Widen<T[Key]> } : T;
export type Content = Widen<typeof en>;
export const locales: Record<Locale, Content> = { en, bn };
export const getContent = (locale: Locale): Content => locales[locale];
