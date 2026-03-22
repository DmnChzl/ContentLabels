import fs from 'fs';
import path from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadTranslations } from './loader';

vi.mock('fs');
vi.mock('path', () => ({
  default: {
    resolve: vi.fn()
  }
}));

const MOCK_PATH = '/src/translations/en.json';

describe('loadTranslations', () => {
  afterEach(() => vi.clearAllMocks());

  it('should return null when i18nDir is not defined', () => {
    const result = loadTranslations(null, 'en');
    expect(result).toBeNull();
  });

  it('should return null when file does not exist', () => {
    vi.mocked(path.resolve).mockReturnValue(MOCK_PATH);
    vi.mocked(fs.existsSync).mockReturnValue(false);

    const result = loadTranslations('translations', 'en');
    expect(result).toBeNull();
  });

  it('should return object when file exists', () => {
    vi.mocked(path.resolve).mockReturnValue(MOCK_PATH);
    vi.mocked(fs.existsSync).mockReturnValue(true);
    vi.mocked(fs.readFileSync).mockReturnValue(JSON.stringify({ 'lorem.ipsum': 'Lorem ipsum dolor sit amet' }));

    const result = loadTranslations('translations', 'en');
    expect(result).toEqual({ 'lorem.ipsum': 'Lorem ipsum dolor sit amet' });
  });

  it('should resolve path with i18nDir/locale', () => {
    vi.mocked(path.resolve).mockReturnValue(MOCK_PATH);
    vi.mocked(fs.existsSync).mockReturnValue(false);

    loadTranslations('translations', 'fr');
    expect(path.resolve).toHaveBeenCalledWith(expect.any(String), 'translations', 'fr.json');
  });
});
