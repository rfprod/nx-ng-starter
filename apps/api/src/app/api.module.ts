import { AppAuthModule } from '@app/backend-auth';
import {
  AppCoreModule,
  cachingDefaults,
  cachingEnvVarNames,
  httpDefaults,
  httpEnvVarNames,
  throttlingDefaults,
  throttlingEnvVarNames,
} from '@app/backend-core';
import { AppDiagnosticsModule } from '@app/backend-diagnostics';
import { AppGqlModule } from '@app/backend-gql';
import { API_ENV } from '@app/backend-interfaces';
import { AppLoggerModule } from '@app/backend-logger';
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { environment } from '../environments/environment';

/**
 * The API application root module.
 */
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AppCoreModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        caching: {
          max: config.get(cachingEnvVarNames.max, cachingDefaults.max),
          ttl: config.get(cachingEnvVarNames.ttl, cachingDefaults.ttl),
        },
        http: {
          maxRedirects: config.get(httpEnvVarNames.maxRedirects, httpDefaults.maxRedirects),
          timeout: config.get(httpEnvVarNames.timeout, httpDefaults.timeout),
        },
        throttling: {
          limit: config.get(throttlingEnvVarNames.limit, throttlingDefaults.limit),
          ttl: config.get(throttlingEnvVarNames.ttl, throttlingDefaults.ttl),
        },
      }),
    }),
    AppDiagnosticsModule.forRoot(),
    AppLoggerModule,
    AppAuthModule,
    AppGqlModule.forRoot(environment),
  ],
  providers: [
    {
      provide: API_ENV,
      useValue: environment,
    },
  ],
})
export class AppApiModule {}
