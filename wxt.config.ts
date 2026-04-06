import { defineConfig } from "wxt";

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: "src",
  manifest: {
    commands: {
      _execute_browser_action: {
        suggested_key: {
          default: "Ctrl+Shift+L",
          mac: "Command+Shift+L",
        },
      },
      "pick-image": {
        description: "Pick an image from the page to import into Allusion",
        suggested_key: {
          default: "Ctrl+Shift+1",
          mac: "Command+Shift+1",
        },
      },
    },
    externally_connectable: {
      matches: ["http://localhost:8188/*", "http://127.0.0.1:8188/*"],
    },
    permissions: [
      "contextMenus",
      "notifications",
      "activeTab",
      "storage",
      "tabs",
      "http://localhost:5454/*",
      "<all_urls>",
    ],
  },
});
