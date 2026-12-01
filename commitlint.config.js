/** Conventional Commits: feat|fix|docs|chore|refactor|test|ci|... (scope): описание */
export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Описание можно писать по-русски, регистр не навязываем.
    'subject-case': [0],
    'header-max-length': [2, 'always', 100],
  },
};
