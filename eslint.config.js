const { readdirSync } = require('node:fs');
const path = require('node:path');

const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');

// Read from the folder, so a new game is covered without changing this file.
const gameFolders = readdirSync(path.join(__dirname, 'src/games'), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

// The Domain Boundaries in .factory/docs/frontend.md.
const domainBoundaries = [
  ...gameFolders.map((gameFolder) => ({
    target: `./src/games/${gameFolder}`,
    from: './src/games',
    except: [`./${gameFolder}`, './game.types.ts'],
    message:
      'A game must not import another game or the Games Directory. Move what games share to src/shared.',
  })),
  {
    target: './src/games',
    from: ['./src/screens', './src/app'],
    message:
      'A game must not import screens or routes. Use the callbacks that Play receives, or move shared parts to src/shared.',
  },
  {
    target: './src/shared',
    from: ['./src/games', './src/screens', './src/app'],
    message:
      'Shared code must not depend on games, screens or routes. Pass what it needs in as props or arguments.',
  },
  {
    target: './src/screens',
    from: './src/games',
    except: ['./game.types.ts'],
    message:
      'A screen must not import a specific game or the Games Directory. Use the Game contract in game.types.ts, and let the route pass the game in.',
  },
];

module.exports = defineConfig([
  expoConfig,
  {
    ignores: ['dist/*', 'mockups/*', '.factory/*', '.expo/*'],
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      'import/no-restricted-paths': ['error', { basePath: __dirname, zones: domainBoundaries }],
    },
  },
]);
