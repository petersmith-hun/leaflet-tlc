import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";

export default defineConfig({
    resolve: {
        alias: {
            "@app": fileURLToPath(new URL("./src/tlc", import.meta.url)),
            "@test": fileURLToPath(new URL("./test", import.meta.url))
        }
    },
    test: {
        globals: true,
        environment: "node",
        env: { NODE_ENV: "test" },
        maxWorkers: 2,
        coverage: {
            enabled: true,
            provider: "v8",
            include: ["src/tlc/**/*.ts"],
            reporter: ["text", "html"],
            thresholds: { lines: 90, branches: 80 }
        }
    }
});