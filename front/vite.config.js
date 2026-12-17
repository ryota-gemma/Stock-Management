import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    jsconfigParhs: true,
  },
  // alias: {
  //   "@": Path2D.resolve(__dirname, "./src"),
  // },
  server: {
    proxy: {
      "/stocks": {
        target: "http://localhost:3005",
      },
    },
  },
});
