import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts', 'src/wards.ts'],
  format: ['esm', 'cjs'],
  dts: true,
  clean: true,
  cjsInterop: true,
  splitting: false,
  outExtension({ format }) {
    return {
      js: format === 'cjs' ? '.cjs' : '.js',
    };
  },
  footer({ format }) {
    if (format === 'cjs') {
      return {
        js: 'if (module.exports && module.exports.default) { Object.assign(module.exports.default, module.exports); module.exports = module.exports.default; }',
      };
    }
  },
});
