import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import Handlebars from "handlebars";
import { fileURLToPath } from "url";
import { getConfig } from "../lib/config.js";

export const createPage = async ({ path: routePath, dir, lang }) => {
  const config = getConfig();
  const defaultPath = config.paths?.pages || "src/app";
  const language = lang || config.language || "tsx";

  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const templatePath = path.join(__dirname, "../templates/page.hbs");

  const destDir = path.resolve(dir || `${defaultPath}/${routePath}`);
  const destPath = path.join(destDir, `page.${language}`);

  fs.ensureDirSync(destDir);
  const source = fs.readFileSync(templatePath, "utf8");
  const compile = Handlebars.compile(source);
  const content = compile({ routePath });

  if (fs.existsSync(destPath)) {
    console.log(chalk.yellow(`Page already exists at ${routePath}`));
    return;
  }

  fs.writeFileSync(destPath, content);
  console.log(chalk.green(`Created page: ${destPath}`));
};
