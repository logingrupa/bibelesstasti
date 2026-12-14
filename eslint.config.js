import globals from 'globals'
export default [
  { ignores: ['dist/**', 'chapter/**', 'study3d/**', 'studies/**', '*.mjs', 'server/*.mjs'] },
  {
    languageOptions: { globals: globals.node },
    rules: {
      'no-undef': 'error',
      'no-unused-vars': 'error',
      'no-empty': 'error',
      'no-eval': 'error',
      'no-new-func': 'error',
      'no-unreachable': 'error',
      'no-redeclare': 'error',
      'id-length': ['error', { min: 3, properties: 'never' }],
      'max-lines-per-function': ['error', { max: 70, skipBlankLines: true }],
      'max-depth': ['error', 2],
      'max-lines': ['error', 600],
    },
  },
  {
    files: ['reader/**/*.js', 'library/**/*.js', 'books/**/*.js'],
    languageOptions: { globals: globals.browser },
  },
]
