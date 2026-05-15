const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');
const fs = require('fs');

const config = getDefaultConfig(__dirname);

config.watchFolders = [
  __dirname,
  path.resolve(__dirname, '../../node_modules/.pnpm'),
  ...(config.watchFolders || []),
  path.resolve(__dirname, '../fe-shared'),
  path.resolve(__dirname, '../fe-shared-ui'),
  path.resolve(__dirname, '../formate'),
];

config.resolver.nodeModulesPaths = [
  path.resolve(__dirname, 'node_modules'),
  path.resolve(__dirname, '../../node_modules'),
];

config.resolver.unstable_enableSymlinks = true;

config.resolver.resolveRequest = (context, moduleName, platform) => {
  try {
    const result = context.resolveRequest(context, moduleName, platform);
    if (result.type === 'sourceFile') {
      try {
        const realPath = fs.realpathSync(result.filePath);
        if (realPath !== result.filePath) {
          return { ...result, filePath: realPath };
        }
      } catch (e) {
        // Ignore
      }
    }
    return result;
  } catch (error) {
    if (!moduleName.startsWith('.') && !moduleName.startsWith('/')) {
      try {
        const resolved = require.resolve(moduleName, {
          paths: [path.dirname(context.originModulePath)],
        });

        const ext = path.extname(resolved);
        const base = ext ? resolved.slice(0, -ext.length) : resolved;
        const extensions = ext ? [ext] : ['.js', '.jsx', '.ts', '.tsx', '.json'];

        if (platform) {
          for (const e of extensions) {
            const platformFile = base + '.' + platform + e;
            if (fs.existsSync(platformFile)) {
              return { type: 'sourceFile', filePath: platformFile };
            }
            const nativeFile = base + '.native' + e;
            if (fs.existsSync(nativeFile)) {
              return { type: 'sourceFile', filePath: nativeFile };
            }
          }
        }

        return { type: 'sourceFile', filePath: resolved };
      } catch (e) {
        // Fall through to rethrow original error
      }
    }
    throw error;
  }
};

module.exports = config;
