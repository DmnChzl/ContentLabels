import { Core } from '@strapi/strapi';

/* Application Methods */
import bootstrap from './bootstrap';
import _destroy from './destroy';
import _register from './register';

/* Plugin Server Methods */
import config from './config';
import _contentTypes from './content-types';
import _controllers from './controllers';
import _middlewares from './middlewares';
import _policies from './policies';
import _routes from './routes';
import _services from './services';

const plugin = {
  bootstrap,
  config
} as unknown as Core.Plugin;

export default plugin;
