import js from '@eslint/js';
import globals from 'globals';

const sharedRules = {
  'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' }],
  'no-empty': ['warn', { allowEmptyCatch: true }],
  'no-control-regex': 'off',
  'no-useless-escape': 'warn',
  'no-prototype-builtins': 'off'
};

export default [
  { ignores: ['node_modules/**', 'dist*/**', 'templates/**', 'data/**', 'bench-report.json', 'coverage/**', 'public/research/**', 'public/research-data.js', 'public/research-projects-data.js'] },
  js.configs.recommended,
  {
    files: ['server.js', 'lib/**/*.js', 'desktop/**/*.js', 'test/**/*.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'commonjs', globals: { ...globals.node } },
    rules: sharedRules
  },
  {
    files: ['scripts/**/*.mjs', 'eslint.config.mjs', 'test/ui/**/*.mjs'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.node } },
    rules: sharedRules
  },
  {
    files: ['public/app.js', 'public/core/**/*.js', 'public/views/**/*.js'],
    languageOptions: { ecmaVersion: 2023, sourceType: 'module', globals: { ...globals.browser } },
    rules: { ...sharedRules, 'no-unused-vars': ['warn', { args: 'none', caughtErrors: 'none', varsIgnorePattern: '^_' }] }
  }
];
