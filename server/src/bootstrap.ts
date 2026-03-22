import type { Core } from '@strapi/strapi';
import { PluginConfig, SchemaDefinition } from './config/types';
import { loadTranslations } from './utils/loader';
import { mergeConfig } from './utils/merge';

const CONTENT_TYPES_STORE_KEY = 'plugin_content_manager_configuration_content_types';
const COMPONENTS_STORE_KEY = 'plugin_content_manager_configuration_components';

const applyTranslations = async (
  strapi: Core.Strapi,
  keyPrefix: string,
  config: Record<string, SchemaDefinition>,
  translations: Record<string, string>
) => {
  for (const [uid, schema] of Object.entries(config)) {
    const storeKey = `${keyPrefix}::${uid}`;

    const existingConfig = await strapi.db.query('strapi::core-store').findOne({
      where: { key: storeKey }
    });

    if (!existingConfig) {
      strapi.log.warn(`[content-labels] No 'core-store' entry found: ${uid}`);
      continue;
    }

    const currentConfig = JSON.parse(existingConfig.value as string);
    const updatedConfig = mergeConfig(currentConfig, schema, translations);

    await strapi.db.query('strapi::core-store').update({
      where: { key: storeKey },
      data: { value: JSON.stringify(updatedConfig) }
    });
  }
};

const bootstrap = async ({ strapi }: { strapi: Core.Strapi }) => {
  const {
    i18nDir = 'translations',
    locale = 'en',
    contentTypes = {},
    components = {}
  } = strapi.config.get<PluginConfig>('plugin::content-labels');

  if (Object.keys(contentTypes).length === 0 && Object.keys(components).length === 0) return;
  const translations = loadTranslations(i18nDir, locale);

  if (Object.keys(contentTypes).length > 0) {
    await applyTranslations(strapi, CONTENT_TYPES_STORE_KEY, contentTypes, translations);
  }

  if (Object.keys(components).length > 0) {
    await applyTranslations(strapi, COMPONENTS_STORE_KEY, components, translations);
  }
};

export default bootstrap;
