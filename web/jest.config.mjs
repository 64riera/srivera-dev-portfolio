import nextJest from "next/jest.js";

const createJestConfig = nextJest({ dir: "./" });

/** @type {import('jest').Config} */
const config = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/jest.setup.ts"],
  testPathIgnorePatterns: ["<rootDir>/.next/", "<rootDir>/node_modules/", "<rootDir>/e2e/"],
  modulePathIgnorePatterns: ["<rootDir>/.next/"],
  coverageProvider: "v8",
  collectCoverageFrom: [
    "src/**/*.{ts,tsx}",
    "!src/**/*.d.ts",
    "!src/data/content.types.ts",
    "!src/data/fallbackContent.es.ts",
    "!src/data/fallbackContent.en.ts",
    "!src/lib/links.ts",
    "!src/app/layout.tsx",
    "!src/app/projects/layout.tsx",
    "!src/app/dashboard/layout.tsx",
    "!src/app/dashboard/page.tsx",
    "!src/app/dashboard/login/page.tsx",
    "!src/app/dashboard/links/**",
    "!src/app/r/**",
    "!src/test-utils/**",
  ],
  coverageThreshold: {
    global: {
      branches: 75,
      functions: 75,
      lines: 75,
      statements: 75,
    },
  },
};

export default createJestConfig(config);
