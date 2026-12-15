import antfu from '@antfu/eslint-config';

import {
  BASE_ESLINT_OPTIONS,
  CLI_IMPORT_CLOSURE,
  GUARD_ENFORCEMENT_LEVEL,
  GUARD_RULES,
  GUARD_SHAPE,
} from './eslint.config.base.js';

const OBI_WAN_GUARD_LAYERS = {
  platform: [
    'src/platform/**',
    'db/index.ts',
    'db/schema.ts',
    'lib/utils.ts',
    'components/ui/**',
    'hooks/**',
    'components/icons.tsx',
    'components/theme-provider.tsx',
  ],
  adapters: ['src/adapters/**'],
  features: ['src/features/**'],
  app: ['app/**', 'components/**', 'middleware.ts', 'auth.ts', 'lib/**'],
};

const OBI_WAN_GUARD_RULES = {
  ...GUARD_RULES,
  settings: {
    guard: {
      layers: OBI_WAN_GUARD_LAYERS,
    },
  },
};

const RESTRICT_DB_IMPORTS = {
  files: ['app/**/*.{ts,tsx}', 'src/features/**/*.{ts,tsx}'],
  rules: {
    'no-restricted-imports': [
      GUARD_ENFORCEMENT_LEVEL,
      {
        patterns: [
          {
            group: ['@/db', '@/db/*'],
            message: 'App and feature layers must not import @/db directly. Route database access through src/adapters/*.',
          },
        ],
      },
    ],
  },
};

export default antfu(
  {
    ...BASE_ESLINT_OPTIONS,
    jsonc: false,
    yaml: false,
    ignores: [
      ...BASE_ESLINT_OPTIONS.ignores,
      '.next/**',
      'next-env.d.ts',
      'cli/**',
      'scripts/**',
      'app/components/**',
      'components/ui/**',
      'components/icons.tsx',
      'components/footer.tsx',
      'components/main-nav.tsx',
      'components/theme-provider.tsx',
      'app/dashboard/components/DashboardNav.tsx',
      'app/dashboard/profile/page.tsx',
      'hooks/**',
      'db/**',
      'tailwind.config.ts',
    ],
    typescript: {
      tsconfigPath: 'tsconfig.json',
    },
  },
  CLI_IMPORT_CLOSURE,
  OBI_WAN_GUARD_RULES,
  ...GUARD_SHAPE,
  RESTRICT_DB_IMPORTS,
);
