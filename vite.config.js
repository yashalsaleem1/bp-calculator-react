import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    include: ["src/**/*.test.{js,jsx}"],
    coverage: {
      include: ["src/services/**"],
      reporter: ["text", "html"],
    },
  },
});
