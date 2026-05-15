import { createContext, useContext } from 'react';

export const FormateLocaleContext = createContext<Record<string, string> | undefined>(undefined);

export function useLocalizedString(key: string | undefined): string | undefined {
  const locales = useContext(FormateLocaleContext);
  if (!key) return key;
  return locales?.[key] ?? key;
}

export function interpolate(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? `{${key}}`));
}
