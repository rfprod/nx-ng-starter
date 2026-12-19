import { DynamicModule, Global, Module } from '@nestjs/common';

import { ICoreModuleOptions } from './interfaces/core.interface';

/** Aplication Core Settings Module injection token. */
export const CORE_SETTINGS_TOKEN = Symbol('CORE_SETTINGS_TOKEN');

@Global()
@Module({})
export class AppCoreSettingsModule {
  public static forRoot<Targs extends unknown[]>(options: ICoreModuleOptions<Targs>): DynamicModule {
    return {
      module: AppCoreSettingsModule,
      imports: options.imports ?? [],
      providers: [
        {
          provide: CORE_SETTINGS_TOKEN,
          useFactory: options.useFactory,
          inject: options.inject ?? [],
        },
      ],
      exports: [CORE_SETTINGS_TOKEN],
    };
  }
}
