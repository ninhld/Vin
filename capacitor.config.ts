import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.vfdashboard.app",
  appName: "VFDashboard",
  webDir: "dist",
  server: {
    androidScheme: "https",
  },
};

export default config;
