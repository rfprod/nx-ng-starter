import { throttlingDefaults, throttlingEnvVarNames } from './throttling.config';

describe('throttling.config', () => {
  it('should have throttlingEnvVarNames', () => {
    expect(Object.keys(throttlingEnvVarNames).length).toEqual(2);
    expect(typeof throttlingEnvVarNames.limit === 'string').toBeTruthy();
    expect(typeof throttlingEnvVarNames.ttl === 'string').toBeTruthy();
    expect(throttlingEnvVarNames.limit).toEqual('THROTTLE_LIMIT');
    expect(throttlingEnvVarNames.ttl).toEqual('THROTTLE_TTL');
  });

  it('should have throttlingDefaults', () => {
    expect(Object.keys(throttlingDefaults).length).toEqual(2);
    expect(typeof throttlingDefaults.limit === 'number').toBeTruthy();
    expect(typeof throttlingDefaults.ttl === 'number').toBeTruthy();
    const limit = 60;
    expect(throttlingDefaults.limit).toEqual(limit);
    const ttl = 60;
    expect(throttlingDefaults.ttl).toEqual(ttl);
  });
});
