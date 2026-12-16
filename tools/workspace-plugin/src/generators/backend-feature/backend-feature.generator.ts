import { generateFiles, joinPathFragments, type Tree } from '@nx/devkit';

import { cleanup } from '../../utils/cleanup.util';
import { finalizeGenerator } from '../../utils/finalizer.util';
import { generateFilesConfig } from '../../utils/generate-files.config';
import type { ISchematicContext } from './schema.interface';

/**
 * Adds/replaces files generated for a library by default.
 */
const addFiles = (schema: ISchematicContext, tree: Tree) => {
  const root = `libs/${schema.name}`;

  const generateFilesConf = generateFilesConfig(schema.name, 'backend-');

  generateFiles(tree, joinPathFragments(__dirname, './files'), root, {
    ...generateFilesConf,
  });
};

export default async function (tree: Tree, schema: ISchematicContext) {
  const name = schema.name;

  if (!/^backend-[a-z-]+$/.test(name)) {
    const message = 'The name must start with backend- and contain only lower case letters and dashes.';
    throw new Error(message);
  }

  addFiles(schema, tree);

  await cleanup();

  return async () => finalizeGenerator(schema);
}
