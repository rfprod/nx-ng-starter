/** Caching configuration environment variable names. */
export interface ICachingEnvVarNames {
  max: string;
  ttl: string;
}

/** Caching configuration environment variable name values. */
export const cachingEnvVarNames: ICachingEnvVarNames = {
  max: 'CACHE_MAX',
  ttl: 'CACHE_TTL',
};

/** Caching configuration environment variable default values. */
export const cachingDefaults = {
  max: 10,
  ttl: 60000,
};
