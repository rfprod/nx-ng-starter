const esbuildPluginTsc = require('esbuild-plugin-tsc');
const fileReplacementPlugin = require('../../tools/js/esbuild/file-replacement-plugin');
const copyAssetsPlugin = require('../../tools/js/esbuild/copy-assets-plugin');
const { join } = require('node:path');

module.exports = {
  sourcemap: true,
  plugins: [
    fileReplacementPlugin(
      {
        'environments/environment': 'environments/environment.prod.ts',
      },
      join(process.cwd(), '/apps/agent/src'),
    ),
    copyAssetsPlugin(
      [
        { src: 'node_modules/swagger-ui-dist', dest: 'swagger-ui-dist' },
        { src: 'apps/agent/src/assets', dest: 'assets' },
      ],
      process.cwd(),
      'dist/apps/agent',
    ),
    esbuildPluginTsc({
      tsconfigPath: 'apps/agent/tsconfig.app.json',
    }),
  ],
  outExtension: {
    '.js': '.js',
  },
};
