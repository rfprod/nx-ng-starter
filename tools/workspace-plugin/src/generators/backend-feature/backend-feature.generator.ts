import { generateFiles, joinPathFragments, type Tree, updateJson } from '@nx/devkit';
import { exec } from 'child_process';
import type { CompilerOptions } from 'typescript';
import { promisify } from 'util';

import { cleanup } from '../../utils/cleanup.util';
import { finalizeGenerator } from '../../utils/finalizer.util';
import { generateFilesConfig } from '../../utils/generate-files.config';
import type { ISchematicContext } from './schema.interface';

interface ITsconfigBase {
  compilerOptions: CompilerOptions;
  [key: string]: unknown;
}

/**
 * Adds/replaces files generated for a library by default.
 * @param schema Schematic context.
 * @param tree Virtual file-system tree.
 */
const addFiles = (schema: ISchematicContext, tree: Tree) => {
  const root = `libs/${schema.name}`;

  const generateFilesConf = generateFilesConfig(schema.name, 'backend-');

  generateFiles(tree, joinPathFragments(__dirname, './files'), root, {
    ...generateFilesConf,
  });
};

/**
 * Generator's entry point.
 * @param tree Virtual file-system tree.
 * @param schema Schematic context.
 */
export default async function (tree: Tree, schema: ISchematicContext) {
  const name = schema.name;

  if (!/^backend-[a-z-]+$/.test(name)) {
    const message = 'The name must start with backend- and contain only lower case letters and dashes.';
    throw new Error(message);
  }

  addFiles(schema, tree);

  updateJson(tree, 'tsconfig.base.json', (json: ITsconfigBase) => {
    if (typeof json.compilerOptions.paths !== 'undefined') {
      json.compilerOptions.paths[`@app/${schema.name}`] = [`libs/${schema.name}/src/index.ts`];
    }
    return json;
  });

  const prettierWrite = await promisify(exec)(`npx prettier -w tsconfig.base.json`);
  process.stdout.write(prettierWrite.stdout);
  if (prettierWrite.stderr.length > 0) {
    process.stderr.write(prettierWrite.stderr);
  }

  await cleanup();

  return async () => finalizeGenerator(schema);
}
