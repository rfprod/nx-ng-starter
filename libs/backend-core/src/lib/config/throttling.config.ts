/** Throttling configuration environment variable names. */
export interface IThrottlingEnvVarNames {
  limit: string;
  ttl: string;
}

/** Throttling configuration environment variable name values. */
export const throttlingEnvVarNames: IThrottlingEnvVarNames = {
  limit: 'THROTTLE_LIMIT',
  ttl: 'THROTTLE_TTL',
};

/** Throttling configuration environment variable default values. */
export const throttlingDefaults = {
  limit: 60,
  ttl: 60,
};
