import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Replace 'refs-demo-project' with your repo name
export default defineConfig({
  plugins: [react()],
  base: "/refs-demo-project/",
});
