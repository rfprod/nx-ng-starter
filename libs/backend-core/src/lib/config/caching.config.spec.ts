import { cachingDefaults, cachingEnvVarNames } from './caching.config';

describe('caching.config', () => {
  it('should have cachingEnvVarNames', () => {
    expect(Object.keys(cachingEnvVarNames).length).toEqual(2);
    expect(typeof cachingEnvVarNames.max === 'string').toBeTruthy();
    expect(typeof cachingEnvVarNames.ttl === 'string').toBeTruthy();
    expect(cachingEnvVarNames.max).toEqual('CACHE_MAX');
    expect(cachingEnvVarNames.ttl).toEqual('CACHE_TTL');
  });

  it('should have cachingDefaults', () => {
    expect(Object.keys(cachingDefaults).length).toEqual(2);
    expect(typeof cachingDefaults.max === 'number').toBeTruthy();
    expect(typeof cachingDefaults.ttl === 'number').toBeTruthy();
    const max = 10;
    expect(cachingDefaults.max).toEqual(max);
    const ttl = 60000;
    expect(cachingDefaults.ttl).toEqual(ttl);
  });
});
