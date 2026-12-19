import { httpDefaults, httpEnvVarNames } from './http.config';

describe('http.config', () => {
  it('should have httpEnvVarNames', () => {
    expect(Object.keys(httpEnvVarNames).length).toEqual(2);
    expect(typeof httpEnvVarNames.maxRedirects === 'string').toBeTruthy();
    expect(typeof httpEnvVarNames.timeout === 'string').toBeTruthy();
    expect(httpEnvVarNames.maxRedirects).toEqual('HTTP_MAX_REDIRECTS');
    expect(httpEnvVarNames.timeout).toEqual('HTTP_TIMEOUT');
  });

  it('should have httpDefaults', () => {
    expect(Object.keys(httpDefaults).length).toEqual(2);
    expect(typeof httpDefaults.maxRedirects === 'number').toBeTruthy();
    expect(typeof httpDefaults.timeout === 'number').toBeTruthy();
    const maxRedirects = 5;
    expect(httpDefaults.maxRedirects).toEqual(maxRedirects);
    const timeout = 10000;
    expect(httpDefaults.timeout).toEqual(timeout);
  });
});
