import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import Handlebars from "handlebars";
import { fileURLToPath } from "url";
import { getConfig } from "../lib/config.js";

export const createService = async ({ name, dir, lang }) => {
  const config = getConfig();
  const defaultPath = config.paths?.services || "src/services";
  const language = lang || config.language || "ts";

  const serviceName = `${name.charAt(0).toUpperCase()}${name.slice(1)}Service`;
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const templatePath = path.join(__dirname, "../templates/service.hbs");

  const destDir = path.resolve(dir || defaultPath);
  const destPath = path.join(destDir, `${serviceName}.${language}`);

  fs.ensureDirSync(destDir);
  const source = fs.readFileSync(templatePath, "utf8");
  const compile = Handlebars.compile(source);
  const content = compile({ name, serviceName });

  if (fs.existsSync(destPath)) {
    console.log(chalk.yellow(`${serviceName}.${language} already exists.`));
    return;
  }

  fs.writeFileSync(destPath, content);
  console.log(chalk.green(`Created ${serviceName}.${language} in ${destDir}`));
};
