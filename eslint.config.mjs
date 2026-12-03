import js from '@eslint/js';
import globals from 'globals';

export default [
    {
        ignores: [
            'node_modules/**',
            'coverage/**',
            'data/**'
        ]
    },

    js.configs.recommended,

    {
        files: ['src/**/*.js'],
        languageOptions: {
            sourceType: 'commonjs',
            globals: globals.node
        }
    },

    {
        files: ['tests/**/*.js'],
        languageOptions: {
            sourceType: 'commonjs',
            globals: {
                ...globals.node,
                ...globals.jest
            }
        }
    },

    {
        files: ['public/**/*.js'],
        languageOptions: {
            globals: globals.browser
        }
    }
];
