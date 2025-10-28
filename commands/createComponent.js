import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import Handlebars from "handlebars";
import { fileURLToPath } from "url";
import { getConfig } from "../lib/config.js";

export const createComponent = async ({ name, dir, lang }) => {
  const config = getConfig();
  const defaultPath = config.paths?.components || "src/components";
  const language = lang || config.language || "tsx";

  const componentName = name.charAt(0).toUpperCase() + name.slice(1);
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const templatePath = path.join(__dirname, "../templates/component.hbs");

  const baseDir = path.resolve(dir || defaultPath);
  const destPath = path.join(baseDir, `${componentName}.${language}`);

  fs.ensureDirSync(baseDir);
  const source = fs.readFileSync(templatePath, "utf8");
  const compile = Handlebars.compile(source);
  const content = compile({ componentName });

  if (fs.existsSync(destPath)) {
    console.log(chalk.yellow(`Component ${componentName} already exists in ${baseDir}`));
    return;
  }

  fs.writeFileSync(destPath, content);
  console.log(chalk.green(`Created ${componentName}.${language} in ${baseDir}`));
};
