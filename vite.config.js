import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

const page = (file) => fileURLToPath(new URL(file, import.meta.url));

// Relative base: the built site works at a domain root and in a sub-folder
// (e.g. https://codesmasher2000.github.io/felish-site/) without changes.
// Pages: the clean start page (index.html), the 3D world behind the moon
// (space.html) and the streaming links for the latest song (music.html).
export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: {
        main: page("./index.html"),
        space: page("./space.html"),
        music: page("./music.html"),
      },
      output: {
        // three.js goes in its own files. It only changes when three is
        // upgraded, so visitors' browsers keep it cached across site updates
        // and only download the (small) site code again.
        manualChunks(id) {
          if (!id.includes("node_modules/three/")) return;
          if (id.includes("lil-gui")) return; // debug panel only, stays lazy
          return id.includes("/examples/") ? "three-addons" : "three";
        },
      },
    },
    // The three.js core is one ~500 kB library that can't be split further.
    chunkSizeWarningLimit: 600,
  },
});
