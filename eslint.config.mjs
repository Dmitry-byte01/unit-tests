export default [
  {
    ignores: ["coverage/", "node_modules/", "dist/"]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: {
        console: "readonly",
        process: "readonly",
        describe: "readonly",
        it: "readonly",
        test: "readonly",
        expect: "readonly"
      }
    },
    rules: {
      semi: ["error", "always"],
      quotes: ["error", "single"]
    }
  }
];
