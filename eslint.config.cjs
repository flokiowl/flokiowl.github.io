const { defineConfig } = require("eslint/config");
const globals = require("globals");
const tseslint = require("typescript-eslint");
const vueEslint = require("eslint-plugin-vue");
const simpleImportSort = require("eslint-plugin-simple-import-sort");
const unusedImports = require("eslint-plugin-unused-imports");
const vuePrettierConfig = require("@vue/eslint-config-prettier");

module.exports = defineConfig([
    {
        ignores: [
            "**/node_modules/",
            "**/.nuxt/",
            "**/.output/",
            "**/.data/",
            "**/dist/",
            "**/coverage/",
            "**/.git/",
            "**/*.min.js",
            "**/package-lock.json"
        ]
    },

    {
        files: ["**/*.vue"],
        languageOptions: {
            parser: require("vue-eslint-parser"),
            parserOptions: {
                parser: require("@typescript-eslint/parser"),
                extraFileExtensions: [".vue"],
                ecmaVersion: "latest",
                sourceType: "module"
            }
        }
    },

    {
        files: ["**/*.{js,mjs,cjs,ts,vue}"],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.node
            },
            ecmaVersion: "latest",
            sourceType: "module"
        },
        plugins: {
            vue: vueEslint,
            "simple-import-sort": simpleImportSort,
            "unused-imports": unusedImports
        },
        rules: {
            "no-console": process.env.NODE_ENV === "production" ? "warn" : "off",
            "no-debugger": process.env.NODE_ENV === "production" ? "warn" : "off",
            "vue/block-order": [
                "error",
                {
                    order: ["script", "template", "style"]
                }
            ],
            "simple-import-sort/imports": [
                "error",
                {
                    groups: [
                        ["^vue$", "^vue-i18n$", "^vue-router$", "^#"],
                        ["^@?\w"],
                        ["^~/constants"],
                        ["^~/types"],
                        ["^~/utils"],
                        ["^~/composables"],
                        ["^~/components"],
                        ["^~/assets"],
                        ["^"]
                    ]
                }
            ],
            "simple-import-sort/exports": "error",
            "unused-imports/no-unused-imports": "error",
            "unused-imports/no-unused-vars": [
                "warn",
                {
                    vars: "all",
                    varsIgnorePattern: "^(emit|props|_.*)$",
                    args: "after-used",
                    argsIgnorePattern: "^_"
                }
            ]
        }
    },

    ...tseslint.configs.recommended,
    ...vueEslint.configs["flat/recommended"],
    // вимикає правила, що конфліктують з Prettier, і підключає prettier/prettier
    vuePrettierConfig,

    {
        rules: {
            "@typescript-eslint/no-require-imports": "off",
            "@typescript-eslint/no-unused-vars": "off",
            "@typescript-eslint/no-explicit-any": "warn",
            "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
            "prettier/prettier": ["error", { endOfLine: "auto" }],
            "@typescript-eslint/no-inferrable-types": "off",
            "@typescript-eslint/ban-ts-comment": "off",
            "vue/no-v-text-v-html-on-component": "off",
            // порядок атрибутів задає prettier-plugin-organize-attributes
            "vue/attributes-order": "off",
            // необовʼязкові TS-пропси й так мають значення undefined
            "vue/require-default-prop": "off"
        }
    },

    // Nuxt: сторінки й кореневий компонент мають однослівні назви за конвенцією
    {
        files: ["app/app.vue", "app/pages/**/*.vue", "app/layouts/**/*.vue", "app/error.vue"],
        rules: {
            "vue/multi-word-component-names": "off"
        }
    }
]);
