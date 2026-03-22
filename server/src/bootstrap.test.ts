import { beforeEach, describe, expect, it, vi } from 'vitest';
import bootstrap from './bootstrap';
import { loadTranslations } from './utils/loader';
import { mergeConfig } from './utils/merge';

vi.mock('./utils/loader');
vi.mock('./utils/merge');

const mockDbQuery = (existingValue: string | null = JSON.stringify({ metadatas: {} })) => ({
  findOne: vi.fn().mockResolvedValue(existingValue ? { value: existingValue } : null),
  update: vi.fn().mockResolvedValue(undefined)
});

const mockStrapi = (config: Record<string, unknown> = {}, dbQuery?: ReturnType<typeof mockDbQuery>) => {
  const query = dbQuery ?? mockDbQuery();

  return {
    config: { get: vi.fn().mockReturnValue(config) },
    db: { query: vi.fn().mockReturnValue(query) },
    log: { error: vi.fn(), warn: vi.fn() }
  };
};

describe('Bootstrap', () => {
  beforeEach(() => vi.clearAllMocks());

  it('should do nothing when contentTypes/components are empty', async () => {
    const strapi = mockStrapi({ contentTypes: {}, components: {} });
    await bootstrap({ strapi: strapi as never });
    expect(loadTranslations).not.toHaveBeenCalled();
  });

  describe('loadTranslations', () => {
    it('should load translations with i18nDir and locale', async () => {
      vi.mocked(loadTranslations).mockReturnValue({});
      vi.mocked(mergeConfig).mockReturnValue({ metadatas: {} });

      const strapi = mockStrapi({
        i18nDir: 'i18n',
        locale: 'fr',
        contentTypes: { 'api::article.article': { title: { label: 'Titre' } } }
      });

      await bootstrap({ strapi: strapi as never });
      expect(loadTranslations).toHaveBeenCalledWith('i18n', 'fr');
    });

    it('should load translations with default i18n/locale', async () => {
      vi.mocked(loadTranslations).mockReturnValue({});
      vi.mocked(mergeConfig).mockReturnValue({ metadatas: {} });

      const strapi = mockStrapi({
        contentTypes: { 'api::article.article': { title: { label: 'Title' } } }
      });

      await bootstrap({ strapi: strapi as never });
      expect(loadTranslations).toHaveBeenCalledWith('translations', 'en');
    });

    it('should skip update when no core-store entry is found', async () => {
      vi.mocked(loadTranslations).mockReturnValue({});

      const dbQuery = mockDbQuery(null);
      const strapi = mockStrapi(
        {
          contentTypes: {
            'api::article.article': { title: { label: 'Title' } }
          },
          components: {
            'external.link': { href: { label: 'External Link' } }
          }
        },
        dbQuery
      );

      await bootstrap({ strapi: strapi as never });
      expect(dbQuery.update).not.toHaveBeenCalled();
    });
  });

  describe('applyTranslations: contentTypes', () => {
    it("should query 'core-store' with i18n key for each contentType", async () => {
      vi.mocked(loadTranslations).mockReturnValue({ 'article.title': 'Title', 'author.name': 'Name' });
      vi.mocked(mergeConfig).mockReturnValue({ metadatas: {} });

      const dbQuery = mockDbQuery();
      const strapi = mockStrapi(
        {
          contentTypes: {
            'api::article.article': { title: { label: 'article.title' } },
            'api::author.author': { name: { label: 'author.name' } }
          }
        },
        dbQuery
      );

      await bootstrap({ strapi: strapi as never });

      expect(dbQuery.findOne).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_content_types::api::article.article' }
      });
      expect(dbQuery.findOne).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_content_types::api::author.author' }
      });
    });

    it('should merge config with existing config and schema definition', async () => {
      const existingConfig = { metadatas: { title: { edit: { label: '' } } } };
      const schema = { title: { label: 'article.title' } };
      const translations = { 'article.title': 'Title' };

      vi.mocked(loadTranslations).mockReturnValue(translations);
      vi.mocked(mergeConfig).mockReturnValue(existingConfig);

      const dbQuery = mockDbQuery(JSON.stringify(existingConfig));
      const strapi = mockStrapi({ contentTypes: { 'api::article.article': schema } }, dbQuery);

      await bootstrap({ strapi: strapi as never });
      expect(mergeConfig).toHaveBeenCalledWith(existingConfig, schema, translations);
    });

    it('should update core-store with merged config', async () => {
      const mergedConfig = {
        metadatas: { title: { edit: { label: 'Title' } } }
      };

      vi.mocked(loadTranslations).mockReturnValue({});
      vi.mocked(mergeConfig).mockReturnValue(mergedConfig);

      const dbQuery = mockDbQuery();
      const strapi = mockStrapi(
        {
          contentTypes: {
            'api::article.article': { title: { label: 'Title' } }
          }
        },
        dbQuery
      );

      await bootstrap({ strapi: strapi as never });

      expect(dbQuery.update).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_content_types::api::article.article' },
        data: { value: JSON.stringify(mergedConfig) }
      });
    });
  });

  describe('applyTranslations: components', () => {
    it("should query 'core-store' with i18n key for each component", async () => {
      vi.mocked(loadTranslations).mockReturnValue({
        'external.link': 'External Link',
        'internal.link': 'Internal Link'
      });
      vi.mocked(mergeConfig).mockReturnValue({ metadatas: {} });

      const dbQuery = mockDbQuery();
      const strapi = mockStrapi(
        {
          components: {
            'external.link': { href: { description: 'external.link' } },
            'internal.link': { href: { description: 'internal.link' } }
          }
        },
        dbQuery
      );

      await bootstrap({ strapi: strapi as never });

      expect(dbQuery.findOne).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_components::external.link' }
      });
      expect(dbQuery.findOne).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_components::internal.link' }
      });
    });

    it('should merge config with existing config and schema definition', async () => {
      const existingConfig = { metadatas: { href: { edit: { description: '' } } } };
      const schema = { href: { description: 'external.link' } };
      const translations = { 'external.link': 'External Link' };

      vi.mocked(loadTranslations).mockReturnValue(translations);
      vi.mocked(mergeConfig).mockReturnValue(existingConfig);

      const dbQuery = mockDbQuery(JSON.stringify(existingConfig));
      const strapi = mockStrapi({ components: { 'external.link': schema } }, dbQuery);

      await bootstrap({ strapi: strapi as never });
      expect(mergeConfig).toHaveBeenCalledWith(existingConfig, schema, translations);
    });

    it('should update core-store with merged config', async () => {
      const mergedConfig = {
        metadatas: { href: { edit: { description: 'External Link' } } }
      };

      vi.mocked(loadTranslations).mockReturnValue({});
      vi.mocked(mergeConfig).mockReturnValue(mergedConfig);

      const dbQuery = mockDbQuery();
      const strapi = mockStrapi(
        {
          components: {
            'external.link': { href: { label: 'External Link' } }
          }
        },
        dbQuery
      );

      await bootstrap({ strapi: strapi as never });

      expect(dbQuery.update).toHaveBeenCalledWith({
        where: { key: 'plugin_content_manager_configuration_components::external.link' },
        data: { value: JSON.stringify(mergedConfig) }
      });
    });
  });
});
