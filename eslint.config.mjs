import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { '@next/next/no-html-link-for-pages': 'off', '@typescript-eslint/no-explicit-any': 'off' } },
  globalIgnores([
    '.git/**',
    'node_modules/**',
    '.next/**',
    '.next-agent-build/**',
    'out/**',
    'build/**',
    'dist/**',
    'coverage/**',
    '.turbo/**',
    '.vercel/**',
    '**/*.tsbuildinfo',
    'next-env.d.ts',
  ]),
]);
