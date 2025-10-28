import fs from "fs-extra";
import chalk from "chalk";

export const initConfig = async () => {
  const configPath = "nextjs-structure-cli.config.json";
  if (fs.existsSync(configPath)) {
    console.log(chalk.yellow("⚠️  nextjs-structure-cli.config.json already exists."));
    return;
  }

  const defaultConfig = {
    language: "tsx",
    paths: {
      components: "src/components",
      services: "src/services",
      pages: "src/app",
      slices: "src/redux/features"
    }
  };

  fs.writeJsonSync(configPath, defaultConfig, { spaces: 2 });
  console.log(chalk.green("Created nextjs-structure.config.json in project root."));
};
