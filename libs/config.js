import fs from "fs-extra";
import path from "path";

export const getConfig = () => {
  try {
    const configPath = path.resolve("nextjs-structure-cli.config.json");
    if (fs.existsSync(configPath)) {
      return fs.readJsonSync(configPath);
    }
    return {};
  } catch (err) {
    console.warn("⚠️  Could not read config file. Using defaults.");
    return {};
  }
};
