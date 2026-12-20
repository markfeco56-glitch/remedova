import firebaseRulesPlugin from "@firebase/eslint-plugin-security-rules";

export default [
  {
    ignores: [
      "dist/**/*",
      "node_modules/**/*",
      "assets/**/*",
      "public/**/*",
      "js/**/*",
      "css/**/*",
      "supabase/**/*"
    ]
  },
  firebaseRulesPlugin.configs["flat/recommended"]
];
