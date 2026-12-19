import type { InjectionToken, ModuleMetadata } from '@nestjs/common';

import type { cachingDefaults } from '../config/caching.config';
import type { httpDefaults } from '../config/http.config';
import type { throttlingDefaults } from '../config/throttling.config';

export interface ICoreConfigOptions {
  caching: typeof cachingDefaults;
  throttling: typeof throttlingDefaults;
  http: typeof httpDefaults;
}

export interface ICoreModuleOptions<Targs extends unknown[]> {
  imports?: ModuleMetadata['imports'];
  inject?: InjectionToken[];
  useFactory(...args: Targs): ICoreConfigOptions | Promise<ICoreConfigOptions>;
}
