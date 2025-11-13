import fs from "fs-extra";
import path from "path";
import chalk from "chalk";
import Handlebars from "handlebars";
import { fileURLToPath } from "url";
import { getConfig } from "../lib/config.js";

export const createSlice = async ({ name, dir, lang }) => {
  const config = getConfig();
  const defaultPath = config.paths?.slices || "src/redux/features";
  const language = lang || config.language || "ts";

  const sliceName = `${name}Slice`;
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const templatePath = path.join(__dirname, "../templates/slice.hbs");

  const destDir = path.resolve(dir || `${defaultPath}/${name}`);
  const destPath = path.join(destDir, `${sliceName}.${language}`);

  fs.ensureDirSync(destDir);
  const source = fs.readFileSync(templatePath, "utf8");
  const compile = Handlebars.compile(source);
  const content = compile({ name, sliceName });

  if (fs.existsSync(destPath)) {
    console.log(chalk.yellow(`Slice ${sliceName} already exists.`));
    return;
  }

  fs.writeFileSync(destPath, content);
  console.log(chalk.green(`Created ${sliceName}.${language} in ${destDir}`));
};
