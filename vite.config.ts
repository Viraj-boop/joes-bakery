import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // Load env file based on `mode` in the current working directory.
  // Set the third parameter to '' to load all envs regardless of the `VITE_` prefix.
  const env = loadEnv(mode, process.cwd(), '');

  return {
    server: {
      host: true, // Listen on all addresses, including LAN and public addresses
      port: 3000, // Standard React port (changed from 8080)
      strictPort: true, // Fail if port is already in use
      hmr: {
        overlay: true, // Re-enabled overlay to catch errors during dev
      },
    },
    plugins: [
      react(),
      // Add other production plugins here, like visualizers or compression
    ],
    resolve: {
      alias: {
        // More comprehensive alias mapping
        "@": path.resolve(__dirname, "./src"),
        "@assets": path.resolve(__dirname, "./src/assets"),
        "@components": path.resolve(__dirname, "./src/components"),
        "@hooks": path.resolve(__dirname, "./src/hooks"),
      },
    },
    build: {
      outDir: "dist",
      sourcemap: mode === "development",
      minify: "esbuild",
      rollupOptions: {
        output: {
          // Manual chunking to optimize loading (keeps vendor code separate)
          manualChunks: {
            vendor: ["react", "react-dom"],
          },
        },
      },
    },
  };
});