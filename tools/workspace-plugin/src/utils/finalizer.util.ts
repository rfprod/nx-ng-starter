import { exec } from 'child_process';
import { promisify } from 'util';

/**
 * A generator finalizer:
 * - configures custom executors;
 * - lints generated source code.
 * @param schema generator schema
 */
export const finalizeGenerator = async <T>(schema: T) => {
  const tscConfigure = await promisify(exec)(`npx nx run tools:tsc-configure`);
  process.stdout.write(tscConfigure.stdout);
  if (tscConfigure.stderr.length > 0) {
    process.stderr.write(tscConfigure.stderr);
  }

  const lint = await promisify(exec)(`npx nx lint ${(schema as Record<string, string>)['name']} --fix`);
  process.stdout.write(lint.stdout);
  if (lint.stderr.length > 0) {
    process.stderr.write(lint.stderr);
  }

  const sortJson = await promisify(exec)(`npx sort-json tsconfig.base.json`);
  process.stdout.write(sortJson.stdout);
  if (sortJson.stderr.length > 0) {
    process.stderr.write(sortJson.stderr);
  }

  const prettier = await promisify(exec)(`npx prettier -w tsconfig.base.json`);
  process.stdout.write(prettier.stdout);
  if (prettier.stderr.length > 0) {
    process.stderr.write(prettier.stderr);
  }

  return { success: tscConfigure.stderr === '' && lint.stderr === '' && prettier.stderr === '' };
};
