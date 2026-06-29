module.exports = {
  extends: require.resolve('@umijs/max/eslint'),
  ignorePatterns: ['dist/**'],
  rules: {
    '@typescript-eslint/no-unused-vars': [
      'warn',
      {
        varsIgnorePattern: '^[A-Z]',
        argsIgnorePattern: '^_',
        ignoreRestSiblings: true,
      },
    ],
  },
};
