import { resolve } from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  resolve: {
    alias: {
      "@": resolve(__dirname, "./src")
    }
  },
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
    // The tests switch process.env.TZ to play browsers in other zones; a worker thread would keep the first zone.
    poolMatchGlobs: [["**/*.test.ts", "child_process"]]
  }
});
