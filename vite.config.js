import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "./src/App.jsx",   // your HelloWorld component
      name: "Tapp",
      fileName: "main",
      formats: ["es"]           // 👈 important: ES module
    }
  }
});
