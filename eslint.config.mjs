import antfu from '@antfu/eslint-config'
import pluginQuery from '@tanstack/eslint-plugin-query'

export default antfu({
  type: 'app',
  vue: {
    overrides: {
      'vue/block-lang': ['error', {
        script: { lang: ['ts', 'tsx'] },
      }],
      'vue/component-api-style': ['error', ['script-setup', 'composition']],
    },
  },
  typescript: true,
  formatters: {
    css: true,
    html: true,
    markdown: 'prettier',
  },

  ignores: [
    '**/build/**',
    '**/components/ui/**',
  ],
  settings: {
    'import/core-modules': ['vue-router/auto-routes'],
  },

  imports: {
    overrides: {
      'perfectionist/sort-imports': ['error', {
        tsconfig: { rootDir: '.' },
      }],
    },
  },
  ...pluginQuery.configs['flat/recommended'],
})
