import { PluginConfig } from './types';

const config: {
  default: PluginConfig;
  validator: (config: PluginConfig) => void;
} = {
  default: {
    i18nDir: 'translations',
    locale: 'en',
    contentTypes: {},
    components: {}
  },
  validator(config) {
    if (config.i18nDir !== undefined && config.i18nDir !== null && typeof config.i18nDir !== 'string') {
      throw new Error("[content-labels] 'config.i18nDir' must be a string or null");
    }

    if (config.locale !== undefined && typeof config.locale !== 'string') {
      throw new Error("[content-labels] 'config.locale' must be a string");
    }

    if (typeof config.contentTypes !== 'object') {
      throw new Error("[content-labels] 'config.contentTypes' must be an object");
    }

    if (typeof config.components !== 'object') {
      throw new Error("[content-labels] 'config.components' must be an object");
    }
  }
};

export default config;
