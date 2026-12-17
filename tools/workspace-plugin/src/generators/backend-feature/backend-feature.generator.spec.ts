import devkit from '@nx/devkit';
import { createTreeWithEmptyWorkspace } from '@nx/devkit/testing';
import { promisify } from 'util';
import type { Mock } from 'vitest';

import { defaultLibraryFilePaths, expectFileToExist } from '../../testing/file-assertion.util';
import { finalizeGenerator } from '../../utils/finalizer.util';
import * as generator from './backend-feature.generator';
import type { ISchematicContext } from './schema.interface';

vi.mock('util', () => ({
  promisify: vi.fn().mockImplementation((cmd: unknown) => (command: string) => new Promise(resolve => resolve({ stderr: '', stdout: '' }))),
  inherits: vi.fn(),
}));

vi.mock('../../utils/finalizer.util', () => ({
  finalizeGenerator: vi.fn().mockImplementation(() => new Promise(resolve => resolve({ success: true }))),
}));

vi.mock('../../utils/project-configuration.util', () => ({
  updateProjectLinterConfig: vi.fn().mockImplementation(() => void 0),
}));

describe('backend-feature', () => {
  let tree: devkit.Tree;

  const context: ISchematicContext = {
    name: 'backend-test',
  };

  beforeEach(() => {
    vi.clearAllMocks();
    tree = createTreeWithEmptyWorkspace({
      layout: 'apps-libs',
    });
  });

  it('should throw error if a name is missing', async () => {
    const expected = 'The name must start with backend- and contain only lower case letters and dashes.';
    await expect(generator.default(tree, { ...context, name: '' })).rejects.toThrow(expected);
  });

  it('should throw error if a name has incorrect format', async () => {
    const expected = 'The name must start with backend- and contain only lower case letters and dashes.';
    await expect(generator.default(tree, { ...context, name: 'feature-backend' })).rejects.toThrow(expected);
  });

  const testTimeout = 10000;

  it(
    'should generate expected files and directories',
    async () => {
      const updateJsonSpy: Mock = vi.spyOn(devkit, 'updateJson');
      updateJsonSpy.mockImplementation(() => void 0);

      const result = await generator.default(tree, context);

      const defaultFilesPaths = defaultLibraryFilePaths(context.name);
      for (let i = 0, max = defaultFilesPaths.length; i < max; i += 1) {
        const filePath = defaultFilesPaths[i];
        expectFileToExist(filePath, tree);
      }

      expectFileToExist(`/libs/${context.name}/src/index.ts`, tree);

      const kebabCaseName = context.name.replace('backend-', '');

      const barrel = tree.read(`/libs/${context.name}/src/index.ts`, 'utf-8');
      expect(barrel).toContain(`export * from './lib/${kebabCaseName}.module';`);

      expectFileToExist(`/libs/${context.name}/src/lib/${kebabCaseName}.module.ts`, tree);

      expectFileToExist(`/libs/${context.name}/src/lib/services/${kebabCaseName}/${kebabCaseName}.service.spec.ts`, tree);
      expectFileToExist(`/libs/${context.name}/src/lib/services/${kebabCaseName}/${kebabCaseName}.service.ts`, tree);

      expectFileToExist(`/libs/${context.name}/src/lib/controllers/${kebabCaseName}/${kebabCaseName}.controller.spec.ts`, tree);
      expectFileToExist(`/libs/${context.name}/src/lib/controllers/${kebabCaseName}/${kebabCaseName}.controller.ts`, tree);

      await result();

      expect(updateJsonSpy).toHaveBeenCalledTimes(1);

      expect(finalizeGenerator).toHaveBeenCalled();
      expect(promisify).toHaveBeenCalled();
    },
    testTimeout,
  );
});
