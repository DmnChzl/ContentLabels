import fs from 'fs';
import path from 'path';

export const loadTranslations = (i18nDir: string | null, locale: string): Record<string, string> | null => {
  if (!i18nDir) return null;

  const filePath = path.resolve(process.cwd(), i18nDir, `${locale}.json`);

  if (!fs.existsSync(filePath)) {
    console.warn(`[content-labels] File not found: ${filePath}`);
    return null;
  }

  try {
    const raw = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as Record<string, string>;
  } catch {
    console.error(`[content-labels] Unable to parse: ${filePath}`);
    return null;
  }
};
