/** Http configuration environment variable names. */
export interface IHttpEnvVarNames {
  timeout: string;
  maxRedirects: string;
}

/** Http configuration environment variable name values. */
export const httpEnvVarNames: IHttpEnvVarNames = {
  maxRedirects: 'HTTP_MAX_REDIRECTS',
  timeout: 'HTTP_TIMEOUT',
};

/** Http configuration environment variable default values. */
export const httpDefaults = {
  timeout: 10000,
  maxRedirects: 5,
};
