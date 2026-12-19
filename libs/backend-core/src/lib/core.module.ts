import { HttpModule, HttpModuleOptions } from '@nestjs/axios';
import { CacheModule, CacheModuleOptions } from '@nestjs/cache-manager';
import { DynamicModule, Global, Module } from '@nestjs/common';
import { ThrottlerModule, ThrottlerModuleOptions } from '@nestjs/throttler';
import { KeyvCacheableMemory } from 'cacheable';
import { Keyv } from 'keyv';

import { AppCoreSettingsModule, CORE_SETTINGS_TOKEN } from './core-settings.module';
import { ICoreConfigOptions, ICoreModuleOptions } from './interfaces/core.interface';

@Global()
@Module({})
export class AppCoreModule {
  public static forRootAsync<Targs extends unknown[]>(options: ICoreModuleOptions<Targs>): DynamicModule {
    return {
      module: AppCoreModule,
      imports: [
        AppCoreSettingsModule.forRoot(options),
        CacheModule.registerAsync({
          isGlobal: true,
          inject: [CORE_SETTINGS_TOKEN],
          useFactory: (opts: ICoreConfigOptions): CacheModuleOptions => ({
            ttl: opts.caching.ttl,
            stores: [
              new Keyv({
                store: new KeyvCacheableMemory({
                  ttl: opts.caching.ttl,
                  lruSize: opts.caching.max,
                }),
              }),
            ],
          }),
        }),
        ThrottlerModule.forRootAsync({
          inject: [CORE_SETTINGS_TOKEN],
          useFactory: (opts: ICoreConfigOptions): ThrottlerModuleOptions => [
            {
              limit: opts.throttling.limit,
              ttl: opts.throttling.ttl,
            },
          ],
        }),
        HttpModule.registerAsync({
          inject: [CORE_SETTINGS_TOKEN],
          useFactory: (opts: ICoreConfigOptions): HttpModuleOptions => ({
            timeout: opts.http.timeout,
            maxRedirects: opts.http.maxRedirects,
          }),
        }),
      ],
      exports: [CacheModule, ThrottlerModule, HttpModule],
    };
  }
}
